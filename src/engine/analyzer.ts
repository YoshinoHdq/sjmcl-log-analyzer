/**
 * Log analysis engine.
 * Scans log text against the error pattern database and produces structured results.
 */

import patterns, { ErrorPattern, PatternCategory, Severity } from "./patterns";
import { CATEGORY_SIMPLE, SIMPLE_FIXES, SimpleFix } from "./simple-fixes";

export interface AnalysisIssue {
  category: PatternCategory;
  severity: Severity;
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  fixZh: string;
  fixEn: string;
  simpleZh: string;
  simpleEn: string;
  line: number;
  text: string;
}

export interface CrashSummary {
  description: string;
  exception: string;
  causedBy: string[];
  suspectedMods: string[];
}

export interface AnalysisResult {
  totalLines: number;
  issues: AnalysisIssue[];
  criticalCount: number;
  highCount: number;
  medCount: number;
  lowCount: number;
  summaryZh: string;
  summaryEn: string;
  crashSummary?: CrashSummary;
  truncated?: boolean;
}

export interface AnalyzeOptions {
  chunkSize?: number;
  onProgress?: (ratio: number) => void;
  shouldCancel?: () => boolean;
}

// Only the tail of very large logs is scanned; the newest errors live at the end.
const MAX_ANALYZE_CHARS = 16 * 1024 * 1024;

const EXIT_CODES: Record<string, { titleZh: string; titleEn: string; descZh: string; descEn: string; fixZh: string; fixEn: string }> = {
  "-1": {
    titleZh: "JVM \u5F02\u5E38\u9000\u51FA", titleEn: "JVM Abnormal Exit",
    descZh: "Java \u865A\u62DF\u673A\u81EA\u8EAB\u53D1\u751F\u9519\u8BEF", descEn: "Java Virtual Machine itself encountered an error",
    fixZh: "查看日志中上方的 # Internal Error 或致命错误信息。\n尝试升级 Java 版本。",
    fixEn: "Check for # Internal Error or fatal error messages above.\nTry upgrading Java version.",
  },
  "0": {
    titleZh: "\u6B63\u5E38\u9000\u51FA", titleEn: "Normal Exit",
    descZh: "\u6E38\u620F\u6B63\u5E38\u5173\u95ED", descEn: "Game closed normally",
    fixZh: "\u65E0\u95EE\u9898", fixEn: "No issues detected.",
  },
  "1": {
    titleZh: "\u672A\u77E5\u9519\u8BEF\u9000\u51FA", titleEn: "Unknown Error Exit",
    descZh: "\u6E38\u620F\u56E0\u9519\u8BEF\u9000\u51FA", descEn: "Game exited due to an error",
    fixZh: "查看日志中的 Exception 和 Error 信息定位具体原因。",
    fixEn: "Check the Exception and Error messages in the log to find the specific cause.",
  },
};

export function parseCrashSummary(text: string): CrashSummary | undefined {
  if (!/Minecraft Crash Report/i.test(text)) return undefined;

  const description = /^\s*Description:\s*(.+?)\s*$/m.exec(text)?.[1] ?? "";

  const exception =
    /^\s*((?:[a-zA-Z_$][\w$]*\.)+[a-zA-Z_$][\w$]*(?:Exception|Error|Throwable)[\w$]*(?::\s*.*)?)\s*$/m
      .exec(text)?.[1] ?? "";

  const causedBy: string[] = [];
  const causedRe = /^\s*Caused by:\s*(.+?)\s*$/gm;
  let m: RegExpExecArray | null;
  while ((m = causedRe.exec(text)) !== null && causedBy.length < 3) {
    causedBy.push(m[1]);
  }

  let suspectedMods: string[] = [];
  const modsLine = /^\s*Suspected Mods?:\s*(.+?)\s*$/im.exec(text)?.[1];
  if (modsLine && !/^(none|unknown)$/i.test(modsLine)) {
    suspectedMods = modsLine
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  if (!description && !exception && suspectedMods.length === 0) return undefined;
  return { description, exception, causedBy, suspectedMods };
}

function countNewlines(text: string): number {
  let n = 0;
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) === 10) n++;
  }
  return n;
}

interface PreparedText {
  scanText: string;
  lineOffset: number;
  totalLines: number;
  truncated: boolean;
}

function prepareText(text: string): PreparedText {
  const totalLines = countNewlines(text) + 1;
  if (text.length <= MAX_ANALYZE_CHARS) {
    return { scanText: text, lineOffset: 0, totalLines, truncated: false };
  }

  const cut = text.length - MAX_ANALYZE_CHARS;
  const nextNewline = text.indexOf("\n", cut);
  const start = nextNewline >= 0 ? nextNewline + 1 : cut;
  const lineOffset = countNewlines(text.slice(0, start));

  return {
    scanText: text.slice(start),
    lineOffset,
    totalLines,
    truncated: true,
  };
}

function simpleFor(titleEn: string, category: string): SimpleFix {
  return SIMPLE_FIXES[titleEn] || CATEGORY_SIMPLE[category] || CATEGORY_SIMPLE.general;
}

