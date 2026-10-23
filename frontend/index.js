(function() {
// src/engine/locale.ts
function fmt(s, args) {
  let r = s;
  args.forEach((a, i) => {
    r = r.split("{" + i + "}").join(String(a));
  });
  return r;
}
var zh = {
  "app.name": "\u65E5\u5FD7\u63A2\u9488",
  "app.analyze": "\u5206\u6790\u65E5\u5FD7",
  "app.clear": "\u6E05\u9664",
  "app.file": "\u9009\u62E9\u65E5\u5FD7\u6587\u4EF6",
  "app.paste": "\u7C98\u8D34\u65E5\u5FD7",
  "app.loading": "\u52A0\u8F7D\u4E2D...",
  "app.noData": "\u6682\u65E0\u6570\u636E",
  "sev.high": "\u4E25\u91CD",
  "sev.medium": "\u8B66\u544A",
  "sev.low": "\u63D0\u793A",
  "sev.critical": "\u81F4\u547D",
  "sev.info": "\u4FE1\u606F",
  "cat.memory": "\u5185\u5B58",
  "cat.mod": "\u6A21\u7EC4",
  "cat.net": "\u7F51\u7EDC",
  "cat.render": "\u6E32\u67D3",
  "cat.jvm": "JVM",
  "cat.crash": "\u5D29\u6E83",
  "cat.general": "\u901A\u7528",
  "cat.other": "\u5176\u4ED6",
  "widget.title": "\u65E5\u5FD7\u5206\u6790",
  "widget.found": "\u53D1\u73B0",
  "widget.none": "\u672A\u5206\u6790",
  "widget.open": "\u6253\u5F00\u65E5\u5FD7\u5206\u6790",
  "widget.summary": "\u4E25\u91CD {0} \xB7 \u8B66\u544A {1} \xB7 \u63D0\u793A {2}\uFF08\u5171 {3} \u884C\uFF09",
  "settings.title": "\u65E5\u5FD7\u5206\u6790",
  "settings.inputLabel": "\u8F93\u5165\u65E5\u5FD7",
  "settings.inputPlaceholder": "\u5C06 latest.log\u3001crash-report \u7B49\u5185\u5BB9\u7C98\u8D34\u5230\u8FD9\u91CC...",
  "settings.selectFile": "\u9009\u62E9\u65E5\u5FD7\u6587\u4EF6",
  "settings.result": "\u5206\u6790\u7ED3\u679C",
  "settings.issueCount": "\u5171\u53D1\u73B0 {0} \u9879\u95EE\u9898",
  "settings.totalLines": "\u5171 {0} \u884C",
  "settings.noIssues": "\u672A\u8BC6\u522B\u51FA\u5E38\u89C1\u9519\u8BEF\uFF0C\u65E5\u5FD7\u770B\u8D77\u6765\u6B63\u5E38",
  "settings.noAnalysis": "\u5728\u4E0A\u65B9\u7C98\u8D34\u65E5\u5FD7\u6216\u9009\u62E9\u6587\u4EF6\uFF0C\u7136\u540E\u70B9\u51FB\u5206\u6790",
  "settings.analysisDone": "\u5206\u6790\u5B8C\u6210",
  "settings.analysisFail": "\u5206\u6790\u5931\u8D25",
  "settings.emptyLog": "\u6CA1\u6709\u65E5\u5FD7\u5185\u5BB9",
  "settings.fileLoaded": "\u5DF2\u52A0\u8F7D",
  "settings.detail": "\u8BE6\u60C5",
  "settings.suggestion": "\u5EFA\u8BAE",
  "settings.suggestions": "\u89E3\u51B3\u65B9\u6848",
  "settings.line": "#{0}",
  "settings.expandAll": "\u5168\u90E8\u5C55\u5F00",
  "settings.collapseAll": "\u5168\u90E8\u6536\u8D77",
  "lang.label": "\u8BED\u8A00",
  "lang.zh": "\u4E2D\u6587",
  "lang.en": "English",
  "lang.switch": "\u5207\u6362\u8BED\u8A00",
  "crash.analyze": "\u76F4\u63A5\u5206\u6790",
  "crash.title": "\u5D29\u6E83\u5206\u6790",
  "crash.quickSummary": "\u5FEB\u901F\u6458\u8981",
  "crash.fullAnalysis": "\u5B8C\u6574\u5206\u6790",
  "crash.close": "\u5173\u95ED",
  "exit.jvmAbnormal": "JVM \u5F02\u5E38\u9000\u51FA",
  "exit.normal": "\u6B63\u5E38\u9000\u51FA",
  "exit.unknown": "\u672A\u77E5\u9519\u8BEF\u9000\u51FA",
  "exit.code": "\u6E38\u620F\u9000\u51FA\uFF08\u4EE3\u7801 {0}\uFF09",
  "fix.memory": "\u5185\u5B58\u4F18\u5316",
  "fix.modConflict": "\u6A21\u7EC4\u51B2\u7A81\u6392\u67E5",
  "fix.driverUpdate": "\u9A71\u52A8\u66F4\u65B0",
  "fix.networkCheck": "\u7F51\u7EDC\u68C0\u67E5",
  "fix.javaUpdate": "Java \u66F4\u65B0",
  "analysis.patternCount": "\u5339\u914D\u5230 {0} \u4E2A\u9519\u8BEF\u6A21\u5F0F",
  "analysis.topIssues": "\u4E3B\u8981\u95EE\u9898",
  "analysis.relatedMods": "\u76F8\u5173\u6A21\u7EC4",
  "analysis.possibleCauses": "\u53EF\u80FD\u539F\u56E0",
  "analysis.errorContext": "\u9519\u8BEF\u4E0A\u4E0B\u6587",
  "analysis.stackTrace": "\u5806\u6808\u8DDF\u8E2A",
  "version.title": "\u5173\u4E8E",
  "version.author": "\u4F5C\u8005",
  "version.pluginVersion": "\u63D2\u4EF6\u7248\u672C",
  "version.updated": "\u66F4\u65B0\u65E5\u671F",
  "crash.summaryTitle": "\u5D29\u6E83\u62A5\u544A\u6458\u8981",
  "crash.description": "\u63CF\u8FF0",
  "crash.suspectedMods": "\u7591\u4F3C\u6A21\u7EC4",
  "crash.causedBy": "\u9519\u8BEF\u94FE",
  "crash.exception": "\u5F02\u5E38",
  "settings.analyzeLatest": "\u5206\u6790\u5F53\u524D\u5B9E\u4F8B\u65E5\u5FD7",
  "settings.fetchingLatest": "\u6B63\u5728\u8BFB\u53D6\u5B9E\u4F8B\u65E5\u5FD7...",
  "settings.noInstance": "\u672A\u9009\u62E9\u5B9E\u4F8B\uFF0C\u8BF7\u5148\u5728\u542F\u52A8\u5668\u4E2D\u9009\u62E9\u6E38\u620F\u5B9E\u4F8B",
  "settings.latestFail": "\u8BFB\u53D6\u5B9E\u4F8B\u65E5\u5FD7\u5931\u8D25",
  "verdict.good": "\u672A\u53D1\u73B0\u5E38\u89C1\u9519\u8BEF",
  "verdict.critical": "\u53D1\u73B0 {0} \u4E2A\u81F4\u547D\u95EE\u9898\uFF0C\u5EFA\u8BAE\u4F18\u5148\u5904\u7406",
  "verdict.high": "\u53D1\u73B0 {0} \u4E2A\u4E25\u91CD\u95EE\u9898",
  "verdict.other": "\u53D1\u73B0 {0} \u4E2A\u95EE\u9898",
  "verdict.topIssue": "\u4F18\u5148\u5173\u6CE8",
  "verdict.source": "\u6765\u6E90",
  "verdict.copyReport": "\u590D\u5236\u8BCA\u65AD\u62A5\u544A",
  "verdict.copied": "\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F",
  "source.manual": "\u624B\u52A8\u7C98\u8D34",
  "source.latest": "{0} \xB7 latest.log",
  "settings.searchPlaceholder": "\u641C\u7D22\u95EE\u9898\u3001\u5173\u952E\u5B57...",
  "settings.filterSeverity": "\u7B49\u7EA7",
  "settings.filterCategory": "\u5206\u7C7B",
  "settings.all": "\u5168\u90E8",
  "settings.noMatch": "\u6CA1\u6709\u5339\u914D\u7684\u95EE\u9898\uFF0C\u8BD5\u8BD5\u8C03\u6574\u7B5B\u9009\u6761\u4EF6",
  "settings.resetFilters": "\u91CD\u7F6E\u7B5B\u9009",
  "settings.fixedProgress": "\u5DF2\u5904\u7406 {0}/{1}",
  "settings.markFixed": "\u6807\u8BB0\u4E3A\u5DF2\u5904\u7406",
  "settings.rawLog": "\u65E5\u5FD7\u539F\u6587",
  "settings.cause": "\u539F\u56E0",
  "settings.copy": "\u590D\u5236",
  "settings.dragHint": "\u62D6\u5165 .log / .txt \u6587\u4EF6\uFF0C\u6216\u70B9\u51FB\u9009\u62E9",
  "settings.lines": "{0} \u884C",
  "settings.analyzing": "\u6B63\u5728\u5206\u6790...",
  "settings.emptyState": "\u8FD8\u6CA1\u6709\u5206\u6790\u7ED3\u679C",
  "settings.emptyStateHint": "\u7C98\u8D34\u65E5\u5FD7\u3001\u62D6\u5165\u6587\u4EF6\uFF0C\u6216\u76F4\u63A5\u5206\u6790\u5F53\u524D\u5B9E\u4F8B",
  "crash.tabSummary": "\u6458\u8981",
  "crash.tabIssues": "\u95EE\u9898 ({0})",
  "crash.tabLog": "\u539F\u59CB\u65E5\u5FD7",
  "crash.openFull": "\u5728\u8BBE\u7F6E\u9875\u6253\u5F00\u5B8C\u6574\u5206\u6790",
  "crash.openLogWindow": "\u6253\u5F00\u65E5\u5FD7\u7A97\u53E3",
  "crash.noReportStructure": "\u672A\u68C0\u6D4B\u5230\u6807\u51C6\u5D29\u6E83\u62A5\u544A\u7ED3\u6784\uFF0C\u4EE5\u4E0B\u4E3A\u6A21\u5F0F\u5339\u914D\u7ED3\u679C",
  "widget.analyzeLatest": "\u5206\u6790\u5F53\u524D\u5B9E\u4F8B",
  "widget.reanalyze": "\u91CD\u65B0\u5206\u6790",
  "widget.details": "\u67E5\u770B\u8BE6\u60C5",
  "widget.fetching": "\u6B63\u5728\u8BFB\u53D6\u5B9E\u4F8B\u65E5\u5FD7...",
  "widget.ready": "\u5206\u6790\u5F53\u524D\u5B9E\u4F8B\u7684\u6700\u65B0\u65E5\u5FD7\uFF0C\u5FEB\u901F\u6392\u67E5\u542F\u52A8\u95EE\u9898",
  "widget.titleWithCount": "\u65E5\u5FD7\u5206\u6790 \xB7 \u5171 {0} \u9879",
  "settings.truncated": "\u65E5\u5FD7\u8F83\u5927\uFF0C\u5DF2\u4EC5\u5206\u6790\u672B\u5C3E\u90E8\u5206",
  "settings.previewTruncated": "\u65E5\u5FD7\u8F83\u5927\uFF0C\u8F93\u5165\u6846\u4EC5\u663E\u793A\u672B\u5C3E\u5185\u5BB9",
  "settings.analyzingPercent": "\u6B63\u5728\u5206\u6790... {0}%",
  "settings.simpleFix": "\u5C0F\u767D\u89E3\u6CD5",
  "verdict.quickFix": "\u5148\u8BD5\u8FD9\u4E2A",
  "crash.simpleModFix": "\u5148\u628A\u4E0A\u9762\u5217\u51FA\u7684\u6A21\u7EC4\u79FB\u51FA mods \u6587\u4EF6\u5939\u518D\u542F\u52A8\uFF1B\u80FD\u8FDB\u6E38\u620F\u5C31\u8BF4\u660E\u662F\u5176\u4E2D\u4E4B\u4E00\uFF0C\u518D\u9010\u4E2A\u653E\u56DE\u3002",
  "help.title": "\u8FD8\u662F\u89E3\u51B3\u4E0D\u4E86\uFF1F",
  "help.body": "\u628A\u8BCA\u65AD\u62A5\u544A\u590D\u5236\u4E0B\u6765\uFF0C\u7C98\u8D34\u5230 DeepSeek \u7B49 AI \u7F51\u9875\u7248\uFF0C\u544A\u8BC9\u5B83\u4F60\u7684\u6E38\u620F\u7248\u672C\u548C\u64CD\u4F5C\u6B65\u9AA4\uFF0C\u901A\u5E38\u80FD\u5F97\u5230\u66F4\u5177\u4F53\u7684\u6392\u67E5\u5EFA\u8BAE\u3002",
  "help.copyAndOpen": "\u590D\u5236\u62A5\u544A\u5E76\u6253\u5F00 DeepSeek",
  "help.reportFooter": "\u8FD8\u662F\u89E3\u51B3\u4E0D\u4E86\uFF1F\u628A\u8FD9\u4EFD\u62A5\u544A\u7C98\u8D34\u5230 DeepSeek \u7B49 AI \u52A9\u624B\u7EE7\u7EED\u63D0\u95EE\u3002"
};
var en = {
  "app.name": "Log Probe",
  "app.analyze": "Analyze Log",
  "app.clear": "Clear",
  "app.file": "Select Log File",
  "app.paste": "Paste Log",
  "app.loading": "Loading...",
  "app.noData": "No data",
  "sev.high": "High",
  "sev.medium": "Medium",
  "sev.low": "Low",
  "sev.critical": "Critical",
  "sev.info": "Info",
  "cat.memory": "Memory",
  "cat.mod": "Mod",
  "cat.net": "Network",
  "cat.render": "Render",
  "cat.jvm": "JVM",
  "cat.crash": "Crash",
  "cat.general": "General",
  "cat.other": "Other",
  "widget.title": "Log Analysis",
  "widget.found": "Found",
  "widget.none": "Not analyzed",
  "widget.open": "Open Log Analyzer",
  "widget.summary": "{0} High \xB7 {1} Med \xB7 {2} Low ({3} lines)",
  "settings.title": "Log Analyzer",
  "settings.inputLabel": "Input Log",
  "settings.inputPlaceholder": "Paste latest.log, crash-report contents here...",
  "settings.selectFile": "Select Log File",
  "settings.result": "Results",
  "settings.issueCount": "Found {0} issue(s)",
  "settings.totalLines": "{0} lines total",
  "settings.noIssues": "No common errors identified, log looks clean",
  "settings.noAnalysis": "Paste log above or select a file, then click Analyze",
  "settings.analysisDone": "Analysis complete",
  "settings.analysisFail": "Analysis failed",
  "settings.emptyLog": "No log content",
  "settings.fileLoaded": "Loaded",
  "settings.detail": "Details",
  "settings.suggestion": "Suggestion",
  "settings.suggestions": "Fix Suggestions",
  "settings.line": "#{0}",
  "settings.expandAll": "Expand All",
  "settings.collapseAll": "Collapse All",
  "lang.label": "Language",
  "lang.zh": "\u4E2D\u6587",
  "lang.en": "English",
  "lang.switch": "Switch Language",
  "crash.analyze": "Analyze Now",
  "crash.title": "Crash Analysis",
  "crash.quickSummary": "Quick Summary",
  "crash.fullAnalysis": "Full Analysis",
  "crash.close": "Close",
  "exit.jvmAbnormal": "JVM Abnormal Exit",
  "exit.normal": "Normal Exit",
  "exit.unknown": "Unknown Error Exit",
  "exit.code": "Game Exit (Code {0})",
  "fix.memory": "Memory Tuning",
  "fix.modConflict": "Mod Conflict Check",
  "fix.driverUpdate": "Driver Update",
  "fix.networkCheck": "Network Check",
  "fix.javaUpdate": "Java Update",
  "analysis.patternCount": "Matched {0} error pattern(s)",
  "analysis.topIssues": "Top Issues",
  "analysis.relatedMods": "Related Mods",
  "analysis.possibleCauses": "Possible Causes",
  "analysis.errorContext": "Error Context",
  "analysis.stackTrace": "Stack Trace",
  "version.title": "About",
  "version.author": "Author",
  "version.pluginVersion": "Plugin Version",
  "version.updated": "Updated",
  "crash.summaryTitle": "Crash Report Summary",
  "crash.description": "Description",
  "crash.suspectedMods": "Suspected Mods",
  "crash.causedBy": "Caused By",
  "settings.analyzeLatest": "Analyze Instance Log",
  "settings.fetchingLatest": "Fetching instance log...",
  "settings.noInstance": "No instance selected. Please select a game instance in the launcher first.",
  "settings.latestFail": "Failed to read instance log",
  "verdict.good": "No common issues found",
  "verdict.critical": "{0} critical issue(s) found \u2014 fix these first",
  "verdict.high": "{0} high-severity issue(s) found",
  "verdict.other": "{0} issue(s) found",
  "verdict.topIssue": "Focus",
  "verdict.source": "Source",
  "verdict.copyReport": "Copy Report",
  "verdict.copied": "Copied to clipboard",
  "source.manual": "Pasted content",
  "source.latest": "{0} \xB7 latest.log",
  "settings.searchPlaceholder": "Search issues or keywords...",
  "settings.filterSeverity": "Severity",
  "settings.filterCategory": "Category",
  "settings.all": "All",
  "settings.noMatch": "No matching issues. Try adjusting the filters.",
  "settings.resetFilters": "Reset filters",
  "settings.fixedProgress": "Fixed {0}/{1}",
  "settings.markFixed": "Mark as fixed",
  "settings.rawLog": "Log",
  "settings.cause": "Cause",
  "settings.copy": "Copy",
  "settings.dragHint": "Drop a .log / .txt file here, or click to select",
  "settings.lines": "{0} line(s)",
  "settings.analyzing": "Analyzing...",
  "settings.emptyState": "No analysis yet",
  "settings.emptyStateHint": "Paste a log, drop a file, or analyze the current instance",
  "crash.tabSummary": "Summary",
  "crash.tabIssues": "Issues ({0})",
  "crash.tabLog": "Raw Log",
  "crash.openFull": "Open full analysis in settings",
  "crash.openLogWindow": "Open Log Window",
  "crash.noReportStructure": "No standard crash report detected; showing pattern matches",
  "widget.analyzeLatest": "Analyze Instance",
  "widget.reanalyze": "Re-analyze",
  "widget.details": "Details",
  "widget.fetching": "Reading instance log...",
  "widget.ready": "Analyze the selected instance's latest log to spot startup issues",
  "widget.titleWithCount": "Log Probe \xB7 {0} issue(s)",
  "crash.exception": "Exception",
  "settings.truncated": "Large log: only the tail was analyzed",
  "settings.previewTruncated": "Large log: the editor shows the tail only",
  "settings.analyzingPercent": "Analyzing... {0}%",
  "settings.simpleFix": "Simple fix",
  "verdict.quickFix": "Try this first",
  "crash.simpleModFix": "Move the listed mods out of the mods folder and launch; if it works, one of them is the culprit \u2014 add them back one by one.",
  "help.title": "Still stuck?",
  "help.body": "Copy the diagnostic report and paste it into DeepSeek (or another AI chat), along with your game version and what you did. It usually gives more specific steps.",
  "help.copyAndOpen": "Copy report & open DeepSeek",
  "help.reportFooter": "Still stuck? Paste this report into DeepSeek or another AI assistant for further help."
};
var LANG_KEY = "lp_lang";
var maps = { zh, en };
function getSavedLang() {
  try {
    const v = localStorage.getItem(LANG_KEY);
    if (v === "zh" || v === "en") return v;
  } catch (_) {
  }
  return "zh";
}
function setSavedLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (_) {
  }
}
function createT(lang) {
  return (key, ...args) => {
    let text = maps[lang]?.[key];
    if (!text) text = maps.en[key] ?? key;
    return fmt(text, args);
  };
}
function langOptions() {
  return [{ value: "zh", label: "\u4E2D\u6587" }, { value: "en", label: "English" }];
}

// src/engine/patterns.ts
var P = [
  // ==================== MEMORY ====================
  {
    re: /OutOfMemoryError/i,
    category: "memory",
    severity: "critical",
    titleZh: "\u5185\u5B58\u4E0D\u8DB3",
    titleEn: "Out of Memory",
    descZh: "Java \u5806\u5185\u5B58\u8017\u5C3D\uFF0C\u65E0\u6CD5\u7EE7\u7EED\u8FD0\u884C",
    descEn: "Java heap memory exhausted, cannot continue running",
    fixZh: "\u5728\u542F\u52A8\u5668\u8BBE\u7F6E\u4E2D\u5C06\u6700\u5927\u5185\u5B58\u589E\u52A0\u5230 4096MB \u6216\u66F4\u9AD8\u3002\n\u5982\u5DF2\u5206\u914D\u5927\u5185\u5B58\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u5B89\u88C5\u4E86\u5185\u5B58\u6CC4\u6F0F\u7684\u6A21\u7EC4\u3002",
    fixEn: "Increase max memory to 4096MB or higher in launcher settings.\nIf already allocated high memory, check for memory-leaking mods."
  },
  {
    re: /could not reserve enough space/i,
    category: "memory",
    severity: "critical",
    titleZh: "\u5185\u5B58\u5206\u914D\u5931\u8D25",
    titleEn: "Memory Allocation Failed",
    descZh: "\u7CFB\u7EDF\u65E0\u6CD5\u5206\u914D\u8DB3\u591F\u7684\u8FDE\u7EED\u5185\u5B58\u7A7A\u95F4",
    descEn: "System cannot allocate enough contiguous memory space",
    fixZh: "\u5173\u95ED\u5176\u4ED6\u5360\u7528\u5185\u5B58\u7684\u7A0B\u5E8F\u540E\u91CD\u8BD5\u3002\n\u6216\u8005\u9002\u5F53\u51CF\u5C11\u5206\u914D\u7ED9 Minecraft \u7684\u5185\u5B58\u91CF\u3002",
    fixEn: "Close other memory-intensive programs and retry.\nOr reduce the memory allocated to Minecraft."
  },
  {
    re: /PermGen|Metaspace|OutOfMemoryError.*space/i,
    category: "memory",
    severity: "high",
    titleZh: "\u6C38\u4E45\u4EE3/\u5143\u7A7A\u95F4\u4E0D\u8DB3",
    titleEn: "PermGen / Metaspace Exhausted",
    descZh: "\u7C7B\u52A0\u8F7D\u8FC7\u591A\u5BFC\u81F4\u65B9\u6CD5\u533A\u6EA2\u51FA",
    descEn: "Too many classes loaded causing method area overflow",
    fixZh: "\u5728 JVM \u53C2\u6570\u4E2D\u6DFB\u52A0 -XX:MaxMetaspaceSize=256M\uFF08\u9AD8\u7248\u672C Java\uFF09\u6216 -XX:MaxPermSize=256M\u3002",
    fixEn: "Add -XX:MaxMetaspaceSize=256M (modern Java) or -XX:MaxPermSize=256M to JVM arguments."
  },
  {
    re: /GC overhead limit exceeded|java\.lang\.OutOfMemoryError.*GC/i,
    category: "memory",
    severity: "high",
    titleZh: "GC \u8FC7\u5934\u9650\u5236\u8D85\u51FA",
    titleEn: "GC Overhead Limit Exceeded",
    descZh: "JVM \u82B1\u8D39 98% \u4EE5\u4E0A\u65F6\u95F4\u5728\u5783\u573E\u56DE\u6536\u4E14\u56DE\u6536\u6548\u679C\u5FAE\u4E4E\u5176\u5FAE",
    descEn: "JVM spends >98% time on garbage collection with poor results",
    fixZh: "\u8FD9\u901A\u5E38\u610F\u5473\u7740\u5185\u5B58\u4E0D\u8DB3\u3002\u589E\u5927\u5206\u914D\u5185\u5B58\u6216\u68C0\u67E5\u5185\u5B58\u6CC4\u6F0F\u3002",
    fixEn: "Usually indicates insufficient memory. Increase allocated memory or check for memory leaks."
  },
  // ==================== MOD ====================
  {
    re: /NoClassDefFoundError/i,
    category: "mod",
    severity: "high",
    titleZh: "\u7C7B\u5B9A\u4E49\u7F3A\u5931",
    titleEn: "Class Definition Missing",
    descZh: "\u67D0\u4E2A\u5FC5\u9700\u7684 Java \u7C7B\u5728\u8FD0\u884C\u65F6\u627E\u4E0D\u5230",
    descEn: "A required Java class is missing at runtime",
    fixZh: "\u67D0\u4E2A\u6A21\u7EC4\u7F3A\u5C11\u4F9D\u8D56\u6587\u4EF6\u3002\n\u68C0\u67E5\u662F\u5426\u7F3A\u5C11\u524D\u7F6E\u6A21\u7EC4\uFF0C\u6216\u5C1D\u8BD5\u91CD\u65B0\u5B89\u88C5\u51FA\u95EE\u9898\u7684\u6A21\u7EC4\u3002",
    fixEn: "A mod is missing its dependency files.\nCheck for missing prerequisite mods, or try reinstalling the problematic mod."
  },
  {
    re: /ClassNotFoundException/i,
    category: "mod",
    severity: "high",
    titleZh: "\u7C7B\u672A\u627E\u5230",
    titleEn: "Class Not Found",
    descZh: "\u6A21\u7EC4\u52A0\u8F7D\u5668\u627E\u4E0D\u5230\u6307\u5B9A\u7684\u7C7B",
    descEn: "Mod loader cannot find the specified class",
    fixZh: "\u6A21\u7EC4\u6587\u4EF6\u53EF\u80FD\u635F\u574F\u6216\u7248\u672C\u4E0D\u517C\u5BB9\u3002\n\u5C1D\u8BD5\u66F4\u65B0\u6A21\u7EC4\u5230\u5BF9\u5E94 Minecraft \u7248\u672C\u7684\u7248\u672C\u3002",
    fixEn: "Mod file may be corrupted or version incompatible.\nTry updating the mod to the correct Minecraft version."
  },
  {
    re: /Mixin.*fail|mixin.*error|mixin.*target/i,
    category: "mod",
    severity: "high",
    titleZh: "Mixin \u6CE8\u5165\u5931\u8D25",
    titleEn: "Mixin Injection Failed",
    descZh: "\u6A21\u7EC4\u4E4B\u95F4\u7684 Mixin \u4EE3\u7801\u6CE8\u5165\u51B2\u7A81",
    descEn: "Mixin code injection conflict between mods",
    fixZh: "\u68C0\u67E5\u54EA\u4E9B\u6A21\u7EC4\u4FEE\u6539\u4E86\u540C\u4E00\u4E2A\u6E38\u620F\u7C7B\uFF0C\u5C1D\u8BD5\u79FB\u9664\u51B2\u7A81\u7684\u6A21\u7EC4\u3002\n\u66F4\u65B0\u6240\u6709\u6A21\u7EC4\u5230\u6700\u65B0\u7248\u672C\u3002",
    fixEn: "Check which mods modify the same game class, try removing conflicting mods.\nUpdate all mods to their latest versions."
  },
  {
    re: /ModResolutionException|net\.minecraftforge\.fml\.loading.*error/i,
    category: "mod",
    severity: "high",
    titleZh: "\u6A21\u7EC4\u4F9D\u8D56\u89E3\u6790\u5931\u8D25",
    titleEn: "Mod Dependency Resolution Failed",
    descZh: "\u6A21\u7EC4\u7F3A\u5C11\u524D\u7F6E\u6216\u7248\u672C\u4E0D\u517C\u5BB9",
    descEn: "Mod missing prerequisites or version incompatibility",
    fixZh: "\u67E5\u770B\u9519\u8BEF\u8BE6\u60C5\u4E2D\u63D0\u793A\u7F3A\u5C11\u54EA\u4E2A\u6A21\u7EC4\uFF0C\u5B89\u88C5\u5BF9\u5E94\u7248\u672C\u7684\u524D\u7F6E\u6A21\u7EC4\u3002",
    fixEn: "Check the error details for which mod is missing, install the correct version of the prerequisite mod."
  },
  {
    re: /Missing mods/i,
    category: "mod",
    severity: "high",
    titleZh: "\u7F3A\u5C11\u6A21\u7EC4",
    titleEn: "Missing Mods",
    descZh: "\u6E38\u620F\u9700\u8981\u7684\u6A21\u7EC4\u672A\u5B89\u88C5",
    descEn: "Required mods are not installed",
    fixZh: "\u6839\u636E\u63D0\u793A\u5B89\u88C5\u7F3A\u5931\u7684\u6A21\u7EC4\u53CA\u5176\u524D\u7F6E\u6A21\u7EC4\u3002",
    fixEn: "Install the missing mods and their prerequisites as indicated."
  },
  {
    re: /DuplicateModsFoundException/i,
    category: "mod",
    severity: "medium",
    titleZh: "\u6A21\u7EC4\u91CD\u590D",
    titleEn: "Duplicate Mods",
    descZh: "\u540C\u4E00\u4E2A\u6A21\u7EC4\u88AB\u5B89\u88C5\u4E86\u591A\u4E2A\u7248\u672C",
    descEn: "Multiple versions of the same mod are installed",
    fixZh: "\u5728 mods \u6587\u4EF6\u5939\u4E2D\u68C0\u67E5\u5E76\u5220\u9664\u91CD\u590D\u7684\u6A21\u7EC4\u6587\u4EF6\u3002",
    fixEn: "Check the mods folder and remove duplicate mod files."
  },
  {
    re: /fml\.loadingtoprogress|net\.minecraftforge\.fml/i,
    category: "mod",
    severity: "low",
    titleZh: "Forge \u52A0\u8F7D\u4FE1\u606F",
    titleEn: "Forge Loading Info",
    descZh: "Forge \u6A21\u7EC4\u52A0\u8F7D\u5668\u76F8\u5173\u4FE1\u606F",
    descEn: "Forge mod loader related information",
    fixZh: "\u82E5\u6E38\u620F\u56E0\u6B64\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 Forge \u7248\u672C\u662F\u5426\u4E0E Minecraft \u7248\u672C\u5339\u914D\u3002",
    fixEn: "If the game fails to start, check if Forge version matches the Minecraft version."
  },
  {
    re: /fabric.*loader/i,
    category: "mod",
    severity: "low",
    titleZh: "Fabric \u52A0\u8F7D\u4FE1\u606F",
    titleEn: "Fabric Loading Info",
    descZh: "Fabric \u6A21\u7EC4\u52A0\u8F7D\u5668\u76F8\u5173\u4FE1\u606F",
    descEn: "Fabric mod loader related information",
    fixZh: "\u82E5\u6E38\u620F\u56E0\u6B64\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 Fabric Loader \u7248\u672C\u3002",
    fixEn: "If the game fails to start, check the Fabric Loader version."
  },
  {
    re: /Mod file.*not found|FileNotFoundException.*\.jar/i,
    category: "mod",
    severity: "high",
    titleZh: "\u6A21\u7EC4\u6587\u4EF6\u672A\u627E\u5230",
    titleEn: "Mod File Not Found",
    descZh: "\u6A21\u7EC4\u6587\u4EF6\u4E22\u5931\u6216\u65E0\u6CD5\u8BFB\u53D6",
    descEn: "Mod file is missing or unreadable",
    fixZh: "\u6A21\u7EC4\u6587\u4EF6\u53EF\u80FD\u88AB\u5220\u9664\u6216\u635F\u574F\u3002\u91CD\u65B0\u4E0B\u8F7D\u5E76\u5B89\u88C5\u8BE5\u6A21\u7EC4\u3002",
    fixEn: "The mod file may have been deleted or corrupted. Re-download and install the mod."
  },
  {
    re: /Incompatible.*mod|mod.*incompatible|incompatible.*version.*mod/i,
    category: "mod",
    severity: "high",
    titleZh: "\u6A21\u7EC4\u4E0D\u517C\u5BB9",
    titleEn: "Incompatible Mod",
    descZh: "\u6A21\u7EC4\u4E0E\u5F53\u524D\u6E38\u620F\u7248\u672C\u6216\u5176\u4ED6\u6A21\u7EC4\u4E0D\u517C\u5BB9",
    descEn: "Mod is incompatible with the current game version or other mods",
    fixZh: "\u68C0\u67E5\u6A21\u7EC4\u662F\u5426\u652F\u6301\u5F53\u524D Minecraft \u7248\u672C\u3002\u5C1D\u8BD5\u66F4\u65B0\u6216\u627E\u5230\u517C\u5BB9\u7248\u672C\u3002",
    fixEn: "Check if the mod supports the current Minecraft version. Try updating or finding a compatible version."
  },
  // ==================== NETWORK ====================
  {
    re: /ConnectException|Connection refused/i,
    category: "net",
    severity: "medium",
    titleZh: "\u8FDE\u63A5\u88AB\u62D2\u7EDD",
    titleEn: "Connection Refused",
    descZh: "\u65E0\u6CD5\u8FDE\u63A5\u5230\u76EE\u6807\u670D\u52A1\u5668",
    descEn: "Cannot connect to the target server",
    fixZh: "\u68C0\u67E5\u670D\u52A1\u5668\u5730\u5740\u662F\u5426\u6B63\u786E\u3002\n\u786E\u8BA4\u670D\u52A1\u5668\u662F\u5426\u6B63\u5728\u8FD0\u884C\u3002\n\u68C0\u67E5\u9632\u706B\u5899\u662F\u5426\u963B\u6B62\u4E86\u8FDE\u63A5\u3002",
    fixEn: "Check if the server address is correct.\nConfirm the server is running.\nCheck if the firewall is blocking the connection."
  },
  {
    re: /SocketTimeoutException|connect timed out|Read timed out/i,
    category: "net",
    severity: "medium",
    titleZh: "\u8FDE\u63A5\u8D85\u65F6",
    titleEn: "Connection Timeout",
    descZh: "\u8FDE\u63A5\u670D\u52A1\u5668\u8D85\u65F6",
    descEn: "Connection to server timed out",
    fixZh: "\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u662F\u5426\u6B63\u5E38\u3002\n\u670D\u52A1\u5668\u53EF\u80FD\u79BB\u7EBF\u6216\u7F51\u7EDC\u4E0D\u7A33\u5B9A\u3002\n\u5C1D\u8BD5\u5207\u6362\u7F51\u7EDC\u73AF\u5883\uFF08\u5982\u4F7F\u7528\u70ED\u70B9\uFF09\u6D4B\u8BD5\u3002",
    fixEn: "Check your network connection.\nThe server may be offline or the network is unstable.\nTry switching networks (e.g., use a hotspot) to test."
  },
  {
    re: /UnknownHostException/i,
    category: "net",
    severity: "medium",
    titleZh: "\u57DF\u540D\u89E3\u6790\u5931\u8D25",
    titleEn: "DNS Resolution Failed",
    descZh: "\u65E0\u6CD5\u89E3\u6790\u670D\u52A1\u5668\u57DF\u540D",
    descEn: "Cannot resolve server hostname",
    fixZh: "\u68C0\u67E5\u670D\u52A1\u5668\u5730\u5740\u662F\u5426\u62FC\u5199\u6B63\u786E\u3002\n\u5C1D\u8BD5\u5237\u65B0 DNS \u7F13\u5B58\u6216\u4F7F\u7528 IP \u5730\u5740\u76F4\u8FDE\u3002",
    fixEn: "Check if the server address is spelled correctly.\nTry flushing DNS cache or using the IP address directly."
  },
  {
    re: /SSLException|SSLHandshakeException/i,
    category: "net",
    severity: "medium",
    titleZh: "SSL \u63E1\u624B\u5931\u8D25",
    titleEn: "SSL Handshake Failed",
    descZh: "\u5B89\u5168\u8FDE\u63A5\u5EFA\u7ACB\u5931\u8D25",
    descEn: "Secure connection setup failed",
    fixZh: "\u68C0\u67E5\u7CFB\u7EDF\u65F6\u95F4\u662F\u5426\u6B63\u786E\u3002\n\u66F4\u65B0 Java \u5230\u6700\u65B0\u7248\u672C\u3002",
    fixEn: "Check if your system time is correct.\nUpdate Java to the latest version."
  },
  {
    re: /Connection reset/i,
    category: "net",
    severity: "low",
    titleZh: "\u8FDE\u63A5\u88AB\u91CD\u7F6E",
    titleEn: "Connection Reset",
    descZh: "\u8FDE\u63A5\u88AB\u670D\u52A1\u5668\u7AEF\u4E3B\u52A8\u5173\u95ED",
    descEn: "Connection was closed by the server",
    fixZh: "\u670D\u52A1\u5668\u53EF\u80FD\u91CD\u542F\u6216\u4E3B\u52A8\u65AD\u5F00\u4E86\u8FDE\u63A5\uFF0C\u7A0D\u540E\u91CD\u8BD5\u3002",
    fixEn: "The server may have restarted or actively closed the connection. Retry later."
  },
  {
    re: /No route to host/i,
    category: "net",
    severity: "medium",
    titleZh: "\u65E0\u8DEF\u7531\u5230\u4E3B\u673A",
    titleEn: "No Route to Host",
    descZh: "\u7F51\u7EDC\u8DEF\u7531\u65E0\u6CD5\u5230\u8FBE\u76EE\u6807\u670D\u52A1\u5668",
    descEn: "Network route cannot reach the target server",
    fixZh: "\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\uFF0C\u786E\u4FDD\u80FD\u591F\u8BBF\u95EE\u76EE\u6807\u670D\u52A1\u5668\u3002\u68C0\u67E5\u9632\u706B\u5899\u8BBE\u7F6E\u3002",
    fixEn: "Check your network connection and ensure you can reach the target server. Check firewall settings."
  },
  // ==================== RENDER / GPU ====================
  {
    re: /(OpenGL|GLFW)\s.*error|GLFW_ERROR/i,
    category: "render",
    severity: "critical",
    titleZh: "OpenGL / GLFW \u9519\u8BEF",
    titleEn: "OpenGL / GLFW Error",
    descZh: "\u56FE\u5F62\u6E32\u67D3\u63A5\u53E3\u51FA\u9519",
    descEn: "Graphics rendering interface error",
    fixZh: "\u66F4\u65B0\u663E\u5361\u9A71\u52A8\u5230\u6700\u65B0\u7248\u672C\u3002\n\u5C1D\u8BD5\u5173\u95ED\u5149\u5F71\u3001OptiFine \u7B49\u56FE\u5F62\u589E\u5F3A\u6A21\u7EC4\u3002\n\u68C0\u67E5 Java \u7248\u672C\u662F\u5426\u517C\u5BB9\u3002",
    fixEn: "Update your graphics drivers to the latest version.\nTry disabling shaders, OptiFine, or other graphics enhancement mods.\nCheck Java version compatibility."
  },
  {
    re: /Pixel format not accelerated/i,
    category: "render",
    severity: "critical",
    titleZh: "\u50CF\u7D20\u683C\u5F0F\u672A\u52A0\u901F",
    titleEn: "Pixel Format Not Accelerated",
    descZh: "\u663E\u5361\u4E0D\u652F\u6301\u786C\u4EF6\u52A0\u901F\u6E32\u67D3",
    descEn: "Graphics card does not support hardware accelerated rendering",
    fixZh: "\u66F4\u65B0\u663E\u5361\u9A71\u52A8\u3002\n\u5982\u679C\u662F\u865A\u62DF\u673A\uFF0C\u8BF7\u542F\u7528 3D \u52A0\u901F\u3002\n\u5728 JVM \u53C2\u6570\u4E2D\u6DFB\u52A0 -Dsun.java2d.opengl=true\u3002",
    fixEn: "Update your graphics drivers.\nIf using a VM, enable 3D acceleration.\nAdd -Dsun.java2d.opengl=true to JVM arguments."
  },
  {
    re: /GLException|Couldn.*t create context|egl.*error/i,
    category: "render",
    severity: "critical",
    titleZh: "OpenGL \u4E0A\u4E0B\u6587\u521B\u5EFA\u5931\u8D25",
    titleEn: "OpenGL Context Creation Failed",
    descZh: "\u663E\u5361\u4E0D\u652F\u6301\u6240\u9700\u7684 OpenGL \u7248\u672C",
    descEn: "Graphics card does not support the required OpenGL version",
    fixZh: "\u66F4\u65B0\u663E\u5361\u9A71\u52A8\u3002\nMinecraft 1.17+ \u9700\u8981 OpenGL 3.2+\uFF0C\u68C0\u67E5\u663E\u5361\u662F\u5426\u652F\u6301\u3002",
    fixEn: "Update your graphics drivers.\nMinecraft 1.17+ requires OpenGL 3.2+, check if your GPU supports it."
  },
  {
    re: /Shader.*error|shadow.*error|Shader.*compile|glsl.*error/i,
    category: "render",
    severity: "high",
    titleZh: "\u7740\u8272\u5668\u9519\u8BEF",
    titleEn: "Shader Error",
    descZh: "\u5149\u5F71\u6216\u6750\u8D28\u5305\u7740\u8272\u5668\u7F16\u8BD1\u5931\u8D25",
    descEn: "Shader compilation failed for shaders or resource packs",
    fixZh: "\u66F4\u65B0\u5149\u5F71\u5305\u6216\u5C1D\u8BD5\u5176\u4ED6\u7248\u672C\u3002\n\u68C0\u67E5\u663E\u5361\u9A71\u52A8\u662F\u5426\u517C\u5BB9\u3002",
    fixEn: "Update your shader pack or try other versions.\nCheck GPU driver compatibility."
  },
  {
    re: /Invalid pixel format|Bad pixel format/i,
    category: "render",
    severity: "high",
    titleZh: "\u65E0\u6548\u50CF\u7D20\u683C\u5F0F",
    titleEn: "Invalid Pixel Format",
    descZh: "\u663E\u5361\u9A71\u52A8\u8FD4\u56DE\u4E86\u65E0\u6548\u7684\u50CF\u7D20\u683C\u5F0F",
    descEn: "Graphics driver returned an invalid pixel format",
    fixZh: "\u5B8C\u5168\u5378\u8F7D\u5E76\u91CD\u65B0\u5B89\u88C5\u663E\u5361\u9A71\u52A8\u3002\n\u5C1D\u8BD5\u4F7F\u7528\u53E6\u4E00\u53F0\u663E\u5361\uFF08\u5982\u6709\u96C6\u6210\u663E\u5361\uFF09\u3002",
    fixEn: "Completely uninstall and reinstall your graphics driver.\nTry using a different GPU (e.g. integrated graphics if available)."
  },
  // ==================== JVM ====================
  {
    re: /#\s*Internal Error/i,
    category: "jvm",
    severity: "critical",
    titleZh: "JVM \u5185\u90E8\u9519\u8BEF",
    titleEn: "JVM Internal Error",
    descZh: "Java \u865A\u62DF\u673A\u5185\u90E8\u9519\u8BEF\uFF08\u53EF\u80FD\u4E3A JVM Bug\uFF09",
    descEn: "Java Virtual Machine internal error (possibly a JVM bug)",
    fixZh: "\u5C1D\u8BD5\u66F4\u65B0 Java \u7248\u672C\u3002\n\u5982\u679C\u4F7F\u7528\u4E86\u81EA\u5B9A\u4E49 JVM \u53C2\u6570\uFF0C\u8BF7\u5148\u6062\u590D\u9ED8\u8BA4\u518D\u8BD5\u3002",
    fixEn: "Try updating Java version.\nIf using custom JVM arguments, restore defaults first."
  },
  {
    re: /#\s*Native Memory Allocation/i,
    category: "jvm",
    severity: "critical",
    titleZh: "\u672C\u5730\u5185\u5B58\u5206\u914D\u5931\u8D25",
    titleEn: "Native Memory Allocation Failed",
    descZh: "JVM \u5E95\u5C42\u5185\u5B58\u5206\u914D\u5931\u8D25",
    descEn: "JVM low-level memory allocation failed",
    fixZh: "\u7CFB\u7EDF\u53EF\u80FD\u5185\u5B58\u4E0D\u8DB3\uFF0C\u5173\u95ED\u5176\u4ED6\u7A0B\u5E8F\u540E\u91CD\u8BD5\u3002\n\u51CF\u5C11\u5206\u914D\u7ED9 Minecraft \u7684\u5185\u5B58\u91CF\u3002",
    fixEn: "System may be out of memory. Close other programs and retry.\nReduce the memory allocated to Minecraft."
  },
  {
    re: /StackOverflowError/i,
    category: "jvm",
    severity: "high",
    titleZh: "\u6808\u6EA2\u51FA",
    titleEn: "Stack Overflow",
    descZh: "\u7A0B\u5E8F\u8FDB\u5165\u65E0\u9650\u9012\u5F52\u8C03\u7528",
    descEn: "Program entered infinite recursive calls",
    fixZh: "\u901A\u5E38\u7531\u6A21\u7EC4 Bug \u5F15\u8D77\u3002\n\u5C1D\u8BD5\u79FB\u9664\u6700\u8FD1\u6DFB\u52A0\u7684\u6A21\u7EC4\uFF0C\u6216\u8005\u66F4\u65B0\u6A21\u7EC4\u5230\u6700\u65B0\u7248\u672C\u3002",
    fixEn: "Usually caused by a mod bug.\nTry removing recently added mods, or update mods to their latest versions."
  },
  {
    re: /java\.lang\.NullPointerException/i,
    category: "jvm",
    severity: "high",
    titleZh: "\u7A7A\u6307\u9488\u5F02\u5E38",
    titleEn: "Null Pointer Exception",
    descZh: "\u6E38\u620F\u4EE3\u7801\u5C1D\u8BD5\u8BBF\u95EE\u7A7A\u5BF9\u8C61",
    descEn: "Game code tried to access a null object",
    fixZh: "\u901A\u5E38\u6307\u793A\u6A21\u7EC4 Bug\u3002\n\u5C1D\u8BD5\u66F4\u65B0\u76F8\u5173\u6A21\u7EC4\u6216\u79FB\u9664\u6709\u95EE\u9898\u7684\u6A21\u7EC4\u3002",
    fixEn: "Usually indicates a mod bug.\nTry updating the relevant mods or remove the problematic mod."
  },
  {
    re: /java\.lang\.UnsupportedClassVersionError/i,
    category: "jvm",
    severity: "high",
    titleZh: "Java \u7248\u672C\u4E0D\u517C\u5BB9",
    titleEn: "Java Version Incompatible",
    descZh: "\u6A21\u7EC4/\u6E38\u620F\u9700\u8981\u4E0D\u540C\u7248\u672C\u7684 Java",
    descEn: "Mod/game requires a different Java version",
    fixZh: "\u6E38\u620F\u6216\u6A21\u7EC4\u9700\u8981\u66F4\u9AD8/\u66F4\u4F4E\u7684 Java \u7248\u672C\u3002\n\u5728\u542F\u52A8\u5668\u4E2D\u5207\u6362 Java \u7248\u672C\u3002",
    fixEn: "The game or mod requires a higher/lower Java version.\nSwitch Java version in the launcher settings."
  },
  {
    re: /java\.lang\.IllegalArgumentException/i,
    category: "jvm",
    severity: "medium",
    titleZh: "\u975E\u6CD5\u53C2\u6570",
    titleEn: "Illegal Argument",
    descZh: "\u4F20\u9012\u7ED9\u65B9\u6CD5\u7684\u53C2\u6570\u4E0D\u5408\u6CD5",
    descEn: "Invalid argument passed to a method",
    fixZh: "\u53EF\u80FD\u662F\u6A21\u7EC4\u914D\u7F6E\u9519\u8BEF\u6216\u6A21\u7EC4\u517C\u5BB9\u6027\u95EE\u9898\u3002",
    fixEn: "Possible mod configuration error or mod compatibility issue."
  },
  {
    re: /java\.lang\.ArrayIndexOutOfBoundsException/i,
    category: "jvm",
    severity: "medium",
    titleZh: "\u6570\u7EC4\u8D8A\u754C",
    titleEn: "Array Index Out of Bounds",
    descZh: "\u8BBF\u95EE\u4E86\u6570\u7EC4\u4E0D\u5B58\u5728\u7684\u7D22\u5F15",
    descEn: "Accessed an array index that doesn't exist",
    fixZh: "\u901A\u5E38\u7531\u6A21\u7EC4 Bug \u5F15\u8D77\uFF0C\u66F4\u65B0\u6216\u79FB\u9664\u6709\u95EE\u9898\u7684\u6A21\u7EC4\u3002",
    fixEn: "Usually caused by a mod bug. Update or remove the problematic mod."
  },
  {
    re: /java\.lang\.ClassCastException/i,
    category: "jvm",
    severity: "medium",
    titleZh: "\u7C7B\u578B\u8F6C\u6362\u5F02\u5E38",
    titleEn: "Class Cast Exception",
    descZh: "\u9519\u8BEF\u7684\u7C7B\u578B\u8F6C\u6362",
    descEn: "Incorrect type casting",
    fixZh: "\u6A21\u7EC4\u517C\u5BB9\u6027\u95EE\u9898\uFF0C\u5C1D\u8BD5\u66F4\u65B0\u6A21\u7EC4\u3002",
    fixEn: "Mod compatibility issue. Try updating the mod."
  },
  {
    re: /java\.util\.concurrent\.ExecutionException/i,
    category: "jvm",
    severity: "medium",
    titleZh: "\u5F02\u6B65\u6267\u884C\u5F02\u5E38",
    titleEn: "Async Execution Exception",
    descZh: "\u591A\u7EBF\u7A0B\u4EFB\u52A1\u6267\u884C\u51FA\u9519",
    descEn: "Multithreaded task execution error",
    fixZh: "\u67E5\u770B\u5F02\u5E38\u8BE6\u60C5\u83B7\u53D6\u66F4\u591A\u4FE1\u606F\uFF0C\u901A\u5E38\u662F\u6A21\u7EC4\u7EBF\u7A0B\u5B89\u5168\u95EE\u9898\u3002",
    fixEn: "Check the exception details for more info. Usually a mod thread-safety issue."
  },
  {
    re: /Failed to load|Couldn't load/i,
    category: "general",
    severity: "high",
    titleZh: "\u52A0\u8F7D\u5931\u8D25",
    titleEn: "Failed to Load",
    descZh: "\u6E38\u620F\u65E0\u6CD5\u52A0\u8F7D\u67D0\u4E2A\u5FC5\u8981\u8D44\u6E90",
    descEn: "Game could not load a required resource",
    fixZh: "\u68C0\u67E5\u6E38\u620F\u6587\u4EF6\u5B8C\u6574\u6027\uFF0C\u5C1D\u8BD5\u91CD\u65B0\u5B89\u88C5\u6E38\u620F\u5B9E\u4F8B\u3002",
    fixEn: "Check game file integrity. Try reinstalling the game instance."
  },
  // ==================== CRASH ====================
  {
    re: /\-\-\-\-\-\-+\s*$/im,
    category: "crash",
    severity: "high",
    titleZh: "\u5D29\u6E83\u62A5\u544A",
    titleEn: "Crash Report",
    descZh: "\u6E38\u620F\u53D1\u751F\u4E25\u91CD\u5D29\u6E83\u751F\u6210\u4E86\u5D29\u6E83\u62A5\u544A",
    descEn: "Game has crashed and generated a crash report",
    fixZh: "\u67E5\u770B\u5D29\u6E83\u62A5\u544A\u8BE6\u60C5\uFF0C\u901A\u5E38\u662F\u6A21\u7EC4\u51B2\u7A81\u6216\u517C\u5BB9\u6027\u95EE\u9898\u3002\n\u4E5F\u53EF\u4EE5\u641C\u7D22\u5D29\u6E83\u62A5\u544A\u4E2D\u7684\u5173\u952E\u9519\u8BEF\u4FE1\u606F\u3002",
    fixEn: "Check the crash report details. Usually a mod conflict or compatibility issue.\nAlso search for key error messages in the crash report."
  },
  // ==================== GENERAL / RUNTIME ====================
  {
    re: /net\.minecraft\.client\.mainThread|Ticking memory connection/i,
    category: "general",
    severity: "low",
    titleZh: "\u6E38\u620F\u7EBF\u7A0B\u5F02\u5E38",
    titleEn: "Game Thread Exception",
    descZh: "\u6E38\u620F\u4E3B\u7EBF\u7A0B\u6216\u7F51\u7EDC\u7EBF\u7A0B\u51FA\u9519",
    descEn: "Game main thread or network thread error",
    fixZh: "\u67E5\u770B\u5177\u4F53\u5F02\u5E38\u7C7B\u578B\uFF0C\u53EF\u80FD\u662F\u7F51\u7EDC\u95EE\u9898\u6216\u6A21\u7EC4\u95EE\u9898\u3002",
    fixEn: "Check the specific exception type. Could be a network or mod issue."
  },
  {
    re: /Exception in thread|Caused by:|\.at\s+net\.minecraft/i,
    category: "general",
    severity: "high",
    titleZh: "\u6E38\u620F\u5F02\u5E38",
    titleEn: "Game Exception",
    descZh: "\u6E38\u620F\u9047\u5230\u4E86\u672A\u5904\u7406\u7684\u5F02\u5E38",
    descEn: "Game encountered an unhandled exception",
    fixZh: "\u6839\u636E\u5F02\u5E38\u4FE1\u606F\u5B9A\u4F4D\u95EE\u9898\u3002\u67E5\u770B\u5806\u6808\u8DDF\u8E2A\u4E2D\u63D0\u53CA\u7684\u6A21\u7EC4\u540D\u79F0\u3002",
    fixEn: "Locate the issue based on the exception info. Check the stack trace for mentioned mod names."
  },
  {
    re: /Ticking (entity|block entity)/i,
    category: "general",
    severity: "high",
    titleZh: "\u5B9E\u4F53/\u65B9\u5757\u5B9E\u4F53\u5F02\u5E38",
    titleEn: "Entity / Block Entity Error",
    descZh: "\u6E38\u620F\u4E2D\u7684\u67D0\u4E2A\u5B9E\u4F53\u6216\u65B9\u5757\u5B9E\u4F53\u51FA\u9519",
    descEn: "An entity or block entity in the game encountered an error",
    fixZh: "\u901A\u5E38\u7531\u6A21\u7EC4\u6DFB\u52A0\u7684\u5B9E\u4F53\u6216\u65B9\u5757\u5F15\u8D77\u3002\n\u5C1D\u8BD5\u79FB\u9664\u76F8\u5173\u6A21\u7EC4\u6216\u4F7F\u7528 /kill @e [type=...] \u5220\u9664\u95EE\u9898\u5B9E\u4F53\u3002",
    fixEn: "Usually caused by entities or blocks added by mods.\nTry removing the relevant mod, or use commands to remove problematic entities."
  },
  {
    re: /World load error|Couldn't load level|Failed to load level/i,
    category: "general",
    severity: "high",
    titleZh: "\u4E16\u754C\u52A0\u8F7D\u5931\u8D25",
    titleEn: "World Load Failed",
    descZh: "\u65E0\u6CD5\u52A0\u8F7D\u6E38\u620F\u4E16\u754C",
    descEn: "Cannot load the game world",
    fixZh: "\u4E16\u754C\u6587\u4EF6\u53EF\u80FD\u635F\u574F\u3002\u5C1D\u8BD5\u6062\u590D\u5907\u4EFD\u6216\u4F7F\u7528\u672B\u5EA7\u7AEF\u6267\u884C\u3002\n\u5C1D\u8BD5\u79FB\u9664\u6700\u8FD1\u6DFB\u52A0\u7684\u6A21\u7EC4\u3002",
    fixEn: "World files may be corrupted. Try restoring a backup or using MCEdit.\nTry removing recently added mods."
  },
  {
    re: /Out of memory|java\.heap\.space/i,
    category: "memory",
    severity: "critical",
    titleZh: "\u5185\u5B58\u4E0D\u8DB3\uFF08\u5806\u7A7A\u95F4\uFF09",
    titleEn: "Out of Heap Space",
    descZh: "Java \u5806\u5185\u5B58\u5DF2\u7528\u5C3D",
    descEn: "Java heap space exhausted",
    fixZh: "\u589E\u5927\u5206\u914D\u7684\u5185\u5B58\u91CF\uFF0C\u6216\u51CF\u5C11\u6A21\u7EC4\u6570\u91CF\u3002\n\u68C0\u67E5\u662F\u5426\u6709\u5185\u5B58\u6CC4\u6F0F\u7684\u6A21\u7EC4\u3002",
    fixEn: "Increase allocated memory, or reduce the number of mods.\nCheck for memory-leaking mods."
  },
  {
    re: /exit code|process exited/i,
    category: "jvm",
    severity: "high",
    titleZh: "\u6E38\u620F\u8FDB\u7A0B\u9000\u51FA",
    titleEn: "Game Process Exited",
    descZh: "\u6E38\u620F\u8FDB\u7A0B\u5DF2\u7ED3\u675F\uFF0C\u9000\u51FA\u4EE3\u7801\u4F1A\u88AB\u8FDB\u4E00\u6B65\u89E3\u6790",
    descEn: "Game process ended; the exit code is parsed separately",
    fixZh: "\u7ED3\u5408\u65E5\u5FD7\u4E2D\u7684\u5176\u4ED6\u9519\u8BEF\u4FE1\u606F\u5B9A\u4F4D\u5177\u4F53\u539F\u56E0\u3002",
    fixEn: "Check other error messages in the log to identify the cause."
  }
];
var patterns_default = P;

// src/engine/simple-fixes.ts
var CATEGORY_SIMPLE = {
  memory: {
    zh: "1. \u5728\u5B9E\u4F8B\u8BBE\u7F6E\u91CC\u628A\u6700\u5927\u5185\u5B58\u8C03\u5230 4GB \u6216 6GB\uFF1B\n2. \u542F\u52A8\u524D\u5173\u6389\u6D4F\u89C8\u5668\u3001\u89C6\u9891\u548C\u5176\u4ED6\u6E38\u620F\uFF1B\n3. \u8FD8\u4E0D\u884C\u5C31\u5148\u628A\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\u79FB\u51FA mods \u6587\u4EF6\u5939\u3002",
    en: "1. Set max memory to 4GB or 6GB in the instance settings;\n2. Close browsers, videos and other games before launching;\n3. If it still fails, move recently added mods out of the mods folder."
  },
  mod: {
    zh: "1. \u5148\u5907\u4EFD\u5B58\u6863\uFF1B\n2. \u628A\u6700\u8FD1\u5B89\u88C5\u6216\u66F4\u65B0\u7684\u6A21\u7EC4\u79FB\u51FA mods \u6587\u4EF6\u5939\u518D\u542F\u52A8\uFF1B\n3. \u80FD\u8FDB\u6E38\u620F\u5C31\u4E00\u534A\u4E00\u534A\u5730\u653E\u56DE\u53BB\uFF0C\u627E\u51FA\u6709\u95EE\u9898\u7684\u6A21\u7EC4\u3002",
    en: "1. Back up your world first;\n2. Move recently installed or updated mods out of the mods folder and launch;\n3. If it works, add them back in halves to find the culprit."
  },
  net: {
    zh: "1. \u786E\u8BA4\u670D\u52A1\u5668\u5730\u5740\u6CA1\u5199\u9519\uFF1B\n2. \u6362\u7F51\u7EDC\u6216\u5F00\u5173\u52A0\u901F\u5668\u540E\u518D\u8BD5\uFF1B\n3. \u95EE\u4E00\u4E0B\u670D\u4E3B\u670D\u52A1\u5668\u662F\u5426\u5728\u7EBF\u3002",
    en: "1. Double-check the server address;\n2. Try another network or toggle your accelerator;\n3. Ask the owner whether the server is online."
  },
  render: {
    zh: "1. \u53BB\u663E\u5361\u5B98\u7F51\u66F4\u65B0\u9A71\u52A8\uFF1B\n2. \u5148\u5173\u6389\u5149\u5F71\u548C\u753B\u8D28\u6A21\u7EC4\uFF1B\n3. \u7B14\u8BB0\u672C\u786E\u8BA4\u7528\u7684\u662F\u72EC\u7ACB\u663E\u5361\u3002",
    en: "1. Update your GPU driver from NVIDIA/AMD/Intel;\n2. Disable shaders and graphics mods first;\n3. On laptops, make sure the dedicated GPU is used."
  },
  jvm: {
    zh: "1. \u5728\u542F\u52A8\u5668\u91CC\u6362\u4E00\u4E2A\u548C\u6E38\u620F\u7248\u672C\u5339\u914D\u7684 Java\uFF1B\n2. \u6062\u590D\u9ED8\u8BA4 JVM \u53C2\u6570\u540E\u91CD\u8BD5\uFF1B\n3. \u4E0D\u786E\u5B9A\u5C31\u91CD\u542F\u542F\u52A8\u5668\u518D\u8BD5\u4E00\u6B21\u3002",
    en: "1. Switch to a Java version that matches your game in the launcher;\n2. Reset JVM arguments to defaults and retry;\n3. If unsure, restart the launcher and try again."
  },
  crash: {
    zh: "1. \u5148\u5907\u4EFD\u5B58\u6863\uFF1B\n2. \u628A\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\u79FB\u51FA mods \u6587\u4EF6\u5939\u518D\u542F\u52A8\uFF1B\n3. \u8FD8\u4E0D\u884C\u5C31\u65B0\u5EFA\u4E00\u4E2A\u53EA\u88C5\u5FC5\u9700\u6A21\u7EC4\u7684\u5B9E\u4F8B\u5BF9\u6BD4\u3002",
    en: "1. Back up your world first;\n2. Move recently added mods out and launch;\n3. If it still fails, create a fresh instance with only essential mods."
  },
  general: {
    zh: "1. \u5148\u5907\u4EFD\u5B58\u6863\uFF1B\n2. \u628A\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\u79FB\u51FA mods \u6587\u4EF6\u5939\u518D\u542F\u52A8\uFF1B\n3. \u8FD8\u4E0D\u884C\u5C31\u628A\u65E5\u5FD7\u590D\u5236\u7ED9\u61C2\u884C\u7684\u670B\u53CB\u6216 AI \u770B\u770B\u3002",
    en: "1. Back up your world first;\n2. Move recently added mods out and launch;\n3. If it still fails, share the log with a friend or an AI assistant."
  }
};
var SIMPLE_FIXES = {
  "Out of Memory": {
    zh: "1. \u6253\u5F00\u542F\u52A8\u5668\u7684\u5B9E\u4F8B\u8BBE\u7F6E\uFF0C\u628A\u6700\u5927\u5185\u5B58\u8C03\u5230 4GB \u6216 6GB\uFF1B\n2. \u542F\u52A8\u524D\u5173\u6389\u6D4F\u89C8\u5668\u3001\u89C6\u9891\u3001\u5176\u4ED6\u6E38\u620F\u7B49\u5360\u5185\u5B58\u7684\u7A0B\u5E8F\uFF1B\n3. \u8FD8\u4E0D\u884C\u5C31\u628A\u6700\u8FD1\u5B89\u88C5\u7684\u6A21\u7EC4\u5148\u79FB\u51FA mods \u6587\u4EF6\u5939\u3002",
    en: "1. Set max memory to 4GB or 6GB in the instance settings;\n2. Close browsers, videos and other games before launching;\n3. If it still crashes, move recently added mods out of the mods folder."
  },
  "Memory Allocation Failed": {
    zh: "1. \u5185\u5B58\u4E0D\u8981\u4E00\u6B21\u8C03\u592A\u5927\uFF0C\u5148\u8BD5 2GB\u20134GB\uFF1B\n2. \u5173\u6389\u540E\u53F0\u7A0B\u5E8F\u540E\u91CD\u8BD5\uFF1B\n3. \u5982\u679C\u7528\u7684\u662F 32 \u4F4D Java\uFF0C\u6362\u6210 64 \u4F4D Java\u3002",
    en: "1. Don't allocate too much at once; try 2\u20134GB;\n2. Close background apps and retry;\n3. If you use 32-bit Java, switch to 64-bit Java."
  },
  "PermGen / Metaspace Exhausted": {
    zh: "1. \u5728\u542F\u52A8\u5668\u91CC\u6362\u7528\u6E38\u620F\u5BF9\u5E94\u7684\u65B0 Java\uFF081.17+ \u7528 Java 17\uFF0C1.20.5+ \u7528 Java 21\uFF09\uFF1B\n2. \u4E0D\u719F\u6089 JVM \u53C2\u6570\u7684\u8BDD\uFF0C\u5148\u6062\u590D\u9ED8\u8BA4\u53C2\u6570\u3002",
    en: "1. Switch to a modern Java for your game version (Java 17 for 1.17+, Java 21 for 1.20.5+);\n2. If you don't know JVM flags, reset them to defaults."
  },
  "GC Overhead Limit Exceeded": {
    zh: "1. \u628A\u6700\u5927\u5185\u5B58\u8C03\u5927\u4E00\u4E9B\uFF084GB\u20136GB\uFF09\uFF1B\n2. \u542F\u52A8\u524D\u5173\u6389\u5360\u5185\u5B58\u7684\u7A0B\u5E8F\uFF1B\n3. \u5220\u6389\u4E0D\u7528\u7684\u6A21\u7EC4\u3002",
    en: "1. Raise max memory (4\u20136GB);\n2. Close memory-hungry apps before launching;\n3. Remove mods you don't need."
  },
  "Out of Heap Space": {
    zh: "1. \u628A\u6700\u5927\u5185\u5B58\u8C03\u5927\u4E00\u4E9B\uFF1B\n2. \u542F\u52A8\u524D\u5173\u6389\u6D4F\u89C8\u5668\u548C\u89C6\u9891\uFF1B\n3. \u6A21\u7EC4\u592A\u591A\u5C31\u5220\u6389\u4E00\u4E9B\u4E0D\u7528\u7684\u3002",
    en: "1. Raise max memory;\n2. Close browsers and videos before launching;\n3. Remove some mods you don't use."
  },
  "Class Definition Missing": {
    zh: "1. \u6253\u5F00\u62A5\u9519\u91CC\u63D0\u5230\u7684\u6A21\u7EC4\u9875\u9762\uFF0C\u6309\u201C\u5FC5\u9700\u4F9D\u8D56\u201D\u628A\u7F3A\u5C11\u7684\u6A21\u7EC4\u88C5\u4E0A\uFF1B\n2. \u6216\u8005\u628A\u6700\u8FD1\u66F4\u65B0\u7684\u6A21\u7EC4\u6362\u56DE\u65E7\u7248\u672C\u8BD5\u8BD5\u3002",
    en: "1. Open the mod page mentioned in the error and install its required dependencies;\n2. Or roll back the recently updated mod to its previous version."
  },
  "Class Not Found": {
    zh: "1. \u68C0\u67E5\u6A21\u7EC4\u662F\u4E0D\u662F\u4E0B\u9519\u4E86\u6E38\u620F\u7248\u672C\u6216\u52A0\u8F7D\u5668\uFF08Fabric/Forge/NeoForge\uFF09\uFF1B\n2. \u628A\u6700\u8FD1\u65B0\u52A0\u7684\u6A21\u7EC4\u5148\u79FB\u51FA mods \u518D\u542F\u52A8\u3002",
    en: "1. Check the mod matches your game version and loader (Fabric/Forge/NeoForge);\n2. Move recently added mods out and retry."
  },
  "Mixin Injection Failed": {
    zh: "1. \u628A\u6700\u8FD1\u5B89\u88C5\u7684\u6A21\u7EC4\u79FB\u51FA mods\uFF0C\u80FD\u542F\u52A8\u5C31\u8BF4\u660E\u662F\u5B83\u4EEC\u4E4B\u4E00\uFF1B\n2. \u518D\u4E00\u534A\u4E00\u534A\u5730\u653E\u56DE\u53BB\uFF0C\u627E\u51FA\u51B2\u7A81\u7684\u6A21\u7EC4\uFF1B\n3. OptiFine \u548C\u90E8\u5206\u4F18\u5316\u6A21\u7EC4\u5BB9\u6613\u51B2\u7A81\uFF0C\u5148\u522B\u4E00\u8D77\u88C5\u3002",
    en: "1. Remove recently added mods; if it launches, one of them is the cause;\n2. Add them back in halves to find the conflict;\n3. OptiFine often conflicts with other optimization mods \u2014 don't install both."
  },
  "Mod Dependency Resolution Failed": {
    zh: "1. \u542F\u52A8\u5668\u6216\u6A21\u7EC4\u9875\u9762\u901A\u5E38\u4F1A\u63D0\u793A\u7F3A\u54EA\u4E2A\u4F9D\u8D56\uFF0C\u628A\u7F3A\u7684\u88C5\u9F50\uFF1B\n2. \u4E0D\u60F3\u6298\u817E\u4F9D\u8D56\uFF0C\u5C31\u628A\u8981\u6C42\u4F9D\u8D56\u7684\u90A3\u4E2A\u6A21\u7EC4\u5220\u6389\u3002",
    en: "1. The launcher or mod page usually names the missing dependency \u2014 install it;\n2. If you don't want to chase dependencies, remove the mod that requires it."
  },
  "Missing Mods": {
    zh: "1. \u8FD9\u662F\u5B58\u6863\u7528\u8FC7\u7684\u6A21\u7EC4\u4E0D\u89C1\u4E86\uFF1A\u628A\u7F3A\u5931\u7684\u6A21\u7EC4\u88C5\u56DE\u6765\uFF1B\n2. \u5982\u679C\u4E0D\u60F3\u88C5\uFF0C\u6362\u56DE\u4E4B\u524D\u7684\u5B58\u6863\u5907\u4EFD\u518D\u8FDB\u3002",
    en: "1. The world needs mods that are no longer installed \u2014 reinstall them;\n2. Or restore an older world backup."
  },
  "Duplicate Mods": {
    zh: "1. \u6253\u5F00 mods \u6587\u4EF6\u5939\uFF0C\u627E\u540C\u4E00\u4E2A\u6A21\u7EC4\u7684\u4E24\u4E2A\u6587\u4EF6\uFF1B\n2. \u53EA\u4FDD\u7559\u4E00\u4E2A\uFF08\u4E00\u822C\u7559\u65B0\u7248\u672C\uFF09\uFF0C\u628A\u53E6\u4E00\u4E2A\u5220\u6389\u3002",
    en: "1. Open the mods folder and look for two files of the same mod;\n2. Keep only one (usually the newer version) and delete the other."
  },
  "Forge Loading Info": {
    zh: "1. \u8FD9\u901A\u5E38\u53EA\u662F\u52A0\u8F7D\u4FE1\u606F\uFF0C\u4E0D\u4E00\u5B9A\u662F\u9519\u8BEF\uFF1B\n2. \u5982\u679C\u6E38\u620F\u8FDB\u4E0D\u53BB\uFF0C\u5F80\u4E0B\u770B\u771F\u6B63\u6807\u7740 ERROR \u6216 Caused by \u7684\u90A3\u51E0\u884C\u3002",
    en: "1. This is usually loading info, not the error itself;\n2. If the game won't start, look further down for lines marked ERROR or Caused by."
  },
  "Fabric Loading Info": {
    zh: "1. \u8FD9\u901A\u5E38\u53EA\u662F\u52A0\u8F7D\u4FE1\u606F\uFF0C\u4E0D\u4E00\u5B9A\u662F\u9519\u8BEF\uFF1B\n2. \u5982\u679C\u6E38\u620F\u8FDB\u4E0D\u53BB\uFF0C\u5F80\u4E0B\u770B\u771F\u6B63\u6807\u7740 ERROR \u6216 Caused by \u7684\u90A3\u51E0\u884C\u3002",
    en: "1. This is usually loading info, not the error itself;\n2. If the game won't start, look further down for lines marked ERROR or Caused by."
  },
  "Mod File Not Found": {
    zh: "1. \u90A3\u4E2A\u6A21\u7EC4\u7684 .jar \u53EF\u80FD\u6CA1\u4E0B\u8F7D\u5B8C\u6574\u6216\u5DF2\u635F\u574F\uFF1B\n2. \u5220\u6389\u5B83\uFF0C\u91CD\u65B0\u4ECE\u6A21\u7EC4\u9875\u9762\u4E0B\u8F7D\uFF1B\n3. \u786E\u8BA4\u6587\u4EF6\u540D\u6CA1\u6709\u88AB\u6740\u6BD2\u8F6F\u4EF6\u6539\u6389\u6216\u9694\u79BB\u3002",
    en: "1. The mod .jar may be incomplete or corrupted;\n2. Delete it and download it again;\n3. Check your antivirus didn't quarantine or rename it."
  },
  "Incompatible Mod": {
    zh: "1. \u6A21\u7EC4\u548C\u6E38\u620F\u7248\u672C\u6216\u52A0\u8F7D\u5668\u5BF9\u4E0D\u4E0A\uFF1A\u56DE\u6A21\u7EC4\u9875\u9762\u4E0B\u8F7D\u5BF9\u5E94\u7248\u672C\uFF1B\n2. \u627E\u4E0D\u5230\u5BF9\u5E94\u7248\u672C\u5C31\u5220\u6389\u8FD9\u4E2A\u6A21\u7EC4\u3002",
    en: "1. The mod doesn't match your game version or loader \u2014 download the matching file;\n2. If there is no matching version, remove the mod."
  },
  "Connection Refused": {
    zh: "1. \u786E\u8BA4\u670D\u52A1\u5668\u5730\u5740\u548C\u7AEF\u53E3\u6CA1\u5199\u9519\uFF1B\n2. \u95EE\u4E00\u4E0B\u670D\u4E3B\u670D\u52A1\u5668\u662F\u4E0D\u662F\u5F00\u7740\uFF1B\n3. \u81EA\u5DF1\u5F00\u670D\u7684\u8BDD\uFF0C\u68C0\u67E5\u670D\u52A1\u7AEF\u662F\u5426\u5DF2\u542F\u52A8\u5B8C\u6210\u3002",
    en: "1. Double-check the server address and port;\n2. Ask the owner whether it's online;\n3. If you host it, make sure the server finished starting."
  },
  "Connection Timeout": {
    zh: "1. \u6362\u7F51\u7EDC\u6216\u5F00\u5173\u52A0\u901F\u5668\u518D\u8BD5\uFF1B\n2. \u670D\u52A1\u5668\u53EF\u80FD\u4EBA\u6EE1\u6216\u7EF4\u62A4\uFF0C\u8FC7\u4E00\u4F1A\u513F\u518D\u8FDB\uFF1B\n3. \u786E\u8BA4\u9632\u706B\u5899\u6CA1\u6709\u62E6 Java\u3002",
    en: "1. Try another network or toggle your accelerator/VPN;\n2. The server may be full or under maintenance \u2014 retry later;\n3. Make sure your firewall isn't blocking Java."
  },
  "DNS Resolution Failed": {
    zh: "1. \u68C0\u67E5\u670D\u52A1\u5668\u5730\u5740\u6709\u6CA1\u6709\u62FC\u9519\uFF1B\n2. \u6362\u7F51\u7EDC\uFF0C\u6216\u628A DNS \u6539\u6210 223.5.5.5 / 8.8.8.8 \u518D\u8BD5\u3002",
    en: "1. Check the server address for typos;\n2. Try another network or set DNS to 223.5.5.5 / 8.8.8.8."
  },
  "SSL Handshake Failed": {
    zh: "1. \u5173\u6389\u4EE3\u7406\u3001VPN\u3001\u52A0\u901F\u5668\u518D\u8BD5\uFF1B\n2. \u6362\u624B\u673A\u70ED\u70B9\u6216\u5176\u4ED6\u7F51\u7EDC\uFF1B\n3. \u786E\u8BA4\u7535\u8111\u7CFB\u7EDF\u65F6\u95F4\u662F\u6B63\u786E\u7684\u3002",
    en: "1. Turn off proxies, VPNs and accelerators and retry;\n2. Try a mobile hotspot or another network;\n3. Make sure your system clock is correct."
  },
  "Connection Reset": {
    zh: "1. \u76F4\u63A5\u91CD\u8BD5\u4E00\u6B21\uFF1B\n2. \u5173\u6389\u52A0\u901F\u5668\u6216\u4EE3\u7406\uFF1B\n3. \u95EE\u670D\u4E3B\u662F\u4E0D\u662F\u88AB\u670D\u52A1\u5668\u8E22\u4E86\u6216\u91CD\u542F\u4E86\u3002",
    en: "1. Simply retry once;\n2. Disable accelerator or proxy;\n3. Ask the owner if the server kicked you or restarted."
  },
  "No Route to Host": {
    zh: "1. \u68C0\u67E5\u7F51\u7EDC\u662F\u5426\u6B63\u5E38\uFF08\u80FD\u6253\u5F00\u7F51\u9875\u5417\uFF09\uFF1B\n2. \u6362\u7F51\u7EDC\u518D\u8BD5\uFF1B\n3. \u786E\u8BA4\u670D\u52A1\u5668\u5730\u5740\u6216 IP \u6CA1\u53D8\u3002",
    en: "1. Check your internet connection;\n2. Try another network;\n3. Confirm the server address/IP hasn't changed."
  },
  "OpenGL / GLFW Error": {
    zh: "1. \u53BB\u663E\u5361\u5B98\u7F51\u66F4\u65B0\u9A71\u52A8\uFF08NVIDIA/AMD/Intel\uFF09\uFF1B\n2. \u5173\u6389\u5149\u5F71\u548C\u753B\u8D28\u6A21\u7EC4\uFF1B\n3. \u7B14\u8BB0\u672C\u786E\u8BA4\u7528\u7684\u662F\u72EC\u7ACB\u663E\u5361\uFF1B\n4. \u8FD8\u4E0D\u884C\u5728\u542F\u52A8\u5668\u91CC\u6362\u4E00\u4E2A\u6E32\u67D3\u5668\u3002",
    en: "1. Update your GPU driver from NVIDIA/AMD/Intel;\n2. Disable shaders and graphics mods;\n3. On laptops, make sure the dedicated GPU is used;\n4. If it still fails, switch the renderer in the launcher."
  },
  "Pixel Format Not Accelerated": {
    zh: "1. \u663E\u5361\u9A71\u52A8\u592A\u65E7\u6216\u6CA1\u88C5\u597D\uFF0C\u53BB\u5B98\u7F51\u66F4\u65B0\uFF1B\n2. \u865A\u62DF\u673A\u6216\u8FDC\u7A0B\u684C\u9762\u91CC\u9700\u8981\u5F00\u542F 3D \u52A0\u901F\uFF0C\u6216\u8005\u6362\u672C\u673A\u73A9\u3002",
    en: "1. Update your GPU driver \u2014 it may be missing or outdated;\n2. In a VM or remote desktop, enable 3D acceleration or play on the host machine."
  },
  "OpenGL Context Creation Failed": {
    zh: "1. \u66F4\u65B0\u663E\u5361\u9A71\u52A8\uFF1B\n2. \u5173\u6389\u5149\u5F71\u548C\u4F18\u5316\u6A21\u7EC4\uFF1B\n3. \u8FDC\u7A0B\u684C\u9762\u3001\u865A\u62DF\u673A\u3001\u8001\u663E\u5361\u53EF\u80FD\u4E0D\u652F\u6301\uFF0C\u6362\u672C\u673A\u6216\u964D\u4F4E\u6E38\u620F\u7248\u672C\u8BD5\u8BD5\u3002",
    en: "1. Update your GPU driver;\n2. Disable shaders and optimization mods;\n3. Remote desktop, VMs and old GPUs may not support it \u2014 try locally or an older game version."
  },
  "Shader Error": {
    zh: "1. \u8FD9\u4E2A\u5149\u5F71\u5305\u548C\u5F53\u524D\u6E38\u620F\u7248\u672C\u4E0D\u517C\u5BB9\uFF1B\n2. \u6362\u4E00\u4E2A\u5149\u5F71\u5305\uFF0C\u6216\u5148\u5173\u6389\u5149\u5F71\u8FDB\u6E38\u620F\u3002",
    en: "1. The shader pack doesn't match your game version;\n2. Try another shader pack, or disable shaders first."
  },
  "Invalid Pixel Format": {
    zh: "1. \u66F4\u65B0\u663E\u5361\u9A71\u52A8\uFF1B\n2. \u628A\u5168\u5C4F\u6539\u6210\u7A97\u53E3\u6A21\u5F0F\uFF1B\n3. \u7B14\u8BB0\u672C\u5207\u5230\u72EC\u7ACB\u663E\u5361\u518D\u542F\u52A8\u3002",
    en: "1. Update your GPU driver;\n2. Switch from fullscreen to windowed mode;\n3. On laptops, force the dedicated GPU."
  },
  "JVM Internal Error": {
    zh: "1. \u5728\u542F\u52A8\u5668\u91CC\u6362\u4E00\u4E2A\u548C\u6E38\u620F\u5BF9\u5E94\u7684 Java\uFF1B\n2. \u91CD\u88C5 Java \u540E\u518D\u8BD5\uFF1B\n3. \u4E0D\u786E\u5B9A\u5C31\u628A\u65E5\u5FD7\u672B\u5C3E\u51E0\u884C\u53D1\u7ED9\u670B\u53CB\u6216 AI\u3002",
    en: "1. Switch to another Java version for your game in the launcher;\n2. Reinstall Java and retry;\n3. If unsure, share the last lines of the log with a friend or AI."
  },
  "Native Memory Allocation Failed": {
    zh: "1. \u5173\u6389\u6D4F\u89C8\u5668\u3001\u89C6\u9891\u3001\u5176\u4ED6\u6E38\u620F\u7B49\u5360\u5185\u5B58\u7684\u7A0B\u5E8F\uFF1B\n2. \u628A\u5206\u914D\u7684\u5185\u5B58\u8C03\u5C0F\u4E00\u70B9\u518D\u8BD5\uFF1B\n3. \u6A21\u7EC4\u592A\u591A\u5C31\u5220\u6389\u4E00\u4E9B\u3002",
    en: "1. Close browsers, videos and other games;\n2. Lower the allocated memory a bit;\n3. Remove some mods if you have many."
  },
  "Stack Overflow": {
    zh: "1. \u901A\u5E38\u662F\u67D0\u4E2A\u6A21\u7EC4\u81EA\u5DF1\u8C03\u7528\u81EA\u5DF1\u6B7B\u5FAA\u73AF\uFF1B\n2. \u5220\u6389\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\u5148\u8BD5\uFF1B\n3. \u81EA\u5DF1\u5199\u6A21\u7EC4\u6216\u6570\u636E\u5305\u7684\u8BDD\uFF0C\u68C0\u67E5\u9012\u5F52\u8C03\u7528\u3002",
    en: "1. Usually a mod is recursing infinitely;\n2. Remove recently added mods first;\n3. If you wrote the mod or datapack, check recursive calls."
  },
  "Null Pointer Exception": {
    zh: "1. \u4E00\u822C\u662F\u6A21\u7EC4 bug\uFF1A\u5148\u628A\u62A5\u9519\u91CC\u63D0\u5230\u7684\u6A21\u7EC4\u66F4\u65B0\u5230\u6700\u65B0\uFF1B\n2. \u4E0D\u884C\u5C31\u5220\u6389\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\uFF1B\n3. \u8BB0\u5F97\u5148\u5907\u4EFD\u5B58\u6863\u3002",
    en: "1. Usually a mod bug \u2014 update the mods named in the stack trace;\n2. If it persists, remove recently added mods;\n3. Back up your world first."
  },
  "Java Version Incompatible": {
    zh: "1. 1.16.5 \u7528 Java 8\uFF0C1.17\u20131.20.4 \u7528 Java 17\uFF0C1.20.5+ \u7528 Java 21\uFF1B\n2. \u5728\u542F\u52A8\u5668\u7684\u5B9E\u4F8B\u8BBE\u7F6E\u91CC\u5207\u6362 Java\uFF1B\n3. \u4E0D\u8981\u624B\u52A8\u6539 JVM \u53C2\u6570\u91CC\u7684\u7248\u672C\u53F7\u3002",
    en: "1. Use Java 8 for 1.16.5, Java 17 for 1.17\u20131.20.4, Java 21 for 1.20.5+;\n2. Switch Java in the instance settings;\n3. Don't hand-edit Java version numbers in JVM flags."
  },
  "Illegal Argument": {
    zh: "1. \u6700\u8FD1\u6539\u8FC7\u6A21\u7EC4\u914D\u7F6E\u7684\u8BDD\uFF0C\u5148\u6062\u590D\u9ED8\u8BA4\uFF1B\n2. \u628A\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\u79FB\u51FA mods \u518D\u8BD5\u3002",
    en: "1. If you changed mod configs recently, reset them to defaults;\n2. Move recently added mods out and retry."
  },
  "Array Index Out of Bounds": {
    zh: "1. \u4E00\u822C\u662F\u6A21\u7EC4 bug\uFF1A\u66F4\u65B0\u6216\u5220\u6389\u62A5\u9519\u91CC\u63D0\u5230\u7684\u6A21\u7EC4\uFF1B\n2. \u8FD8\u4E0D\u884C\u5C31\u65B0\u5EFA\u4E00\u4E2A\u5B9E\u4F8B\uFF0C\u53EA\u88C5\u5FC5\u987B\u7684\u6A21\u7EC4\u8BD5\u8BD5\u3002",
    en: "1. Usually a mod bug \u2014 update or remove the mod named in the log;\n2. If needed, create a fresh instance with only essential mods."
  },
  "Class Cast Exception": {
    zh: "1. \u6A21\u7EC4\u7248\u672C\u4E0D\u517C\u5BB9\uFF1A\u66F4\u65B0\u5230\u548C\u6E38\u620F\u4E00\u81F4\u7684\u7248\u672C\uFF1B\n2. \u5148\u628A\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\u79FB\u51FA mods \u518D\u8BD5\u3002",
    en: "1. Mod versions are mismatched \u2014 update them for your game version;\n2. Move recently added mods out first."
  },
  "Async Execution Exception": {
    zh: "1. \u770B\u540E\u9762 Caused by \u91CC\u63D0\u5230\u7684\u6A21\u7EC4\u540D\uFF1B\n2. \u628A\u90A3\u4E2A\u6A21\u7EC4\u66F4\u65B0\u6216\u5220\u6389\uFF1B\n3. \u4E0D\u786E\u5B9A\u5C31\u5148\u628A\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\u79FB\u51FA\u53BB\u3002",
    en: "1. Look at the Caused by lines for a mod name;\n2. Update or remove that mod;\n3. If unsure, remove recent mods."
  },
  "Failed to Load": {
    zh: "1. \u5728\u542F\u52A8\u5668\u91CC\u9A8C\u8BC1\u6216\u4FEE\u590D\u6E38\u620F\u6587\u4EF6\uFF1B\n2. \u8FD8\u4E0D\u884C\u5C31\u91CD\u65B0\u5B89\u88C5\u8FD9\u4E2A\u5B9E\u4F8B\uFF08\u5B58\u6863\u5148\u5907\u4EFD\uFF09\u3002",
    en: "1. Verify or repair the game files in the launcher;\n2. If it still fails, reinstall the instance (back up saves first)."
  },
  "Crash Report": {
    zh: "1. \u5148\u770B\u5D29\u6E83\u62A5\u544A\u91CC\u7684 Description \u548C Suspected Mods\uFF1B\n2. \u628A\u7591\u4F3C\u6A21\u7EC4\u79FB\u51FA mods \u518D\u542F\u52A8\uFF1B\n3. \u80FD\u8FDB\u6E38\u620F\u5C31\u9010\u4E2A\u653E\u56DE\uFF0C\u627E\u51FA\u95EE\u9898\u6A21\u7EC4\u3002",
    en: "1. Check Description and Suspected Mods in the crash report;\n2. Move those mods out and launch;\n3. If it works, add them back one by one to find the culprit."
  },
  "Game Thread Exception": {
    zh: "1. \u6309\u4E0A\u9762\u7684\u5177\u4F53\u5F02\u5E38\u5904\u7406\uFF1B\n2. \u4E0D\u786E\u5B9A\u5C31\u5220\u6389\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\uFF1B\n3. \u5B58\u6863\u5148\u5907\u4EFD\u3002",
    en: "1. Follow the specific exception above;\n2. If unsure, remove recently added mods;\n3. Back up your world first."
  },
  "Game Exception": {
    zh: "1. \u770B\u62A5\u9519\u91CC\u63D0\u5230\u7684\u6A21\u7EC4\u540D\uFF0C\u66F4\u65B0\u6216\u5220\u6389\u5B83\uFF1B\n2. \u5148\u628A\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\u79FB\u51FA mods \u8BD5\u4E00\u6B21\u3002",
    en: "1. Find the mod name in the error and update or remove it;\n2. Move recent mods out and try again."
  },
  "Entity / Block Entity Error": {
    zh: "1. \u67D0\u4E2A\u5B9E\u4F53\u6216\u65B9\u5757\u51FA\u4E86\u95EE\u9898\uFF1A\u6309\u63D0\u793A\u79FB\u9664\u76F8\u5173\u6A21\u7EC4\uFF1B\n2. \u5982\u679C\u8FDB\u4E0D\u53BB\u4E16\u754C\uFF0C\u5148\u79FB\u9664\u6A21\u7EC4\u518D\u8FDB\uFF0C\u8FDB\u53BB\u540E\u6E05\u7406\u95EE\u9898\u5B9E\u4F53\u3002",
    en: "1. An entity or block is broken \u2014 remove the related mod;\n2. If the world won't load, remove the mod first, then clean up the entity."
  },
  "World Load Failed": {
    zh: "1. \u5148\u5907\u4EFD\u5B58\u6863\uFF1B\n2. \u7528\u542F\u52A8\u5668\u91CC\u7684\u5B58\u6863\u5907\u4EFD\u6062\u590D\uFF1B\n3. \u8FD8\u4E0D\u884C\u5C31\u628A\u6700\u8FD1\u52A0\u7684\u6A21\u7EC4\u79FB\u51FA mods \u518D\u8FDB\u3002",
    en: "1. Back up the world first;\n2. Restore from a launcher backup;\n3. If it still fails, remove recently added mods."
  },
  "Game Process Exited": {
    zh: "1. \u5148\u770B\u4E0A\u9762\u201C\u4E25\u91CD\u201D\u7684\u95EE\u9898\uFF0C\u6309\u5BF9\u5E94\u5EFA\u8BAE\u5904\u7406\uFF1B\n2. \u518D\u770B\u65E5\u5FD7\u6700\u540E 20 \u884C\u6709\u6CA1\u6709 Exception\uFF1B\n3. \u4E0D\u61C2\u5C31\u628A\u8BCA\u65AD\u62A5\u544A\u590D\u5236\u7ED9 DeepSeek \u95EE\u3002",
    en: "1. Handle the high-severity issues above first;\n2. Check the last 20 lines for an Exception;\n3. If unsure, copy the report and ask DeepSeek."
  },
  "JVM Abnormal Exit": {
    zh: "1. \u6362\u4E00\u4E2A Java \u7248\u672C\u6216\u91CD\u88C5 Java\uFF1B\n2. \u4E0D\u786E\u5B9A\u5C31\u628A\u65E5\u5FD7\u672B\u5C3E\u51E0\u884C\u53D1\u7ED9\u670B\u53CB\u6216 AI\u3002",
    en: "1. Switch to another Java version or reinstall Java;\n2. If unsure, share the last lines of the log with a friend or AI."
  },
  "Unknown Error Exit": {
    zh: "1. \u770B\u65E5\u5FD7\u91CC\u6700\u540E\u7684 Exception \u548C Error\uFF1B\n2. \u4E0D\u61C2\u5C31\u590D\u5236\u8BCA\u65AD\u62A5\u544A\u53BB\u95EE DeepSeek\u3002",
    en: "1. Check the last Exception and Error lines in the log;\n2. If unsure, copy the report and ask DeepSeek."
  },
  "Normal Exit": {
    zh: "\u6E38\u620F\u662F\u6B63\u5E38\u9000\u51FA\u7684\uFF0C\u4E0D\u9700\u8981\u5904\u7406\u3002",
    en: "The game exited normally; nothing to fix."
  }
};

// src/engine/analyzer.ts
var MAX_ANALYZE_CHARS = 16 * 1024 * 1024;
var EXIT_CODES = {
  "-1": {
    titleZh: "JVM \u5F02\u5E38\u9000\u51FA",
    titleEn: "JVM Abnormal Exit",
    descZh: "Java \u865A\u62DF\u673A\u81EA\u8EAB\u53D1\u751F\u9519\u8BEF",
    descEn: "Java Virtual Machine itself encountered an error",
    fixZh: "\u67E5\u770B\u65E5\u5FD7\u4E2D\u4E0A\u65B9\u7684 # Internal Error \u6216\u81F4\u547D\u9519\u8BEF\u4FE1\u606F\u3002\n\u5C1D\u8BD5\u5347\u7EA7 Java \u7248\u672C\u3002",
    fixEn: "Check for # Internal Error or fatal error messages above.\nTry upgrading Java version."
  },
  "0": {
    titleZh: "\u6B63\u5E38\u9000\u51FA",
    titleEn: "Normal Exit",
    descZh: "\u6E38\u620F\u6B63\u5E38\u5173\u95ED",
    descEn: "Game closed normally",
    fixZh: "\u65E0\u95EE\u9898",
    fixEn: "No issues detected."
  },
  "1": {
    titleZh: "\u672A\u77E5\u9519\u8BEF\u9000\u51FA",
    titleEn: "Unknown Error Exit",
    descZh: "\u6E38\u620F\u56E0\u9519\u8BEF\u9000\u51FA",
    descEn: "Game exited due to an error",
    fixZh: "\u67E5\u770B\u65E5\u5FD7\u4E2D\u7684 Exception \u548C Error \u4FE1\u606F\u5B9A\u4F4D\u5177\u4F53\u539F\u56E0\u3002",
    fixEn: "Check the Exception and Error messages in the log to find the specific cause."
  }
};
function parseCrashSummary(text) {
  if (!/Minecraft Crash Report/i.test(text)) return void 0;
  const description = /^\s*Description:\s*(.+?)\s*$/m.exec(text)?.[1] ?? "";
  const exception = /^\s*((?:[a-zA-Z_$][\w$]*\.)+[a-zA-Z_$][\w$]*(?:Exception|Error|Throwable)[\w$]*(?::\s*.*)?)\s*$/m.exec(text)?.[1] ?? "";
  const causedBy = [];
  const causedRe = /^\s*Caused by:\s*(.+?)\s*$/gm;
  let m;
  while ((m = causedRe.exec(text)) !== null && causedBy.length < 3) {
    causedBy.push(m[1]);
  }
  let suspectedMods = [];
  const modsLine = /^\s*Suspected Mods?:\s*(.+?)\s*$/im.exec(text)?.[1];
  if (modsLine && !/^(none|unknown)$/i.test(modsLine)) {
    suspectedMods = modsLine.split(",").map((s) => s.trim()).filter(Boolean);
  }
  if (!description && !exception && suspectedMods.length === 0) return void 0;
  return { description, exception, causedBy, suspectedMods };
}
function countNewlines(text) {
  let n = 0;
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) === 10) n++;
  }
  return n;
}
function prepareText(text) {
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
    truncated: true
  };
}
function simpleFor(titleEn, category) {
  return SIMPLE_FIXES[titleEn] || CATEGORY_SIMPLE[category] || CATEGORY_SIMPLE.general;
}
function buildIssue(p, line, lineNum) {
  let lineText = line.trim();
  if (lineText.length > 300) lineText = lineText.substring(0, 300) + "...";
  if (/exit code/i.test(p.re.source) || /Process exited/i.test(p.re.source)) {
    const codeMatch = /code\s*:?\s*(-?\d+)/i.exec(line) || /(-?\d+)/.exec(line);
    if (codeMatch) {
      const code = codeMatch[1];
      const info = EXIT_CODES[code];
      if (info) {
        if (code === "0") return null;
        const simple2 = SIMPLE_FIXES[info.titleEn] || CATEGORY_SIMPLE.jvm;
        return {
          category: "jvm",
          severity: "high",
          titleZh: info.titleZh,
          titleEn: info.titleEn,
          descZh: info.descZh,
          descEn: info.descEn,
          fixZh: info.fixZh,
          fixEn: info.fixEn,
          simpleZh: simple2.zh,
          simpleEn: simple2.en,
          line: lineNum,
          text: lineText
        };
      }
      return {
        category: "jvm",
        severity: "high",
        titleZh: "\u6E38\u620F\u9000\u51FA\uFF08\u4EE3\u7801 " + code + "\uFF09",
        titleEn: "Game Exit (Code " + code + ")",
        descZh: "\u6E38\u620F\u8FDB\u7A0B\u9000\u51FA\u7801: " + code,
        descEn: "Game process exit code: " + code,
        fixZh: "\u9000\u51FA\u4EE3\u7801 " + code + "\uFF0C\u8BF7\u6839\u636E\u65E5\u5FD7\u4E2D\u7684\u5176\u4ED6\u9519\u8BEF\u4FE1\u606F\u5B9A\u4F4D\u95EE\u9898\u3002",
        fixEn: "Exit code " + code + ". Check other error messages in the log to identify the issue.",
        simpleZh: "1. \u770B\u65E5\u5FD7\u6700\u540E\u51E0\u884C\u7684 Exception \u548C Error\uFF1B\n2. \u4E0D\u61C2\u5C31\u590D\u5236\u8BCA\u65AD\u62A5\u544A\u53BB\u95EE DeepSeek\u3002",
        simpleEn: "1. Check the last Exception and Error lines in the log;\n2. If unsure, copy the report and ask DeepSeek.",
        line: lineNum,
        text: lineText
      };
    }
  }
  const simple = simpleFor(p.titleEn, p.category);
  return {
    category: p.category,
    severity: p.severity,
    titleZh: p.titleZh,
    titleEn: p.titleEn,
    descZh: p.descZh,
    descEn: p.descEn,
    fixZh: p.fixZh,
    fixEn: p.fixEn,
    simpleZh: simple.zh,
    simpleEn: simple.en,
    line: lineNum,
    text: lineText
  };
}
function scanRange(lines, from, to, state) {
  for (let j = from; j < to; j++) {
    const lineNum = j + 1 + state.lineOffset;
    if (state.matchedLines.has(lineNum)) continue;
    const line = lines[j];
    for (let pi = 0; pi < patterns_default.length; pi++) {
      if (state.matchedPatterns.has(pi)) continue;
      const p = patterns_default[pi];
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
function finalize(state, totalLines, crashSummary, truncated) {
  const issues = state.issues;
  const order = { critical: 0, high: 1, medium: 2, low: 3 };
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
    criticalCount,
    highCount,
    medCount,
    lowCount,
    summaryZh: "\u5171 " + total + " \u9879\u95EE\u9898\uFF08\u81F4\u547D " + criticalCount + " \xB7 \u4E25\u91CD " + highCount + " \xB7 \u8B66\u544A " + medCount + " \xB7 \u63D0\u793A " + lowCount + "\uFF09",
    summaryEn: "Found " + total + " issue(s) (Critical " + criticalCount + " \xB7 High " + highCount + " \xB7 Medium " + medCount + " \xB7 Low " + lowCount + ")",
    crashSummary,
    truncated: truncated || void 0
  };
}
async function analyzeLogAsync(text, options = {}) {
  if (!text || text.trim().length === 0) return null;
  const prep = prepareText(text);
  const crashSummary = parseCrashSummary(prep.scanText);
  const lines = prep.scanText.split(/\n/);
  const state = {
    issues: [],
    matchedLines: /* @__PURE__ */ new Set(),
    matchedPatterns: /* @__PURE__ */ new Set(),
    lineOffset: prep.lineOffset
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

// src/components/icons.tsx
function createIcons(api) {
  const React = api.React;
  function make(paths) {
    return function Icon(props) {
      const s = props.size || 16;
      return React.createElement(
        "svg",
        {
          width: s,
          height: s,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 2,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": true,
          style: { flexShrink: 0 }
        },
        paths.map((d, i) => React.createElement("path", { key: i, d }))
      );
    };
  }
  return {
    Copy: make([
      "M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3",
      "M5 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z"
    ]),
    Check: make(["M20 6 9 17l-5-5"]),
    Alert: make([
      "M12 9v4",
      "M12 17h.01",
      "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"
    ]),
    Search: make(["m21 21-4.3-4.3", "M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z"]),
    File: make(["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8", "M16 17H8", "M10 9H8"]),
    Chevron: make(["m6 9 6 6 6-6"]),
    Play: make(["m5 3 14 9-14 9V3z"]),
    Terminal: make(["m4 17 6-6-6-6", "M12 19h8"]),
    Filter: make(["M22 3H2l8 9.5V19l4 2v-8.5z"])
  };
}

// src/widgets/home-widget.tsx
var SEV_COLOR = { critical: "red", high: "orange", medium: "yellow", low: "blue" };
function createHomeWidget(api) {
  const { React } = api;
  const C = api.ChakraUI;
  const host = api.getHostContext();
  const Icons = createIcons(api);
  return function HomeWidget() {
    const [analysis, setAnalysis] = host.state.useExtensionState("lastAnalysis", null);
    const [meta, setMeta] = host.state.useExtensionState("lastMeta", null);
    const [lang] = host.state.useExtensionState("lang", getSavedLang());
    const [busy, setBusy] = React.useState(false);
    const hostData = api.useHostData();
    const toast = C.useToast();
    const _ = createT(lang);
    const surfaceBg = C.useColorModeValue("blackAlpha.50", "whiteAlpha.50");
    const borderCol = C.useColorModeValue("blackAlpha.100", "whiteAlpha.200");
    const total = analysis ? analysis.criticalCount + analysis.highCount + analysis.medCount + analysis.lowCount : 0;
    const tone = analysis ? analysis.criticalCount > 0 ? "red" : analysis.highCount > 0 ? "orange" : total > 0 ? "yellow" : "green" : "gray";
    const topIssues = analysis ? analysis.issues.slice(0, 2) : [];
    let headline = _("widget.ready");
    if (analysis) {
      if (analysis.criticalCount > 0) headline = _("verdict.critical", analysis.criticalCount);
      else if (analysis.highCount > 0) headline = _("verdict.high", analysis.highCount);
      else if (total > 0) headline = _("verdict.other", total);
      else headline = _("verdict.good");
    }
    React.useEffect(function() {
      if (typeof host.actions.setHomeWidgetTitle !== "function") return;
      const title = analysis ? total > 0 ? _("widget.titleWithCount", total) : _("widget.title") : _("widget.title");
      host.actions.setHomeWidgetTitle(title);
    }, [analysis, lang]);
    async function analyzeLatest() {
      const inst = hostData.selectedInstance;
      if (!inst || !inst.id) {
        toast({ title: _("settings.noInstance"), status: "warning", duration: 2500 });
        return;
      }
      setBusy(true);
      try {
        const text = await host.actions.invoke("read_instance_file", {
          instanceId: inst.id,
          dirType: "Root",
          path: "logs/latest.log",
          mode: "string"
        });
        if (typeof text === "string" && text.trim().length > 0) {
          const r = await analyzeLogAsync(text);
          if (r) {
            const t = (/* @__PURE__ */ new Date()).toLocaleString(lang === "zh" ? "zh-CN" : "en-US", { hour12: false });
            setAnalysis(r);
            setMeta({ source: _("source.latest", inst.name), time: t });
            toast({
              title: _("settings.analysisDone"),
              description: _("settings.issueCount", r.issues.length),
              status: r.criticalCount > 0 ? "warning" : "success",
              duration: 2200
            });
          }
        } else {
          toast({ title: _("settings.latestFail") + ": empty", status: "error", duration: 2500 });
        }
      } catch (e) {
        const msg = typeof e === "string" ? e : e && e.message || String(e);
        toast({ title: _("settings.latestFail"), description: msg, status: "error", duration: 3e3 });
      } finally {
        setBusy(false);
      }
    }
    return /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 3 }, /* @__PURE__ */ api.React.createElement(C.HStack, { justify: "space-between", align: "center" }, /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, align: "center" }, /* @__PURE__ */ api.React.createElement(C.Box, { boxSize: "8px", borderRadius: "full", bg: tone + ".400" }), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "sm", fontWeight: "bold" }, _("widget.title"))), /* @__PURE__ */ api.React.createElement(C.Badge, { colorScheme: tone, variant: "subtle", fontSize: "2xs" }, analysis ? _("widget.found") + " " + total : _("widget.none"))), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", fontWeight: "medium", noOfLines: 2, lineHeight: 1.4 }, headline), analysis && topIssues.length > 0 ? /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 1 }, topIssues.map(function(issue, idx) {
      return /* @__PURE__ */ api.React.createElement(C.HStack, { key: idx, spacing: 1.5, align: "center" }, /* @__PURE__ */ api.React.createElement(C.Badge, { colorScheme: SEV_COLOR[issue.severity] || "gray", variant: "solid", fontSize: "2xs", flexShrink: 0 }, _("sev." + issue.severity)), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", noOfLines: 1, flex: "1" }, lang === "zh" ? issue.titleZh : issue.titleEn));
    })) : null, analysis && meta ? /* @__PURE__ */ api.React.createElement(C.Box, { bg: surfaceBg, borderWidth: "1px", borderColor: borderCol, borderRadius: "sm", px: 2, py: 1 }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text", noOfLines: 1 }, (meta.source || "") + (meta.time ? " \xB7 " + meta.time : ""))) : null, /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2 }, /* @__PURE__ */ api.React.createElement(
      C.Button,
      {
        size: "sm",
        flex: "1",
        colorScheme: "blue",
        leftIcon: /* @__PURE__ */ api.React.createElement(Icons.Play, { size: 13 }),
        isLoading: busy,
        loadingText: _("widget.fetching"),
        onClick: analyzeLatest
      },
      analysis ? _("widget.reanalyze") : _("widget.analyzeLatest")
    ), /* @__PURE__ */ api.React.createElement(
      C.Button,
      {
        size: "sm",
        variant: "outline",
        onClick: function() {
          host.actions.navigate("/settings/extension/" + api.identifier);
        }
      },
      _("widget.details")
    )));
  };
}

