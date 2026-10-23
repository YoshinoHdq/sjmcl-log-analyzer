import type { ExtensionFactoryApi } from "../types/host";
import type { AnalysisIssue } from "../engine/analyzer";
import { createT, Lang } from "../engine/locale";
import { createIcons } from "./icons";
import { copyText } from "../utils/clipboard";

export function issueKey(issue: AnalysisIssue): string {
  return issue.category + "|" + issue.titleEn + "|" + issue.line;
}

export function fixKey(issue: AnalysisIssue): string {
  return issue.category + "|" + issue.titleEn;
}

const SEV_COLOR: Record<string, string> = { critical: "red", high: "orange", medium: "yellow", low: "blue" };
const CAT_COLOR: Record<string, string> = {
  memory: "red", mod: "red", net: "yellow", render: "orange",
  jvm: "purple", crash: "red", general: "cyan",
};
const CAT_KEY: Record<string, string> = {
  memory: "cat.memory", mod: "cat.mod", net: "cat.net", render: "cat.render",
  jvm: "cat.jvm", crash: "cat.crash", general: "cat.general",
};

export function createIssueList(api: ExtensionFactoryApi) {
  const C = api.ChakraUI;
  const Icons = createIcons(api);

  return function IssueList(props: {
    issues: AnalysisIssue[];
    lang: Lang;
    compact?: boolean;
    expanded?: Record<string, boolean>;
    onToggle?: (key: string) => void;
    fixed?: Record<string, boolean>;
    onToggleFixed?: (key: string) => void;
  }) {
    const _ = createT(props.lang);
    const toast = C.useToast();
    const surfaceBg = C.useColorModeValue("blackAlpha.50", "whiteAlpha.50");
    const borderCol = C.useColorModeValue("blackAlpha.100", "whiteAlpha.200");
    const codeBg = C.useColorModeValue("blackAlpha.50", "blackAlpha.400");
    const fixBg = C.useColorModeValue("blue.50", "rgba(49,130,206,0.12)");
    const plainBg = C.useColorModeValue("green.50", "rgba(72,187,120,0.12)");
    const plainColor = C.useColorModeValue("green.700", "green.300");

    async function copy(text: string) {
      const ok = await copyText(text);
      toast({
        title: ok ? _("verdict.copied") : _("settings.analysisFail"),
        status: ok ? "success" : "error",
        duration: 1500,
      });
    }

    function sevLabel(s: string) {
      return _(("sev." + s) as any);
    }
    function catLabel(c: string) {
      return _(CAT_KEY[c] || "cat.other");
    }

    if (props.compact) {
      return (
        <C.VStack align="stretch" spacing={2}>
          {props.issues.map((issue, idx) => (
            <C.Box
              key={issueKey(issue) + ":" + idx}
              p={2.5}
              bg={surfaceBg}
              borderWidth="1px"
              borderColor={borderCol}
              borderLeftWidth="3px"
              borderLeftColor={SEV_COLOR[issue.severity] + ".400"}
              borderRadius="md"
            >
              <C.HStack spacing={2} align="center" mb={1} flexWrap="wrap">
                <C.Badge colorScheme={SEV_COLOR[issue.severity]} variant="solid" fontSize="2xs">
                  {sevLabel(issue.severity)}
                </C.Badge>
                <C.Badge colorScheme={CAT_COLOR[issue.category] || "gray"} variant="subtle" fontSize="2xs">
                  {catLabel(issue.category)}
                </C.Badge>
                <C.Text fontSize="xs" fontWeight="medium" noOfLines={1}>
                  {props.lang === "zh" ? issue.titleZh : issue.titleEn}
                </C.Text>
                <C.Text fontSize="2xs" className="secondary-text" ml="auto">{"#" + issue.line}</C.Text>
              </C.HStack>
              <C.Text fontSize="2xs" whiteSpace="pre-wrap" lineHeight={1.5} color={plainColor}>
                {_("settings.simpleFix") + ": " + (props.lang === "zh" ? issue.simpleZh : issue.simpleEn)}
              </C.Text>
            </C.Box>
          ))}
        </C.VStack>
      );
    }

    return (
      <C.VStack align="stretch" spacing={2}>
        {props.issues.map((issue) => {
          const key = issueKey(issue);
          const fKey = fixKey(issue);
          const isExp = !!props.expanded?.[key];
          const isFixed = !!props.fixed?.[fKey];
          const title = props.lang === "zh" ? issue.titleZh : issue.titleEn;
          const desc = props.lang === "zh" ? issue.descZh : issue.descEn;
          const fix = props.lang === "zh" ? issue.fixZh : issue.fixEn;
          const simple = props.lang === "zh" ? issue.simpleZh : issue.simpleEn;

          return (
            <C.Box
              key={key}
              borderWidth="1px"
              borderColor={borderCol}
              borderLeftWidth="3px"
              borderLeftColor={SEV_COLOR[issue.severity] + ".400"}
              borderRadius="md"
              overflow="hidden"
              opacity={isFixed ? 0.65 : 1}
              transition="opacity 0.15s"
            >
              <C.HStack
                p={2.5}
                spacing={2}
                align="center"
                cursor="pointer"
                onClick={() => props.onToggle?.(key)}
                bg={isExp ? surfaceBg : "transparent"}
              >
                <C.Badge colorScheme={SEV_COLOR[issue.severity]} variant="solid" fontSize="2xs" flexShrink={0}>
                  {sevLabel(issue.severity)}
                </C.Badge>
                <C.Badge colorScheme={CAT_COLOR[issue.category] || "gray"} variant="subtle" fontSize="2xs" flexShrink={0}>
                  {catLabel(issue.category)}
                </C.Badge>
                <C.Text
                  fontSize="sm"
                  fontWeight="medium"
                  noOfLines={1}
                  flex="1"
                  textDecoration={isFixed ? "line-through" : undefined}
                >
                  {title}
                </C.Text>
                <C.Text fontSize="2xs" className="secondary-text" flexShrink={0}>{"#" + issue.line}</C.Text>
                <C.IconButton
                  aria-label={_("settings.copy")}
                  size="xs"
                  variant="ghost"
                  icon={<Icons.Copy size={14} />}
                  onClick={(e: any) => { e.stopPropagation(); copy(issue.text); }}
                  flexShrink={0}
                />
                <C.Box
                  as="span"
                  color="gray.400"
                  flexShrink={0}
                  transition="transform 0.15s"
                  transform={isExp ? "rotate(180deg)" : undefined}
                  display="inline-flex"
                >
                  <Icons.Chevron size={14} />
                </C.Box>
              </C.HStack>

              <C.Collapse in={isExp}>
                <C.VStack align="stretch" spacing={2} p={2.5} pt={0}>
                  <C.Box bg={codeBg} p={2} borderRadius="sm" position="relative">
                    <C.Text
                      fontSize="2xs"
                      fontFamily="monospace"
                      lineHeight={1.5}
                      whiteSpace="pre-wrap"
                      wordBreak="break-all"
                      pr={8}
                    >
                      {issue.text}
                    </C.Text>
                    <C.IconButton
                      aria-label={_("settings.copy")}
                      size="xs"
                      variant="ghost"
                      position="absolute"
                      top={1}
                      right={1}
                      icon={<Icons.Copy size={12} />}
                      onClick={() => copy(issue.text)}
                    />
                  </C.Box>

                  {desc ? <C.Text fontSize="xs" className="secondary-text">{desc}</C.Text> : null}

                  {simple ? (
                    <C.Box bg={plainBg} borderLeft="3px solid" borderColor="green.400" p={2} borderRadius="sm">
                      <C.HStack justify="space-between" align="flex-start" spacing={2}>
                        <C.Box>
                          <C.Text fontSize="2xs" fontWeight="bold" color={plainColor} mb={1}>
                            {_("settings.simpleFix")}
                          </C.Text>
                          <C.Text fontSize="xs" whiteSpace="pre-wrap" lineHeight={1.6}>{simple}</C.Text>
                        </C.Box>
                        <C.IconButton
                          aria-label={_("settings.copy")}
                          size="xs"
                          variant="ghost"
                          icon={<Icons.Copy size={12} />}
                          onClick={() => copy(simple)}
                          flexShrink={0}
                        />
                      </C.HStack>
                    </C.Box>
                  ) : null}

                  {fix ? (
                    <C.Box bg={fixBg} borderLeft="3px solid" borderColor="blue.400" p={2} borderRadius="sm">
                      <C.HStack justify="space-between" align="flex-start" spacing={2}>
                        <C.Text fontSize="xs" whiteSpace="pre-wrap" lineHeight={1.5}>
                          {_("settings.suggestion") + ": " + fix}
                        </C.Text>
                        <C.IconButton
                          aria-label={_("settings.copy")}
                          size="xs"
                          variant="ghost"
                          icon={<Icons.Copy size={12} />}
                          onClick={() => copy(fix)}
                          flexShrink={0}
                        />
                      </C.HStack>
                      {props.onToggleFixed ? (
                        <C.Checkbox
                          size="sm"
                          mt={2}
                          isChecked={isFixed}
                          onChange={() => props.onToggleFixed?.(fKey)}
                          colorScheme="green"
                        >
                          <C.Text fontSize="2xs">{_("settings.markFixed")}</C.Text>
                        </C.Checkbox>
                      ) : null}
                    </C.Box>
                  ) : null}
                </C.VStack>
              </C.Collapse>
            </C.Box>
          );
        })}
      </C.VStack>
    );
  };
}
