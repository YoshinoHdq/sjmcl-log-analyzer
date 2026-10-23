import type { ExtensionFactoryApi } from "../types/host";
import { getSavedLang, setSavedLang, createT, langOptions } from "../engine/locale";
import { analyzeLogAsync, AnalysisResult } from "../engine/analyzer";
import { buildReport } from "../engine/report";
import { copyText } from "../utils/clipboard";
import { previewLog } from "../utils/log";
import { createVerdictCard } from "../components/verdict-card";
import { createCrashSummaryBox } from "../components/crash-summary";
import { createIssueList, issueKey, fixKey } from "../components/issue-list";
import { createIcons } from "../components/icons";

const SEV_OPTIONS = ["all", "critical", "high", "medium", "low"] as const;

export function createSettingsPage(api: ExtensionFactoryApi) {
  const { React } = api;
  const host = api.getHostContext();
  const C = api.ChakraUI;
  const VerdictCard = createVerdictCard(api);
  const CrashSummaryBox = createCrashSummaryBox(api);
  const IssueList = createIssueList(api);
  const Icons = createIcons(api);

  return function SettingsPage() {
    const [analysis, setAnalysis] = host.state.useExtensionState<any>("lastAnalysis", null);
    const [lastMeta, setLastMeta] = host.state.useExtensionState<any>("lastMeta", null);
    const [lang, setLangState] = host.state.useExtensionState("lang", getSavedLang());
    const [fixed, setFixed] = host.state.useExtensionState<Record<string, boolean>>("fixedIssues", {});
    const [logText, setLogText] = React.useState("");
    const [result, setResult] = React.useState<AnalysisResult | null>(null);
    const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
    const [loading, setLoading] = React.useState(false);
    const [statusText, setStatusText] = React.useState("");
    const [source, setSource] = React.useState("");
    const [timeText, setTimeText] = React.useState("");
    const [q, setQ] = React.useState("");
    const [sevFilter, setSevFilter] = React.useState<string>("all");
    const [catFilter, setCatFilter] = React.useState<string>("all");
    const [dragOver, setDragOver] = React.useState(false);
    const [previewTruncated, setPreviewTruncated] = React.useState(false);
    const fileRef = React.useRef<HTMLInputElement>(null);
    const resultsRef = React.useRef<HTMLDivElement>(null);
    const shouldScrollRef = React.useRef(false);
    const runIdRef = React.useRef(0);
    const fullTextRef = React.useRef<string | null>(null);
    const previewTextRef = React.useRef<string | null>(null);
    const persistReadyRef = React.useRef(false);
    const toast = C.useToast();
    const hostData = api.useHostData();
    const _ = createT(lang);

    const surfaceBg = C.useColorModeValue("blackAlpha.50", "whiteAlpha.50");
    const borderCol = C.useColorModeValue("blackAlpha.100", "whiteAlpha.200");
    const inputBg = C.useColorModeValue("blackAlpha.50", "blackAlpha.300");
    const dragBg = C.useColorModeValue("blue.50", "rgba(49,130,206,0.12)");

    React.useEffect(function () {
      if (analysis && !result) {
        setResult(analysis);
        if (lastMeta) {
          setSource(lastMeta.source || "");
          setTimeText(lastMeta.time || "");
        }
      }
    }, []);

    React.useEffect(function () {
      if (analysis && lastMeta && lastMeta.time && lastMeta.time !== timeText) {
        setResult(analysis);
        setSource(lastMeta.source || "");
        setTimeText(lastMeta.time);
      }
    }, [analysis, lastMeta]);

    React.useEffect(function () {
      let cancelled = false;
      (async function restoreFixed() {
        try {
          const raw = await host.actions.readFile("state.json", "string");
          const data = JSON.parse(raw);
          if (!cancelled && data && data.fixed && typeof data.fixed === "object") {
            setFixed(data.fixed);
          }
        } catch (_) {
          // no saved state yet
        }
        if (!cancelled) persistReadyRef.current = true;
      })();
      return function () { cancelled = true; };
    }, []);

    React.useEffect(function () {
      if (shouldScrollRef.current && result) {
        shouldScrollRef.current = false;
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, [result]);

    const lineCount = React.useMemo(
      () => (logText ? logText.split("\n").length : 0),
      [logText]
    );

    function stamp() {
      return new Date().toLocaleString(lang === "zh" ? "zh-CN" : "en-US", { hour12: false });
    }

    async function analyzeText(text: string, src: string) {
      const runId = ++runIdRef.current;
      setLoading(true);
      setStatusText(_("settings.analyzing"));
      try {
        const r = await analyzeLogAsync(text, {
          shouldCancel: function () { return runIdRef.current !== runId; },
          onProgress: function (ratio) {
            if (runIdRef.current === runId) {
              setStatusText(_("settings.analyzingPercent", Math.round(ratio * 100)));
            }
          },
        });
        if (!r || runIdRef.current !== runId) {
          if (runIdRef.current === runId) {
            toast({ title: _("settings.analysisFail"), status: "error", duration: 2000 });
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
        toast({ title: _("settings.emptyLog"), status: "warning", duration: 2000 });
        return;
      }
      const full = fullTextRef.current && previewTextRef.current === logText ? fullTextRef.current : text;
      await analyzeText(full, source || _("source.manual"));
    }

    function loadFile(file: File) {
      if (!/\.(log|txt)$/i.test(file.name)) {
        toast({ title: _("settings.analysisFail"), description: ".log / .txt only", status: "warning", duration: 2500 });
        return;
      }
      const reader = new FileReader();
      reader.onload = function (ev: any) {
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

    function handleFileChange(e: any) {
      const file = e.target.files?.[0];
      if (file) loadFile(file);
      if (fileRef.current) fileRef.current.value = "";
    }

    async function handleAnalyzeLatest() {
      const inst: any = hostData.selectedInstance;
      if (!inst || !inst.id) {
        toast({ title: _("settings.noInstance"), status: "warning", duration: 2500 });
        return;
      }
      setLoading(true);
      setStatusText(_("settings.fetchingLatest"));
      try {
        const text = await host.actions.invoke<string>("read_instance_file", {
          instanceId: inst.id,
          dirType: "Root",
          path: "logs/latest.log",
          mode: "string",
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
      } catch (e: any) {
        const msg = typeof e === "string" ? e : (e && e.message) || String(e);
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
        duration: 1800,
      });
    }

    async function handleAskAi() {
      if (!result) return;
      const ok = await copyText(buildReport(result, lang, { source, time: timeText }));
      toast({
        title: ok ? _("verdict.copied") : _("settings.analysisFail"),
        status: ok ? "success" : "error",
        duration: 1800,
      });
      try {
        await host.actions.openExternalLink("https://chat.deepseek.com/");
      } catch (_) {
        // user cancelled or the host refused the link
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

    function switchLang(newLang: "zh" | "en") {
      setLangState(newLang);
      setSavedLang(newLang);
    }

    function toggleExpand(key: string) {
      setExpanded(function (prev) {
        const next = { ...prev };
        next[key] = !next[key];
        return next;
      });
    }

    function toggleExpandAll(expand: boolean) {
      if (!result) return;
      const map: Record<string, boolean> = {};
      if (expand) filteredIssues.forEach(function (issue) { map[issueKey(issue)] = true; });
      setExpanded(map);
    }

    function toggleFixed(key: string) {
      const next = { ...fixed, [key]: !fixed[key] };
      setFixed(next);
      if (persistReadyRef.current) {
        void host.actions.writeFile("state.json", JSON.stringify({ fixed: next })).catch(function () {});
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
    const filteredIssues = issues.filter(function (issue) {
      if (sevFilter !== "all" && issue.severity !== sevFilter) return false;
      if (catFilter !== "all" && issue.category !== catFilter) return false;
      if (!query) return true;
      const hay = [
        issue.titleZh, issue.titleEn, issue.text,
        issue.descZh, issue.descEn, issue.fixZh, issue.fixEn,
      ].join("\n").toLowerCase();
      return hay.indexOf(query) !== -1;
    });

    return (
      <C.VStack align="stretch" spacing={4}>
        {/* Language switch */}
        <C.HStack justify="flex-end" align="center" spacing={2}>
          <C.Text fontSize="xs" className="secondary-text">{_("lang.label")}:</C.Text>
          {langOptions().map(function (opt) {
            return (
              <C.Button
                key={opt.value}
                size="xs"
                variant={lang === opt.value ? "solid" : "outline"}
                colorScheme={lang === opt.value ? "blue" : "gray"}
                onClick={function () { switchLang(opt.value); }}
              >
                {opt.label}
              </C.Button>
            );
          })}
        </C.HStack>

        {/* Input section with drag & drop */}
        <C.Box
          borderWidth="1px"
          borderStyle="dashed"
          borderColor={dragOver ? "blue.400" : borderCol}
          bg={dragOver ? dragBg : "transparent"}
          borderRadius="lg"
          p={3}
          transition="border-color 0.15s, background 0.15s"
          onDragOver={function (e: any) { e.preventDefault(); setDragOver(true); }}
          onDragLeave={function () { setDragOver(false); }}
          onDrop={function (e: any) {
            e.preventDefault();
            setDragOver(false);
            const file = e.dataTransfer?.files?.[0];
            if (file) loadFile(file);
          }}
        >
          <C.HStack justify="space-between" align="center" mb={2}>
            <C.Text fontSize="sm" fontWeight="bold">{_("settings.inputLabel")}</C.Text>
            <C.Button size="xs" variant="outline" leftIcon={<Icons.File size={13} />} onClick={function () { fileRef.current?.click(); }}>
              {_("settings.selectFile")}
            </C.Button>
          </C.HStack>

          <C.Box
            as="textarea"
            value={logText}
            onChange={function (e: any) {
              setLogText(e.target.value);
              setSource(_("source.manual"));
              if (previewTextRef.current !== null && e.target.value !== previewTextRef.current) {
                fullTextRef.current = null;
              }
              setPreviewTruncated(false);
            }}
            onPaste={function (e: any) {
              const text = e.clipboardData?.getData("text");
              if (typeof text === "string" && text.length > 200000) {
                e.preventDefault();
                const pv = previewLog(text);
                fullTextRef.current = text;
                previewTextRef.current = pv.text;
                setPreviewTruncated(pv.truncated);
                setLogText(pv.text);
                setSource(_("source.manual"));
                void analyzeText(text, _("source.manual"));
              }
            }}
            placeholder={_("settings.inputPlaceholder")}
            h="160px" p={2} fontSize="xs" fontFamily="monospace"
            borderWidth="1px" borderColor={borderCol} borderRadius="md"
            bg={inputBg} color="inherit" resize="vertical" w="100%"
            _placeholder={{ opacity: 0.4 }}
          />

          <C.HStack justify="space-between" align="center" mt={2} flexWrap="wrap">
            <C.HStack spacing={2} flexWrap="wrap">
              <C.Button size="sm" colorScheme="blue" leftIcon={<Icons.Search size={14} />} onClick={handleAnalyze} isDisabled={!logText.trim() || loading}>
                {_("app.analyze")}
              </C.Button>
              <C.Button size="sm" variant="outline" onClick={handleClear}>
                {_("app.clear")}
              </C.Button>
              <C.Button size="sm" variant="outline" colorScheme="teal" leftIcon={<Icons.Play size={13} />} onClick={handleAnalyzeLatest} isDisabled={loading}>
                {_("settings.analyzeLatest")}
              </C.Button>
            </C.HStack>
            <C.Text fontSize="2xs" className="secondary-text">
              {lineCount > 0 ? _("settings.lines", lineCount) + " · " : ""}
              {_("settings.dragHint")}
            </C.Text>
          </C.HStack>

          {source || timeText ? (
            <C.HStack spacing={2} mt={1.5} flexWrap="wrap">
              {source ? <C.Text fontSize="2xs" className="secondary-text">{_("verdict.source") + ": " + source}</C.Text> : null}
              {timeText ? <C.Text fontSize="2xs" className="secondary-text">{timeText}</C.Text> : null}
              {previewTruncated ? <C.Text fontSize="2xs" className="secondary-text">{_("settings.previewTruncated")}</C.Text> : null}
            </C.HStack>
          ) : null}
        </C.Box>

        {/* Results */}
        <C.Box ref={resultsRef}>
          {loading ? (
            <C.Box p={4} bg={surfaceBg} borderWidth="1px" borderColor={borderCol} borderRadius="lg">
              <C.HStack spacing={2} mb={3}>
                <C.Spinner size="sm" color="blue.400" />
                <C.Text fontSize="sm">{statusText || _("settings.analyzing")}</C.Text>
              </C.HStack>
              <C.Skeleton height="16px" mb={2} borderRadius="sm" />
              <C.SkeletonText noOfLines={3} spacing={2} />
            </C.Box>
          ) : result ? (
            <C.VStack align="stretch" spacing={3}>
              <VerdictCard
                result={result}
                lang={lang}
                source={source}
                time={timeText}
                onCopyReport={handleCopyReport}
              />

              {result.truncated ? (
                <C.Text fontSize="2xs" color="orange.400">{_("settings.truncated")}</C.Text>
              ) : null}

              {result.crashSummary ? (
                <CrashSummaryBox summary={result.crashSummary} lang={lang} />
              ) : null}

              <C.Box>
                <C.InputGroup size="sm" mb={2}>
                  <C.InputLeftElement pointerEvents="none">
                    <C.Box color="gray.400"><Icons.Search size={14} /></C.Box>
                  </C.InputLeftElement>
                  <C.Input
                    placeholder={_("settings.searchPlaceholder")}
                    value={q}
                    onChange={function (e: any) { setQ(e.target.value); }}
                    borderRadius="md"
                  />
                </C.InputGroup>

                <C.HStack spacing={2} flexWrap="wrap" mb={1.5}>
                  <C.Text fontSize="2xs" className="secondary-text" minW="28px">{_("settings.filterSeverity")}</C.Text>
                  {SEV_OPTIONS.map(function (sev) {
                    const active = sevFilter === sev;
                    const color = sev === "all" ? "gray" : sev === "critical" ? "red" : sev === "high" ? "orange" : sev === "medium" ? "yellow" : "blue";
                    return (
                      <C.Button
                        key={sev}
                        size="xs"
                        borderRadius="full"
                        colorScheme={color}
                        variant={active ? "solid" : "subtle"}
                        onClick={function () { setSevFilter(sev); }}
                      >
                        {sev === "all" ? _("settings.all") : _(("sev." + sev) as any)}
                      </C.Button>
                    );
                  })}
                </C.HStack>

                <C.HStack spacing={2} flexWrap="wrap">
                  <C.Text fontSize="2xs" className="secondary-text" minW="28px">{_("settings.filterCategory")}</C.Text>
                  <C.Button
                    size="xs"
                    borderRadius="full"
                    colorScheme="gray"
                    variant={catFilter === "all" ? "solid" : "subtle"}
                    onClick={function () { setCatFilter("all"); }}
                  >
                    {_("settings.all")}
                  </C.Button>
                  {categories.map(function (cat) {
                    const active = catFilter === cat;
                    const keyMap: Record<string, any> = {
                      memory: "cat.memory", mod: "cat.mod", net: "cat.net", render: "cat.render",
                      jvm: "cat.jvm", crash: "cat.crash", general: "cat.general",
                    };
                    return (
                      <C.Button
                        key={cat}
                        size="xs"
                        borderRadius="full"
                        colorScheme="cyan"
                        variant={active ? "solid" : "subtle"}
                        onClick={function () { setCatFilter(cat); }}
                      >
                        {_(keyMap[cat] || "cat.other")}
                      </C.Button>
                    );
                  })}
                </C.HStack>

                {uniqueFixKeys.length > 0 ? (
                  <C.HStack spacing={2} mt={2}>
                    <C.Text fontSize="2xs" className="secondary-text" flexShrink={0}>
                      {_("settings.fixedProgress", fixedCount, uniqueFixKeys.length)}
                    </C.Text>
                    <C.Progress
                      flex="1"
                      value={uniqueFixKeys.length ? (fixedCount / uniqueFixKeys.length) * 100 : 0}
                      size="xs"
                      colorScheme="green"
                      borderRadius="full"
                    />
                  </C.HStack>
                ) : null}
              </C.Box>

              <C.HStack justify="space-between" align="center">
                <C.Text fontSize="sm" fontWeight="bold">
                  {_("settings.result") + " (" + filteredIssues.length + "/" + issues.length + ")"}
                </C.Text>
                <C.HStack spacing={1}>
                  <C.Button size="xs" variant="ghost" onClick={function () { toggleExpandAll(true); }}>{_("settings.expandAll")}</C.Button>
                  <C.Button size="xs" variant="ghost" onClick={function () { toggleExpandAll(false); }}>{_("settings.collapseAll")}</C.Button>
                </C.HStack>
              </C.HStack>

              {filteredIssues.length > 0 ? (
                <IssueList
                  issues={filteredIssues}
                  lang={lang}
                  expanded={expanded}
                  onToggle={toggleExpand}
                  fixed={fixed}
                  onToggleFixed={toggleFixed}
                />
              ) : (
                <C.Box p={6} textAlign="center" borderWidth="1px" borderStyle="dashed" borderColor={borderCol} borderRadius="lg">
                  <C.Text fontSize="sm" className="secondary-text">{_("settings.noMatch")}</C.Text>
                  <C.Button size="xs" variant="outline" mt={3} onClick={resetFilters}>{_("settings.resetFilters")}</C.Button>
                </C.Box>
              )}

              <C.Box p={4} bg={surfaceBg} borderWidth="1px" borderColor={borderCol} borderRadius="lg">
                <C.Text fontSize="sm" fontWeight="bold">{_("help.title")}</C.Text>
                <C.Text fontSize="xs" className="secondary-text" mt={1} lineHeight={1.6}>{_("help.body")}</C.Text>
                <C.HStack spacing={2} mt={3} flexWrap="wrap">
                  <C.Button size="sm" colorScheme="green" leftIcon={<Icons.Play size={13} />} onClick={handleAskAi}>
                    {_("help.copyAndOpen")}
                  </C.Button>
                  <C.Button size="sm" variant="outline" leftIcon={<Icons.Copy size={13} />} onClick={handleCopyReport}>
                    {_("verdict.copyReport")}
                  </C.Button>
                </C.HStack>
              </C.Box>
            </C.VStack>
          ) : (
            <C.Box p={8} textAlign="center" borderWidth="1px" borderStyle="dashed" borderColor={borderCol} borderRadius="lg">
              <C.Flex boxSize={10} borderRadius="full" bg={surfaceBg} align="center" justify="center" mx="auto" mb={3} color="gray.400">
                <Icons.File size={20} />
              </C.Flex>
              <C.Text fontSize="sm" fontWeight="medium">{_("settings.emptyState")}</C.Text>
              <C.Text fontSize="xs" className="secondary-text" mt={1}>{_("settings.emptyStateHint")}</C.Text>
            </C.Box>
          )}
        </C.Box>

        {!loading && statusText && !result ? (
          <C.Alert status="error" variant="subtle" borderRadius="md" fontSize="xs">
            {statusText}
          </C.Alert>
        ) : null}

        {/* Version / About */}
        <C.Divider />
        <C.HStack justify="center" spacing={4}>
          <C.Text fontSize="xs" className="secondary-text">Log Probe v1.1.0</C.Text>
          <C.Text fontSize="xs" className="secondary-text">{_("version.author")}: hemekewayoshino</C.Text>
        </C.HStack>
      </C.VStack>
    );
  };
}
