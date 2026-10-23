export interface SimpleFix {
  zh: string;
  en: string;
}

// Plain-language fallbacks for users without technical background.
export const CATEGORY_SIMPLE: Record<string, SimpleFix> = {
  memory: {
    zh: "1. 在实例设置里把最大内存调到 4GB 或 6GB；\n2. 启动前关掉浏览器、视频和其他游戏；\n3. 还不行就先把最近加的模组移出 mods 文件夹。",
    en: "1. Set max memory to 4GB or 6GB in the instance settings;\n2. Close browsers, videos and other games before launching;\n3. If it still fails, move recently added mods out of the mods folder.",
  },
  mod: {
    zh: "1. 先备份存档；\n2. 把最近安装或更新的模组移出 mods 文件夹再启动；\n3. 能进游戏就一半一半地放回去，找出有问题的模组。",
    en: "1. Back up your world first;\n2. Move recently installed or updated mods out of the mods folder and launch;\n3. If it works, add them back in halves to find the culprit.",
  },
  net: {
    zh: "1. 确认服务器地址没写错；\n2. 换网络或开关加速器后再试；\n3. 问一下服主服务器是否在线。",
    en: "1. Double-check the server address;\n2. Try another network or toggle your accelerator;\n3. Ask the owner whether the server is online.",
  },
  render: {
    zh: "1. 去显卡官网更新驱动；\n2. 先关掉光影和画质模组；\n3. 笔记本确认用的是独立显卡。",
    en: "1. Update your GPU driver from NVIDIA/AMD/Intel;\n2. Disable shaders and graphics mods first;\n3. On laptops, make sure the dedicated GPU is used.",
  },
  jvm: {
    zh: "1. 在启动器里换一个和游戏版本匹配的 Java；\n2. 恢复默认 JVM 参数后重试；\n3. 不确定就重启启动器再试一次。",
    en: "1. Switch to a Java version that matches your game in the launcher;\n2. Reset JVM arguments to defaults and retry;\n3. If unsure, restart the launcher and try again.",
  },
  crash: {
    zh: "1. 先备份存档；\n2. 把最近加的模组移出 mods 文件夹再启动；\n3. 还不行就新建一个只装必需模组的实例对比。",
    en: "1. Back up your world first;\n2. Move recently added mods out and launch;\n3. If it still fails, create a fresh instance with only essential mods.",
  },
  general: {
    zh: "1. 先备份存档；\n2. 把最近加的模组移出 mods 文件夹再启动；\n3. 还不行就把日志复制给懂行的朋友或 AI 看看。",
    en: "1. Back up your world first;\n2. Move recently added mods out and launch;\n3. If it still fails, share the log with a friend or an AI assistant.",
  },
};

