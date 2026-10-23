<div align=center>

# Log Probe

分析 Minecraft 错误日志，识别常见问题并提供修复建议

[![Release](https://img.shields.io/github/v/release/YoshinoHdq/SJMCL-Log_Probe?style=flat-square)](https://github.com/YoshinoHdq/SJMCL-Log_Probe/releases)
[![License](https://img.shields.io/badge/license-MIT-2ea043?style=flat-square)](LICENSE)

**[English](README.en.md) · 简体中文**

</div>

<p align="center">
  <img src="docs/screenshot-dark.png" width="49%" alt="Log Probe 暗色界面" />
  <img src="docs/screenshot-light.png" width="49%" alt="Log Probe 浅色界面" />
</p>

## 简介

Log Probe 是一款 SJMCL 扩展，自动扫描 Minecraft 崩溃日志、错误报告和当前实例的 `latest.log`，识别常见问题根因，并同时给出**专业修复建议**和**小白也能照做的步骤**。

内置中英文双语切换，支持崩溃弹窗一键分析、首页卡片、拖拽导入和 Markdown 诊断报告。

## 功能特色

- 崩溃报告结构化摘要：直接提取 `Description`、异常首行、`Suspected Mods` 与 `Caused by` 错误链
- 每条问题同时给出专业修复建议和"小白解法"：删哪个模组、内存调多大、关掉哪些后台程序
- 诊断结论卡、等级/分类筛选、关键字搜索、全部展开/收起
- 修复清单：勾选状态持久化，显示"已处理 x/y"进度
- 一键分析当前实例的 `logs/latest.log`，不必等到崩溃
- 一键复制 Markdown 诊断报告；搞不定时可直接复制报告并打开 DeepSeek 继续提问
- 崩溃弹窗中点击"直接分析"，快速查看摘要 / 问题 / 原始日志三个页签
- 支持拖拽 `.log` / `.txt` 文件，展示行数与来源，分析后自动滚动到结果
- 首页卡片仪表盘：状态、结论、Top 问题与分析入口，标题动态更新
- 设置面板一键切换中英文，无需安装不同语言版本

## 安装

1. 前往 [Releases](https://github.com/YoshinoHdq/SJMCL-Log_Probe/releases) 下载最新的 `.sjmclx` 文件
2. 打开 SJMCL → 设置 → 扩展 → 添加，选择该文件
3. 导入后**手动启用**扩展（启动器会显示安全确认）
4. 在首页卡片或扩展设置页中使用

> 如果扩展没有出现在列表中，点击扩展页顶部的刷新按钮。

## 兼容性

- 最低启动器版本：`1.2.0`
- 支持 Windows / macOS / Linux 上的 SJMCL

## 隐私

日志只在本机分析，不会自动上传。只有当你主动点击"复制报告并打开 DeepSeek"或自行粘贴报告给 AI 时，内容才会离开本机。

## 开发

```bash
npm install
npm run dev                  # 构建到启动器扩展目录，并通过 deeplink 自动重载
npm run build                # 开发包：dist/<identifier>-<version>-dev.sjmclx
npm run build -- --release   # 正式包：dist/<identifier>-<version>.sjmclx
npm run bump -- 1.2.0        # 同步更新 package.json 与 sjmcl.ext.json 的版本
```

首次使用 `npm run dev` 前，请先在启动器的"设置 → 扩展"中启用本扩展。

## 相关链接

- [更新日志](CHANGELOG.md)
- [SJMCL 扩展开发文档](https://mc.sjtu.cn/sjmcl/dev/extension/)
- [awesome-SJMCL-extensions](https://github.com/SJMC-Dev/awesome-SJMCL-extensions)

## 许可

MIT

---

*此插件在开发过程中使用了 AI 辅助编码工具。*
