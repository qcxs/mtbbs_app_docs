# 进度台账（辅助文件；不进站点，随仓库提交）

> 每次改文档顺手更新这一页。状态只有三种：**正文**（写完可读）、**有图**（正文 + 至少一张图）、**局部**（写完但有明确待补）。
> 页面总数：47。最近更新：2026-12-12。

## 首页与开始

| 页面 | 状态 | 图 | 待办 |
|---|---|---|---|
| `index` | 有图 | 1（首页全景） | — |
| `guide/index` | 正文 | — | 可选：一张"能力矩阵"的图没必要，保持现状 |
| `guide/install` | 正文 | — | 可选：安装包 / 关于页截图 |
| `guide/first-run` | 有图 | 1 | 可选：选站点弹窗、登录页 |
| `guide/concepts` | 正文 | CSS 图 | — |

## 帖子

| 页面 | 状态 | 图 | 待办 |
|---|---|---|---|
| `thread/reading` | 有图 | 2（宽屏 + 深色配对、窄屏） | — |
| `thread/code` | 有图 | 2（完整 / 折叠） | — |
| `thread/table` | 有图 | 2（宽 / 窄） | — |
| `thread/images` | 正文 | — | 可选：画廊截图 |
| `thread/comments` | 正文 | — | 可选：评分表特写（已有窄屏图可借用） |
| `thread/actions` | 正文 | — | 可选：分享图生成页 |

## 写作与离线

| 页面 | 状态 | 图 | 待办 |
|---|---|---|---|
| `write/editor` | 有图 | 2（完整 / 迷你） | 可选：快照恢复动图 |
| `write/toolbar` | 正文 | — | 可选：工具栏全景 |
| `write/upload` | 正文 | — | 可选：三种来源的动图 |
| `write/captcha` | 正文 | — | 暂不需要（两种形态都只有一两个控件） |
| `offline/thread-cache` | 正文 | CSS 图 | 可选：缓存管理页 |
| `offline/export` | 正文 | — | — |

## 账号与更多能力

| 页面 | 状态 | 图 | 待办 |
|---|---|---|---|
| `account/multi-site` | 有图 | 1（切换站点） | — |
| `account/multi-account` | 正文 | — | 可选：用户管理弹窗 |
| `account/cross-site` | 正文 | — | 可选：跨站提示条 |
| `features/search` | 有图 | 1（粘贴链接态） | 可选：常规站内搜索结果页 |
| `features/message` | 有图 | 1（私信） | 可选：提醒 Tab |
| `features/profile` | 有图 | 4（空间 / 留言板 / 积分分析 / 最近回复） | — |
| `features/groups` | 正文 | — | 可选：圈子列表（MT 已基本废弃，价值低） |
| `features/browser` | 正文 | — | 可选：内置浏览器 + 屏蔽盾牌 |
| `features/share-image` | 正文 | — | 建议补：生成页三个勾选项（卖点之一） |
| `features/read-later` | 正文 | — | 可选：稍后再看 Tab |
| `features/tools` | 有图 | 1（小黑屋） | 可选：排行榜 / 在线用户 |

## 设置

| 页面 | 状态 | 图 | 待办 |
|---|---|---|---|
| `settings/index` | 有图 | 1 | — |
| `settings/appearance` | 有图 | 1（导读） | 可选：页面操作按钮设置页（含实时预览） |
| `settings/reading` | 正文 | — | — |
| `settings/editor` | 正文 | — | — |
| `settings/site` | 有图 | 1（页面接管） | — |
| `settings/storage` | 正文 | — | — |

## 设计理念与附录

| 页面 | 状态 | 图 | 待办 |
|---|---|---|---|
| `design/why` | 正文 | — | **建议补**：一张"三层结构"或"跨平台"示意图（可用 CSS 图） |
| `design/principles` | 正文 | 3 组图位（注释中） | 等有对比图再启用：App/浏览器、清缓存前后、顶栏默认/精简 |
| `design/arch` | 正文 | 4 个 CSS 图 | — |
| `design/trade-offs` | 正文 | — | — |
| `design/credits` | 正文 | — | — |
| `mcp/` | 有图 | 1（能力开关） | 可选：令牌弹窗 / 使用帮助面板 |
| `fork/` | 正文 | — | — |
| `fork/parse-fix` | 正文 | — | 可选：诊断横幅 + 复制诊断 |
| `appendix/coverage` | 正文 | — | 表格本身就是内容，不需要图 |
| `appendix/glossary` | 正文 | — | — |
| `appendix/shortcuts` | 正文 | — | — |
| `appendix/faq` | 正文 | — | — |
| `appendix/known-issues` | 正文 | — | — |

## 全局待办

| 项 | 说明 | 优先级 |
|---|---|---|
| 深色配对 | 只差 `home-01-overview-dark`、`settings-01-home-dark` 两张 | 低 |
| 部署 | GitHub Pages 首跑（`DOCS_BASE=/mtbbs_app_docs/`），确认 base、favicon、搜索都正常 | 中 |
| `lastUpdated` | `git init` 后把 `config.mts` 的 `lastUpdated` 打开 | 低 |
| 英文版 | 不做（社区全中文），见 `PLAN.md` §13 | — |

