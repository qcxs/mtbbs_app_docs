# MTBBS 用户手册（文档站）

[MTBBS](https://github.com/qcxs/mtbbs_app)（MT 论坛 / 52 破解的跨平台客户端）的**面向使用者的文档站**。基于 VitePress 构建，部署在 GitHub Pages。

- 在线地址：<https://qcxs.github.io/mtbbs_app_docs/>
- 应用仓库：<https://github.com/qcxs/mtbbs_app>
- 相关项目（油猴脚本与工具）：<https://github.com/qcxs/mtbbs>

> 与 `mtbbs_app` 仓库内的 `docs/` 分工不同：那边讲"怎么改代码"，这里讲"怎么用 + 为什么这样设计"。技术细节在本站只做指路，不复制。

## 内容结构

```
docs/
├── index.md              首页（能力概览 + 与同类客户端的差异）
├── guide/                开始使用（这是什么 / 安装 / 第一次打开 / 概念地图）
├── thread/               帖子（阅读 / 代码块 / 表格 / 图片 / 评论 / 楼层操作）
├── write/                写作（编辑器 / 工具栏 / 上传 / 发帖验证）
├── offline/              离线（帖子缓存 / 导出与迁移）
├── account/              站点与账号（多站点 / 多账号 / 跨站打开）
├── features/             其它能力（搜索 / 消息 / 空间 / 圈子 / 浏览器 / 分享图 / 稍后再看 / 工具箱）
├── settings/             设置全景（地图 / 外观 / 阅读 / 编辑 / 站点 / 存储）
├── design/               设计理念（它凭什么 / 十条原则 / 一页架构 / 取舍记录 / 鸣谢）
├── mcp/                  MCP 服务（面向 AI 的只读接口）
├── fork/                 自建与页面改版
├── appendix/             附录（网页支持情况 / 术语 / 快捷键 / FAQ / 已知限制）
└── public/
    ├── shots/            截图与动图（26 张）
    └── logo.png          应用图标（同时作为 favicon）
```

## 本地开发

```bash
npm install
npm run docs:dev        # http://localhost:5173/mtbbs_app_docs/
npm run docs:build      # 产物在 docs/.vitepress/dist
npm run docs:preview
npm run check:shots     # 图片引用自检：缺图 / 孤儿图
```

本地想用根路径预览（`http://localhost:5173/`）：

```bash
# PowerShell
$env:DOCS_BASE='/'; npm run docs:dev
```

## 部署

推送到 `main` 且**改动命中下列路径**时自动构建并部署（`.github/workflows/deploy.yml`）：

- `docs/**`、`scripts/**`、`package.json`、`package-lock.json`、`.github/workflows/deploy.yml`

只改 `README`、`PLAN`、`PROGRESS` 等辅助文件**不会触发**部署。也可在 Actions 页手动触发。

首次启用需在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**（不要选分支直出，否则 `base` 前缀失效、图片与站内链接全部 404）。

站点 `base` 固定为 `/mtbbs_app_docs/`，对应仓库名；改用自定义域名时把 `docs/.vitepress/config.mts` 的默认值与 workflow 的 `DOCS_BASE` 一起改成 `/`。

## 辅助文件（不进站点，随仓库提交）

| 文件 | 作用 |
|---|---|
| `PLAN.md` | 为什么这样写：读者动线、信息架构、配图策略、里程碑与决策记录 |
| `WRITING.md` | 怎么写：五种页面骨架、语体（书面语）规范、图规则、检查清单 |
| `PROGRESS.md` | 写到哪了：每页状态、图数、待办、链接台账 |
| `SHOTS.md` | 图规范：命名、尺寸、深色配对、隐私红线、MANIFEST |
| `SHOTLIST.md` | 需要手工截的图（拍摄清单） |
| `AGENTS.md` | 给 AI 的导航：命令、铁律、变更 → 文档触发清单 |

## 截图来源

| 轨道 | 内容 | 产出方式 |
|---|---|---|
| 离线渲染 | 代码块、表格（确定性渲染） | `cd ../mtbbs_app && flutter test tool/docshot/shot_test.dart` |
| 手工截图 | 首页、帖子页、编辑器、设置页等 | 按 `SHOTLIST.md` 拍摄 → `python scripts/import-screenshots.py` 导入（需 Pillow；原图不入库，放 `tmp/assets/`） |

## 参与

文档为一人维护，若发现与 App 实际行为不符，请提 issue 说明**站点、页面、版本号**（形如 `1.1.0-abcdef123`），并附上"浏览器里是否正常"——这一条能直接区分"解析问题"与"站点问题"。

## 许可

- 文档内容：[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)（转载需署名并以相同方式共享）
- `scripts/` 下的工具代码：随应用仓库，GPLv3
- 应用本体（截图、名称、图标）：见 [mtbbs_app](https://github.com/qcxs/mtbbs_app)，GPLv3

本项目为非官方客户端文档，与 Discuz 官方及 MT 论坛运营方无隶属关系。