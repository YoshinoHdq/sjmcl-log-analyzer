# Log Probe v1.1.0

> 适用 SJMCL `1.2.0` 及以上 · 从 v1.0.0 直接导入覆盖即可，`data/` 会保留

## 简体中文

### 本次亮点

- **小白解法**：42 条错误模式全部补充通俗步骤——删哪个模组、内存调多大、关掉哪些后台程序；专业修复建议同时保留
- **崩溃报告结构化摘要**：直接提取 `Description`、异常首行、`Suspected Mods` 和 `Caused by` 错误链
- **一键分析当前实例**：不必等到崩溃，直接读取选中实例的 `logs/latest.log`
- **全新界面**：诊断结论卡、等级/分类筛选、关键字搜索、修复清单（勾选持久化）、Markdown 报告一键复制
- **搞不定就问 AI**：一键复制诊断报告并打开 DeepSeek 网页版继续提问
- **修掉卡死**：超大日志改为分块异步分析，带进度显示，主线程不再长时间阻塞

### 完整更新

#### 新增

- 崩溃报告结构化摘要
- 分析当前实例的 `latest.log`
- 42 条模式的"小白解法"
- 崩溃摘要中的疑似模组排查步骤
- 诊断结论卡、筛选、搜索、展开/收起
- 持久化修复清单与进度
- Markdown 诊断报告复制、复制并打开 DeepSeek
- 日志拖拽导入、行数/来源展示、自动滚动
- 崩溃弹窗三页签（摘要 / 问题 / 原始日志）、打开日志窗口、跳转完整分析
- 首页仪表盘与动态标题
- `npm run dev` 热重载

#### 修复

- 超大日志导致设置页卡死（分块异步 + 16MB 上限 + 预览 + 任务取消）
- 退出代码建议乱码、patterns 库 14 处乱码
- 退出代码规则缺失、退出码误取时间戳数字
- 首页计数漏算致命等级、徽标颜色不随致命问题变化
- Windows 下构建产物复制偶发失败导致构建中断

#### 优化

- 共享结果组件、语义色适配明暗主题、Skeleton 与折叠动效
- 补全 `toast`、`ui.game_error.window_operations` 类型
- 正式包命名规范：`org.yoshino.log_probe-1.1.0.sjmclx`

### 安装 / 升级

1. 下载下方的 `org.yoshino.log_probe-1.1.0.sjmclx`
2. SJMCL → 设置 → 扩展 → 添加，选择该文件
3. 导入后**手动启用**扩展（会显示安全确认）
4. 若列表未刷新，点击扩展页顶部刷新按钮

从 v1.0.0 升级时直接导入覆盖，已有的 `data/`（勾选状态等）会保留。

### 文件校验

- 文件：`org.yoshino.log_probe-1.1.0.sjmclx`
- 大小：39,992 字节
- SHA-256：`81727d2353fdd617cd069a3de87c8692a45f300a2b4f69e829b7cbfeb781ee9e`

### 说明

日志只在本机分析，不会自动上传。只有你主动复制报告给 AI 时，内容才会离开本机。点击"打开 DeepSeek"时，启动器会先弹出外链确认框。

完整更新记录见 [CHANGELOG.md](https://github.com/YoshinoHdq/SJMCL-Log_Probe/blob/main/CHANGELOG.md)。

---

## English

### Highlights

- **Simple fixes**: all 42 patterns now include plain-language steps — which mod to remove, how much memory to allocate, what background apps to close — while professional fixes remain
- **Structured crash report summary**: extracts `Description`, the first exception line, `Suspected Mods`, and the `Caused by` chain
- **Analyze the selected instance** directly from `logs/latest.log`, without waiting for a crash
- **Redesigned UI**: verdict card, severity/category filters, search, persisted fix checklist, one-click Markdown report
- **Ask an AI when stuck**: copy the report and open DeepSeek in one click
- **Freeze fixed**: very large logs are analyzed asynchronously in chunks with progress, no long main-thread blocking

### Full changelog

#### New

- Structured crash report summary
- Analyze the selected instance's `latest.log`
- Plain-language fixes for all 42 patterns
- Suspected-mod triage steps in the crash summary
- Verdict card, filters, search, expand/collapse
- Persisted fix checklist with progress
- Markdown report copy, copy-and-open-DeepSeek
- Drag-and-drop log import, line count/source display, auto-scroll
- Crash modal with Summary / Issues / Raw Log tabs, log window, full-analysis shortcut
- Home dashboard and dynamic title
- `npm run dev` hot reload

#### Fixed

- Settings page freezing on very large logs (chunked async, 16MB cap, preview, cancellation)
- Mojibake in exit-code suggestions and 14 strings in the pattern library
- Missing exit-code rules and timestamps mistaken for exit codes
- Home widget count missing Critical issues and badge color
- Intermittent Windows build failures when copying the package output

#### Improved

- Shared result components, semantic color tokens for light/dark themes, Skeleton and collapse animations
- Completed typings for `toast` and `ui.game_error.window_operations`
- Standardized release package name: `org.yoshino.log_probe-1.1.0.sjmclx`

### Install / Upgrade

1. Download `org.yoshino.log_probe-1.1.0.sjmclx` below
2. SJMCL → Settings → Extensions → Add, then select the file
3. **Enable the extension manually** after import (a security confirmation appears)
4. If it doesn't show up, click the refresh button at the top of the Extensions page

Upgrading from v1.0.0: simply import over the old version; the existing `data/` (checklist state, etc.) is preserved.

### File checksum

- File: `org.yoshino.log_probe-1.1.0.sjmclx`
- Size: 39,992 bytes
- SHA-256: `81727d2353fdd617cd069a3de87c8692a45f300a2b4f69e829b7cbfeb781ee9e`

### Notes

Logs are analyzed locally and never uploaded automatically. Data leaves your machine only when you copy the report to an AI. The launcher shows an external-link confirmation before opening DeepSeek.

See [CHANGELOG.md](https://github.com/YoshinoHdq/SJMCL-Log_Probe/blob/main/CHANGELOG.md) for the full history.