// src/engine/report.ts
function buildReport(result, lang, meta) {
  const _ = createT(lang);
  const out = [];
  out.push("# Log Probe " + (lang === "zh" ? "\u8BCA\u65AD\u62A5\u544A" : "Report"));
  if (meta.source) out.push("- " + _("verdict.source") + ": " + meta.source);
  if (meta.time) out.push("- " + (lang === "zh" ? "\u65F6\u95F4" : "Time") + ": " + meta.time);
  out.push("- " + _("settings.totalLines", result.totalLines));
  out.push("");
  out.push(
    "| " + _("sev.critical") + " | " + _("sev.high") + " | " + _("sev.medium") + " | " + _("sev.low") + " |"
  );
  out.push("| --- | --- | --- | --- |");
  out.push("| " + result.criticalCount + " | " + result.highCount + " | " + result.medCount + " | " + result.lowCount + " |");
  out.push("");
  if (result.crashSummary) {
    const cs = result.crashSummary;
    out.push("## " + _("crash.summaryTitle"));
    if (cs.description) out.push("- " + _("crash.description") + ": " + cs.description);
    if (cs.exception) out.push("- " + _("crash.exception") + ": `" + cs.exception + "`");
    if (cs.suspectedMods.length > 0) out.push("- " + _("crash.suspectedMods") + ": " + cs.suspectedMods.join(", "));
    if (cs.causedBy.length > 0) {
      out.push("- " + _("crash.causedBy") + ":");
      cs.causedBy.forEach((line) => out.push("  - `" + line + "`"));
    }
    out.push("");
  }
  out.push("## " + _("settings.result") + " (" + result.issues.length + ")");
  out.push("");
  result.issues.forEach((issue, idx) => {
    const title = lang === "zh" ? issue.titleZh : issue.titleEn;
    const fix = lang === "zh" ? issue.fixZh : issue.fixEn;
    out.push("### " + (idx + 1) + ". [" + issue.severity.toUpperCase() + "] " + title);
    out.push("- " + (lang === "zh" ? "\u884C" : "Line") + ": #" + issue.line);
    out.push("```");
    out.push(issue.text);
    out.push("```");
    if (fix) out.push("- " + _("settings.suggestion") + ": " + fix.replace(/\n/g, " / "));
    const simple = lang === "zh" ? issue.simpleZh : issue.simpleEn;
    if (simple) out.push("- " + _("settings.simpleFix") + ": " + simple.replace(/\n/g, " / "));
    out.push("");
  });
  out.push("> " + _("help.reportFooter"));
  out.push("");
  out.push("---");
  out.push("*Generated by Log Probe*");
  return out.join("\n");
}