export const SIMPLE_FIXES: Record<string, SimpleFix> = {
  "Out of Memory": {
    zh: "1. 打开启动器的实例设置，把最大内存调到 4GB 或 6GB；\n2. 启动前关掉浏览器、视频、其他游戏等占内存的程序；\n3. 还不行就把最近安装的模组先移出 mods 文件夹。",
    en: "1. Set max memory to 4GB or 6GB in the instance settings;\n2. Close browsers, videos and other games before launching;\n3. If it still crashes, move recently added mods out of the mods folder.",
  },
  "Memory Allocation Failed": {
    zh: "1. 内存不要一次调太大，先试 2GB–4GB；\n2. 关掉后台程序后重试；\n3. 如果用的是 32 位 Java，换成 64 位 Java。",
    en: "1. Don't allocate too much at once; try 2–4GB;\n2. Close background apps and retry;\n3. If you use 32-bit Java, switch to 64-bit Java.",
  },
  "PermGen / Metaspace Exhausted": {
    zh: "1. 在启动器里换用游戏对应的新 Java（1.17+ 用 Java 17，1.20.5+ 用 Java 21）；\n2. 不熟悉 JVM 参数的话，先恢复默认参数。",
    en: "1. Switch to a modern Java for your game version (Java 17 for 1.17+, Java 21 for 1.20.5+);\n2. If you don't know JVM flags, reset them to defaults.",
  },
  "GC Overhead Limit Exceeded": {
    zh: "1. 把最大内存调大一些（4GB–6GB）；\n2. 启动前关掉占内存的程序；\n3. 删掉不用的模组。",
    en: "1. Raise max memory (4–6GB);\n2. Close memory-hungry apps before launching;\n3. Remove mods you don't need.",
  },
  "Out of Heap Space": {
    zh: "1. 把最大内存调大一些；\n2. 启动前关掉浏览器和视频；\n3. 模组太多就删掉一些不用的。",
    en: "1. Raise max memory;\n2. Close browsers and videos before launching;\n3. Remove some mods you don't use.",
  },
  "Class Definition Missing": {
    zh: "1. 打开报错里提到的模组页面，按“必需依赖”把缺少的模组装上；\n2. 或者把最近更新的模组换回旧版本试试。",
    en: "1. Open the mod page mentioned in the error and install its required dependencies;\n2. Or roll back the recently updated mod to its previous version.",
  },
  "Class Not Found": {
    zh: "1. 检查模组是不是下错了游戏版本或加载器（Fabric/Forge/NeoForge）；\n2. 把最近新加的模组先移出 mods 再启动。",
    en: "1. Check the mod matches your game version and loader (Fabric/Forge/NeoForge);\n2. Move recently added mods out and retry.",
  },
  "Mixin Injection Failed": {
    zh: "1. 把最近安装的模组移出 mods，能启动就说明是它们之一；\n2. 再一半一半地放回去，找出冲突的模组；\n3. OptiFine 和部分优化模组容易冲突，先别一起装。",
    en: "1. Remove recently added mods; if it launches, one of them is the cause;\n2. Add them back in halves to find the conflict;\n3. OptiFine often conflicts with other optimization mods — don't install both.",
  },
  "Mod Dependency Resolution Failed": {
    zh: "1. 启动器或模组页面通常会提示缺哪个依赖，把缺的装齐；\n2. 不想折腾依赖，就把要求依赖的那个模组删掉。",
    en: "1. The launcher or mod page usually names the missing dependency — install it;\n2. If you don't want to chase dependencies, remove the mod that requires it.",
  },
  "Missing Mods": {
    zh: "1. 这是存档用过的模组不见了：把缺失的模组装回来；\n2. 如果不想装，换回之前的存档备份再进。",
    en: "1. The world needs mods that are no longer installed — reinstall them;\n2. Or restore an older world backup.",
  },
  "Duplicate Mods": {
    zh: "1. 打开 mods 文件夹，找同一个模组的两个文件；\n2. 只保留一个（一般留新版本），把另一个删掉。",
    en: "1. Open the mods folder and look for two files of the same mod;\n2. Keep only one (usually the newer version) and delete the other.",
  },
  "Forge Loading Info": {
    zh: "1. 这通常只是加载信息，不一定是错误；\n2. 如果游戏进不去，往下看真正标着 ERROR 或 Caused by 的那几行。",
    en: "1. This is usually loading info, not the error itself;\n2. If the game won't start, look further down for lines marked ERROR or Caused by.",
  },
  "Fabric Loading Info": {
    zh: "1. 这通常只是加载信息，不一定是错误；\n2. 如果游戏进不去，往下看真正标着 ERROR 或 Caused by 的那几行。",
    en: "1. This is usually loading info, not the error itself;\n2. If the game won't start, look further down for lines marked ERROR or Caused by.",
  },
  "Mod File Not Found": {
    zh: "1. 那个模组的 .jar 可能没下载完整或已损坏；\n2. 删掉它，重新从模组页面下载；\n3. 确认文件名没有被杀毒软件改掉或隔离。",
    en: "1. The mod .jar may be incomplete or corrupted;\n2. Delete it and download it again;\n3. Check your antivirus didn't quarantine or rename it.",
  },
  "Incompatible Mod": {
    zh: "1. 模组和游戏版本或加载器对不上：回模组页面下载对应版本；\n2. 找不到对应版本就删掉这个模组。",
    en: "1. The mod doesn't match your game version or loader — download the matching file;\n2. If there is no matching version, remove the mod.",
  },
  "Connection Refused": {
    zh: "1. 确认服务器地址和端口没写错；\n2. 问一下服主服务器是不是开着；\n3. 自己开服的话，检查服务端是否已启动完成。",
    en: "1. Double-check the server address and port;\n2. Ask the owner whether it's online;\n3. If you host it, make sure the server finished starting.",
  },
  "Connection Timeout": {
    zh: "1. 换网络或开关加速器再试；\n2. 服务器可能人满或维护，过一会儿再进；\n3. 确认防火墙没有拦 Java。",
    en: "1. Try another network or toggle your accelerator/VPN;\n2. The server may be full or under maintenance — retry later;\n3. Make sure your firewall isn't blocking Java.",
  },
  "DNS Resolution Failed": {
    zh: "1. 检查服务器地址有没有拼错；\n2. 换网络，或把 DNS 改成 223.5.5.5 / 8.8.8.8 再试。",
    en: "1. Check the server address for typos;\n2. Try another network or set DNS to 223.5.5.5 / 8.8.8.8.",
  },
  "SSL Handshake Failed": {
    zh: "1. 关掉代理、VPN、加速器再试；\n2. 换手机热点或其他网络；\n3. 确认电脑系统时间是正确的。",
    en: "1. Turn off proxies, VPNs and accelerators and retry;\n2. Try a mobile hotspot or another network;\n3. Make sure your system clock is correct.",
  },
  "Connection Reset": {
    zh: "1. 直接重试一次；\n2. 关掉加速器或代理；\n3. 问服主是不是被服务器踢了或重启了。",
    en: "1. Simply retry once;\n2. Disable accelerator or proxy;\n3. Ask the owner if the server kicked you or restarted.",
  },
  "No Route to Host": {
    zh: "1. 检查网络是否正常（能打开网页吗）；\n2. 换网络再试；\n3. 确认服务器地址或 IP 没变。",
    en: "1. Check your internet connection;\n2. Try another network;\n3. Confirm the server address/IP hasn't changed.",
  },
  "OpenGL / GLFW Error": {
    zh: "1. 去显卡官网更新驱动（NVIDIA/AMD/Intel）；\n2. 关掉光影和画质模组；\n3. 笔记本确认用的是独立显卡；\n4. 还不行在启动器里换一个渲染器。",
    en: "1. Update your GPU driver from NVIDIA/AMD/Intel;\n2. Disable shaders and graphics mods;\n3. On laptops, make sure the dedicated GPU is used;\n4. If it still fails, switch the renderer in the launcher.",
  },
  "Pixel Format Not Accelerated": {
    zh: "1. 显卡驱动太旧或没装好，去官网更新；\n2. 虚拟机或远程桌面里需要开启 3D 加速，或者换本机玩。",
    en: "1. Update your GPU driver — it may be missing or outdated;\n2. In a VM or remote desktop, enable 3D acceleration or play on the host machine.",
  },
  "OpenGL Context Creation Failed": {
    zh: "1. 更新显卡驱动；\n2. 关掉光影和优化模组；\n3. 远程桌面、虚拟机、老显卡可能不支持，换本机或降低游戏版本试试。",
    en: "1. Update your GPU driver;\n2. Disable shaders and optimization mods;\n3. Remote desktop, VMs and old GPUs may not support it — try locally or an older game version.",
  },
  "Shader Error": {
    zh: "1. 这个光影包和当前游戏版本不兼容；\n2. 换一个光影包，或先关掉光影进游戏。",
    en: "1. The shader pack doesn't match your game version;\n2. Try another shader pack, or disable shaders first.",
  },
  "Invalid Pixel Format": {
    zh: "1. 更新显卡驱动；\n2. 把全屏改成窗口模式；\n3. 笔记本切到独立显卡再启动。",
    en: "1. Update your GPU driver;\n2. Switch from fullscreen to windowed mode;\n3. On laptops, force the dedicated GPU.",
  },
  "JVM Internal Error": {
    zh: "1. 在启动器里换一个和游戏对应的 Java；\n2. 重装 Java 后再试；\n3. 不确定就把日志末尾几行发给朋友或 AI。",
    en: "1. Switch to another Java version for your game in the launcher;\n2. Reinstall Java and retry;\n3. If unsure, share the last lines of the log with a friend or AI.",
  },
  "Native Memory Allocation Failed": {
    zh: "1. 关掉浏览器、视频、其他游戏等占内存的程序；\n2. 把分配的内存调小一点再试；\n3. 模组太多就删掉一些。",
    en: "1. Close browsers, videos and other games;\n2. Lower the allocated memory a bit;\n3. Remove some mods if you have many.",
  },
  "Stack Overflow": {
    zh: "1. 通常是某个模组自己调用自己死循环；\n2. 删掉最近加的模组先试；\n3. 自己写模组或数据包的话，检查递归调用。",
    en: "1. Usually a mod is recursing infinitely;\n2. Remove recently added mods first;\n3. If you wrote the mod or datapack, check recursive calls.",
  },
  "Null Pointer Exception": {
    zh: "1. 一般是模组 bug：先把报错里提到的模组更新到最新；\n2. 不行就删掉最近加的模组；\n3. 记得先备份存档。",
    en: "1. Usually a mod bug — update the mods named in the stack trace;\n2. If it persists, remove recently added mods;\n3. Back up your world first.",
  },
  "Java Version Incompatible": {
    zh: "1. 1.16.5 用 Java 8，1.17–1.20.4 用 Java 17，1.20.5+ 用 Java 21；\n2. 在启动器的实例设置里切换 Java；\n3. 不要手动改 JVM 参数里的版本号。",
    en: "1. Use Java 8 for 1.16.5, Java 17 for 1.17–1.20.4, Java 21 for 1.20.5+;\n2. Switch Java in the instance settings;\n3. Don't hand-edit Java version numbers in JVM flags.",
  },
  "Illegal Argument": {
    zh: "1. 最近改过模组配置的话，先恢复默认；\n2. 把最近加的模组移出 mods 再试。",
    en: "1. If you changed mod configs recently, reset them to defaults;\n2. Move recently added mods out and retry.",
  },
  "Array Index Out of Bounds": {
    zh: "1. 一般是模组 bug：更新或删掉报错里提到的模组；\n2. 还不行就新建一个实例，只装必须的模组试试。",
    en: "1. Usually a mod bug — update or remove the mod named in the log;\n2. If needed, create a fresh instance with only essential mods.",
  },
  "Class Cast Exception": {
    zh: "1. 模组版本不兼容：更新到和游戏一致的版本；\n2. 先把最近加的模组移出 mods 再试。",
    en: "1. Mod versions are mismatched — update them for your game version;\n2. Move recently added mods out first.",
  },
  "Async Execution Exception": {
    zh: "1. 看后面 Caused by 里提到的模组名；\n2. 把那个模组更新或删掉；\n3. 不确定就先把最近加的模组移出去。",
    en: "1. Look at the Caused by lines for a mod name;\n2. Update or remove that mod;\n3. If unsure, remove recent mods.",
  },
  "Failed to Load": {
    zh: "1. 在启动器里验证或修复游戏文件；\n2. 还不行就重新安装这个实例（存档先备份）。",
    en: "1. Verify or repair the game files in the launcher;\n2. If it still fails, reinstall the instance (back up saves first).",
  },
  "Crash Report": {
    zh: "1. 先看崩溃报告里的 Description 和 Suspected Mods；\n2. 把疑似模组移出 mods 再启动；\n3. 能进游戏就逐个放回，找出问题模组。",
    en: "1. Check Description and Suspected Mods in the crash report;\n2. Move those mods out and launch;\n3. If it works, add them back one by one to find the culprit.",
  },
  "Game Thread Exception": {
    zh: "1. 按上面的具体异常处理；\n2. 不确定就删掉最近加的模组；\n3. 存档先备份。",
    en: "1. Follow the specific exception above;\n2. If unsure, remove recently added mods;\n3. Back up your world first.",
  },
  "Game Exception": {
    zh: "1. 看报错里提到的模组名，更新或删掉它；\n2. 先把最近加的模组移出 mods 试一次。",
    en: "1. Find the mod name in the error and update or remove it;\n2. Move recent mods out and try again.",
  },
  "Entity / Block Entity Error": {
    zh: "1. 某个实体或方块出了问题：按提示移除相关模组；\n2. 如果进不去世界，先移除模组再进，进去后清理问题实体。",
    en: "1. An entity or block is broken — remove the related mod;\n2. If the world won't load, remove the mod first, then clean up the entity.",
  },
  "World Load Failed": {
    zh: "1. 先备份存档；\n2. 用启动器里的存档备份恢复；\n3. 还不行就把最近加的模组移出 mods 再进。",
    en: "1. Back up the world first;\n2. Restore from a launcher backup;\n3. If it still fails, remove recently added mods.",
  },
  "Game Process Exited": {
    zh: "1. 先看上面“严重”的问题，按对应建议处理；\n2. 再看日志最后 20 行有没有 Exception；\n3. 不懂就把诊断报告复制给 DeepSeek 问。",
    en: "1. Handle the high-severity issues above first;\n2. Check the last 20 lines for an Exception;\n3. If unsure, copy the report and ask DeepSeek.",
  },
  "JVM Abnormal Exit": {
    zh: "1. 换一个 Java 版本或重装 Java；\n2. 不确定就把日志末尾几行发给朋友或 AI。",
    en: "1. Switch to another Java version or reinstall Java;\n2. If unsure, share the last lines of the log with a friend or AI.",
  },
  "Unknown Error Exit": {
    zh: "1. 看日志里最后的 Exception 和 Error；\n2. 不懂就复制诊断报告去问 DeepSeek。",
    en: "1. Check the last Exception and Error lines in the log;\n2. If unsure, copy the report and ask DeepSeek.",
  },
  "Normal Exit": {
    zh: "游戏是正常退出的，不需要处理。",
    en: "The game exited normally; nothing to fix.",
  },
};
