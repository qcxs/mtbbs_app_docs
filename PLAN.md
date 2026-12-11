# MTBBS 用户文档站 · 编写计划

> 面向**使用者**的文档站（VitePress），与主仓库 `docs/`（面向开发/AI）分工明确。
> 本文件是编写计划与规范，**不进站点**（不在 `docs/` 目录下）。

---

## 0. 结论先行

三句话概括方案：

1. **不做"功能说明书"，做"操作路径 + 设计理由"的双层文档**：每篇正文先给"30 秒能做完的事"，再给"为什么这么设计、你付出的代价是什么"。
2. **理念不靠形容词，靠三件东西落地**：`原则 → 代价 → 你现在就能验证的入口`。每条理念后面必须挂一个**可在 App 里点到的设置路径**或**两张对比图**——读者能亲手复现的才叫理念，读起来顺口的叫宣传。
3. **配图分两条轨道**：界面全景/首屏用**真机脚本截图**（保真）；组件细节（代码块、表格、评分、行内代码、分享卡）用**离线渲染截图**（可复现、可回归、天然无隐私问题）。

工程量（含写作与配图）：**约 12–16 个工作日**，可拆成 5 个里程碑（见 §9）。首版 6 篇 + 约 20 张图即可上线，验证风格比堆篇数重要。

---

## 1. 读者与阅读动线

三类读者，动线完全不同，页面必须各自有入口（不能只靠一个"目录"）：

| 读者 | 来时的问题 | 30 秒内必须拿到 | 主力章节 |
|---|---|---|---|
| **新用户**（刚装完） | "这 App 怎么用？和浏览器有啥区别？" | 一张首屏图 + 三个上手动作 + 一句"哪里都能退回浏览器" | `guide/install` `guide/first-run` |
| **老用户**（在用，找设置） | "那个开关在哪？" | 设置项**唯一名称** + 路径面包屑 + 设置搜索提示 | `settings/*`（设置地图） |
| **好奇者 / 潜在 fork 者** | "它凭什么这么设计？我能照做吗？" | 原则清单 + 一张架构图 + 取舍记录 | `design/*` `fork/*` |

> 硬规则：**每篇必须能回答"我该从哪进来"**。正文首屏加一行面包屑式定位（`设置 → 站点设置 → 页面接管`），比任何目录都好用。

---

## 2. 风格定义

### 2.1 语气与视角

- **第二人称、动词开头**："打开设置 → 站点设置"，不写"用户可以打开…"。
- **承认代价**：讲完好处必须讲"你会失去什么"。这是本套文档可信度的来源（例："关掉页面接管后，帖子页会用网页渲染，长帖加载会慢一些，但排版与站点完全一致"）。
- **术语逐字对齐 UI**：帖子、楼层、点评、版块、圈子、导读、页面接管、内置浏览器——**以 App 内文案为准**，不在文档里发明新词（术语表是唯一裁决处）。
- **不写"即将支持"**：只写现状 + `已知限制`。路线图放 GitHub Release / Issues，文档站不承诺。
- **不用营销形容词**：禁用"强大""丝滑""极致""全新体验"。用可验证量词（"单帖缓存 128 KB""最多 5 分钟检查一次未读"）。

### 2.2 五种页面骨架（只允许这五种，降低写作成本）

**A. 功能页**（帖子阅读、编辑器、消息…）

```
# 标题
> 一句话定位：这页解决什么问题（斜体引言块）

## 它解决什么          ← 2–3 句场景，不解释实现
## 30 秒上手           ← 编号步骤，3–6 步，一步一动词
## 关键操作            ← 小标题 + 动图/图，每个操作 ≤ 6 行
## 细节与边界          ← 表格：会/不会、支持/不支持
## 相关设置            ← 链接到 settings/* 的锚点
## 已知限制            ← 3–5 条，直白
```

**B. 设置页**（`settings/*`）：不逐条复述 UI，只回答"什么时候该改它"。用三列表格：`设置项 | 默认 | 什么时候动它`。每项后面可挂"它影响哪些页面"。

**C. 概念页**（站点/账号/会话/浏览模式/页面接管）：一张图 + 一段话 + 一张"常见误解"表。

**D. 理念页**（`design/*`）：见 §3 四段式。

**E. 排障页**（`appendix/known-issues`、`fork/parse-fix`）：`症状 → 你该做什么 → 为什么`。症状用用户的话写（"列表里图片是灰块"），不用日志原文。

### 2.3 硬约束

