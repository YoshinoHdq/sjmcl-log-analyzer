import type { ExtensionFactoryApi } from "../types/host";
import { getSavedLang, createT } from "../engine/locale";
import { analyzeLogAsync } from "../engine/analyzer";
import { createIcons } from "../components/icons";

const SEV_COLOR: Record<string, string> = { critical: "red", high: "orange", medium: "yellow", low: "blue" };

export function createHomeWidget(api: ExtensionFactoryApi) {
  const { React } = api;
  const C = api.ChakraUI;
  const host = api.getHostContext();
  const Icons = createIcons(api);

  return function HomeWidget() {
    const [analysis, setAnalysis] = host.state.useExtensionState<any>("lastAnalysis", null);
    const [meta, setMeta] = host.state.useExtensionState<any>("lastMeta", null);
    const [lang] = host.state.useExtensionState("lang", getSavedLang());
    const [busy, setBusy] = React.useState(false);
    const hostData = api.useHostData();
    const toast = C.useToast();
    const _ = createT(lang);

    const surfaceBg = C.useColorModeValue("blackAlpha.50", "whiteAlpha.50");
    const borderCol = C.useColorModeValue("blackAlpha.100", "whiteAlpha.200");

    const total = analysis
      ? analysis.criticalCount + analysis.highCount + analysis.medCount + analysis.lowCount
      : 0;
    const tone = analysis
      ? analysis.criticalCount > 0 ? "red"
        : analysis.highCount > 0 ? "orange"
        : total > 0 ? "yellow" : "green"
      : "gray";
    const topIssues = analysis ? analysis.issues.slice(0, 2) : [];

    let headline = _("widget.ready");
    if (analysis) {
      if (analysis.criticalCount > 0) headline = _("verdict.critical", analysis.criticalCount);
      else if (analysis.highCount > 0) headline = _("verdict.high", analysis.highCount);
      else if (total > 0) headline = _("verdict.other", total);
      else headline = _("verdict.good");
    }

    React.useEffect(function () {
      if (typeof host.actions.setHomeWidgetTitle !== "function") return;
      const title = analysis
        ? (total > 0 ? _("widget.titleWithCount", total) : _("widget.title"))
        : _("widget.title");
      host.actions.setHomeWidgetTitle(title);
    }, [analysis, lang]);

    async function analyzeLatest() {
      const inst: any = hostData.selectedInstance;
      if (!inst || !inst.id) {
        toast({ title: _("settings.noInstance"), status: "warning", duration: 2500 });
        return;
      }
      setBusy(true);
      try {
        const text = await host.actions.invoke<string>("read_instance_file", {
          instanceId: inst.id,
          dirType: "Root",
          path: "logs/latest.log",
          mode: "string",
        });
        if (typeof text === "string" && text.trim().length > 0) {
          const r = await analyzeLogAsync(text);
          if (r) {
            const t = new Date().toLocaleString(lang === "zh" ? "zh-CN" : "en-US", { hour12: false });
            setAnalysis(r);
            setMeta({ source: _("source.latest", inst.name), time: t });
            toast({
              title: _("settings.analysisDone"),
              description: _("settings.issueCount", r.issues.length),
              status: r.criticalCount > 0 ? "warning" : "success",
              duration: 2200,
            });
          }
        } else {
          toast({ title: _("settings.latestFail") + ": empty", status: "error", duration: 2500 });
        }
      } catch (e: any) {
        const msg = typeof e === "string" ? e : (e && e.message) || String(e);
        toast({ title: _("settings.latestFail"), description: msg, status: "error", duration: 3000 });
      } finally {
        setBusy(false);
      }
    }

    return (
      <C.VStack align="stretch" spacing={3}>
        <C.HStack justify="space-between" align="center">
          <C.HStack spacing={2} align="center">
            <C.Box boxSize="8px" borderRadius="full" bg={tone + ".400"} />
            <C.Text fontSize="sm" fontWeight="bold">{_("widget.title")}</C.Text>
          </C.HStack>
          <C.Badge colorScheme={tone} variant="subtle" fontSize="2xs">
            {analysis ? _("widget.found") + " " + total : _("widget.none")}
          </C.Badge>
        </C.HStack>

        <C.Text fontSize="xs" fontWeight="medium" noOfLines={2} lineHeight={1.4}>
          {headline}
        </C.Text>

        {analysis && topIssues.length > 0 ? (
          <C.VStack align="stretch" spacing={1}>
            {topIssues.map(function (issue, idx) {
              return (
                <C.HStack key={idx} spacing={1.5} align="center">
                  <C.Badge colorScheme={SEV_COLOR[issue.severity] || "gray"} variant="solid" fontSize="2xs" flexShrink={0}>
                    {_(("sev." + issue.severity) as any)}
                  </C.Badge>
                  <C.Text fontSize="2xs" noOfLines={1} flex="1">
                    {lang === "zh" ? issue.titleZh : issue.titleEn}
                  </C.Text>
                </C.HStack>
              );
            })}
          </C.VStack>
        ) : null}

        {analysis && meta ? (
          <C.Box bg={surfaceBg} borderWidth="1px" borderColor={borderCol} borderRadius="sm" px={2} py={1}>
            <C.Text fontSize="2xs" className="secondary-text" noOfLines={1}>
              {(meta.source || "") + (meta.time ? " · " + meta.time : "")}
            </C.Text>
          </C.Box>
        ) : null}

        <C.HStack spacing={2}>
          <C.Button
            size="sm"
            flex="1"
            colorScheme="blue"
            leftIcon={<Icons.Play size={13} />}
            isLoading={busy}
            loadingText={_("widget.fetching")}
            onClick={analyzeLatest}
          >
            {analysis ? _("widget.reanalyze") : _("widget.analyzeLatest")}
          </C.Button>
          <C.Button
            size="sm"
            variant="outline"
            onClick={function () { host.actions.navigate("/settings/extension/" + api.identifier); }}
          >
            {_("widget.details")}
          </C.Button>
        </C.HStack>
      </C.VStack>
    );
  };
}
