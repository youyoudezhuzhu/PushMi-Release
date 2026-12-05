# PushMi APK 下载目录（GitHub Pages）

本目录由发布流程在部署时填充：

- `latest.apk`：**固定直链**，永远指向最新稳定版；**只存在于 Pages 部署产物中，不提交进 git**
- `latest-test.apk`：**固定直链**，永远指向最新测试版；**只存在于 Pages 部署产物中，不提交进 git**
- `SHA256SUMS-<version>.txt`：稳定版校验值（部署产物）
- `SHA256SUMS-test-<version>.txt`：测试版校验值（部署产物）
- `stable.json` / `test.json`：两个渠道的更新清单（提交进 git）

发布任何一版（稳定版或测试版）时，Pages 工作流都会同时重新部署两个渠道，
因此测试版发布不会覆盖或移除稳定版入口，反之亦然。

## 手动维护更新说明和下载地址

App 优先读取 Pages 的 `stable.json` / `test.json`。可以直接修改本目录中的
清单并提交，然后在 Actions 中手动运行 **Deploy Pages download mirror**，
勾选 `deploy_only`，工作流会保留手改的清单、只重新生成 APK 直链并部署。
不要手工修改 Release、`updates/*.json` 或历史清单。

GitHub 是唯一更新源；Gitee 只保留最新稳定版、最新测试版 APK 各一个。
历史版本请到 [Releases](https://github.com/youyoudezhuzhu/PushMi-Release/releases)
下载；每个版本的清单快照在 `history/<channel>/<version>.json`。