| 项 | 约束 |
|---|---|
| 单篇长度 | 600–1200 字（功能页）/ 表格可到 2000（设置页） |
| 段落 | 一段只说一件事，≤ 4 行 |
| 步骤 | 编号列表，一步一个动作，不折叠 |
| 表格 | 只用于对照（会/不会、平台差异、默认值），不用来排版散文 |
| 图 | 每张图必须配**一句结论式图注**（不是"截图"），必须写 alt |
| 平台差异 | 页面顶部用徽标标注 `Android` / `Windows` / `通用`；差异段落用 tab 或小表格 |
| 链接 | 站内用相对路径 + 锚点；指向主仓库代码用固定 tag 的 GitHub URL（防失效） |

---

## 3. 怎么把"设计理念"写出来（核心方法）

你的顾虑是"纯文字表达不出设计理念"。答案是：**理念不是被描述出来的，是被对照出来的**。用四段式，每条理念一屏内写完：

```
### 原则 N：<一句祈使句，≤ 20 字>

::: principle 现象
用户/开发会遇到的具体麻烦（一句，必须是真的踩过的）
:::

**我们的选择**：一句话决策 + 它在代码/UI 里的落点（可点开的设置路径）

**你付的代价**：1–3 条，直白（这是最能建立信任的部分）

**现在就能验证**：`设置 → 站点设置 → 页面接管`（+ 一张对比图）
```

### 3.1 十条原则（已从代码里提炼，逐条都能落地）

| # | 原则 | 决策落点 | 代价 | 验证入口 |
|---|---|---|---|---|
| 1 | **不造 API，只把网页变成数据** | `lib/api/` 三文件（http/parse/export），HTML→结构化 | 站点改版就会断 | 列表页"页面结构可能变了"横幅 + `fork/parse-fix` |
| 2 | **App 永远不是唯一的门** | 16 个页面可逐页退回内置浏览器 + 站点级逃生阀 | 两套渲染路径要维护一致 | 设置 → 站点设置 → 页面接管 |
| 3 | **只读优先，写操作走最小闭环** | 能拼 URL 就不模拟浏览器（点赞/评分/收藏/点评） | 部分站点插件功能不覆盖 | `known-issues` |
| 4 | **缓存由 App 说了算** | 忽略服务器 `Cache-Control`，四层缓存各自过期 | 可能看到旧图（有刷新入口） | 存储与工具 → 缓存管理 |
| 5 | **离线是一等公民** | 自动缓存 + 离线副本永不过期 + 明文 JSON 导出（格式公开） | 占磁盘（单帖 128 KB / 3 版本，可调） | 存储与工具 → 帖子缓存 |
| 6 | **页面结构变化是常态，不是故障** | `_health` 诊断 + 热替换规则 + MCP 解析实验室 | 多一层规则引擎 | 诊断横幅"复制诊断" |
| 7 | **不猜你想干什么，把开关交出去** | 页面操作按钮逐槽位配置、Tab 顺序、首页区块、工具栏、快捷键 | 设置项多 → 靠设置搜索兜住 | 设置 → 外观与启动 → 页面操作按钮 |
| 8 | **一份数据源，多处渲染** | 设置主页与搜索页共用分组清单；预览与实际渲染共用同一份布局计算 | 多一层抽象 | 设置搜索里能搜到所有项 |
| 9 | **双端同构，平台差异收口** | 同一套 `lib/` 跑 Android + Windows（鸿蒙版共用）；差异集中在 `platform/` | 桌面要自绘标题栏、字体按平台指定 | Windows 端一屏：标题栏按钮可配置 |
| 10 | **失败要留痕，错误要说人话** | 统一日志、友好错误文案、诊断可复制给 AI | 日志噪音（可关） | 断网时的错误页 + 重试 |

> 写作要求：**每条原则必须配一张图**。图不需要漂亮，必须是"能看出差别"的对照——例如原则 2 配"同一帖：App 页 vs 内置浏览器"双图；原则 4 配"清缓存前后同一张图的变化"。

### 3.2 三种"理念可视化"手法（按性价比排序）

1. **开关现场**（最便宜、最有效）：给出精确路径，读者当场点一下就看到差别。每条原则都配一个。
2. **对比图**（中等成本）：同一界面的两种状态并排（App/浏览器、深色/浅色、开/关某开关）。用 `<div class="shot-pair">` 两栏布局，图注各一句。
3. **代价清单**（纯文字但可信）：每条原则后列"你会失去什么"。用户对"只讲优点"的文档天然不信。

### 3.3 结构图（`design/arch` 一页）

给好奇用户，不是给开发者。三张图，全部 SVG 静态导出（不引入 Mermaid 运行时）：

- **请求怎么走**：页面 → 请求 → 网页变数据 → 界面（4 个方框 + 箭头，标出"缓存"和"诊断"两个旁路）
- **渲染管线**：帖子文本 → 渲染 → 代码块/表格/图片/公式 四类特殊件（一张图说清"为什么代码块是 App 画的"）
- **页面接管决策流**：点一个链接 → 有开关关着吗 → App 页 / 内置浏览器（含一个"设置永远放行"的逃生支路）

