---
title: 一页架构
outline: deep
---

# 一页架构

> 三张图说清它怎么工作。不需要读代码，也不需要懂 Dart。

## 一、请求怎么走

<div class="arch-flow">
  <div class="arch-node"><strong>你点的页面</strong><span>帖子页 / 版块 / 搜索结果…</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node"><strong>发请求</strong><span>带 Cookie、UA、Referer —— 和浏览器访问同一个网址没有区别</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node"><strong>拿回网页</strong><span>Discuz 返回的是 HTML，不是 JSON（它没有开放接口）</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node accent"><strong>解析</strong><span>把 HTML 变成结构化的数据：标题、作者、正文、楼层、评分…</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node"><strong>存一份快照</strong><span>旁路：看过的帖子进本地缓存，断网时从这里读</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node"><strong>画成界面</strong><span>只吃数据，不再碰网页</span></div>
</div>

两个旁路值得知道：

- **缓存**：只在你"看缓存"或"加载失败"时才走，正常浏览永远走网络。
- **诊断**：解析时若发现该有的字段没了，会在页面顶部给一条横幅——它不是报错，是"这次读到的结构不对"。

## 二、帖子正文怎么画

<div class="arch-flow">
  <div class="arch-node"><strong>帖子的 BBCode 原文</strong><span>`[b]`、`[code]`、`[img]`、`[table]`…</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node accent"><strong>一次转换</strong><span>输出 HTML，但把四类特殊内容换成"占位块"：代码、图片、公式、附件</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node"><strong>HTML 渲染器</strong><span>处理常规排版：段落、加粗、颜色、引用、对齐</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node"><strong>占位块被替换成 App 自己的组件</strong><span>代码块（高亮+行号+复制）、图片（画廊）、公式（LaTeX）、附件卡片</span></div>
</div>

这就是"为什么代码块是 App 画的"：论坛的网页只有一个 `<pre>`，复制会带行号、不能切语言、长代码会把页面撑歪。占位 + 替换让这四类内容脱离网页排版的约束。

## 三、点一个链接之后

<div class="arch-flow">
  <div class="arch-node"><strong>链接地址</strong><span>站内帖 / 站内其它页 / 别的站点 / 站外</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node accent"><strong>唯一决策点</strong><span>能对应到 App 页面吗？属于哪个站点？</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-branch">
    <div class="arch-node"><strong>是 → 再看页面接管开关</strong><span>开着 → App 页面<br>关着 → 内置浏览器</span></div>
    <div class="arch-node"><strong>否 → 内置浏览器</strong><span>站外链接、未适配页面、未添加的站点</span></div>
  </div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node"><strong>最后的逃生阀</strong><span>本站点全部走浏览器时，设置页仍然放行——否则你改不回来</span></div>
</div>

## 为什么是这个结构

三张图对应三条原则：

| 图 | 对应原则 |
|---|---|
| 请求怎么走 | [不造 API，只把网页变成数据](/design/principles) |
| 正文怎么画 | [不做像素级还原网页](/design/trade-offs) |
| 链接之后 | [App 永远不是唯一的门](/design/principles) |

## 补一张：为什么"界面"可以换

整个 App 实际上只有三层，**界面只是最上面那一层的消费者**：

<div class="arch-flow">
  <div class="arch-node"><strong>抓取与解析</strong><span>请求网页 → 解析成结构化数据（HTML → BBCode → 数据模型）</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-node accent"><strong>数据</strong><span>帖子、楼层、用户、消息、缓存——同一份数据，谁都能拿</span></div>
  <div class="arch-arrow">↓</div>
  <div class="arch-branch">
    <div class="arch-node"><strong>界面</strong><span>列表 / 帖子页 / 设置页</span></div>
    <div class="arch-node"><strong>MCP</strong><span>本机 AI 客户端<br>（只读出口）</span></div>
  </div>
</div>

这解释了两件事：

- 为什么桌面端不是"另做一个 App"——换的是最外层的窗口与布局，中间两层不动；
- 为什么可以有 MCP——多一个出口而已，不需要重写引擎。也正因为出口多，才更要克制：MCP 只开只读。

## 想看更深

开发向的架构文档在源码仓库：`docs/01-概述与架构.md`（分层与渲染管线）、`docs/29-解析规则与热替换.md`（诊断与规则）。