# 灵感岛 Netlify 版部署

当前 Netlify 项目名为 linggandao。

当前预览链接为 https://6b156c88bbe4e6de3d08919e--linggandao.netlify.app/

Netlify 项目环境变量设置页为 https://app.netlify.com/projects/linggandao/configuration/env

## 当前状态

网页和 Netlify Function 已部署到草稿预览。/api/status 可响应，但 AI 和知乎搜索尚未配置，预览目前只能走本地演示流程。部署日志显示 Function 已成功执行。网页浏览工具可能受页面安全策略影响，建议直接在浏览器地址栏打开预览链接。

此预览尚未提升为 Production，也未启用评审密码。完成环境变量配置后，需重新部署预览并验收，再决定是否发布到 Production。

## 配置 Netlify Function 环境变量

在上方 Netlify 项目设置中，为 Functions 配置以下运行时变量：

- MODEL_BASE_URL，模型供应商的 HTTPS Chat Completions API 基地址
- MODEL_API_KEY，模型密钥
- MODEL_NAME，供应商提供的模型 ID
- ZHIHU_ACCESS_SECRET，知乎开放平台 Access Secret
- SOURCE_SIGNING_SECRET，至少 32 个字符的随机值，确保跨 Function 实例仍可核对已选知乎线索
- PREVIEW_PUBLIC=1
- PREVIEW_PASSWORD，评委输入的访问密码

变量作用范围须包含 Functions，Context 选 Production 和 Deploy Previews。不要把这些值写进仓库或 netlify.toml。模型和知乎服务请求由 Function 执行。公网页面不会开放 API 密钥配置入口。

配置完成后，在项目目录运行：

```powershell
npm install
netlify deploy --dir _site --functions netlify/functions
```

先用命令输出的新 Draft URL 验收登录、AI 追问、知乎搜索、方案生成和原文链接，再运行：

```powershell
netlify deploy --prod --dir _site --functions netlify/functions
```

Netlify Free 方案有每月使用额度。Functions 用量会计入额度，超限后需要升级额度或等待周期重置。

## 目录说明

- 灵感岛.html 是页面源文件。
- backend/server.mjs 保存模型和知乎 API 调用、输出校验与访问控制。
- backend/灵感岛.html 是 Function 返回的同源页面副本。改动页面时需同步更新。
- netlify/functions/api.mjs 把 Node HTTP 后端包装成 Netlify Function。
- _site/404.html 只作意外静态回退页。正常首页和 /api/* 由 Function 处理。
