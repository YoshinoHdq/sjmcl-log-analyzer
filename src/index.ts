import type { ExtensionFactoryApi, ExtensionRegistration } from "./types/host";
import { ExtensionUISlotKey } from "./types/host";
import { createHomeWidget } from "./widgets/home-widget";
import { createSettingsPage } from "./pages/settings-page";
import { createCrashAnalyzer } from "./modals/crash-analyzer";

function createExtension(api: ExtensionFactoryApi): ExtensionRegistration {
  const host = api.getHostContext();
  return {
    homeWidget: {
      title: "Log Analysis",
      defaultWidth: 320,
      minWidth: 260,
      Component: createHomeWidget(api),
    },
    settingsPage: {
      Component: createSettingsPage(api),
    },
    customModal: {
      key: "crash-analyzer",
      title: "Crash Analyzer",
      size: "lg",
      isCentered: true,
      scrollBehavior: "inside",
      Component: createCrashAnalyzer(api),
    },
    slots: {
      [ExtensionUISlotKey.GameErrorWindowOperations]: {
        getItems(context) {
          return [
            {
              children: "直接分析",
              onClick: () => {
                host.actions.openCustomModal("crash-analyzer", {
                  launchingId: context.launchingId,
                  instanceId: context.instanceId,
                  summary: context.summary,
                  javaInfo: context.javaInfo,
                });
              },
            },
          ];
        },
      },
    },
  };
}

// Registration
var TOKEN = document.currentScript?.dataset?.extensionToken || "";
if (!TOKEN) throw new Error("Missing extension activation token");
if (typeof window.registerExtension !== "function") throw new Error("SJMCL host is unavailable");
window.registerExtension(function (api) {
  return createExtension(api);
}, TOKEN);
