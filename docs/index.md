---
layout: home

hero:
  name: MTBBS
  text: MT 论坛的跨平台客户端
  tagline: 论坛不提供开放接口，因此先将网页还原为结构化数据，再以原生界面呈现。Android、Windows、鸿蒙共用同一套代码；同类实现多集中于手机端。
  actions:
    - theme: brand
      text: 它凭什么
      link: /design/why
    - theme: alt
      text: 开始使用
      link: /guide/
    - theme: alt
      text: 十条设计原则
      link: /design/principles

features:
  - title: 跨平台，并非套壳
    details: 同一套 Flutter 代码运行于 Android 与 Windows（鸿蒙为独立仓库，共用业务代码）。桌面端另需处理标题栏、宽屏双栏与文件保存，均已实现；同类客户端多集中于手机端。
  - title: 解析与渲染为基础
    details: HTML→BBCode 为长期迭代形成的方案，多数实现采用正则替换。渲染交由成熟的 Flutter HTML 渲染器处理，代码块、图片与公式再交回自绘组件；嵌套、表格与公式均可稳定呈现。
  - title: 边写边渲染的编辑器
    details: 语义可双向转换，编辑器因而能在输入过程中渲染：工具栏插入标签、图片粘贴上传、Markdown 导入、锚点对齐长文；发帖、评论、回复与编辑均支持。
  - title: 深度适配 MT 论坛
    details: 在线用户、小黑屋、排行榜、站内搜索、我的帖子、最近回复（可进一步查看指定用户的回复）、留言板、积分详情、关注与粉丝均为原生页，无需跳转网页。
  - title: 完整的消息页
    details: 私信会话、全部提醒类型与只读探测的未读计数。提醒类型由自建 Discuz 测试站与源码枚举得出，未采用逐站试错的方式。
  - title: MCP：面向 AI 的只读接口
    details: 应用分三层，界面仅为数据的一种消费方式，本机 AI 因而可直接读取论坛内容、复现解析问题。出于论坛环境考虑，仅开放只读能力。
---

<figure class="shot desktop">
  <img src="/shots/home-01-overview.png" alt="Windows 宽屏首页：左侧是导航栏，右侧依次是站点条、快捷链接、版块、帖子排行" />
  <figcaption>Windows 宽屏时的首页：四个 Tab 收到左侧栏，右侧是站点条与可配置的区块</figcaption>
</figure>

## 按当前需求选择入口

<div class="cap-grid">
  <div>
    <strong>刚完成安装</strong>
    <span><a href="/guide/install">安装与更新</a> → <a href="/guide/first-run">第一次打开</a> → <a href="/thread/reading">阅读帖子</a></span>
  </div>
  <div>
    <strong>使用中，需定位某项设置</strong>
    <span><a href="/settings/">设置地图</a>：七个分组一张表，或直接用设置页顶部的搜索。</span>
  </div>
  <div>
    <strong>了解设计依据</strong>
    <span><a href="/design/principles">十条设计原则</a> → <a href="/design/arch">一页架构</a> → <a href="/design/trade-offs">取舍记录</a></span>
  </div>
</div>

## 与同类客户端的差异

**MTBBS = MT 论坛（BBS）**。主站 MT 论坛，另外适配 52 破解（能读能评论，不保证完全兼容）。

| | 网页套壳 + 油猴脚本 | 常见的原生解析客户端 | **MTBBS** |
|---|---|---|---|
| 渲染 | 直接呈现网页 | 简单结构可用，嵌套与表格易出错 | 占位元素 + 成熟 HTML 渲染器，嵌套、表格与公式稳定 |
| 平台 | 以手机为主 | 多数集中于手机端 | Android 与 Windows（鸿蒙另有独立仓库）；Linux 理论支持 |
| 编辑器 | 沿用网页输入框 | 具备，但预览多为独立页面 | 边写边渲染、锚点对齐、Markdown 导入 |
| 深度页面 | 依赖脚本补充 | 通常仅列表与详情 | 在线用户、小黑屋、排行榜、留言板、积分详情、关注与粉丝 |
| 消息 | 跳转网页 | 通常仅提醒 | 私信、全部提醒类型与只读探测的未读计数 |
| 供 AI 使用 | — | — | MCP（只读）：本机 AI 可直接读取论坛 |

以上差异的来源见[它凭什么](/design/why)；第三方出处见[鸣谢](/design/credits)。

## 其余章节

| 想了解 | 去哪 |
|---|---|
| 网页上的功能 App 覆盖了多少 | [网页支持情况](/appendix/coverage) |
| 断网也能看、换设备怎么搬 | [帖子缓存](/offline/thread-cache) · [导出与迁移](/offline/export) |
| 多个论坛、多个账号、跨站只读 | [多站点](/account/multi-site) · [多账号](/account/multi-account) · [跨站打开](/account/cross-site) |
| 搜索、消息、空间、圈子、浏览器、分享图 | [更多能力](/features/search) |
| 让本机 AI 直接读论坛 | [MCP 服务](/mcp/) |
| 自己搭一个、页面改版怎么修 | [自建与分发](/fork/) · [页面改版了怎么办](/fork/parse-fix) |
| 术语、快捷键、FAQ、已知限制 | [附录](/appendix/glossary) |
| 另一个项目：MT 论坛油猴脚本与工具 | [qcxs/mtbbs](https://qcxs.github.io/mtbbs/)（含 [MT Convert 互转工具](https://qcxs.github.io/mtbbs/mt-convert/)） |

## 它是什么，以及不是什么

它是**论坛客户端**，不是论坛本身：所有内容来自你选择的 Discuz 站点，登录、发帖、积分都归站点管。

它**不**做这些事：不代理、不镜像、不缓存别人的私信；不改站点数据；不支持没有适配过模板的论坛（适配方法见 fork 章节，规划中）。

> 想先看结论：这个 App 的核心假设只有一条——**论坛的网页结构随时会变，所以 App 必须随时能退化成浏览器**。所有设计都从这句话长出来。

<!--
  配图位（L1 真机截图，见 PLAN.md §6）：
  <figure class="shot phone shot-auto">
    <img class="shot-light" src="/shots/home-hero.png" alt="首页：快捷链接、版块、帖子排行三个区块" />
    <img class="shot-dark" src="/shots/home-hero-dark.png" alt="首页深色主题" />
    <figcaption>首页：区块顺序与显隐在 设置 → 外观与启动 → 首页区块 里调</figcaption>
  </figure>
-->