> 图的风格：白/深底两套，线宽 2px，圆角 8px，只用主题色 + 灰阶；**不用手绘风**（与 App 的 Material 气质冲突）。

---

## 4. 信息架构（IA）

优先级：**P0 = 首版必写**，P1 = 第二批，P2 = 有空再补。

```
docs/
├── index.md                          P0  首页（hero + 三条动线 + 能力矩阵）
├── guide/
│   ├── index.md                      P0  这是什么 / 能做什么 / 不能做什么
│   ├── install.md                    P0  安装与更新（Android APK / Windows 安装包）
│   ├── first-run.md                  P0  首次使用：选站点 → 登录 → 界面导览
│   ├── concepts.md                   P1  概念地图：站点 / 账号 / 会话 / 浏览模式 / CDN
│   └── login.md                      P1  登录与人机验证（为什么有时会弹浏览器）
├── thread/                           P0  帖子（用户价值最高的一组）
│   ├── reading.md                    P0  阅读总览：字号、宽窄屏、评论布局
│   ├── code.md                       P0  代码块：高亮、语言切换、复制、另存
│   ├── table.md                      P1  表格：为什么窄屏也能看
│   ├── images.md                     P1  图片：画廊、缓存、防盗链
│   ├── md-math.md                    P1  Markdown 与公式（52pojie 特性）
│   ├── comments.md                   P1  评论 / 点评 / 评分
│   └── actions.md                    P1  楼层操作：稍后再看、收藏、分享图、编解码
├── write/                            P0  写作
│   ├── editor.md                     P0  编辑器总览（含最小化、多实例、快照）
│   ├── toolbar.md                    P1  工具栏与快捷键（可完全自定义）
│   ├── upload.md                     P1  图片/附件上传、MT 图床、粘贴上传
│   └── captcha.md                    P2  发帖验证：图片验证码 / 验证问答
├── offline/                          P1  离线
│   ├── thread-cache.md               P1  帖子缓存：自动 / 离线 / 损坏恢复
│   └── export.md                     P2  导出格式（给脚本和网页用）
├── account/                          P1  账号
│   ├── multi-site.md                 P1  多站点
│   ├── multi-account.md              P1  多账号与默认用户
│   └── cross-site.md                 P2  跨站打开（同一界面看两个论坛）
├── features/                         P1  其它能力
│   ├── search.md                     P1  搜索：站内 / Bing / 历史
│   ├── message.md                    P1  消息与提醒（未读标记怎么算）
│   ├── profile.md                    P2  个人空间与留言板
│   ├── groups.md                     P2  圈子
│   ├── browser.md                    P1  内置浏览器与「页面接管」
│   ├── share-image.md                P1  生成分享图
│   ├── read-later.md                 P2  稍后再看 / 浏览历史
│   └── tools.md                      P2  编解码、排行榜、在线用户、小黑屋
├── settings/                         P0  设置全景
│   ├── index.md                      P0  设置地图（一张表通向所有项）
│   ├── appearance.md                 P1  外观与启动
│   ├── reading.md                    P0  阅读与渲染 ← 已写成样板
│   ├── editor.md                     P1  编辑与快捷键
│   ├── site.md                       P1  站点设置（含页面接管，与 features/browser 互链）
│   ├── storage.md                    P1  存储与工具
│   └── developer.md                  P2  开发者选项
├── design/                           P0  设计理念（本站的"灵魂"）
│   ├── principles.md                 P0  十条原则 ← 已写成样板
│   ├── arch.md                       P1  一页架构图
│   └── trade-offs.md                 P1  取舍记录（我们故意不做的事）
├── mcp/                              P1  MCP：让 AI 直接读论坛
│   └── index.md                      P1  是什么 / 开起来 / 能问什么
├── fork/                             P2  自建
│   ├── index.md                      P2  适配你自己的 Discuz
│   └── parse-fix.md                  P2  页面改版了怎么办
└── appendix/
    ├── glossary.md                   P1  术语表（唯一裁决处）
    ├── shortcuts.md                  P1  快捷键总表
    ├── faq.md                        P1  FAQ（含"为什么和我浏览器看到的不一样"）
    └── known-issues.md               P1  已知限制
```

合计 **P0 12 篇 / P1 22 篇 / P2 12 篇**。首版只做 P0。

> 刻意不做的：不做"开发者文档"镜像（主仓库 `docs/` 已 30 篇，重复必腐）；不做多语言（先中文，英文版等结构稳定后再说）；不做版本化文档（`vitepress` 的多版本插件维护成本 > 收益，用每页 `appVersion` 标注代替）。

---

## 5. 配图体系

### 5.1 八类图与用途

