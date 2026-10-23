# Changelog

## v1.1.0

### 简体中文

#### 新增

- 崩溃报告结构化摘要：自动提取 `Description`、异常首行、`Suspected Mods` 与 `Caused by` 错误链，在结果顶部高亮展示
- 设置页新增"分析当前实例日志"：无需等待崩溃，直接读取当前选中实例的 `logs/latest.log`
- 为 42 条错误模式全部补充"小白解法"：删哪个模组、内存调多大、关闭哪些后台程序；专业修复建议同时保留
- 崩溃摘要直接给出疑似模组的排查步骤（移出 mods → 启动 → 逐个放回）
- 诊断结论卡：一句话结论、优先关注问题、等级构成条、来源与分析时间
- 等级/分类筛选、关键字搜索、全部展开/收起
- 修复清单：勾选状态持久化到 `data/state.json`，显示"已处理 x/y"进度
- 一键复制 Markdown 诊断报告；"复制报告并打开 DeepSeek"作为兜底提问入口
- 日志输入支持拖拽 `.log` / `.txt`，展示行数与来源，分析后自动滚动到结果
- 崩溃弹窗改为摘要 / 问题 / 原始日志三页签，支持打开日志窗口与跳转完整分析
- 首页卡片升级为仪表盘：状态点、结论、Top 问题、分析当前实例入口，标题动态更新
- 新增 `npm run dev` 热重载开发脚本（写入启动器扩展目录并通过 deeplink 自动重载）

#### 修复

- 修复分析超大日志时设置页卡死：改为分块异步分析（带进度百分比），主线程不再长时间阻塞
- 超大日志仅分析末尾 16MB，行号仍按完整文件编号；输入框只显示末尾预览，超长粘贴会先截断
- 切换或清除分析时会取消上一次尚未完成的任务
- 修复退出代码建议中的乱码（`\x` 转义误用导致 UTF-8 字节被逐字显示）
- 修复 patterns 库中 14 处同类乱码
- 修复退出代码规则缺失、以及行内第一个数字（时间戳）被误当成退出代码的问题
- 修复首页卡片问题计数漏算"致命"等级、徽标颜色未随致命问题标红
- 修复 Windows 下构建产物复制偶发失败导致整个构建中断的问题

#### 优化

- 结果渲染抽为共享组件（verdict / issue list / crash summary），设置页与崩溃弹窗复用
- 配色改用 Chakra 语义 token，适配启动器明暗主题；加入 Skeleton 加载态与折叠动效
- 宿主类型定义补全 `toast` action 与 `ui.game_error.window_operations` 完整上下文
- 简化崩溃弹窗的日志响应解析（`retrieve_game_log` 直接返回字符串数组）
- 构建包命名规范化：正式包 `<identifier>-<version>.sjmclx`，开发包带 `-dev` 后缀

### English

#### New

- Structured crash report summary: extracts `Description`, the first exception line, `Suspected Mods`, and the `Caused by` chain, highlighted at the top of results
- New "Analyze Instance Log" action in settings: reads the selected instance's `logs/latest.log` without waiting for a crash
- Plain-language "simple fix" for all 42 patterns: which mod to remove, how much memory to allocate, what background apps to close — professional fixes remain
- Crash summary now includes step-by-step suspected-mod triage (move out of mods → launch → add back one by one)
- Verdict card: one-line conclusion, top issue, severity composition bar, source and analysis time
- Severity/category filters, keyword search, expand/collapse all
- Fix checklist persisted to `data/state.json`, with "Fixed x/y" progress
- One-click Markdown diagnostic report; "Copy report & open DeepSeek" as a fallback
- Drag-and-drop `.log` / `.txt` import, line count and source display, auto-scroll to results
- Crash modal reorganized into Summary / Issues / Raw Log tabs, with log window and full-analysis shortcuts
- Home widget upgraded to a dashboard: status, verdict, top issues, analyze-instance action, dynamic title
- New `npm run dev` hot-reload script (writes into the launcher extension directory and reloads via deeplink)

