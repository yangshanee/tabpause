# PROGRESS

## Current Status

TabPause 已完成 Chrome/Firefox 共用 JS 的兼容改造，Firefox 临时加载手动测试已通过。当前正在准备 Firefox AMO unlisted/self-distribution 签名流程，签名上传 ZIP 已可生成。

## Completed Items

- 将 `background.js` 改为同时支持 Chrome MV3 service worker 和 Firefox background scripts。
- 新增 `manifest.firefox.json`，用于 Firefox 构建/加载。
- 新增 `scripts/build-firefox.js`，生成 `dist-firefox/` 临时加载目录。
- 新增 `scripts/package-firefox.js`，生成 AMO 上传用 `dist/tabpause-0.1.0-firefox.zip`。
- 将 `dist/`、`dist-firefox/`、`.claude/` 加入 `.gitignore`。
- Firefox 临时加载测试已通过。
- 测试用 debug 日志已关闭：`background.js` 中 `DEBUG = false`。
- Firefox MV3 扩展 ID 已从占位值改为固定 GUID：`{0b55312f-97bf-47ab-bff1-a04231e2d076}`。
- 现有 Node 单元测试此前通过：`node --test test/*.test.js`，结果为 9 pass / 0 fail。
- 已创建 `/sessiondf pause` 和 `/sessiondf resume` skill，用于会话暂停/恢复。

## Next Actions

- 如需最终确认签名前状态，先创建测试前 WIP 提交，再运行：`node --test test/*.test.js`。
- 运行 `node scripts/package-firefox.js` 重新生成上传包。
- 上传 `dist/tabpause-0.1.0-firefox.zip` 到 Mozilla Add-ons Developer Hub，选择 unlisted/self-distribution 签名。
- 下载 Mozilla 签名后的 `.xpi`，再进行 Firefox 长期安装验证。
- 后续如要发布，考虑把签名后的 `.xpi` 放入 GitHub Release。

## Important Context

- 用户偏好：步骤要清晰、明确，提供具体命令、文件路径、页面 URL 和 caveat。
- 用户偏好：slash 命令名避免太通用，优先使用不易冲突的明确名称，例如 `/sessiondf`。
- AMO Developer Hub URL：`https://addons.mozilla.org/developers/`。
- Firefox 签名提交包路径：`D:\KeepData\VMs\AIProg\explore\tabpause\dist\tabpause-0.1.0-firefox.zip`。
- Firefox 临时加载路径：`D:\KeepData\VMs\AIProg\explore\tabpause\dist-firefox\manifest.json`。
- 当前未忽略的项目改动应包括：`.gitignore`、`background.js`、`manifest.firefox.json`、`scripts/package-firefox.js`、`PROGRESS.md`。