// src/utils/clipboard.ts
async function copyText(text) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
}

// src/utils/log.ts
function previewLog(text, maxChars = 6e4) {
  if (text.length <= maxChars) return { text, truncated: false };
  const cut = text.length - maxChars;
  const nextNewline = text.indexOf("\n", cut);
  const start = nextNewline >= 0 ? nextNewline + 1 : cut;
  return { text: text.slice(start), truncated: true };
}

// src/components/verdict-card.tsx
function createVerdictCard(api) {
  const C = api.ChakraUI;
  const Icons = createIcons(api);
  return function VerdictCard(props) {
    const _ = createT(props.lang);
    const r = props.result;
    const total = r.criticalCount + r.highCount + r.medCount + r.lowCount;
    const top = r.issues[0];
    const surfaceBg = C.useColorModeValue("blackAlpha.50", "whiteAlpha.50");
    const borderCol = C.useColorModeValue("blackAlpha.100", "whiteAlpha.200");
    const barBg = C.useColorModeValue("blackAlpha.100", "whiteAlpha.100");
    const plainBg = C.useColorModeValue("green.50", "rgba(72,187,120,0.12)");
    const plainColor = C.useColorModeValue("green.700", "green.300");
    let tone = "green";
    let headline = _("verdict.good");
    if (r.criticalCount > 0) {
      tone = "red";
      headline = _("verdict.critical", r.criticalCount);
    } else if (r.highCount > 0) {
      tone = "orange";
      headline = _("verdict.high", r.highCount);
    } else if (total > 0) {
      tone = "yellow";
      headline = _("verdict.other", total);
    }
    const counts = [
      { key: "critical", n: r.criticalCount, color: "red" },
      { key: "high", n: r.highCount, color: "orange" },
      { key: "medium", n: r.medCount, color: "yellow" },
      { key: "low", n: r.lowCount, color: "blue" }
    ];
    return /* @__PURE__ */ api.React.createElement(C.Box, { p: props.compact ? 3 : 4, bg: surfaceBg, borderWidth: "1px", borderColor: borderCol, borderRadius: "lg" }, /* @__PURE__ */ api.React.createElement(C.HStack, { align: "flex-start", spacing: 3 }, /* @__PURE__ */ api.React.createElement(
      C.Flex,
      {
        boxSize: props.compact ? 8 : 10,
        borderRadius: "full",
        bg: tone + ".500",
        color: "white",
        align: "center",
        justify: "center",
        flexShrink: 0,
        mt: 0.5
      },
      total === 0 ? /* @__PURE__ */ api.React.createElement(Icons.Check, { size: props.compact ? 16 : 20 }) : /* @__PURE__ */ api.React.createElement(Icons.Alert, { size: props.compact ? 16 : 20 })
    ), /* @__PURE__ */ api.React.createElement(C.Box, { flex: "1", minW: 0 }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: props.compact ? "sm" : "md", fontWeight: "bold", lineHeight: 1.35 }, headline), top ? /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", className: "secondary-text", mt: 1, noOfLines: 2 }, _("verdict.topIssue") + ": " + (props.lang === "zh" ? top.titleZh : top.titleEn)) : null, top && (props.lang === "zh" ? top.simpleZh : top.simpleEn) ? /* @__PURE__ */ api.React.createElement(C.Box, { mt: 2, bg: plainBg, px: 2, py: 1.5, borderRadius: "sm" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", fontWeight: "bold", color: plainColor, mb: 0.5 }, _("verdict.quickFix")), /* @__PURE__ */ api.React.createElement(
      C.Text,
      {
        fontSize: "xs",
        whiteSpace: "pre-wrap",
        lineHeight: 1.5,
        noOfLines: props.compact ? 2 : void 0
      },
      props.lang === "zh" ? top.simpleZh : top.simpleEn
    )) : null, /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, mt: 1.5, flexWrap: "wrap" }, props.source ? /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text", noOfLines: 1 }, _("verdict.source") + ": " + props.source) : null, props.time ? /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text" }, props.time) : null, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text" }, _("settings.totalLines", r.totalLines)))), props.onCopyReport ? /* @__PURE__ */ api.React.createElement(C.Tooltip, { label: _("verdict.copyReport"), hasArrow: true }, /* @__PURE__ */ api.React.createElement(C.Button, { size: "xs", variant: "outline", onClick: props.onCopyReport, flexShrink: 0, leftIcon: /* @__PURE__ */ api.React.createElement(Icons.Copy, { size: 13 }) }, /* @__PURE__ */ api.React.createElement(C.Text, { as: "span", display: { base: "none", md: "inline" } }, _("verdict.copyReport")))) : null), /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, mt: 3, flexWrap: "wrap" }, counts.map((c) => /* @__PURE__ */ api.React.createElement(C.Badge, { key: c.key, colorScheme: c.color, variant: "subtle", px: 2, py: 1, borderRadius: "md", fontSize: "2xs" }, _("sev." + c.key) + " " + c.n))), total > 0 ? /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 0, h: "4px", mt: 2, borderRadius: "full", overflow: "hidden", bg: barBg }, counts.map(
      (c) => c.n > 0 ? /* @__PURE__ */ api.React.createElement(C.Box, { key: c.key, flex: c.n, bg: c.color + ".400" }) : null
    )) : null);
  };
}