#### Fixed

- Fixed the settings page freezing on very large logs: chunked async analysis with progress, no long main-thread blocking
- Large logs now analyze only the last 16MB while keeping original line numbers; the editor shows a tail preview and oversized pastes are truncated first
- Pending analysis is cancelled when clearing or starting a new run
- Fixed mojibake in exit-code suggestions (`\x` escape misuse rendered raw UTF-8 bytes)
- Fixed 14 similar mojibake strings in the pattern library
- Fixed missing exit-code rules and the first number in a line (timestamp) being mistaken for the exit code
- Fixed the home widget count missing Critical issues and the badge color not turning red on critical findings
- Fixed intermittent build failures on Windows when copying the package output

#### Improved

- Extracted shared rendering components (verdict / issue list / crash summary), reused by settings and crash modal
- Switched colors to Chakra semantic tokens for light/dark themes; added Skeleton loading states and collapse animations
- Completed host typings for the `toast` action and the full `ui.game_error.window_operations` context
- Simplified game log response parsing (`retrieve_game_log` returns a string array directly)
- Standardized package naming: release `<identifier>-<version>.sjmclx`, dev builds with a `-dev` suffix

## v1.0.0 — 完全重构 / Complete Rewrite

### 简体中文

使用官方脚手架（TypeScript + esbuild）完全重写，弃用旧版手动编写方式。内置中英文双语切换，40+ 错误模式库，崩溃弹窗一键分析。

#### 新增

- 内置中英文切换按钮（设置面板一键切换，无需安装不同语言版本）
- 崩溃弹窗"直接分析"按钮 → 自动获取游戏日志并分析
- 错误模式库扩充至 40+ 条（内存、模组、网络、渲染、JVM、崩溃、通用）
- 四种严重等级：致命 / 严重 / 警告 / 提示
- 首页卡片快捷查看最近分析结果
- 崩溃分析弹窗，每项问题可点击展开详情和修复建议

#### 重写优化

- 从手动编写迁移至官方脚手架（TypeScript + esbuild），代码结构更清晰
- 分析引擎全面重写，错误识别更精确、修复建议更详细
- 图标从 1MB 压缩至 9KB，大幅减少内存占用

#### 修复

- 修复 BOM 编码问题导致脚本无法运行
- 修复 registerExtension 未被调用的问题
- 修复 JSX 工厂错误导致渲染失败的问题
- 修复崩溃日志获取时使用了错误的响应字段（`resp.contents` 替代 `resp.data`）

#### 注意

- 最低启动器版本提升至 1.2.0
- 旧版 0.1.0 不再兼容，请删除后重新导入
- 源码需通过 `npm run build` 构建

### English

Complete rewrite using the official scaffold (TypeScript + esbuild), replacing the old manual approach. Built-in bilingual switching, 40+ error patterns, and one-click crash analysis from the crash dialog.

#### New

- Built-in language toggle (switch between Chinese/English in settings panel)
- "Analyze Now" button in crash dialog → auto-fetches game log and analyzes
- Expanded error pattern library: 40+ patterns (Memory, Mod, Network, Render, JVM, Crash, General)
- Four severity levels: Critical / High / Medium / Low
- Home widget for quick access to latest analysis results
- Crash analysis modal with expandable issue details and fix suggestions

#### Rewritten & Optimized

- Migrated from manual setup to official scaffold (TypeScript + esbuild)
- Analysis engine fully rewritten for more accurate error identification
- Icon compressed from 1MB to 9KB

#### Fixed

- Fixed BOM encoding causing script execution failure
- Fixed registerExtension not being called
- Fixed JSX factory reference causing render failure
- Fixed crash log retrieval using the wrong response field (`resp.contents` instead of `resp.data`)

#### Note

- Minimum launcher version: 1.2.0
- Old version 0.1.0 is no longer compatible. Please remove and re-import
- Source code now requires `npm run build`
