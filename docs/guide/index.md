---
title: 这是什么
outline: deep
---

# 这是什么

> **MTBBS 即 MT 论坛（BBS）**，一个跨平台论坛客户端：将网页还原为数据，再以原生界面呈现。其定位是阅读工具，不替代论坛本身。

## 它解决什么问题

论坛移动网页存在三类常见问题：**代码块复制会附带行号**、**长帖翻页后回跳顶部**、**图片需逐张打开再返回**。应用以原生界面重做这三处，同时保留论坛的全部内容与账号体系。

平台覆盖是更关键的差异：同类客户端多集中于手机端，而这套代码同时运行于 **Android 与 Windows**（鸿蒙为独立仓库，共用业务代码）。基础能力与代价见[它凭什么](/design/why)。

Discuz 不提供官方 API，客户端因此承担另一项工作：**抓取页面并解析为结构化数据**（[原因为何](/design/principles)）。这意味着它始终依赖站点的网页结构，后文所有「逃生阀」设计均源于此。

## 支持哪些站点

| 站点 | 模板 | 说明 |
|---|---|---|
| MT 论坛 `bbs.binmt.cc` | 克米模板（移动 + PC） | **主站**，适配最完整：连在线用户、小黑屋、留言板、积分详情这类 PC 页都做了原生页 |
| 吾爱破解 `www.52pojie.cn` | 标准 Discuz + Markdown 插件 | 能读、能评论、能发帖，**不保证完全兼容**；GBK 站点，帖子支持 Markdown 与公式 |
| 其它 Discuz 站点 | 通用兜底 | 能试着用，但解析可能有缺口 |

> 站点在 <code class="path">设置 → 站点设置 → 当前站点</code> 里切换，可同时添加多个站点与账号。

## 能做什么

<div class="cap-grid">
  <div><strong>读</strong><span>导读 / 版块 / 帖子详情 / 评论点评评分 / 个人空间 / 圈子 / 排行榜 / RSS</span></div>
  <div><strong>写</strong><span>发帖 / 评论 / 回复 / 编辑 / 私信 / 留言板 / 评分 / 收藏</span></div>
  <div><strong>深度页面</strong><span>在线用户 / 小黑屋 / 排行榜 / 我的帖子 / 最近回复（可看某人回复）/ 积分详情 / 关注粉丝</span></div>
  <div><strong>存</strong><span>帖子自动缓存 / 离线副本 / 浏览历史 / 稍后再看 / 图片缓存</span></div>
  <div><strong>找</strong><span>站内搜索 / Bing 站内站外搜索 / 搜索历史 / 按 UID 或用户名找人</span></div>
  <div><strong>导出</strong><span>生成分享长图 / 编解码工具 / 帖子缓存导出 JSON</span></div>
  <div><strong>给 AI</strong><span>MCP 服务（只读）：本机 AI 直接读论坛、辅助排查解析问题</span></div>
  <div><strong>消息</strong><span>私信气泡会话 / 全部提醒类型 / 未读探测</span></div>
  <div><strong>跨平台</strong><span>Android + Windows（鸿蒙另有独立仓库）</span></div>
</div>

## 平台差异

| | Android | Windows |
|---|---|---|
| 安装 | APK 手动安装 | 安装包（Inno Setup）或便携版 |
| 标题栏 | 系统栏 | 自绘标题栏，按钮位置可配置 |
| 字体 | 系统默认 | 界面 Microsoft YaHei UI／等宽 Cascadia Mono |
| 返回键双击退出 | 支持 | 不适用（用 Esc / 关窗） |
| 分享图保存 | 存相册 | 另存为文件 |

**鸿蒙**版是另一个仓库（共用同一套业务代码），安装包与 Android / Windows 不通用。

**Linux** 是 Flutter 支持的桌面平台，理论上可以编译运行，但**没有测试过**，不提供安装包——想试需要自己从源码构建。

## 它不做什么

- **不改站点数据**：看到的、发出去的都是论坛自己的内容与规则。
- **不绕过权限**：需要登录的版块、被禁言的账号，App 里一样受限。
- **不保证所有插件功能**：悬赏、投票、活动等站点插件视模板而定，部分只在内置浏览器里可用。
- **不做云同步**：缓存、历史、稍后再看全部存在本机。

逐页的覆盖情况（哪些原生、哪些仍走浏览器、各自好在哪）见[网页支持情况](/appendix/coverage)。

## 下一步

- [安装与更新](/guide/install)
- [第一次打开](/guide/first-run)
- [阅读帖子](/thread/reading)
- 想先知道"哪里不对就退回去"：[页面接管](/settings/site)
- 已经会用了：[更多能力](/features/search) · [帖子缓存](/offline/thread-cache) · [MCP 服务](/mcp/)