## 事实链接（2026-12-12 全部核过）

引用原则：优先链**仓库/工具**（不会随帖子被删而失效），其次链论坛原帖，且每条都要说明"它能证明什么"。
论坛 tid 与标题均来自 App 的 MCP（`list_user_threads` / `get_thread_detail`）实测。

### 仓库与工具（稳定，优先）

| 目标 | 用在哪 |
|---|---|
| [qcxs/mtbbs](https://github.com/qcxs/mtbbs)（脚本与工具仓库，含[在线文档](https://qcxs.github.io/mtbbs/)） | `design/why` 根基 2、`design/credits` |
| [`require/Html2BBCode.js`](https://github.com/qcxs/mtbbs/blob/main/require/Html2BBCode.js) · [`require/BBCode2Html.js`](https://github.com/qcxs/mtbbs/blob/main/require/BBCode2Html.js) | `design/why` 根基 2（证明 App 的两个转换模块出自这里） |
| [`bbcode与html对应关系.md`](https://github.com/qcxs/mtbbs/blob/main/bbcode%E4%B8%8Ehtml%E5%AF%B9%E5%BA%94%E5%85%B3%E7%B3%BB.md) | 同上（互转方案的底稿） |
| [MT Convert 互转工具](https://qcxs.github.io/mtbbs/mt-convert/) | 同上（不装 App 也能验收的在线版） |

### 论坛原帖

| 帖子 | tid | 用在哪 | 状态 |
|---|---|---|---|
| 我是如何设计 mt 论坛 app 的（2026-10-11） | 174520 | `design/why`（跨平台原话 / HTML→BBCode 原话 / 附·原帖与仓库）、`account/multi-site`、`appendix/coverage`、`design/credits`、`guide/install`（安全三承诺） | ✅ |
| 【研究报告】MT 论坛 bbcode 与 html 互转思路及坑 | 166223 | `design/why` 根基 2 | ✅ |
| 【app 紧急更新】新增人机验证检测（2026-10-02） | 173794 | `design/why` 附、`guide/install`、`settings/site` | ✅ |
| MT 论坛青春版——带着 bug 来啦～（2026-02-12） | 162633 | `design/why` 附 | ✅ |
| 手机版小黑屋纯 js 版 | 153883 | `design/why` 脚本表 | ✅ |
| 自用发帖工具 InsertLabel_2.0.js | 154052 | 同上 | ✅ |
| 一键发出和大佬一样的帖子 copy.js | 154148 | 同上 | ✅ |
| 移动端图片恢复功能 | 166955 | 同上 | ✅ |
| 阅读辅助工具：自动下一页 | 159149 | 同上 | ✅ |
| 消息预览 + 回帖查看 | 165883 | 同上 | ✅ |
| 论坛 UBB 代码分享 / mt 论坛语法总汇 | 79809 / 161119 | `design/why` 附、`design/credits` | ✅ |
| ~~使用 Flutter 开发的 MT 论坛 app~~ | ~~169295~~ | 已从文档移除 | ❌ **已删（404）** |

**链接巡检**：`docs:build` 只查站内死链，**外部链接要人工抽查**。论坛帖随时可能被清理（169295 就是这样发现的）；
抽查方法：在 App 里 `get_thread_detail` 一次，返回"目标不存在"就换链接或删掉。仓库链接优先，帖子只作佐证。

## 语体（2026-12-12 已完成一轮）

规范见 `WRITING.md`「语体（书面语）」。本轮处理：

| 范围 | 处理 |
|---|---|
| 元叙述 | 删除「鸣谢」页开头"只谢别人……不是鸣谢"的界定句 |
| 第一人称 | 清除作者自述（设计帖引用、"我在设计帖里……"、"我搭了个测试站"），改为事实句或无主句 |
| 口语词 | 全站替换：实际上 / 简言之 / 一并 / 两件不同的事 / 一次即可 等 |
| 标签 | 「我们的选择」→「做法」；「你付的代价」→「代价」；「现在就能验证」→「验证方式」；「你可以怎么绕」→「替代做法」 |
| 重点重写 | `index`（hero、六张卡、对照表）、`design/why`（整页）、`design/principles`（引言与现象）、`design/trade-offs`（引言与三条）、`guide/index`、`guide/first-run`、`features/message`、`appendix/known-issues` |

仍可继续（下一轮，收益递减）：

1. `features/*` 每页「它解决什么」段仍偏口语（"它解决什么问题""三个绕不过去的地方"类表述）；
2. 各页尾段「相关」→ 统一为「延伸阅读」纯链接列表；
3. `appendix/faq` 的问答句式可再收紧（保留"现象 → 怎么办 → 原因"结构）；
4. `thread/*`、`write/*` 的操作描述存在"点一下 / 点开"等口语动词，可统一为"点击 / 打开"。

## 更新规则

- 新增页面：正文写完 + 至少一个入链 + 在侧边栏登记 → 这里记为**正文**；补图后改**有图**。
- 改 UI 功能：先看 `AGENTS.md` 的「变更 → 文档」触发清单，改完回来更新对应行。
- 不用记录"某天改了错别字"这类；这一页只关心**读者能感知的缺口**。