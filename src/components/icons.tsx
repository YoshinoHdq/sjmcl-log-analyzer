import type { ExtensionFactoryApi } from "../types/host";

export function createIcons(api: ExtensionFactoryApi) {
  const React = api.React;

  function make(paths: string[]) {
    return function Icon(props: { size?: number }) {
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
          style: { flexShrink: 0 },
        },
        paths.map((d, i) => React.createElement("path", { key: i, d }))
      );
    };
  }

  return {
    Copy: make([
      "M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3",
      "M5 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z",
    ]),
    Check: make(["M20 6 9 17l-5-5"]),
    Alert: make([
      "M12 9v4",
      "M12 17h.01",
      "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
    ]),
    Search: make(["m21 21-4.3-4.3", "M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z"]),
    File: make(["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8", "M16 17H8", "M10 9H8"]),
    Chevron: make(["m6 9 6 6 6-6"]),
    Play: make(["m5 3 14 9-14 9V3z"]),
    Terminal: make(["m4 17 6-6-6-6", "M12 19h8"]),
    Filter: make(["M22 3H2l8 9.5V19l4 2v-8.5z"]),
  };
}