// src/components/crash-summary.tsx
function createCrashSummaryBox(api) {
  const C = api.ChakraUI;
  return function CrashSummaryBox(props) {
    const _ = createT(props.lang);
    const s = props.summary;
    const boxBg = C.useColorModeValue("red.50", "rgba(229,62,62,0.08)");
    const codeBg = C.useColorModeValue("blackAlpha.50", "blackAlpha.400");
    const titleColor = C.useColorModeValue("red.600", "red.300");
    const plainBg = C.useColorModeValue("green.50", "rgba(72,187,120,0.12)");
    const plainColor = C.useColorModeValue("green.700", "green.300");
    return /* @__PURE__ */ api.React.createElement(C.Box, { p: props.compact ? 2.5 : 3, bg: boxBg, borderWidth: "1px", borderColor: "red.400", borderRadius: "lg" }, /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, mb: 2, align: "center" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", fontWeight: "bold", color: titleColor }, _("crash.summaryTitle"))), /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 2 }, s.description ? /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs" }, /* @__PURE__ */ api.React.createElement(C.Text, { as: "span", fontWeight: "medium" }, _("crash.description"), ": "), s.description) : null, s.exception ? /* @__PURE__ */ api.React.createElement(C.Box, { bg: codeBg, px: 2, py: 1.5, borderRadius: "sm" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", fontFamily: "monospace", wordBreak: "break-all", color: titleColor, lineHeight: 1.5 }, s.exception)) : null, s.suspectedMods.length > 0 ? /* @__PURE__ */ api.React.createElement(C.Box, null, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", fontWeight: "medium", mb: 1 }, _("crash.suspectedMods"), ":"), /* @__PURE__ */ api.React.createElement(C.Wrap, { spacing: 1 }, s.suspectedMods.map(function(m, i) {
      return /* @__PURE__ */ api.React.createElement(C.WrapItem, { key: i }, /* @__PURE__ */ api.React.createElement(C.Badge, { colorScheme: "red", variant: "solid", fontSize: "2xs" }, m));
    }))) : null, s.suspectedMods.length > 0 ? /* @__PURE__ */ api.React.createElement(C.Box, { bg: plainBg, borderLeft: "3px solid", borderColor: "green.400", p: 2, borderRadius: "sm" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", fontWeight: "bold", color: plainColor, mb: 1 }, _("settings.simpleFix")), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", lineHeight: 1.6 }, _("crash.simpleModFix"))) : null, s.causedBy.length > 0 ? /* @__PURE__ */ api.React.createElement(C.Box, null, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", fontWeight: "medium", mb: 1 }, _("crash.causedBy"), ":"), /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 1 }, s.causedBy.map(function(line, i) {
      return /* @__PURE__ */ api.React.createElement(C.Text, { key: i, fontSize: "2xs", fontFamily: "monospace", className: "secondary-text", wordBreak: "break-all", lineHeight: 1.5 }, line);
    }))) : null));
  };
}

