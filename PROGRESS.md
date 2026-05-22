# PROGRESS

## Current Status

项目已从 TabWake 更名为 TabPause。源码、manifest、打包脚本、README 和进度文档中的旧名称已同步更新，测试已通过，当前准备暂停会话。

## Completed Items

- 将 `manifest.json` 和 `manifest.firefox.json` 的扩展显示名从 `TabWake` 改为 `TabPause`。
- 将 `controller.js` 中的日志前缀从 `TabWake` 改为 `TabPause`。
- 将 `scripts/package-firefox.js` 的 Firefox ZIP 输出名从 `tabwake-${manifest.version}-firefox.zip` 改为 `tabpause-${manifest.version}-firefox.zip`。
- 将 `README.md` 中的项目名、Release 包名、仓库路径示例和扩展显示名同步为 `TabPause` / `tabpause`。
- 重新生成 Firefox 打包产物，输出为 `dist/tabpause-0.1.0-firefox.zip`。
- 已创建测试前快照提交：`5fed337 WIP: before testing`。
- 已运行 `node --test test/*.test.js`，结果为 9 pass / 0 fail。
- 已复查 `TabWake|tabwake|Tab Wake|tab-wake`，仓库搜索无残留。
- 已记录用户偏好：以后必须测试；测试前按规则创建 WIP 快照提交，用户已长期同意。

## Next Actions

- 如需继续发布，确认 GitHub 仓库/Release 是否也要从 `tabwake` 改为 `tabpause`。
- 如需 Firefox 签名，上传 `dist/tabpause-0.1.0-firefox.zip` 到 Mozilla Add-ons Developer Hub，选择 unlisted/self-distribution 签名。
- 下载 Mozilla 签名后的 `.xpi` 后，再进行 Firefox 长期安装验证。
- 如需 Chrome 发布，生成或整理 `tabpause-*-chrome.zip` 并更新 Release。

## Important Context

- 用户偏好：步骤要清晰、明确，提供具体命令、文件路径、页面 URL 和 caveat。
- 用户偏好：slash 命令名避免太通用，优先使用不易冲突的明确名称，例如 `/sessiondf`。
- 用户偏好：以后需要测试时，必须先按项目规则创建 WIP 快照提交，然后运行测试。
- AMO Developer Hub URL：`https://addons.mozilla.org/developers/`。
- Firefox 签名提交包路径：`D:\KeepData\VMs\AIProg\explore\tabpause\dist\tabpause-0.1.0-firefox.zip`。
- Firefox 临时加载路径：`D:\KeepData\VMs\AIProg\explore\tabpause\dist-firefox\manifest.json`。
- 当前实际本地目录仍是：`D:\KeepData\VMs\AIProg\explore\tabwake`；如要目录名也改成 `tabpause`，需要在仓库外部执行目录重命名。
