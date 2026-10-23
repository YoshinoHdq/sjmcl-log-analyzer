<div align=center>

# Log Probe

Analyze Minecraft error logs, identify common issues, and provide fix suggestions

[![Release](https://img.shields.io/github/v/release/YoshinoHdq/SJMCL-Log_Probe?style=flat-square)](https://github.com/YoshinoHdq/SJMCL-Log_Probe/releases)
[![License](https://img.shields.io/badge/license-MIT-2ea043?style=flat-square)](LICENSE)

**English · [简体中文](README.md)**

</div>

<p align="center">
  <img src="docs/screenshot-dark.png" width="49%" alt="Log Probe dark UI" />
  <img src="docs/screenshot-light.png" width="49%" alt="Log Probe light UI" />
</p>

## Introduction

Log Probe is an SJMCL extension that scans Minecraft crash logs, error reports, and the selected instance's `latest.log`. It identifies root causes and provides both **professional fix suggestions** and **plain-language steps anyone can follow**.

It ships with built-in Chinese/English switching, one-click crash dialog analysis, a home dashboard, drag-and-drop import, and Markdown diagnostic reports.

## Features

- Structured crash report summary: extracts `Description`, the first exception line, `Suspected Mods`, and the `Caused by` chain
- Every issue keeps the professional fix and adds a "simple fix": which mod to remove, how much memory to allocate, what background apps to close
- Verdict card, severity/category filters, keyword search, expand/collapse all
- Fix checklist with persisted checkboxes and "Fixed x/y" progress
- Analyze the selected instance's `logs/latest.log` without waiting for a crash
- One-click Markdown report copy; when still stuck, copy the report and open DeepSeek
- "Analyze Now" in the crash dialog with Summary / Issues / Raw Log tabs
- Drag-and-drop `.log` / `.txt` files, line count and source display, auto-scroll to results
- Home widget dashboard with status, verdict, top issues, and a dynamic title
- One-click language switching in the settings panel

## Installation

1. Download the latest `.sjmclx` from [Releases](https://github.com/YoshinoHdq/SJMCL-Log_Probe/releases)
2. Open SJMCL → Settings → Extensions → Add, then select the file
3. **Enable the extension manually** after import (the launcher shows a security confirmation)
4. Use it from the home widget or the extension settings page

> If the extension doesn't appear, click the refresh button at the top of the Extensions page.

## Compatibility

- Minimum launcher version: `1.2.0`
- Works with SJMCL on Windows, macOS, and Linux

## Privacy

Logs are analyzed locally and are never uploaded automatically. Data leaves your machine only when you explicitly click "Copy report & open DeepSeek" or paste the report into an AI yourself.

## Development

```bash
npm install
npm run dev                  # build into the launcher extension dir and hot-reload via deeplink
npm run build                # dev package: dist/<identifier>-<version>-dev.sjmclx
npm run build -- --release   # release package: dist/<identifier>-<version>.sjmclx
npm run bump -- 1.2.0        # update versions in package.json and sjmcl.ext.json
```

Enable the extension in SJMCL Settings → Extensions before using `npm run dev` for the first time.

## Links

- [Changelog](CHANGELOG.md)
- [SJMCL extension documentation](https://mc.sjtu.cn/sjmcl/dev/extension/)
- [awesome-SJMCL-extensions](https://github.com/SJMC-Dev/awesome-SJMCL-extensions)

## License

MIT

---

*This plugin was developed with AI-assisted coding tools.*
