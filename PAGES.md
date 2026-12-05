# 下载页与 Pages 部署

GitHub Pages 通过 **GitHub Actions artifact** 部署（Settings → Pages → Source: GitHub Actions），
对应工作流 `.github/workflows/sync-pages-apk.yml`。

## 结构

- `docs/index.html`、`docs/assets/*`：页面内容与静态资源（提交进 git）
- `docs/dl/latest.apk`：**不提交进 git**，由工作流在部署时放进 artifact
- `docs/dl/SHA256SUMS-<version>.txt`、`docs/dl/stable.json`、`updates/stable.json`：
  由 `publish-release.py` 提交进 git（小文本）
- `history/<channel>/<version>.json`：每个版本的清单快照，只增不改
- `docs/PAGES-DEPLOY.md`：环境策略与排障

## 发新版时

1. `publish-release.py` 先写入 `updates/stable.json`、`docs/dl/stable.json` 与校验文件；
2. 再发布 GitHub Stable Release；
3. `sync-pages-apk.yml` 下载该 Release 的 APK，校验 SHA-256，复制为
   `docs/dl/latest.apk`，上传 Pages artifact 并部署；
4. 工作流**不提交任何文件，也不删除任何 Release**。

## 历史策略

- GitHub Releases 永久保留每个版本的 APK、校验文件和清单；
- Gitee 只保留最新稳定版、最新测试版 APK 各一个；
- Pages 只提供最新稳定版固定直链 `latest.apk`，历史版本走 GitHub Releases。

## 注意

- APK 只存在于 Pages 部署产物和 Release 资产中，**不进入 git 历史**
- 环境 `github-pages` 的保护策略必须同时允许 `main` 分支和 `v*` tag，
  否则 release 触发的 deploy 会失败
- 测试版 Release（prerelease）不会触发 Pages 部署