// src/components/issue-list.tsx
function issueKey(issue) {
  return issue.category + "|" + issue.titleEn + "|" + issue.line;
}
function fixKey(issue) {
  return issue.category + "|" + issue.titleEn;
}
var SEV_COLOR2 = { critical: "red", high: "orange", medium: "yellow", low: "blue" };
var CAT_COLOR = {
  memory: "red",
  mod: "red",
  net: "yellow",
  render: "orange",
  jvm: "purple",
  crash: "red",
  general: "cyan"
};
var CAT_KEY = {
  memory: "cat.memory",
  mod: "cat.mod",
  net: "cat.net",
  render: "cat.render",
  jvm: "cat.jvm",
  crash: "cat.crash",
  general: "cat.general"
};
function createIssueList(api) {
  const C = api.ChakraUI;
  const Icons = createIcons(api);
  return function IssueList(props) {
    const _ = createT(props.lang);
    const toast = C.useToast();
    const surfaceBg = C.useColorModeValue("blackAlpha.50", "whiteAlpha.50");
    const borderCol = C.useColorModeValue("blackAlpha.100", "whiteAlpha.200");
    const codeBg = C.useColorModeValue("blackAlpha.50", "blackAlpha.400");
    const fixBg = C.useColorModeValue("blue.50", "rgba(49,130,206,0.12)");
    const plainBg = C.useColorModeValue("green.50", "rgba(72,187,120,0.12)");
    const plainColor = C.useColorModeValue("green.700", "green.300");
    async function copy(text) {
      const ok = await copyText(text);
      toast({
        title: ok ? _("verdict.copied") : _("settings.analysisFail"),
        status: ok ? "success" : "error",
        duration: 1500
      });
    }
    function sevLabel(s) {
      return _("sev." + s);
    }
    function catLabel(c) {
      return _(CAT_KEY[c] || "cat.other");
    }
    if (props.compact) {
      return /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 2 }, props.issues.map((issue, idx) => /* @__PURE__ */ api.React.createElement(
        C.Box,
        {
          key: issueKey(issue) + ":" + idx,
          p: 2.5,
          bg: surfaceBg,
          borderWidth: "1px",
          borderColor: borderCol,
          borderLeftWidth: "3px",
          borderLeftColor: SEV_COLOR2[issue.severity] + ".400",
          borderRadius: "md"
        },
        /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, align: "center", mb: 1, flexWrap: "wrap" }, /* @__PURE__ */ api.React.createElement(C.Badge, { colorScheme: SEV_COLOR2[issue.severity], variant: "solid", fontSize: "2xs" }, sevLabel(issue.severity)), /* @__PURE__ */ api.React.createElement(C.Badge, { colorScheme: CAT_COLOR[issue.category] || "gray", variant: "subtle", fontSize: "2xs" }, catLabel(issue.category)), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", fontWeight: "medium", noOfLines: 1 }, props.lang === "zh" ? issue.titleZh : issue.titleEn), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text", ml: "auto" }, "#" + issue.line)),
        /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", whiteSpace: "pre-wrap", lineHeight: 1.5, color: plainColor }, _("settings.simpleFix") + ": " + (props.lang === "zh" ? issue.simpleZh : issue.simpleEn))
      )));
    }
    return /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 2 }, props.issues.map((issue) => {
      const key = issueKey(issue);
      const fKey = fixKey(issue);
      const isExp = !!props.expanded?.[key];
      const isFixed = !!props.fixed?.[fKey];
      const title = props.lang === "zh" ? issue.titleZh : issue.titleEn;
      const desc = props.lang === "zh" ? issue.descZh : issue.descEn;
      const fix = props.lang === "zh" ? issue.fixZh : issue.fixEn;
      const simple = props.lang === "zh" ? issue.simpleZh : issue.simpleEn;
      return /* @__PURE__ */ api.React.createElement(
        C.Box,
        {
          key,
          borderWidth: "1px",
          borderColor: borderCol,
          borderLeftWidth: "3px",
          borderLeftColor: SEV_COLOR2[issue.severity] + ".400",
          borderRadius: "md",
          overflow: "hidden",
          opacity: isFixed ? 0.65 : 1,
          transition: "opacity 0.15s"
        },
        /* @__PURE__ */ api.React.createElement(
          C.HStack,
          {
            p: 2.5,
            spacing: 2,
            align: "center",
            cursor: "pointer",
            onClick: () => props.onToggle?.(key),
            bg: isExp ? surfaceBg : "transparent"
          },
          /* @__PURE__ */ api.React.createElement(C.Badge, { colorScheme: SEV_COLOR2[issue.severity], variant: "solid", fontSize: "2xs", flexShrink: 0 }, sevLabel(issue.severity)),
          /* @__PURE__ */ api.React.createElement(C.Badge, { colorScheme: CAT_COLOR[issue.category] || "gray", variant: "subtle", fontSize: "2xs", flexShrink: 0 }, catLabel(issue.category)),
          /* @__PURE__ */ api.React.createElement(
            C.Text,
            {
              fontSize: "sm",
              fontWeight: "medium",
              noOfLines: 1,
              flex: "1",
              textDecoration: isFixed ? "line-through" : void 0
            },
            title
          ),
          /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text", flexShrink: 0 }, "#" + issue.line),
          /* @__PURE__ */ api.React.createElement(
            C.IconButton,
            {
              "aria-label": _("settings.copy"),
              size: "xs",
              variant: "ghost",
              icon: /* @__PURE__ */ api.React.createElement(Icons.Copy, { size: 14 }),
              onClick: (e) => {
                e.stopPropagation();
                copy(issue.text);
              },
              flexShrink: 0
            }
          ),
          /* @__PURE__ */ api.React.createElement(
            C.Box,
            {
              as: "span",
              color: "gray.400",
              flexShrink: 0,
              transition: "transform 0.15s",
              transform: isExp ? "rotate(180deg)" : void 0,
              display: "inline-flex"
            },
            /* @__PURE__ */ api.React.createElement(Icons.Chevron, { size: 14 })
          )
        ),
        /* @__PURE__ */ api.React.createElement(C.Collapse, { in: isExp }, /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 2, p: 2.5, pt: 0 }, /* @__PURE__ */ api.React.createElement(C.Box, { bg: codeBg, p: 2, borderRadius: "sm", position: "relative" }, /* @__PURE__ */ api.React.createElement(
          C.Text,
          {
            fontSize: "2xs",
            fontFamily: "monospace",
            lineHeight: 1.5,
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
            pr: 8
          },
          issue.text
        ), /* @__PURE__ */ api.React.createElement(
          C.IconButton,
          {
            "aria-label": _("settings.copy"),
            size: "xs",
            variant: "ghost",
            position: "absolute",
            top: 1,
            right: 1,
            icon: /* @__PURE__ */ api.React.createElement(Icons.Copy, { size: 12 }),
            onClick: () => copy(issue.text)
          }
        )), desc ? /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", className: "secondary-text" }, desc) : null, simple ? /* @__PURE__ */ api.React.createElement(C.Box, { bg: plainBg, borderLeft: "3px solid", borderColor: "green.400", p: 2, borderRadius: "sm" }, /* @__PURE__ */ api.React.createElement(C.HStack, { justify: "space-between", align: "flex-start", spacing: 2 }, /* @__PURE__ */ api.React.createElement(C.Box, null, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", fontWeight: "bold", color: plainColor, mb: 1 }, _("settings.simpleFix")), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", whiteSpace: "pre-wrap", lineHeight: 1.6 }, simple)), /* @__PURE__ */ api.React.createElement(
          C.IconButton,
          {
            "aria-label": _("settings.copy"),
            size: "xs",
            variant: "ghost",
            icon: /* @__PURE__ */ api.React.createElement(Icons.Copy, { size: 12 }),
            onClick: () => copy(simple),
            flexShrink: 0
          }
        ))) : null, fix ? /* @__PURE__ */ api.React.createElement(C.Box, { bg: fixBg, borderLeft: "3px solid", borderColor: "blue.400", p: 2, borderRadius: "sm" }, /* @__PURE__ */ api.React.createElement(C.HStack, { justify: "space-between", align: "flex-start", spacing: 2 }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", whiteSpace: "pre-wrap", lineHeight: 1.5 }, _("settings.suggestion") + ": " + fix), /* @__PURE__ */ api.React.createElement(
          C.IconButton,
          {
            "aria-label": _("settings.copy"),
            size: "xs",
            variant: "ghost",
            icon: /* @__PURE__ */ api.React.createElement(Icons.Copy, { size: 12 }),
            onClick: () => copy(fix),
            flexShrink: 0
          }
        )), props.onToggleFixed ? /* @__PURE__ */ api.React.createElement(
          C.Checkbox,
          {
            size: "sm",
            mt: 2,
            isChecked: isFixed,
            onChange: () => props.onToggleFixed?.(fKey),
            colorScheme: "green"
          },
          /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs" }, _("settings.markFixed"))
        ) : null) : null))
      );
    }));
  };
}

