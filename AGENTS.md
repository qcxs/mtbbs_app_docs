# AGENTS.md —— 给 AI 的文档站导航

> 这是**用户文档站**（VitePress），不是 app 源码。开始改之前读这一页，再按需读 `WRITING.md`。
> app 源码在 `../mtbbs_app`（那边有自己的 `AGENTS.md`，讲代码怎么改）。

## 一句话

把 MTBBS 客户端讲清楚：**怎么用**（`thread/ write/ settings/ features/`）+ **为什么这么设计**（`design/`）+ **覆盖与边界**（`appendix/`）。读者是使用者，不是开发者。

## 辅助文件（不进站点，随仓库提交）

| 文件 | 作用 | 什么时候读/改 |
|---|---|---|
| `README.md` | 仓库门户：在线地址、目录结构、命令、部署与许可 | 换地址 / 改部署方式 / 新人入门 |
| `PLAN.md` | 为什么这么写：读者动线、IA、配图策略、里程碑、决策记录 | 要动结构 / 加章节时 |
| `WRITING.md` | 怎么写：五种页面骨架、写法约束、图规则、检查清单 | **动笔前必读** |
| `PROGRESS.md` | 现在写到哪了：每页状态、图、待办 | 改完一页顺手更新 |
| `SHOTS.md` | 图规范：命名、尺寸、深色配对、隐私红线、MANIFEST | 加图 / 换图时 |
| `SHOTLIST.md` | 需要本人手工截的图（拍摄清单） | 要补界面图时 |

四份的分工不能混：**计划**（PLAN）≠ **规范**（WRITING）≠ **台账**（PROGRESS）≠ **图**（SHOTS/SHOTLIST）。

## 命令

```powershell
npm install
npm run docs:dev        # 本地预览（http://localhost:5173/mtbbs_app_docs/）
npm run docs:build      # 会检查死链，失败即拦
npm run docs:preview
npm run check:shots     # 图片引用自检：缺图 / 孤儿图
```

改完必须 `docs:build` + `check:shots` 双绿。

## 铁律

1. **图用绝对路径** `/shots/x.png`（base 由 VitePress 自动加），禁止 `./shots/...`。
2. **每页必须有代价 / 已知限制段**，禁止营销词（强大、丝滑、极致、全新体验、即将支持）。
3. **术语以 App 界面文案为准**（帖子/楼层/点评/版块/圈子/页面接管/内置浏览器）；新词先进 `appendix/glossary`。
4. **设置路径必须亲手点过**——写错的路径是最常见的硬伤。
5. **一组图上下排**（`.shot-pair` 已是纵向），不并排；纯文字示例不做图。
6. **不复制 app 仓库的 `docs/`**：技术细节一句指路（固定 tag 的 GitHub URL），避免双份维护。
7. **不写"以后的计划"**：路线图放 GitHub Release。
8. 站点 base 是 `/mtbbs_app_docs/`（GitHub Pages 项目站点）；本地要根路径预览时 `DOCS_BASE=/`。
9. **仓库文件里不写本机绝对路径**（`C:\Users\…`、`D:\project\…`）：脚本用相对路径（`Path(__file__).resolve().parents[1]`）或环境变量推导，配置用占位符。仓库会随开源分发，本机路径对他人无意义且泄露环境信息。

## 变更 → 文档（触发清单）

app 那边动了什么，这边必须同步什么：

| app 的变更 | 要改的文档 |
|---|---|
| 新增 / 改名一个设置项 | 对应 `settings/*`；若涉及新概念，更新 `appendix/glossary` |
| 新增页面 / 功能 | 新增 `features/*` 或对应章节页 + 首页能力卡 + `appendix/coverage` 那一行 + 侧边栏 |
| 新增站点适配 | `guide/index` 站点表、`account/multi-site`、`appendix/coverage`、`design/why` 的"前提"段 |
| UI 布局 / 组件外观变化 | 重跑 `mtbbs_app/tool/docshot/shot_test.dart`（细节图）；界面图按 `SHOTS.md` 的 `<!-- shot: -->` 标记重拍 |
| 快捷键 / 工具栏默认项变化 | `appendix/shortcuts`（数据来自 `assets/config/toolbar.json` 与 `shortcuts.json`） |
| 平台能力差异变化 | `guide/install`、`guide/index` 平台表、`appendix/known-issues` |
| 版本号规则 / 安装方式变化 | `guide/install` |
| MCP 能力分组 / 默认值变化 | `mcp/` |
| 解析策略变化（如新模板、热替换能力） | `fork/parse-fix`、`design/why` 的"根基"段 |
| 新增"刻意不做"的取舍 | `design/trade-offs` |

改完在 `PROGRESS.md` 更新对应页面状态，并在 `SHOTS.md` 的 MANIFEST 登记新图。

## 图片流水线

| 轨道 | 来源 | 怎么产 |
|---|---|---|
| 组件细节（代码块、表格…） | 离线渲染 | `cd ../mtbbs_app && flutter test tool/docshot/shot_test.dart`（自动写进 `docs/public/shots/`） |

> `tmp/` 已在 `.gitignore` 中——**原图不入库**，仓库只保留处理后的 `docs/public/shots/*.png`。需要重新导入时，把原图放回 `tmp/assets/` 并保留 `截图.md` 的文件名映射。
| 界面全景 / 设置页 / 编辑器 | 本人手工截图 | 按 `SHOTLIST.md` 拍 → 原图放 `tmp/assets/` → `python scripts/import-screenshots.py`（**不要裁剪**，原件保留原样） |

## 目录速查

```
docs/
├── index.md              首页（hero + 六张能力卡 + 三列对照表）
├── guide/                开始（这是什么 / 安装 / 第一次打开 / 概念地图）
├── thread/               帖子（阅读 / 代码块 / 表格 / 图片 / 评论 / 楼层操作）
├── write/                写作（编辑器 / 工具栏 / 上传 / 验证）
├── offline/              离线（帖子缓存 / 导出）
├── account/              站点与账号（多站点 / 多账号 / 跨站）
├── features/             其它能力（搜索 / 消息 / 空间 / 圈子 / 浏览器 / 分享图 / 稍后再看 / 工具）
├── settings/             设置全景（地图 / 外观 / 阅读 / 编辑 / 站点 / 存储）
├── design/               设计理念（它凭什么 / 十条原则 / 一页架构 / 取舍 / 鸣谢）
├── mcp/                  MCP 服务
├── fork/                 自建与页面改版
├── appendix/             附录（网页支持情况 / 术语 / 快捷键 / FAQ / 已知限制）
└── .vitepress/           配置 + 主题（custom.css 里有 .shot / .arch-flow / 灯箱样式）
```