function buildIssue(p: ErrorPattern, line: string, lineNum: number): AnalysisIssue | null {
  let lineText = line.trim();
  if (lineText.length > 300) lineText = lineText.substring(0, 300) + "...";

  if (/exit code/i.test(p.re.source) || /Process exited/i.test(p.re.source)) {
    const codeMatch = /code\s*:?\s*(-?\d+)/i.exec(line) || /(-?\d+)/.exec(line);
    if (codeMatch) {
      const code = codeMatch[1];
      const info = EXIT_CODES[code];
      if (info) {
        if (code === "0") return null; // normal exit
        const simple = SIMPLE_FIXES[info.titleEn] || CATEGORY_SIMPLE.jvm;
        return {
          category: "jvm", severity: "high",
          titleZh: info.titleZh, titleEn: info.titleEn,
          descZh: info.descZh, descEn: info.descEn,
          fixZh: info.fixZh, fixEn: info.fixEn,
          simpleZh: simple.zh, simpleEn: simple.en,
          line: lineNum, text: lineText,
        };
      }
      return {
        category: "jvm", severity: "high",
        titleZh: "游戏退出（代码 " + code + "）",
        titleEn: "Game Exit (Code " + code + ")",
        descZh: "游戏进程退出码: " + code,
        descEn: "Game process exit code: " + code,
        fixZh: "退出代码 " + code + "，请根据日志中的其他错误信息定位问题。",
        fixEn: "Exit code " + code + ". Check other error messages in the log to identify the issue.",
        simpleZh: "1. 看日志最后几行的 Exception 和 Error；\n2. 不懂就复制诊断报告去问 DeepSeek。",
        simpleEn: "1. Check the last Exception and Error lines in the log;\n2. If unsure, copy the report and ask DeepSeek.",
        line: lineNum, text: lineText,
      };
    }
  }

  const simple = simpleFor(p.titleEn, p.category);
  return {
    category: p.category, severity: p.severity,
    titleZh: p.titleZh, titleEn: p.titleEn,
    descZh: p.descZh, descEn: p.descEn,
    fixZh: p.fixZh, fixEn: p.fixEn,
    simpleZh: simple.zh, simpleEn: simple.en,
    line: lineNum, text: lineText,
  };
}

interface ScanState {
  issues: AnalysisIssue[];
  matchedLines: Set<number>;
  matchedPatterns: Set<number>;
  lineOffset: number;
}

function scanRange(lines: string[], from: number, to: number, state: ScanState): void {
  for (let j = from; j < to; j++) {
    const lineNum = j + 1 + state.lineOffset;
    if (state.matchedLines.has(lineNum)) continue;

    const line = lines[j];
    for (let pi = 0; pi < patterns.length; pi++) {
      if (state.matchedPatterns.has(pi)) continue;
      const p = patterns[pi];
      p.re.lastIndex = 0;
      if (!p.re.test(line)) continue;

      state.matchedLines.add(lineNum);
      const issue = buildIssue(p, line, lineNum);
      if (issue) {
        state.issues.push(issue);
        state.matchedPatterns.add(pi);
      }
      break;
    }
  }
}

function finalize(
  state: ScanState,
  totalLines: number,
  crashSummary: CrashSummary | undefined,
  truncated: boolean
): AnalysisResult {
  const issues = state.issues;

  // Sort: critical first, then high, then medium, then low; then by line
  const order: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 };
  issues.sort((a, b) => {
    const sa = order[a.severity] ?? 9;
    const sb = order[b.severity] ?? 9;
    if (sa !== sb) return sa - sb;
    return a.line - b.line;
  });

  const criticalCount = issues.filter((r) => r.severity === "critical").length;
  const highCount = issues.filter((r) => r.severity === "high").length;
  const medCount = issues.filter((r) => r.severity === "medium").length;
  const lowCount = issues.filter((r) => r.severity === "low").length;
  const total = issues.length;

  return {
    totalLines,
    issues,
    criticalCount, highCount, medCount, lowCount,
    summaryZh: "共 " + total + " 项问题（致命 " + criticalCount + " · 严重 " + highCount + " · 警告 " + medCount + " · 提示 " + lowCount + "）",
    summaryEn: "Found " + total + " issue(s) (Critical " + criticalCount + " · High " + highCount + " · Medium " + medCount + " · Low " + lowCount + ")",
    crashSummary,
    truncated: truncated || undefined,
  };
}

export function analyzeLog(text: string): AnalysisResult | null {
  if (!text || text.trim().length === 0) return null;

  const prep = prepareText(text);
  const crashSummary = parseCrashSummary(prep.scanText);
  const lines = prep.scanText.split(/\n/);
  const state: ScanState = {
    issues: [],
    matchedLines: new Set(),
    matchedPatterns: new Set(),
    lineOffset: prep.lineOffset,
  };

  scanRange(lines, 0, lines.length, state);
  return finalize(state, prep.totalLines, crashSummary, prep.truncated);
}

export async function analyzeLogAsync(text: string, options: AnalyzeOptions = {}): Promise<AnalysisResult | null> {
  if (!text || text.trim().length === 0) return null;

  const prep = prepareText(text);
  const crashSummary = parseCrashSummary(prep.scanText);
  const lines = prep.scanText.split(/\n/);
  const state: ScanState = {
    issues: [],
    matchedLines: new Set(),
    matchedPatterns: new Set(),
    lineOffset: prep.lineOffset,
  };

  const chunkSize = Math.max(200, options.chunkSize || 1500);
  for (let start = 0; start < lines.length; start += chunkSize) {
    if (options.shouldCancel && options.shouldCancel()) return null;
    const end = Math.min(lines.length, start + chunkSize);
    scanRange(lines, start, end, state);
    if (options.onProgress) options.onProgress(Math.min(1, end / lines.length));
    await new Promise((resolve) => setTimeout(resolve, 0));
  }

  return finalize(state, prep.totalLines, crashSummary, prep.truncated);
}
