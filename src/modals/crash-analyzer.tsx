import type { ExtensionFactoryApi } from "../types/host";
import { getSavedLang, createT } from "../engine/locale";
import { analyzeLogAsync, AnalysisResult } from "../engine/analyzer";
import { createCrashSummaryBox } from "../components/crash-summary";
import { createVerdictCard } from "../components/verdict-card";
import { createIssueList } from "../components/issue-list";
import { createIcons } from "../components/icons";

export function createCrashAnalyzer(api: ExtensionFactoryApi) {
  const { React } = api;
  const host = api.getHostContext();
  const C = api.ChakraUI;
  const CrashSummaryBox = createCrashSummaryBox(api);
  const VerdictCard = createVerdictCard(api);
  const IssueList = createIssueList(api);
  const Icons = createIcons(api);

  return function CrashAnalyzer(props: { params?: any; close: () => void }) {
    const [lang] = host.state.useExtensionState("lang", getSavedLang());
    const _ = createT(lang);
    const [logText, setLogText] = React.useState("");
    const [result, setResult] = React.useState<AnalysisResult | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [statusText, setStatusText] = React.useState("");
    const [instanceInfo, setInstanceInfo] = React.useState("");
    const fileRef = React.useRef<HTMLInputElement>(null);

    const surfaceBg = C.useColorModeValue("blackAlpha.50", "whiteAlpha.50");
    const borderCol = C.useColorModeValue("blackAlpha.100", "whiteAlpha.200");
    const codeBg = C.useColorModeValue("blackAlpha.50", "blackAlpha.400");

    const ctx = props.params;
    const launchingId = ctx && typeof ctx.launchingId === "number" ? ctx.launchingId : undefined;

    React.useEffect(function () {
      let cancelled = false;

      async function run() {
        if (ctx && ctx.summary) {
          const si = ctx.summary;
          setInstanceInfo(si.name + " (" + si.version + ", " + (si.modLoader?.loaderType || "Unknown") + ")");
        }
        if (launchingId === undefined) {
          if (!cancelled) {
            setStatusText(_("crash.noReportStructure"));
            setLoading(false);
          }
          return;
        }

        setStatusText(lang === "zh" ? "正在获取游戏日志..." : "Fetching game log...");
        try {
          const resp = await host.actions.invoke("retrieve_game_log", { launchingId: launchingId });
          if (cancelled) return;

          const lines = Array.isArray(resp)
            ? resp
            : (typeof resp === "string" && resp.length > 0 ? resp.split("\n") : null);
          if (lines && lines.length > 0) {
            const text = lines.join("\n");
            setLogText(text);
            setStatusText(_("settings.analyzing"));
            const r = await analyzeLogAsync(text, { shouldCancel: function () { return cancelled; } });
            if (cancelled) return;
            if (r) {
              setResult(r);
              setStatusText("");
            } else {
              setStatusText(lang === "zh" ? "分析完成" : "Analysis done");
            }
          } else {
            setStatusText(lang === "zh"
              ? "日志为空或尚未生成，可手动粘贴日志内容。"
              : "Log is empty or not generated yet. Paste the log manually.");
          }
          if (!cancelled) setLoading(false);
        } catch (err: any) {
          if (cancelled) return;
          const errMsg = typeof err === "string" ? err : (err && err.message ? err.message : String(err));
          setStatusText((lang === "zh" ? "获取失败: " : "Failed: ") + errMsg);
          setLoading(false);
        }
      }

      void run();
      return function () { cancelled = true; };
    }, []);

    async function analyzeText(text: string) {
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

    function handleFileChange(e: any) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev: any) {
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
      if (launchingId === undefined) return;
      try {
        await host.actions.invoke("open_game_log_window", { launchingId: launchingId });
      } catch (e: any) {
        const msg = typeof e === "string" ? e : (e && e.message) || String(e);
        setStatusText(msg);
      }
    }

    function openFullAnalysis() {
      host.actions.navigate("/settings/extension/" + api.identifier);
      props.close();
    }

    return (
      <C.VStack align="stretch" spacing={3} p={2}>
        <C.HStack justify="space-between" align="center">
          <C.HStack spacing={2}>
            <C.Text fontSize="md" fontWeight="bold">{_("crash.title")}</C.Text>
            <C.Badge colorScheme="red" variant="subtle" fontSize="2xs">{_("crash.quickSummary")}</C.Badge>
          </C.HStack>
          <C.Button size="xs" variant="ghost" onClick={props.close}>{_("crash.close")}</C.Button>
        </C.HStack>

        {instanceInfo ? (
          <C.Box px={2} py={1.5} bg={surfaceBg} borderWidth="1px" borderColor={borderCol} borderRadius="sm">
            <C.Text fontSize="xs" className="secondary-text">{instanceInfo}</C.Text>
          </C.Box>
        ) : null}

        {loading ? (
          <C.Box p={4} bg={surfaceBg} borderWidth="1px" borderColor={borderCol} borderRadius="lg">
            <C.HStack spacing={2} mb={3}>
              <C.Spinner size="sm" color="blue.400" />
              <C.Text fontSize="sm">{statusText || _("settings.analyzing")}</C.Text>
            </C.HStack>
            <C.SkeletonText noOfLines={4} spacing={2} />
          </C.Box>
        ) : result ? (
          <C.Tabs variant="line" colorScheme="blue" size="sm" isLazy>
            <C.TabList>
              <C.Tab>{_("crash.tabSummary")}</C.Tab>
              <C.Tab>{_("crash.tabIssues", result.issues.length)}</C.Tab>
              <C.Tab>{_("crash.tabLog")}</C.Tab>
            </C.TabList>
            <C.TabPanels>
              <C.TabPanel px={0} pt={3}>
                <C.VStack align="stretch" spacing={3}>
                  <VerdictCard result={result} lang={lang} source={instanceInfo || undefined} compact />
                  {result.crashSummary ? (
                    <CrashSummaryBox summary={result.crashSummary} lang={lang} />
                  ) : (
                    <C.Text fontSize="xs" className="secondary-text">{_("crash.noReportStructure")}</C.Text>
                  )}
                  {result.issues.length > 0 ? (
                    <IssueList issues={result.issues.slice(0, 3)} lang={lang} compact />
                  ) : null}
                </C.VStack>
              </C.TabPanel>
              <C.TabPanel px={0} pt={3}>
                <C.Box maxH="320px" overflowY="auto" pr={1}>
                  <IssueList issues={result.issues} lang={lang} compact />
                </C.Box>
              </C.TabPanel>
              <C.TabPanel px={0} pt={3}>
                <C.Box bg={codeBg} p={2} borderRadius="md" maxH="320px" overflowY="auto">
                  <C.Text fontSize="2xs" fontFamily="monospace" whiteSpace="pre-wrap" wordBreak="break-all" lineHeight={1.5}>
                    {logText || _("settings.emptyLog")}
                  </C.Text>
                </C.Box>
              </C.TabPanel>
            </C.TabPanels>
          </C.Tabs>
        ) : (
          <C.VStack align="stretch" spacing={2}>
            {statusText ? (
              <C.Alert status="warning" variant="subtle" borderRadius="md" fontSize="xs">{statusText}</C.Alert>
            ) : null}
            <C.Box
              as="textarea"
              value={logText}
              onChange={function (e: any) { setLogText(e.target.value); }}
              placeholder={lang === "zh" ? "粘贴崩溃报告或日志内容..." : "Paste crash report or log content..."}
              h="140px" p={2} fontSize="2xs" fontFamily="monospace"
              borderWidth="1px" borderColor={borderCol} borderRadius="md"
              bg={codeBg} color="inherit" resize="vertical" w="100%"
              _placeholder={{ opacity: 0.4 }}
            />
            <C.HStack spacing={2}>
              <C.Button size="sm" colorScheme="blue" leftIcon={<Icons.Search size={14} />} onClick={handleAnalyze} isDisabled={!logText.trim()}>
                {_("app.analyze")}
              </C.Button>
              <C.Button size="xs" variant="outline" leftIcon={<Icons.File size={13} />} onClick={function () { fileRef.current?.click(); }}>
                {_("settings.selectFile")}
              </C.Button>
              <input ref={fileRef} type="file" accept=".log,.txt" style={{ display: "none" }} onChange={handleFileChange} />
            </C.HStack>
          </C.VStack>
        )}

        <C.HStack spacing={2} flexWrap="wrap" pt={1}>
          {launchingId !== undefined ? (
            <C.Button size="xs" variant="outline" leftIcon={<Icons.Terminal size={13} />} onClick={openLogWindow}>
              {_("crash.openLogWindow")}
            </C.Button>
          ) : null}
          <C.Button size="xs" variant="ghost" onClick={openFullAnalysis}>
            {_("crash.openFull")}
          </C.Button>
        </C.HStack>
      </C.VStack>
    );
  };
}
