# 截图清单与拍摄规范

> 本目录存放**所有**用于文档站的图片与动图。`npm run check:shots` 会校验：正文引用的图都存在、没有长期没人引用的孤儿图。

## 命名

```
<章节>-<两位序号>-<slug>[-dark].<ext>
```

例：

- `home-hero.png` / `home-hero-dark.png`
- `thread-02-code-block.png`
- `settings-01-page-gate.webm`

## 尺寸与导出

| 类型 | 截图分辨率 | 页面展示宽 | 用法 |
|---|---|---|---|
| 手机竖图 | 1080×2340（@3x） | 320px | `<figure class="shot phone">` |
| 桌面横图 | 1440×900（@2x） | 720px | `<figure class="shot desktop">` |
| 局部特写 | 任意，宽 ≤ 1800 | 自适应 | `<figure class="shot">` |
| 动图 | 720×1280 | 360px | `<video autoplay loop muted playsinline>` |

- **图内不加设备外框**：圆角、描边、阴影由 `docs/.vitepress/theme/custom.css` 提供。
- **深色成对**：同图两张，用 `class="shot-light" / "shot-dark"` + 外层 `shot shot-auto`，CSS 随主题自动切换。
- **状态栏**：保留，但统一为 9:41 / 满电 / 满格（截图前把演示机时间设成固定值，或后期替换）。
- **图注**：写在 `<figcaption>`，格式 `图 <章>-<序> <一句结论>`。图注讲结论，不讲"这是截图"。
- **可重拍标记**：图位上方用 HTML 注释写来源，例 `<!-- shot: /thread/12345?dark=1 -->`，改 UI 时 `grep "shot:"` 即可列出重拍清单。

## 隐私红线

- 优先用**离线渲染**（无真人数据）。
- 真机截图必须用**演示账号 + 自建演示帖 + 演示版块**。
- 不出现：他人昵称/签名、私信内容、积分明细、真实 uid。
- 分享图里的二维码指向演示帖。

## 两条轨道

| 轨道 | 用于 | 怎么产出 |
|---|---|---|
| **L2 离线渲染** | 组件细节：代码块、表格、行内样式、列表/引用 | `flutter test tool/docshot/shot_test.dart`（源码见 `mtbbs_app/tool/docshot/README.md`） |
| **L1 真机截图** | 界面全景、首屏、设置页、编辑器 | 手工或脚本（`adb screencap` / Windows `PrintWindow`） |

> L1 的**原图不入库**（`tmp/` 已忽略）：仓库只保留处理后的 `docs/public/shots/*.png`。需要重新导入时，把原图放回 `tmp/assets/` 并保留 `截图.md` 的文件名映射，再跑 `scripts/import-screenshots.py`。

示意图（架构流程、作用域、缓存生命周期）**不用图片文件**：直接写在页面里的 `.arch-flow` / `.arch-branch` 结构会自动跟随深浅色主题。

> L1 轨道要拍哪些图、每张怎么拍、演示帖用什么内容：见 [`SHOTLIST.md`](SHOTLIST.md)（拍摄清单，给本人用）。

## MANIFEST

每张图登记一行，方便判断"这张图还准不准"。改 UI 的 PR 里写"受影响截图"，按这张表重拍/重跑。

> **只收"能看出差别"的图**：纯文字的示例（行内样式、列表展平）不放图 —— 文字读起来更快，
> 截图只会让页面变长。图只用来证明**布局、密度、交互位置**这类读文字看不出来的事。

### L2 · 离线渲染（`flutter test tool/docshot/shot_test.dart`，可一键重生成）

| 图 | 内容 | 日期 |
|---|---|---|
| `thread-03-code-block(-dark)` | 代码块完整态：语言标签、行号、换行/复制/另存 | 2026-12-11 |
| `thread-04-code-block-folded(-dark)` | 18 行折叠 + 「查看全部代码 共 29 行」 | 2026-12-11 |
| `thread-05-table-wide(-dark)` | 三列表格，宽屏占满 | 2026-12-11 |
| `thread-06-table-narrow(-dark)` | 两列表格，窄屏折行（320 逻辑宽） | 2026-12-11 |

### L1 · 真机/桌面截图（原件提供，未裁剪，2026-12-11）

| 图 | 原图 | 用在哪 |
|---|---|---|
| `home-01-overview` | 首页 | `index`、`guide/first-run`（宽屏时 Tab 收进左栏） |
| `guide-01-ads` | 导读页 | `settings/appearance`（导读 Tab） |
| `thread-01-wide` / `-dark` | 帖子页宽屏 / 宽屏深色 | `thread/reading`（图 2-1，浅深自动配对） |
| `thread-02-narrow` | 帖子页窄屏 | `thread/reading`（图 2-2） |
| `write-01-editor` | 完整编辑器（宽屏） | `write/editor`（图 3-1） |
| `write-02-mini-editor` | 迷你编辑器（留言板上下文） | `write/editor`（图 3-2，图注已注明上下文） |
| `settings-01-home` | 设置主页 | `settings/index`（图 4-1） |
| `settings-02-page-gate` | 页面接管 | `settings/site`（图 4-2） |
| `account-01-site-picker` | 切换站点弹窗 | `account/multi-site`（图 6-1） |
| `features-01-search-link` | 搜索页（粘贴链接态） | `features/search`（图 5-6，新增小节） |
| `features-02-pm` | 私信会话 | `features/message`（图 5-5） |
| `features-03-profile` | 个人空间 | `features/profile`（图 5-1） |
| `features-04-my-replies` | 最近回复 | `features/profile`（图 5-4） |
| `features-05-credit-analysis` | 积分分析弹窗 | `features/profile`（图 5-3） |
| `features-06-wall` | 留言板 | `features/profile`（图 5-2） |
| `features-07-darkroom` | 小黑屋 | `features/tools`（图 5-7） |
| `mcp-01-settings` | MCP 能力开关 | `mcp/`（图 7-1） |

### 待补（可选）

- 深色配对：`home` / `settings` 两处
- B/C 组：画廊、分享图生成页、帖子缓存管理页、跨站提示条、错误页、稍后再看 Tab、页面操作按钮设置页（见 `SHOTLIST.md`）

### 展示规则

- 一组图**上下排**（`.shot-pair` 是纵向 flex），不并排 —— 并排后每张只剩半宽，字就糊了。
- 点击任意截图 → 全屏灯箱（自写，非 medium-zoom：后者在 VitePress 容器里放大后被裁切）。
- 图内不加设备外框，圆角/阴影由 CSS 提供。