| 类型 | 用在哪 | 尺寸/形式 | 生成方式 |
|---|---|---|---|
| ① 首屏主图 | 首页 hero、每章首页 | 手机 2 张并排 / 桌面 1 张 | 真机截图 |
| ② 界面全景（带编号标注） | `first-run`、`editor` | 手机竖图 + 数字徽标 | 真机截图 + 标注脚本 |
| ③ 局部特写 | `code`、`table`、`comments` | 2× 裁切，宽 ≤ 900px | 离线渲染（保真首选） |
| ④ 对比图（双栏） | `design/*`、`browser` | 两图等宽并排 | 真机/离线皆可 |
| ⑤ 结构图 / 流程图 | `design/arch`、`offline` | SVG，宽 720–960 | 手写 SVG / draw.io 导出 |
| ⑥ 状态演变图 | 缓存生命周期、未读标记 | SVG 横向流程 | 手写 SVG |
| ⑦ 动图 | 关键交互（≤ 6 秒） | WebM ≤ 1.5 MB，宽 720 | ScreenToGif → ffmpeg |
| ⑧ 装饰元素 | 首页卡片图标 | SVG 24×24 | 复用 App 图标 |

### 5.2 规范

- **不加设备外框**：圆角、描边、阴影一律由 CSS 提供（`.shot img`），换风格只改 CSS。
- **命名**：`<章节>-<两位序号>-<slug>[-dark].png`，例 `thread-02-code-block-dark.png`；动图同名 `.webm`。
- **导出尺寸**：手机 `1080×2340 @3x`（展示宽 320px）；桌面 `1440×900 @2x`（展示宽 720px）。**统一裁掉或统一保留状态栏**（推荐保留，但固定 9:41 / 满电 / 满格）。
- **深色/浅色成对**：同一张图两版，CSS 按 VitePress 的 `html.dark` 自动切换（见 `.shot-dark`），读者不用点 tab。
- **图注**：`图 4-2 代码块 18 行以上自动折叠，展开后行号不参与复制`（序号 + 结论）。
- **alt**：写"这张图证明了什么"，不写"截图"。
- **可重拍标记**：每张图上方留 HTML 注释 `<!-- shot: /thread/12345?dark=1 -->`，改 UI 时 `grep "shot:"` 就知道哪些要重拍。

### 5.3 隐私与打码（必须先定规则，否则返工）

- **首选离线渲染**：数据来自 fixture，天然不含真人内容（组件细节图全走这条）。
- 真机截图必须使用**演示三件套**：演示账号（昵称 `MTBBS 用户手册`）、自建演示帖（自己发一帖，内容就是手册说明）、演示版块。
- 一律不出现：他人昵称/签名、私信内容、积分明细、真实 uid（用 1/2/3 冒名不行——**改为在演示站抓取**，或对 uid 做像素级替换）。
- 头像统一用占位头像（App 有默认头像，直接不加载即可）。
- 分享图示例里的二维码内容用演示帖链接。

### 5.4 动图纪律

≤ 6 秒、≤ 1.5 MB、**只演示一个动作**、首帧就是结果态（读者不点播放也能看懂）、无声、循环、webm 优先 + gif 兜底。插入写法：

```html
<video autoplay loop muted playsinline width="360">
  <source src="/shots/write-03-upload.webm" type="video/webm" />
</video>
```

---

## 6. 截图流水线（三级，按需升级）

### L0 · 手工（首版就这样）

1. 用演示账号在 Android / Windows 各截一遍 P0 页面（约 20 张）。
2. 统一处理：`scripts/normalize-shots.mjs`（可选，Pillow/Node 均可）裁边、等比缩放、生成 `-dark` 版。
3. 缺点：易过期。缓解：`<!-- shot: -->` 注释 + 季度巡检。

### L1 · 半自动（推荐尽早做，1 天）