// src/pages/settings-page.tsx
var SEV_OPTIONS = ["all", "critical", "high", "medium", "low"];
function createSettingsPage(api) {
  const { React } = api;
  const host = api.getHostContext();
  const C = api.ChakraUI;
  const VerdictCard = createVerdictCard(api);
  const CrashSummaryBox = createCrashSummaryBox(api);
  const IssueList = createIssueList(api);
  const Icons = createIcons(api);
  return function SettingsPage() {
    const [analysis, setAnalysis] = host.state.useExtensionState("lastAnalysis", null);
    const [lastMeta, setLastMeta] = host.state.useExtensionState("lastMeta", null);
    const [lang, setLangState] = host.state.useExtensionState("lang", getSavedLang());
    const [fixed, setFixed] = host.state.useExtensionState("fixedIssues", {});
    const [logText, setLogText] = React.useState("");
    const [result, setResult] = React.useState(null);
    const [expanded, setExpanded] = React.useState({});
    const [loading, setLoading] = React.useState(false);
    const [statusText, setStatusText] = React.useState("");
    const [source, setSource] = React.useState("");
    const [timeText, setTimeText] = React.useState("");
    const [q, setQ] = React.useState("");
    const [sevFilter, setSevFilter] = React.useState("all");
    const [catFilter, setCatFilter] = React.useState("all");
    const [dragOver, setDragOver] = React.useState(false);
    const [previewTruncated, setPreviewTruncated] = React.useState(false);
    const fileRef = React.useRef(null);
    const resultsRef = React.useRef(null);
    const shouldScrollRef = React.useRef(false);
    const runIdRef = React.useRef(0);
    const fullTextRef = React.useRef(null);
    const previewTextRef = React.useRef(null);
    const persistReadyRef = React.useRef(false);
    const toast = C.useToast();
    const hostData = api.useHostData();
    const _ = createT(lang);
    const surfaceBg = C.useColorModeValue("blackAlpha.50", "whiteAlpha.50");
    const borderCol = C.useColorModeValue("blackAlpha.100", "whiteAlpha.200");
    const inputBg = C.useColorModeValue("blackAlpha.50", "blackAlpha.300");
    const dragBg = C.useColorModeValue("blue.50", "rgba(49,130,206,0.12)");
    React.useEffect(function() {
      if (analysis && !result) {
        setResult(analysis);
        if (lastMeta) {
          setSource(lastMeta.source || "");
          setTimeText(lastMeta.time || "");
        }
      }
    }, []);
    React.useEffect(function() {
      if (analysis && lastMeta && lastMeta.time && lastMeta.time !== timeText) {
        setResult(analysis);
        setSource(lastMeta.source || "");
        setTimeText(lastMeta.time);
      }
    }, [analysis, lastMeta]);
    React.useEffect(function() {
      let cancelled = false;
      (async function restoreFixed() {
        try {
          const raw = await host.actions.readFile("state.json", "string");
          const data = JSON.parse(raw);
          if (!cancelled && data && data.fixed && typeof data.fixed === "object") {
            setFixed(data.fixed);
          }
        } catch (_2) {
        }
        if (!cancelled) persistReadyRef.current = true;
      })();
      return function() {
        cancelled = true;
      };
    }, []);
    React.useEffect(function() {
      if (shouldScrollRef.current && result) {
        shouldScrollRef.current = false;
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, [result]);
    const lineCount = React.useMemo(
      () => logText ? logText.split("\n").length : 0,
      [logText]
    );
    function stamp() {
      return (/* @__PURE__ */ new Date()).toLocaleString(lang === "zh" ? "zh-CN" : "en-US", { hour12: false });
    }
    async function analyzeText(text, src) {
      const runId = ++runIdRef.current;
      setLoading(true);
      setStatusText(_("settings.analyzing"));
      try {
        const r = await analyzeLogAsync(text, {
          shouldCancel: function() {
            return runIdRef.current !== runId;
          },
          onProgress: function(ratio) {
            if (runIdRef.current === runId) {
              setStatusText(_("settings.analyzingPercent", Math.round(ratio * 100)));
            }
          }
        });
        if (!r || runIdRef.current !== runId) {
          if (runIdRef.current === runId) {
            toast({ title: _("settings.analysisFail"), status: "error", duration: 2e3 });
          }
          return null;
        }
        const t = stamp();
        shouldScrollRef.current = true;
        setResult(r);
        setAnalysis(r);
        setLastMeta({ source: src, time: t });
        setSource(src);
        setTimeText(t);
        setExpanded({});
        setQ("");
        setSevFilter("all");
        setCatFilter("all");
        setStatusText("");
        return r;
      } finally {
        if (runIdRef.current === runId) setLoading(false);
      }
    }
    async function handleAnalyze() {
      const text = logText.trim();
      if (!text) {
        toast({ title: _("settings.emptyLog"), status: "warning", duration: 2e3 });
        return;
      }
      const full = fullTextRef.current && previewTextRef.current === logText ? fullTextRef.current : text;
      await analyzeText(full, source || _("source.manual"));
    }
    function loadFile(file) {
      if (!/\.(log|txt)$/i.test(file.name)) {
        toast({ title: _("settings.analysisFail"), description: ".log / .txt only", status: "warning", duration: 2500 });
        return;
      }
      const reader = new FileReader();
      reader.onload = function(ev) {
        const text = ev.target?.result;
        if (typeof text === "string") {
          const pv = previewLog(text);
          fullTextRef.current = text;
          previewTextRef.current = pv.text;
          setPreviewTruncated(pv.truncated);
          setLogText(pv.text);
          void analyzeText(text, file.name);
        }
      };
      reader.readAsText(file);
    }
    function handleFileChange(e) {
      const file = e.target.files?.[0];
      if (file) loadFile(file);
      if (fileRef.current) fileRef.current.value = "";
    }
    async function handleAnalyzeLatest() {
      const inst = hostData.selectedInstance;
      if (!inst || !inst.id) {
        toast({ title: _("settings.noInstance"), status: "warning", duration: 2500 });
        return;
      }
      setLoading(true);
      setStatusText(_("settings.fetchingLatest"));
      try {
        const text = await host.actions.invoke("read_instance_file", {
          instanceId: inst.id,
          dirType: "Root",
          path: "logs/latest.log",
          mode: "string"
        });
        if (typeof text === "string" && text.trim().length > 0) {
          const pv = previewLog(text);
          fullTextRef.current = text;
          previewTextRef.current = pv.text;
          setPreviewTruncated(pv.truncated);
          setLogText(pv.text);
          await analyzeText(text, _("source.latest", inst.name));
        } else {
          setStatusText(_("settings.latestFail") + ": empty");
        }
      } catch (e) {
        const msg = typeof e === "string" ? e : e && e.message || String(e);
        setStatusText(_("settings.latestFail") + ": " + msg);
      } finally {
        setLoading(false);
      }
    }
    async function handleCopyReport() {
      if (!result) return;
      const ok = await copyText(buildReport(result, lang, { source, time: timeText }));
      toast({
        title: ok ? _("verdict.copied") : _("settings.analysisFail"),
        status: ok ? "success" : "error",
        duration: 1800
      });
    }
    async function handleAskAi() {
      if (!result) return;
      const ok = await copyText(buildReport(result, lang, { source, time: timeText }));
      toast({
        title: ok ? _("verdict.copied") : _("settings.analysisFail"),
        status: ok ? "success" : "error",
        duration: 1800
      });
      try {
        await host.actions.openExternalLink("https://chat.deepseek.com/");
      } catch (_2) {
      }
    }
    function handleClear() {
      runIdRef.current++;
      fullTextRef.current = null;
      previewTextRef.current = null;
      setPreviewTruncated(false);
      setLogText("");
      setResult(null);
      setAnalysis(null);
      setLastMeta(null);
      setExpanded({});
      setSource("");
      setTimeText("");
      setStatusText("");
      setLoading(false);
      setQ("");
      setSevFilter("all");
      setCatFilter("all");
    }
    function switchLang(newLang) {
      setLangState(newLang);
      setSavedLang(newLang);
    }
    function toggleExpand(key) {
      setExpanded(function(prev) {
        const next = { ...prev };
        next[key] = !next[key];
        return next;
      });
    }
    function toggleExpandAll(expand) {
      if (!result) return;
      const map = {};
      if (expand) filteredIssues.forEach(function(issue) {
        map[issueKey(issue)] = true;
      });
      setExpanded(map);
    }
    function toggleFixed(key) {
      const next = { ...fixed, [key]: !fixed[key] };
      setFixed(next);
      if (persistReadyRef.current) {
        void host.actions.writeFile("state.json", JSON.stringify({ fixed: next })).catch(function() {
        });
      }
    }
    function resetFilters() {
      setQ("");
      setSevFilter("all");
      setCatFilter("all");
    }
    const issues = result ? result.issues : [];
    const categories = Array.from(new Set(issues.map((i) => i.category)));
    const uniqueFixKeys = Array.from(new Set(issues.map(fixKey)));
    const fixedCount = uniqueFixKeys.filter((k) => fixed[k]).length;
    const query = q.trim().toLowerCase();
    const filteredIssues = issues.filter(function(issue) {
      if (sevFilter !== "all" && issue.severity !== sevFilter) return false;
      if (catFilter !== "all" && issue.category !== catFilter) return false;
      if (!query) return true;
      const hay = [
        issue.titleZh,
        issue.titleEn,
        issue.text,
        issue.descZh,
        issue.descEn,
        issue.fixZh,
        issue.fixEn
      ].join("\n").toLowerCase();
      return hay.indexOf(query) !== -1;
    });
    return /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 4 }, /* @__PURE__ */ api.React.createElement(C.HStack, { justify: "flex-end", align: "center", spacing: 2 }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", className: "secondary-text" }, _("lang.label"), ":"), langOptions().map(function(opt) {
      return /* @__PURE__ */ api.React.createElement(
        C.Button,
        {
          key: opt.value,
          size: "xs",
          variant: lang === opt.value ? "solid" : "outline",
          colorScheme: lang === opt.value ? "blue" : "gray",
          onClick: function() {
            switchLang(opt.value);
          }
        },
        opt.label
      );
    })), /* @__PURE__ */ api.React.createElement(
      C.Box,
      {
        borderWidth: "1px",
        borderStyle: "dashed",
        borderColor: dragOver ? "blue.400" : borderCol,
        bg: dragOver ? dragBg : "transparent",
        borderRadius: "lg",
        p: 3,
        transition: "border-color 0.15s, background 0.15s",
        onDragOver: function(e) {
          e.preventDefault();
          setDragOver(true);
        },
        onDragLeave: function() {
          setDragOver(false);
        },
        onDrop: function(e) {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer?.files?.[0];
          if (file) loadFile(file);
        }
      },
      /* @__PURE__ */ api.React.createElement(C.HStack, { justify: "space-between", align: "center", mb: 2 }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "sm", fontWeight: "bold" }, _("settings.inputLabel")), /* @__PURE__ */ api.React.createElement(C.Button, { size: "xs", variant: "outline", leftIcon: /* @__PURE__ */ api.React.createElement(Icons.File, { size: 13 }), onClick: function() {
        fileRef.current?.click();
      } }, _("settings.selectFile"))),
      /* @__PURE__ */ api.React.createElement(
        C.Box,
        {
          as: "textarea",
          value: logText,
          onChange: function(e) {
            setLogText(e.target.value);
            setSource(_("source.manual"));
            if (previewTextRef.current !== null && e.target.value !== previewTextRef.current) {
              fullTextRef.current = null;
            }
            setPreviewTruncated(false);
          },
          onPaste: function(e) {
            const text = e.clipboardData?.getData("text");
            if (typeof text === "string" && text.length > 2e5) {
              e.preventDefault();
              const pv = previewLog(text);
              fullTextRef.current = text;
              previewTextRef.current = pv.text;
              setPreviewTruncated(pv.truncated);
              setLogText(pv.text);
              setSource(_("source.manual"));
              void analyzeText(text, _("source.manual"));
            }
          },
          placeholder: _("settings.inputPlaceholder"),
          h: "160px",
          p: 2,
          fontSize: "xs",
          fontFamily: "monospace",
          borderWidth: "1px",
          borderColor: borderCol,
          borderRadius: "md",
          bg: inputBg,
          color: "inherit",
          resize: "vertical",
          w: "100%",
          _placeholder: { opacity: 0.4 }
        }
      ),
      /* @__PURE__ */ api.React.createElement(C.HStack, { justify: "space-between", align: "center", mt: 2, flexWrap: "wrap" }, /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, flexWrap: "wrap" }, /* @__PURE__ */ api.React.createElement(C.Button, { size: "sm", colorScheme: "blue", leftIcon: /* @__PURE__ */ api.React.createElement(Icons.Search, { size: 14 }), onClick: handleAnalyze, isDisabled: !logText.trim() || loading }, _("app.analyze")), /* @__PURE__ */ api.React.createElement(C.Button, { size: "sm", variant: "outline", onClick: handleClear }, _("app.clear")), /* @__PURE__ */ api.React.createElement(C.Button, { size: "sm", variant: "outline", colorScheme: "teal", leftIcon: /* @__PURE__ */ api.React.createElement(Icons.Play, { size: 13 }), onClick: handleAnalyzeLatest, isDisabled: loading }, _("settings.analyzeLatest"))), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text" }, lineCount > 0 ? _("settings.lines", lineCount) + " \xB7 " : "", _("settings.dragHint"))),
      source || timeText ? /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, mt: 1.5, flexWrap: "wrap" }, source ? /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text" }, _("verdict.source") + ": " + source) : null, timeText ? /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text" }, timeText) : null, previewTruncated ? /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text" }, _("settings.previewTruncated")) : null) : null
    ), /* @__PURE__ */ api.React.createElement(C.Box, { ref: resultsRef }, loading ? /* @__PURE__ */ api.React.createElement(C.Box, { p: 4, bg: surfaceBg, borderWidth: "1px", borderColor: borderCol, borderRadius: "lg" }, /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, mb: 3 }, /* @__PURE__ */ api.React.createElement(C.Spinner, { size: "sm", color: "blue.400" }), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "sm" }, statusText || _("settings.analyzing"))), /* @__PURE__ */ api.React.createElement(C.Skeleton, { height: "16px", mb: 2, borderRadius: "sm" }), /* @__PURE__ */ api.React.createElement(C.SkeletonText, { noOfLines: 3, spacing: 2 })) : result ? /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 3 }, /* @__PURE__ */ api.React.createElement(
      VerdictCard,
      {
        result,
        lang,
        source,
        time: timeText,
        onCopyReport: handleCopyReport
      }
    ), result.truncated ? /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", color: "orange.400" }, _("settings.truncated")) : null, result.crashSummary ? /* @__PURE__ */ api.React.createElement(CrashSummaryBox, { summary: result.crashSummary, lang }) : null, /* @__PURE__ */ api.React.createElement(C.Box, null, /* @__PURE__ */ api.React.createElement(C.InputGroup, { size: "sm", mb: 2 }, /* @__PURE__ */ api.React.createElement(C.InputLeftElement, { pointerEvents: "none" }, /* @__PURE__ */ api.React.createElement(C.Box, { color: "gray.400" }, /* @__PURE__ */ api.React.createElement(Icons.Search, { size: 14 }))), /* @__PURE__ */ api.React.createElement(
      C.Input,
      {
        placeholder: _("settings.searchPlaceholder"),
        value: q,
        onChange: function(e) {
          setQ(e.target.value);
        },
        borderRadius: "md"
      }
    )), /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, flexWrap: "wrap", mb: 1.5 }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text", minW: "28px" }, _("settings.filterSeverity")), SEV_OPTIONS.map(function(sev) {
      const active = sevFilter === sev;
      const color = sev === "all" ? "gray" : sev === "critical" ? "red" : sev === "high" ? "orange" : sev === "medium" ? "yellow" : "blue";
      return /* @__PURE__ */ api.React.createElement(
        C.Button,
        {
          key: sev,
          size: "xs",
          borderRadius: "full",
          colorScheme: color,
          variant: active ? "solid" : "subtle",
          onClick: function() {
            setSevFilter(sev);
          }
        },
        sev === "all" ? _("settings.all") : _("sev." + sev)
      );
    })), /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, flexWrap: "wrap" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text", minW: "28px" }, _("settings.filterCategory")), /* @__PURE__ */ api.React.createElement(
      C.Button,
      {
        size: "xs",
        borderRadius: "full",
        colorScheme: "gray",
        variant: catFilter === "all" ? "solid" : "subtle",
        onClick: function() {
          setCatFilter("all");
        }
      },
      _("settings.all")
    ), categories.map(function(cat) {
      const active = catFilter === cat;
      const keyMap = {
        memory: "cat.memory",
        mod: "cat.mod",
        net: "cat.net",
        render: "cat.render",
        jvm: "cat.jvm",
        crash: "cat.crash",
        general: "cat.general"
      };
      return /* @__PURE__ */ api.React.createElement(
        C.Button,
        {
          key: cat,
          size: "xs",
          borderRadius: "full",
          colorScheme: "cyan",
          variant: active ? "solid" : "subtle",
          onClick: function() {
            setCatFilter(cat);
          }
        },
        _(keyMap[cat] || "cat.other")
      );
    })), uniqueFixKeys.length > 0 ? /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, mt: 2 }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", className: "secondary-text", flexShrink: 0 }, _("settings.fixedProgress", fixedCount, uniqueFixKeys.length)), /* @__PURE__ */ api.React.createElement(
      C.Progress,
      {
        flex: "1",
        value: uniqueFixKeys.length ? fixedCount / uniqueFixKeys.length * 100 : 0,
        size: "xs",
        colorScheme: "green",
        borderRadius: "full"
      }
    )) : null), /* @__PURE__ */ api.React.createElement(C.HStack, { justify: "space-between", align: "center" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "sm", fontWeight: "bold" }, _("settings.result") + " (" + filteredIssues.length + "/" + issues.length + ")"), /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 1 }, /* @__PURE__ */ api.React.createElement(C.Button, { size: "xs", variant: "ghost", onClick: function() {
      toggleExpandAll(true);
    } }, _("settings.expandAll")), /* @__PURE__ */ api.React.createElement(C.Button, { size: "xs", variant: "ghost", onClick: function() {
      toggleExpandAll(false);
    } }, _("settings.collapseAll")))), filteredIssues.length > 0 ? /* @__PURE__ */ api.React.createElement(
      IssueList,
      {
        issues: filteredIssues,
        lang,
        expanded,
        onToggle: toggleExpand,
        fixed,
        onToggleFixed: toggleFixed
      }
    ) : /* @__PURE__ */ api.React.createElement(C.Box, { p: 6, textAlign: "center", borderWidth: "1px", borderStyle: "dashed", borderColor: borderCol, borderRadius: "lg" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "sm", className: "secondary-text" }, _("settings.noMatch")), /* @__PURE__ */ api.React.createElement(C.Button, { size: "xs", variant: "outline", mt: 3, onClick: resetFilters }, _("settings.resetFilters"))), /* @__PURE__ */ api.React.createElement(C.Box, { p: 4, bg: surfaceBg, borderWidth: "1px", borderColor: borderCol, borderRadius: "lg" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "sm", fontWeight: "bold" }, _("help.title")), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", className: "secondary-text", mt: 1, lineHeight: 1.6 }, _("help.body")), /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, mt: 3, flexWrap: "wrap" }, /* @__PURE__ */ api.React.createElement(C.Button, { size: "sm", colorScheme: "green", leftIcon: /* @__PURE__ */ api.React.createElement(Icons.Play, { size: 13 }), onClick: handleAskAi }, _("help.copyAndOpen")), /* @__PURE__ */ api.React.createElement(C.Button, { size: "sm", variant: "outline", leftIcon: /* @__PURE__ */ api.React.createElement(Icons.Copy, { size: 13 }), onClick: handleCopyReport }, _("verdict.copyReport"))))) : /* @__PURE__ */ api.React.createElement(C.Box, { p: 8, textAlign: "center", borderWidth: "1px", borderStyle: "dashed", borderColor: borderCol, borderRadius: "lg" }, /* @__PURE__ */ api.React.createElement(C.Flex, { boxSize: 10, borderRadius: "full", bg: surfaceBg, align: "center", justify: "center", mx: "auto", mb: 3, color: "gray.400" }, /* @__PURE__ */ api.React.createElement(Icons.File, { size: 20 })), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "sm", fontWeight: "medium" }, _("settings.emptyState")), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", className: "secondary-text", mt: 1 }, _("settings.emptyStateHint")))), !loading && statusText && !result ? /* @__PURE__ */ api.React.createElement(C.Alert, { status: "error", variant: "subtle", borderRadius: "md", fontSize: "xs" }, statusText) : null, /* @__PURE__ */ api.React.createElement(C.Divider, null), /* @__PURE__ */ api.React.createElement(C.HStack, { justify: "center", spacing: 4 }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", className: "secondary-text" }, "Log Probe v1.1.0"), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", className: "secondary-text" }, _("version.author"), ": hemekewayoshino")));
  };
}

