import type { ExtensionFactoryApi } from "../types/host";
import type { AnalysisResult } from "../engine/analyzer";
import { createT, Lang } from "../engine/locale";
import { createIcons } from "./icons";

export interface VerdictCardProps {
  result: AnalysisResult;
  lang: Lang;
  source?: string;
  time?: string;
  compact?: boolean;
  onCopyReport?: () => void;
}

export function createVerdictCard(api: ExtensionFactoryApi) {
  const C = api.ChakraUI;
  const Icons = createIcons(api);

  return function VerdictCard(props: VerdictCardProps) {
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
      { key: "low", n: r.lowCount, color: "blue" },
    ];

    return (
      <C.Box p={props.compact ? 3 : 4} bg={surfaceBg} borderWidth="1px" borderColor={borderCol} borderRadius="lg">
        <C.HStack align="flex-start" spacing={3}>
          <C.Flex
            boxSize={props.compact ? 8 : 10}
            borderRadius="full"
            bg={tone + ".500"}
            color="white"
            align="center"
            justify="center"
            flexShrink={0}
            mt={0.5}
          >
            {total === 0 ? <Icons.Check size={props.compact ? 16 : 20} /> : <Icons.Alert size={props.compact ? 16 : 20} />}
          </C.Flex>

          <C.Box flex="1" minW={0}>
            <C.Text fontSize={props.compact ? "sm" : "md"} fontWeight="bold" lineHeight={1.35}>
              {headline}
            </C.Text>
            {top ? (
              <C.Text fontSize="xs" className="secondary-text" mt={1} noOfLines={2}>
                {_("verdict.topIssue") + ": " + (props.lang === "zh" ? top.titleZh : top.titleEn)}
              </C.Text>
            ) : null}
            {top && (props.lang === "zh" ? top.simpleZh : top.simpleEn) ? (
              <C.Box mt={2} bg={plainBg} px={2} py={1.5} borderRadius="sm">
                <C.Text fontSize="2xs" fontWeight="bold" color={plainColor} mb={0.5}>
                  {_("verdict.quickFix")}
                </C.Text>
                <C.Text
                  fontSize="xs"
                  whiteSpace="pre-wrap"
                  lineHeight={1.5}
                  noOfLines={props.compact ? 2 : undefined}
                >
                  {props.lang === "zh" ? top.simpleZh : top.simpleEn}
                </C.Text>
              </C.Box>
            ) : null}
            <C.HStack spacing={2} mt={1.5} flexWrap="wrap">
              {props.source ? (
                <C.Text fontSize="2xs" className="secondary-text" noOfLines={1}>
                  {_("verdict.source") + ": " + props.source}
                </C.Text>
              ) : null}
              {props.time ? <C.Text fontSize="2xs" className="secondary-text">{props.time}</C.Text> : null}
              <C.Text fontSize="2xs" className="secondary-text">{_("settings.totalLines", r.totalLines)}</C.Text>
            </C.HStack>
          </C.Box>

          {props.onCopyReport ? (
            <C.Tooltip label={_("verdict.copyReport")} hasArrow>
              <C.Button size="xs" variant="outline" onClick={props.onCopyReport} flexShrink={0} leftIcon={<Icons.Copy size={13} />}>
                <C.Text as="span" display={{ base: "none", md: "inline" }}>{_("verdict.copyReport")}</C.Text>
              </C.Button>
            </C.Tooltip>
          ) : null}
        </C.HStack>

        <C.HStack spacing={2} mt={3} flexWrap="wrap">
          {counts.map((c) => (
            <C.Badge key={c.key} colorScheme={c.color} variant="subtle" px={2} py={1} borderRadius="md" fontSize="2xs">
              {_(("sev." + c.key) as any) + " " + c.n}
            </C.Badge>
          ))}
        </C.HStack>

        {total > 0 ? (
          <C.HStack spacing={0} h="4px" mt={2} borderRadius="full" overflow="hidden" bg={barBg}>
            {counts.map((c) =>
              c.n > 0 ? <C.Box key={c.key} flex={c.n} bg={c.color + ".400"} /> : null
            )}
          </C.HStack>
        ) : null}
      </C.Box>
    );
  };
}
