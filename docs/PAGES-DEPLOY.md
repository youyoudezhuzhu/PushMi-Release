# Pages 部署与环境策略

本仓库的 GitHub Pages 由 **GitHub Actions artifact** 部署（Settings → Pages → Source: GitHub Actions），
对应工作流 `.github/workflows/sync-pages-apk.yml`：

- 触发：`release: published`（稳定版和测试版都会触发）或手动 `workflow_dispatch`
- 流程：解析最新稳定版和最新测试版 Release → 下载 APK 并校验 SHA-256 →
  分别写入 `docs/dl/latest.apk` / `docs/dl/latest-test.apk`（**不提交进 git**）→
  同步 `stable.json` / `test.json` → `upload-pages-artifact` → `deploy-pages`
- 不提交元数据、不删除 Release；`stable.json` / `test.json` 由
  `publish-release.py` 在发布时写入
- 手动 dispatch 勾选 `deploy_only` 时，保留仓库中手改的清单，只重新生成
  APK 直链并部署

## ⚠️ 环境策略必须包含 `v*` tag

`deploy` job 使用 `environment: github-pages`。该环境的保护规则是 **custom branch policies**，
必须同时允许：

| 类型 | 名称 | 原因 |
|---|---|---|
| branch | `main` | 手动 dispatch 时 ref 是 main |
| tag | `v*` | **release 事件触发的 run，ref 是 `refs/tags/vX.Y.Z`** |

如果只配置了 `main` / `gh-pages` 而**没有 tag 策略**，release 触发的部署会在环境规则处直接失败
（deploy job 0 步 / environment protection 报错），表现为「sync 成功、deploy 失败」。

检查：

```bash
curl -H "Authorization: Bearer $TOKEN" \
  https://api.github.com/repos/youyoudezhuzhu/PushMi-Release/environments/github-pages/deployment-branch-policies
```

修复（加一条 tag 策略）：

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Accept: application/vnd.github+json" \
  -d '{"name":"v*","type":"tag"}' \
  https://api.github.com/repos/youyoudezhuzhu/PushMi-Release/environments/github-pages/deployment-branch-policies
```

## 其它注意

- `docs/dl/latest.apk`、`docs/dl/latest-test.apk` 已加入 `.gitignore`，只存在于部署产物中
- `stable.json` / `test.json` 仍提交进 git，并部署到 Pages；App 优先读取 Pages，失败时回退 raw
- 手动 dispatch 默认取最新稳定版和最新测试版 Release
- GitHub Releases 永久保留；Gitee 只保留最新稳定版/测试版 APK