// src/modals/crash-analyzer.tsx
function createCrashAnalyzer(api) {
  const { React } = api;
  const host = api.getHostContext();
  const C = api.ChakraUI;
  const CrashSummaryBox = createCrashSummaryBox(api);
  const VerdictCard = createVerdictCard(api);
  const IssueList = createIssueList(api);
  const Icons = createIcons(api);
  return function CrashAnalyzer(props) {
    const [lang] = host.state.useExtensionState("lang", getSavedLang());
    const _ = createT(lang);
    const [logText, setLogText] = React.useState("");
    const [result, setResult] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [statusText, setStatusText] = React.useState("");
    const [instanceInfo, setInstanceInfo] = React.useState("");
    const fileRef = React.useRef(null);
    const surfaceBg = C.useColorModeValue("blackAlpha.50", "whiteAlpha.50");
    const borderCol = C.useColorModeValue("blackAlpha.100", "whiteAlpha.200");
    const codeBg = C.useColorModeValue("blackAlpha.50", "blackAlpha.400");
    const ctx = props.params;
    const launchingId = ctx && typeof ctx.launchingId === "number" ? ctx.launchingId : void 0;
    React.useEffect(function() {
      let cancelled = false;
      async function run() {
        if (ctx && ctx.summary) {
          const si = ctx.summary;
          setInstanceInfo(si.name + " (" + si.version + ", " + (si.modLoader?.loaderType || "Unknown") + ")");
        }
        if (launchingId === void 0) {
          if (!cancelled) {
            setStatusText(_("crash.noReportStructure"));
            setLoading(false);
          }
          return;
        }
        setStatusText(lang === "zh" ? "\u6B63\u5728\u83B7\u53D6\u6E38\u620F\u65E5\u5FD7..." : "Fetching game log...");
        try {
          const resp = await host.actions.invoke("retrieve_game_log", { launchingId });
          if (cancelled) return;
          const lines = Array.isArray(resp) ? resp : typeof resp === "string" && resp.length > 0 ? resp.split("\n") : null;
          if (lines && lines.length > 0) {
            const text = lines.join("\n");
            setLogText(text);
            setStatusText(_("settings.analyzing"));
            const r = await analyzeLogAsync(text, { shouldCancel: function() {
              return cancelled;
            } });
            if (cancelled) return;
            if (r) {
              setResult(r);
              setStatusText("");
            } else {
              setStatusText(lang === "zh" ? "\u5206\u6790\u5B8C\u6210" : "Analysis done");
            }
          } else {
            setStatusText(lang === "zh" ? "\u65E5\u5FD7\u4E3A\u7A7A\u6216\u5C1A\u672A\u751F\u6210\uFF0C\u53EF\u624B\u52A8\u7C98\u8D34\u65E5\u5FD7\u5185\u5BB9\u3002" : "Log is empty or not generated yet. Paste the log manually.");
          }
          if (!cancelled) setLoading(false);
        } catch (err) {
          if (cancelled) return;
          const errMsg = typeof err === "string" ? err : err && err.message ? err.message : String(err);
          setStatusText((lang === "zh" ? "\u83B7\u53D6\u5931\u8D25: " : "Failed: ") + errMsg);
          setLoading(false);
        }
      }
      void run();
      return function() {
        cancelled = true;
      };
    }, []);
    async function analyzeText(text) {
      setLoading(true);
      setStatusText(_("settings.analyzing"));
      const r = await analyzeLogAsync(text);
      if (r) {
        setResult(r);
        setStatusText("");
      }
      setLoading(false);
      return r;
    }
    async function handleAnalyze() {
      const text = logText.trim();
      if (!text) return;
      await analyzeText(text);
    }
    function handleFileChange(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(ev) {
        const text = ev.target?.result;
        if (typeof text === "string") {
          setLogText(text);
          void analyzeText(text);
        }
      };
      reader.readAsText(file);
      if (fileRef.current) fileRef.current.value = "";
    }
    async function openLogWindow() {
      if (launchingId === void 0) return;
      try {
        await host.actions.invoke("open_game_log_window", { launchingId });
      } catch (e) {
        const msg = typeof e === "string" ? e : e && e.message || String(e);
        setStatusText(msg);
      }
    }
    function openFullAnalysis() {
      host.actions.navigate("/settings/extension/" + api.identifier);
      props.close();
    }
    return /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 3, p: 2 }, /* @__PURE__ */ api.React.createElement(C.HStack, { justify: "space-between", align: "center" }, /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2 }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "md", fontWeight: "bold" }, _("crash.title")), /* @__PURE__ */ api.React.createElement(C.Badge, { colorScheme: "red", variant: "subtle", fontSize: "2xs" }, _("crash.quickSummary"))), /* @__PURE__ */ api.React.createElement(C.Button, { size: "xs", variant: "ghost", onClick: props.close }, _("crash.close"))), instanceInfo ? /* @__PURE__ */ api.React.createElement(C.Box, { px: 2, py: 1.5, bg: surfaceBg, borderWidth: "1px", borderColor: borderCol, borderRadius: "sm" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", className: "secondary-text" }, instanceInfo)) : null, loading ? /* @__PURE__ */ api.React.createElement(C.Box, { p: 4, bg: surfaceBg, borderWidth: "1px", borderColor: borderCol, borderRadius: "lg" }, /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, mb: 3 }, /* @__PURE__ */ api.React.createElement(C.Spinner, { size: "sm", color: "blue.400" }), /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "sm" }, statusText || _("settings.analyzing"))), /* @__PURE__ */ api.React.createElement(C.SkeletonText, { noOfLines: 4, spacing: 2 })) : result ? /* @__PURE__ */ api.React.createElement(C.Tabs, { variant: "line", colorScheme: "blue", size: "sm", isLazy: true }, /* @__PURE__ */ api.React.createElement(C.TabList, null, /* @__PURE__ */ api.React.createElement(C.Tab, null, _("crash.tabSummary")), /* @__PURE__ */ api.React.createElement(C.Tab, null, _("crash.tabIssues", result.issues.length)), /* @__PURE__ */ api.React.createElement(C.Tab, null, _("crash.tabLog"))), /* @__PURE__ */ api.React.createElement(C.TabPanels, null, /* @__PURE__ */ api.React.createElement(C.TabPanel, { px: 0, pt: 3 }, /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 3 }, /* @__PURE__ */ api.React.createElement(VerdictCard, { result, lang, source: instanceInfo || void 0, compact: true }), result.crashSummary ? /* @__PURE__ */ api.React.createElement(CrashSummaryBox, { summary: result.crashSummary, lang }) : /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "xs", className: "secondary-text" }, _("crash.noReportStructure")), result.issues.length > 0 ? /* @__PURE__ */ api.React.createElement(IssueList, { issues: result.issues.slice(0, 3), lang, compact: true }) : null)), /* @__PURE__ */ api.React.createElement(C.TabPanel, { px: 0, pt: 3 }, /* @__PURE__ */ api.React.createElement(C.Box, { maxH: "320px", overflowY: "auto", pr: 1 }, /* @__PURE__ */ api.React.createElement(IssueList, { issues: result.issues, lang, compact: true }))), /* @__PURE__ */ api.React.createElement(C.TabPanel, { px: 0, pt: 3 }, /* @__PURE__ */ api.React.createElement(C.Box, { bg: codeBg, p: 2, borderRadius: "md", maxH: "320px", overflowY: "auto" }, /* @__PURE__ */ api.React.createElement(C.Text, { fontSize: "2xs", fontFamily: "monospace", whiteSpace: "pre-wrap", wordBreak: "break-all", lineHeight: 1.5 }, logText || _("settings.emptyLog")))))) : /* @__PURE__ */ api.React.createElement(C.VStack, { align: "stretch", spacing: 2 }, statusText ? /* @__PURE__ */ api.React.createElement(C.Alert, { status: "warning", variant: "subtle", borderRadius: "md", fontSize: "xs" }, statusText) : null, /* @__PURE__ */ api.React.createElement(
      C.Box,
      {
        as: "textarea",
        value: logText,
        onChange: function(e) {
          setLogText(e.target.value);
        },
        placeholder: lang === "zh" ? "\u7C98\u8D34\u5D29\u6E83\u62A5\u544A\u6216\u65E5\u5FD7\u5185\u5BB9..." : "Paste crash report or log content...",
        h: "140px",
        p: 2,
        fontSize: "2xs",
        fontFamily: "monospace",
        borderWidth: "1px",
        borderColor: borderCol,
        borderRadius: "md",
        bg: codeBg,
        color: "inherit",
        resize: "vertical",
        w: "100%",
        _placeholder: { opacity: 0.4 }
      }
    ), /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2 }, /* @__PURE__ */ api.React.createElement(C.Button, { size: "sm", colorScheme: "blue", leftIcon: /* @__PURE__ */ api.React.createElement(Icons.Search, { size: 14 }), onClick: handleAnalyze, isDisabled: !logText.trim() }, _("app.analyze")), /* @__PURE__ */ api.React.createElement(C.Button, { size: "xs", variant: "outline", leftIcon: /* @__PURE__ */ api.React.createElement(Icons.File, { size: 13 }), onClick: function() {
      fileRef.current?.click();
    } }, _("settings.selectFile")), /* @__PURE__ */ api.React.createElement("input", { ref: fileRef, type: "file", accept: ".log,.txt", style: { display: "none" }, onChange: handleFileChange }))), /* @__PURE__ */ api.React.createElement(C.HStack, { spacing: 2, flexWrap: "wrap", pt: 1 }, launchingId !== void 0 ? /* @__PURE__ */ api.React.createElement(C.Button, { size: "xs", variant: "outline", leftIcon: /* @__PURE__ */ api.React.createElement(Icons.Terminal, { size: 13 }), onClick: openLogWindow }, _("crash.openLogWindow")) : null, /* @__PURE__ */ api.React.createElement(C.Button, { size: "xs", variant: "ghost", onClick: openFullAnalysis }, _("crash.openFull"))));
  };
}

