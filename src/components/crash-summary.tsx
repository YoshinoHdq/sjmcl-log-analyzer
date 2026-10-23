import type { ExtensionFactoryApi } from "../types/host";
import type { CrashSummary } from "../engine/analyzer";
import { createT, Lang } from "../engine/locale";

export function createCrashSummaryBox(api: ExtensionFactoryApi) {
  const C = api.ChakraUI;

  return function CrashSummaryBox(props: { summary: CrashSummary; lang: Lang; compact?: boolean }) {
    const _ = createT(props.lang);
    const s = props.summary;

    const boxBg = C.useColorModeValue("red.50", "rgba(229,62,62,0.08)");
    const codeBg = C.useColorModeValue("blackAlpha.50", "blackAlpha.400");
    const titleColor = C.useColorModeValue("red.600", "red.300");
    const plainBg = C.useColorModeValue("green.50", "rgba(72,187,120,0.12)");
    const plainColor = C.useColorModeValue("green.700", "green.300");

    return (
      <C.Box p={props.compact ? 2.5 : 3} bg={boxBg} borderWidth="1px" borderColor="red.400" borderRadius="lg">
        <C.HStack spacing={2} mb={2} align="center">
          <C.Text fontSize="xs" fontWeight="bold" color={titleColor}>
            {_("crash.summaryTitle")}
          </C.Text>
        </C.HStack>

        <C.VStack align="stretch" spacing={2}>
          {s.description ? (
            <C.Text fontSize="xs">
              <C.Text as="span" fontWeight="medium">{_("crash.description")}: </C.Text>
              {s.description}
            </C.Text>
          ) : null}

          {s.exception ? (
            <C.Box bg={codeBg} px={2} py={1.5} borderRadius="sm">
              <C.Text fontSize="2xs" fontFamily="monospace" wordBreak="break-all" color={titleColor} lineHeight={1.5}>
                {s.exception}
              </C.Text>
            </C.Box>
          ) : null}

          {s.suspectedMods.length > 0 ? (
            <C.Box>
              <C.Text fontSize="xs" fontWeight="medium" mb={1}>{_("crash.suspectedMods")}:</C.Text>
              <C.Wrap spacing={1}>
                {s.suspectedMods.map(function (m, i) {
                  return (
                    <C.WrapItem key={i}>
                      <C.Badge colorScheme="red" variant="solid" fontSize="2xs">{m}</C.Badge>
                    </C.WrapItem>
                  );
                })}
              </C.Wrap>
            </C.Box>
          ) : null}

          {s.suspectedMods.length > 0 ? (
            <C.Box bg={plainBg} borderLeft="3px solid" borderColor="green.400" p={2} borderRadius="sm">
              <C.Text fontSize="2xs" fontWeight="bold" color={plainColor} mb={1}>
                {_("settings.simpleFix")}
              </C.Text>
              <C.Text fontSize="xs" lineHeight={1.6}>{_("crash.simpleModFix")}</C.Text>
            </C.Box>
          ) : null}

          {s.causedBy.length > 0 ? (
            <C.Box>
              <C.Text fontSize="xs" fontWeight="medium" mb={1}>{_("crash.causedBy")}:</C.Text>
              <C.VStack align="stretch" spacing={1}>
                {s.causedBy.map(function (line, i) {
                  return (
                    <C.Text key={i} fontSize="2xs" fontFamily="monospace" className="secondary-text" wordBreak="break-all" lineHeight={1.5}>
                      {line}
                    </C.Text>
                  );
                })}
              </C.VStack>
            </C.Box>
          ) : null}
        </C.VStack>
      </C.Box>
    );
  };
}
