# 留盏灯 / Leave a Light On（v0.1 雏形）

一处可以喘口气、说说话、理清下一步的安静角落。产品设计见 [PRODUCT_SPEC.md](PRODUCT_SPEC.md)，其中的“后来呢”是当时的暂用站名，现已定为“留盏灯”。设计文档与现状不同的地方，以本文和[进度日志](docs/progress/README.md)为准。

## 运行

需要 Node.js 22 或更高版本。

```bash
npm ci
npm run dev        # http://localhost:3000
npm test           # 内容、安全检测、回信与自测逻辑
npm run build && npm start
```

不要用 `next start -H 127.0.0.1` 启动：在 Next.js 16.5.3 上，它会让默认语言的页面无限重定向。

## 部署

```bash
cp .env.example .env    # 填写 SITE_PASSWORD，按需修改其他变量
docker compose up -d --build
```

| 变量 | 作用 |
|---|---|
| `SITE_PASSWORD` | 整站访问密码，由 `src/proxy.ts` 校验，覆盖页面与静态资源；没有设置时 Compose 拒绝启动 |
| `SITE_URL` | 站点对外地址，构建时写入页面元信息，修改后需要重新构建 |
| `BIND_ADDR`、`HOST_PORT` | 容器端口绑定的主机地址与端口，默认 `127.0.0.1:3000` |

## 常改的地方

| 想改什么 | 在哪里 |
|---|---|
| 站名、Slogan、是否允许搜索引擎收录、是否显示示例与投稿入口 | `src/config/site.ts` |
| 首页的信 | `messages/*.json` 的 `home.letter` |
| 安全卡片里的求助电话 | `src/config/helplines.ts` |
| 界面文案 | `messages/*.json`，英文缺少的键会回退到中文 |
| 样本、指引、信件、回信、自测题 | `content/<类型>/<语言>/*.json` |
| 高危表达检测 | `src/lib/safety.ts`，修改时在 `tests/logic.test.ts` 补例句 |
| 数据来源（以后接 Supabase） | `src/lib/repository.ts`、`src/lib/submission.ts` |

## 目前的边界

- 没有后端。倾诉、信件、投稿和工具里的文字都不会上传，也不会保存。
- 浏览器只存两样东西：深浅色偏好，以及共鸣按钮的选择。
- 种子样本和信件是编写的示例，`provenance` 为 `example`，目前不在站点上显示（`showExamples`）。
- 投稿还不能保存，入口暂不展示（`submissionOpen`）。
- 共鸣数从 0 开始，不预填数字；为 0 时不显示。
- 不设心理热线模块。只有写出自伤或轻生表达时，安全卡片里才会出现求助电话。

## 上线前必须完成

- [ ] 人工逐一拨测安全卡片里的求助电话，并更新 `checkedAt`
- [ ] 请心理危机干预方面的专业人士审阅安全卡片、检测词与回信
- [ ] 查询“留盏灯”的商标、确定域名，把 `isPrototype` 改为 `false`
