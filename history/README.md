# 版本历史 / Release history

GitHub 是 PushMi 的唯一更新源与历史归档。

- `history/stable/<version>.json`：稳定版清单快照
- `history/test/<version>.json`：测试版清单快照
- `updates/stable.json`、`updates/test.json`：当前渠道指针，由发布脚本更新

每个版本的 APK、`SHA256SUMS-<version>.txt` 与 `update-manifest.json` 同时保存在
对应的 [GitHub Release](https://github.com/youyoudezhuzhu/PushMi-Release/releases) 中。

历史文件只增不改，不随 Gitee 下载服务器的清理而删除。Gitee 只保留最新稳定版和
最新测试版 APK 各一个。