- **Windows**：`scripts/docshots.ps1` 启动 `mtbbs.exe` → 按窗口标题 `PrintWindow` 截图 → 存 `docs/public/shots/`。优点：完全保真；缺点：需要真实登录态。
- **Android**：模拟器 + `adb` 脚本化导航。App 注册了 `http/https + host=bbs.binmt.cc` 的 intent-filter，可直接跳到指定页：

  ```powershell
  adb shell am start -a android.intent.action.VIEW `
    -d "https://bbs.binmt.cc/thread-<演示tid>-1-1.html"
  Start-Sleep -Seconds 3
  adb exec-out screencap -p > docs\public\shots\thread-01-reading.png
  ```

- 深色模式：`adb shell cmd uimode night yes` 切换后重拍一遍。
- 跑完把清单写进 `SHOTS.md`（图名 → 路由 → 拍摄日期 → App 版本）。

### L2 · 离线可复现（组件细节图的正解，2–3 天）

原理：在 widget 测试里渲染真实组件 → `RepaintBoundary.toImage()` → PNG。主仓库已有先例（`tool/table_demo_test.dart` 导出 `build/table_demo/`、`tool/mcp_layout_snapshot_test.dart`）。

关键约束（**踩过的坑，别重走**）：

| 问题 | 解法 |
|---|---|
| 测试环境默认字体是 Ahem（每字符 1em），中文全是方块 | `FontLoader` 载入真实 CJK 字体。`.ttc`（msyh/simsun）**不支持**，用 `NotoSansSC-VF.ttf` 或 `simhei.ttf`；字体文件放本站 `assets/fonts/`（OFL 许可） |
| 页面要真实数据 | 给 `ApiService().dio` 插一个 fixture 拦截器（`dio` 是 `late final Dio`，可 `interceptors.insert(0, …)`）；fixture 用 `tool/capture_fixture_test.dart` 同款方式抓一次存 `build/fixtures/docshot/` |
| 图片 / 头像 / 表情要能显示 | fixture 里把网络图片改成 `assets/` 下的本地文件路径，或用 `HttpOverrides` 返回内置 PNG |
| 无限动画导致 `pumpAndSettle` 超时 | 用固定 `pump()` + `pump(Duration)`，不用 `pumpAndSettle` |
| 视口/DPR | `tester.view.physicalSize = Size(1080, 2340)`、`devicePixelRatio = 3`，测后 `reset` |
| 字体与实机略有差异 | 明确写在站点"关于本站"：细节图为离屏渲染，字体为 Noto Sans SC |

**分工结论**：界面全景/首屏走 L1（保真、含真实布局）；代码块/表格/评分/行内代码/分享卡/错误页走 L2（可回归、无隐私）。

---

## 7. VitePress 工程方案

### 7.1 目录

```
mtbbs_app_docs/
├── PLAN.md                 ← 本计划（不进站点）
├── SHOTS.md                ← 截图清单与拍摄规范（不进站点）
├── package.json
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts      nav / sidebar / 搜索 / 自定义容器 / head
│   │   └── theme/
│   │       ├── index.ts    继承默认主题 + 图片点击放大
│   │       └── custom.css  截图样式 / principle 容器 / 深色配对
│   ├── public/
│   │   ├── shots/          所有截图与动图
│   │   └── logo.svg
│   └── *.md
├── scripts/
│   ├── check-shots.mjs     校验：引用的图都存在、列出孤儿图
│   └── scaffold-pages.mjs  批量生成"待写"占位页（标题 + 计划要点）
└── .github/workflows/deploy.yml  GitHub Pages 自动部署
```

### 7.2 配置要点（已在本仓库骨架里实现）

| 能力 | 做法 |
|---|---|
| 分区侧边栏 | `themeConfig.sidebar` 按路径前缀多套（`/guide/`、`/thread/`、`/settings/`…），顶部 nav 只放 6 个大区 |
| 本地搜索 | `search.provider: 'local'` + 中文文案翻译（`translations`），覆盖全部设置项名称 |
| "设计原则"块 | 自定义容器 `::: principle 现象`（`markdown-it-container`），左侧主题色竖线 |
| 截图排版 | `.shot`（居中、圆角、阴影）、`.shot-pair`（双栏并排，窄屏自动堆叠）、`.shot-dark`（随 `html.dark` 切换） |
| 图片放大 | `medium-zoom`（点击图片全屏看细节，对代码/表格图必需） |
| 平台徽标 | 内联 `<Badge type="tip" text="Windows" />`（VitePress 内置） |
| 版本对应 | 每页 frontmatter `appVersion: 1.0.x`；首页显示当前版本 |
| 更新时间 | `lastUpdated: true`（**需要先 `git init`**，否则拿不到提交时间） |
| 部署 base | `base: process.env.DOCS_BASE ?? '/'`，GitHub Pages 项目站点设 `/mtbbs_app_docs/` |

### 7.3 常用命令

```powershell
npm install
npm run docs:dev        # http://localhost:5173
npm run docs:build      # 产物 docs/.vitepress/dist
npm run docs:preview
npm run check:shots     # 图片引用自检
```

### 7.4 站内书写约定

- 站内链接：`[页面接管](/settings/site#页面接管)`（相对根路径 + 中文锚点可接受，VitePress 会做 slug 化；更稳妥用英文标题，必要时手写 `<a id="…">`）。
- 提示块：`::: tip`（补充）/`::: warning`（会丢数据）/`::: danger`（不可逆）/`::: details`（进阶细节，默认折叠）。
- 代码块：命令一律 `powershell`/`bash` 标注，可直接复制；有多个平台写法时用 `::: code-group`。
- 不引入 Mermaid 运行时（体积 + 主题适配成本），结构图直接 SVG。
- 图片一律走 `public/shots/`，Markdown 用绝对路径 `/shots/xxx.png`（带 base 时 VitePress 会自动加前缀）。

---

## 8. 与主仓库 `docs/` 的分工（防双写）

| | 本站（用户文档） | 主仓库 `docs/`（开发文档） |
|---|---|---|
| 读者 | 使用者、好奇者、fork 者 | 未来的自己 / AI |
| 回答 | **怎么用、为什么这样设计、代价是什么** | 怎么改、踩什么坑、去哪看 |
| 变更频率 | 低（功能定型） | 高（随代码） |
| 引用方向 | → 单向指到主仓库（固定 tag URL） | 不引用本站 |

写作时若两者都要讲（例：解析热替换），本站只讲"用户看到什么 + 什么时候按复制诊断"，机制细节**一句指路**到主仓库 `docs/29`。

---

## 9. 里程碑

| 阶段 | 内容 | 工期 | 完成标准（DoD） |
|---|---|---|---|
| **M0 脚手架** | 本站目录、VitePress 配置、主题样式、检查脚本 | 0.5 天 | `npm run docs:build` 通过；首页与 2 篇样板可读 |
| **M1 骨架 + 首页** | 首页、`guide/*`（3 篇）、术语表初版 | 1.5 天 | 新人按文档能装好并登录；含 6 张图 |
| **M2 核心链路** | `thread/*`（4 篇 P0）、`write/editor`、`settings/reading` | 3–4 天 | 覆盖 80% 日常使用；每篇 ≥ 1 图；动图 2 个 |
| **M3 设置全景 + 理念** | `settings/*` 全套、`design/*`（3 篇） | 3 天 | 每个设置项都能"一句话走到"；十条原则各配验证入口 |
| **M4 其它能力 + 附录** | `features/*`、`offline/*`、`account/*`、`mcp` | 3 天 | 目录无空链；FAQ ≥ 15 条 |
| **M5 配图与巡检** | L2 流水线、深色全套、图注与 alt、check-shots 全绿 | 2 天 | `npm run check:shots` 无缺图；无真人隐私内容 |

建议**先做 M1 + `design/principles`**（约 3 天），拿给一两个真实用户看一遍——风格不对就此刻改，别等到 30 篇写完。

---

## 10. 质量守则与维护

- **每页 frontmatter**：`title` / `outline: deep` / `appVersion` / `shotsUpdated`。
- **CI**（`.github/workflows/deploy.yml`）：`docs:build` 失败即拦；`check:shots` 报缺图；可选 lychee 做外链检查。
- **术语一致**：新增术语先加 `appendix/glossary`，正文只引用不解释。
- **截图过期检测**：`SHOTS.md` 记录（图名 / 路由 / 日期 / App 版本）；改 UI 的 PR 描述里写"受影响截图清单"，文档仓库按清单重拍。
- **发布节奏**：用页面底部的"最后更新" + 首页版本号，不写 changelog（更新日志放 GitHub Release）。
- **自检清单**（每篇发布前）：
  - [ ] 首行有定位引言，读者能判断"要不要读下去"
  - [ ] 30 秒上手 ≤ 6 步，每步一个动作
  - [ ] 每条设置路径都能在 App 里点到（**亲手点一遍**）
  - [ ] 图有结论式图注 + alt + `<!-- shot: -->` 标记
  - [ ] 讲了代价 / 已知限制（不是纯广告）
  - [ ] 没有"即将支持""强大""丝滑"

---

## 11. 风险与对策

| 风险 | 影响 | 对策 |
|---|---|---|
| 图文不同步（UI 改了图没改） | 文档失信 | `<!-- shot: -->` 标记 + MANIFEST + 季度巡检；细节图走 L2 可批量重生成 |
| 风格过度设计，写作成本高 | 写到第 5 篇就停 | 只允许 5 种骨架；模板先行；每篇 ≤ 1200 字 |
| 双端差异写不全 | 用户按 Windows 说明在手机上找不到 | 页面顶部平台徽标 + 差异段用表格；`settings/*` 标注"仅 Windows" |
| 独立仓库与主仓库脱节 | 文档说 1.0、App 已 1.4 | 每页 `appVersion` + 首页版本徽章 + 主仓库 README 互链 |
| 理念写成了自夸 | 读者反感 | 强制"代价"段；原则必须配可验证入口 |

---

## 12. 首批 6 篇的写作要点（附图位）

1. **`guide/index`** — 三句话定位（Discuz 客户端 / 网页变数据 / 随时退回浏览器）；能力矩阵表；**不能做什么**（不改帖子结构、不刷数据、不支持未适配模板）。图：首屏 1 张。
2. **`guide/install`** — 平台矩阵（Android APK 手动安装 / Windows 安装包 / 鸿蒙独立版另仓）；版本号规则一句话；升级会不会丢数据（缓存/账号/设置各一行）。图：安装包与关于页 2 张。
3. **`guide/first-run`** — 选站点 → 登录（含会弹浏览器的解释）→ 界面导览（4 个 Tab + 顶栏动作条）。图：导览图 1 张（带 1–8 编号）+ 登录 1 张。
4. **`thread/reading`** — 字号/宽窄屏/评论布局三件事；`[code]`/图片/表格/公式各一句话指到子篇。图：宽屏双栏 1 张 + 窄屏 1 张（对比图）。
5. **`write/editor`** — 只讲"和普通输入框不一样的五件事"：BBCode 工具栏、图片/附件、快照、最小化多实例、预览锚点。图：编辑器全景 1 张 + 快照恢复动图 1 个。
6. **`design/principles`** — 十条原则（见 §3.1），每条四段式。图：原则 2/4/7 各一对对比图（共 6 张，可用 L2 生成）。

---

## 附：本仓库已包含的骨架

已跑通 `npm install` + `npm run docs:build`（29 个页面产物）+ `npm run check:shots`。

- `docs/.vitepress/config.mts` — nav / 分区 sidebar / 中文本地搜索 / `principle` 容器 / 截图懒加载
- `docs/.vitepress/theme/{index.ts,custom.css}` — 图片点击放大、`.shot` 系列、深色配对、原则块、`.cap-grid` 能力矩阵
- `docs/index.md` — 首页（hero + 三条动线 + 能力矩阵 + 未启用图位的注释写法）
- `docs/guide/index.md` — **功能页骨架示范**（"这是什么"，含能力矩阵与平台差异表）
- `docs/settings/index.md` — **设置地图**（七个分组一张表 + 两个前提 + 改坏了怎么回来）
- `docs/settings/reading.md` — **设置页骨架示范**（阅读与渲染，全部 11 项，事实取自 `lib/pages/settings/models/content_settings.dart`）
- `docs/design/principles.md` — **理念页骨架示范**（十条原则四段式，每条带"现在就能验证"）
- 23 篇"待写"占位页（`scripts/scaffold-pages.mjs` 生成，各含标题 + 计划要点；写完删除 `::: warning` 段）
- `scripts/check-shots.mjs` — 图片引用/孤儿图自检（CI 会跑）
- `SHOTS.md` — 截图命名、尺寸、深色配对、隐私红线、MANIFEST 表
- `.github/workflows/deploy.yml` — GitHub Pages 构建部署（含缺图拦截）
---

## 13. 部署（已定）

- **目标地址**：`https://qcxs.github.io/mtbbs_app_docs/`（GitHub Pages 项目站点）
- **base**：`/mtbbs_app_docs/`（`config.mts` 与 `deploy.yml` 均已按此设定；本地想用根路径预览时 `DOCS_BASE=/`）
- **Pages 设置**：仓库 Settings → Pages → Source 选 **GitHub Actions**（不要选分支直出，否则 `base` 会错）
- **不做英文版**：社区全中文；加了 i18n 就要维护双份 sidebar / 搜索索引 / 截图命名，收益为零。
  若将来要做，VitePress 的 `locales` 是逐文件增量，不需要现在预留结构。

## 14. 进度

**正文已全部写完**：44 页、约 6.7 万字符、0 个占位页；`npm run docs:build` 与 `npm run check:shots` 均绿。

| 分组 | 篇章 |
|---|---|
| 首页 / 开始 | `index`、`guide/{index,install,first-run,concepts}` |
| 帖子 | `thread/{reading,code,table,images,comments,actions}` |
| 写作 | `write/{editor,toolbar,upload,captcha}` |
| 离线 | `offline/{thread-cache,export}` |
| 账号 | `account/{multi-site,multi-account,cross-site}` |
| 更多能力 | `features/{search,message,profile,groups,browser,share-image,read-later,tools}` |
| 设置 | `settings/{index,appearance,reading,editor,site,storage}` |
| 设计理念 | `design/{principles,arch,trade-offs}` |
| MCP / 自建 | `mcp/index`、`fork/{index,parse-fix}` |
| 附录 | `appendix/{glossary,shortcuts,faq,known-issues}` |

配图进度：**26 张**（已定稿：原件不裁剪）。① L2 离线渲染 4 组 8 张（代码块 ×2、表格宽/窄），`flutter test tool/docshot/shot_test.dart` 一键重生成；② L1 真机/桌面 18 张，脚本 `scripts/import-screenshots.py` 原样导入（不做裁剪）。另有 3 处**示意图**用页面内 `.arch-flow`（作用域、缓存生命周期、架构流程），不占图片文件、自动跟随主题。

**配图口径（已定）**：只放"能看出布局/密度/交互位置"的图；纯文字的示例不放图（行内样式、列表展平已撤掉）。一组图上下排、不并排。点击截图走自写灯箱全屏查看（不用 medium-zoom，避免放大后被容器裁切）。站点 logo/favicon 用应用同款 `assets/icon/app_icon.png`。

剩余待补：界面全景（首页/导读/帖子页宽窄屏/编辑器/设置页/登录）——需要真机或真实桌面（L1 轨道，见 `SHOTS.md`）。

`design/arch` 的三张结构图目前用纯 CSS 流程图（`.arch-flow`，随主题变色、窄屏纵向），比 SVG 好维护；将来若要换成插图，替换 `docs/design/arch.md` 里的 `<div class="arch-flow">` 块即可。

## 15. 下一批可做（任选）

1. **配图**：先搭 L2 离线渲染（组件细节图）+ L1 真机脚本（全景图），按 `SHOTS.md` 逐张补。
2. **深水区补写**：`features/*` 目前是"够用"的深度，可按用户反馈挑 2–3 篇加截图与边界案例（搜索限流、分享图勾选项、跨站限制最值得加深）。
3. **英文版**（暂不做，见 §13）。

## 16. 内容定稿要点（2026-12-12）

首页与设计章节按"核心竞争力优先"重排过，口径以这一节为准：

1. **名字**：MTBBS = MT 论坛（BBS）。主站 MT 论坛；另外适配 52 破解（能读、能评论、能发帖，**不保证完全兼容**）。
2. **五条不同点**（写作顺序也是这个优先级）：跨平台（同类实现基本只有手机 APK）、解析与渲染（HTML→BBCode 原创方案 + 成熟 HTML 渲染器）、编辑器（边写边渲染 / 锚点 / Markdown 导入）、深度适配 MT（在线用户 / 小黑屋 / 排行榜 / 我的帖子 / 最近回复并可看某人回复 / 留言板 / 积分详情 / 关注粉丝）、完整消息页（测试站 + 源码枚举类型）、MCP（三层设计 → 上限高；只开只读）。
3. **承载页面**：`index`（对照表）、`design/why`（三条根基 + 四件延伸 + 代价）、`design/credits`（鸣谢 flutter_widget_from_html 与论坛友）、`guide/index`（站点与平台表）。
4. **平台口径**：Android、Windows 为一等目标；鸿蒙独立仓库共用业务代码；Linux 理论支持、**未测试**、不提供安装包。
5. **鸣谢**必须包含：flutter_widget_from_html（渲染）、thanks.json 三位论坛友（真实样本）、关键依赖、PiliPlus（发布流程）、DeepSeek（开发/文档）。

## 17. 辅助文件分工（2026-12-12 定）

不照搬 app 仓库那套 30 篇 + 编号索引 + lessons 分册——那套是为"代码天天变、坑越攒越多、读者是 AI"设计的。文档站读者是外部用户、内容稳定、页面 47 篇，真正会复发的只有四类问题，所以只用四份辅助文件：

| 文件 | 回答 | 变不变 |
|---|---|---|
| `PLAN.md`（本文件） | 为什么这么写：动线、IA、配图策略、里程碑、**决策记录** | 少变 |
| `WRITING.md` | 怎么写：五种骨架、写法约束、图规则、检查清单 | 少变 |
| `PROGRESS.md` | 写到哪了：每页状态 / 图 / 待办 | 每次都变 |
| `SHOTS.md` + `SHOTLIST.md` | 图：规范 + 待拍清单 | 加图时变 |
| `AGENTS.md` | AI 进来先读什么、命令、铁律、**变更 → 文档触发清单** | 少变 |

`AGENTS.md` 里那张"app 改了什么 → 这边改什么"的表是这次补的关键：文档漂移从来不是"写得不好"，而是"改代码时没人想起文档"。

**什么时候该升级成更重的体系**（现在不用）：
- 多人同时写（需要分工与冲突约定）→ 加 `CONTRIBUTING.md`；
- 文档开始有版本号（v1/v2 并存）→ 加版本化目录与 freeze 约定；
- 站点适配超过 3 个（每站差异成体系）→ 单独的"站点差异"附录。

## 18. 2026-12-12 内容增补

- `design/why` 增加「二、一个前提：多站点与多账号」——站点/账号/会话三维分层是能接 52 破解的前提，也是可迁移的设计资产；`account/multi-site` 同步补了"迁移价值"。
- 新增 `appendix/coverage`（网页支持情况）：按"原生 / 原生受限 / 浏览器"三档逐项列出覆盖，并写明"比网页好在哪"和"刻意不做"的部分——这张表本身就是工作量说明。
- 站点 meta description、导航「设计理念」指向 `design/why`。