// src/index.ts
function createExtension(api) {
  const host = api.getHostContext();
  return {
    homeWidget: {
      title: "Log Analysis",
      defaultWidth: 320,
      minWidth: 260,
      Component: createHomeWidget(api)
    },
    settingsPage: {
      Component: createSettingsPage(api)
    },
    customModal: {
      key: "crash-analyzer",
      title: "Crash Analyzer",
      size: "lg",
      isCentered: true,
      scrollBehavior: "inside",
      Component: createCrashAnalyzer(api)
    },
    slots: {
      ["ui.game_error.window_operations" /* GameErrorWindowOperations */]: {
        getItems(context) {
          return [
            {
              children: "\u76F4\u63A5\u5206\u6790",
              onClick: () => {
                host.actions.openCustomModal("crash-analyzer", {
                  launchingId: context.launchingId,
                  instanceId: context.instanceId,
                  summary: context.summary,
                  javaInfo: context.javaInfo
                });
              }
            }
          ];
        }
      }
    }
  };
}
var TOKEN = document.currentScript?.dataset?.extensionToken || "";
if (!TOKEN) throw new Error("Missing extension activation token");
if (typeof window.registerExtension !== "function") throw new Error("SJMCL host is unavailable");
window.registerExtension(function(api) {
  return createExtension(api);
}, TOKEN);

})();