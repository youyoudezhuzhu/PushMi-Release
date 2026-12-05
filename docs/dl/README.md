# PushMi APK 下载目录（GitHub Pages）

本目录由发布流程在部署时填充：

- `latest.apk`：**固定直链**，永远指向最新稳定版；**只存在于 Pages 部署产物中，不提交进 git**
- `SHA256SUMS-<version>.txt`：稳定版校验值（提交进 git）
- `stable.json`：与仓库 `updates/stable.json` 内容一致（提交进 git）

GitHub 是唯一更新源；Gitee 只保留最新稳定版、最新测试版 APK 各一个。
`latest.apk` 是给旧版 App 和手动下载准备的 Pages 备用入口，不改变 Gitee
下载服务器的主路径。

历史版本请到 [Releases](https://github.com/youyoudezhuzhu/PushMi-Release/releases)
下载；每个版本的清单快照在 `history/<channel>/<version>.json`。
