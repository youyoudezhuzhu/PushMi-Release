# PushMi APK 下载目录（GitHub Pages）

本目录由发布流程在部署时填充：

- `latest.apk`：**固定直链**，永远指向最新稳定版；**只存在于 Pages 部署产物中，不提交进 git**
  （避免仓库历史每版增长 ~6 MB）
- `SHA256SUMS-<version>.txt`：当前版本校验值（提交进 git）
- `stable.json`：与仓库 `updates/stable.json` 内容一致（提交进 git）

稳定版现在发布在 Gitee；`.github/workflows/sync-legacy-channel.yml` 会把 Gitee
`updates/stable.json` 同步到这两个旧清单，并把同一份 APK 放到 Pages 作为备用下载源。
旧版 App 仍从 GitHub 读取清单，但清单里的 `apk_url` 指向 Gitee，因此可以继续升级。
旧 App 还会请求 `updates/stable.json` 的 jsDelivr 镜像；工作流提交后会 purge
该缓存，发布脚本再按旧 App 的原始 URL 回读确认。

历史版本请到对应 Release 的资产里下载（文件名带版本号，永久有效）。
