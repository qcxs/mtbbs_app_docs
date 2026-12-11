---
title: 鸣谢
outline: deep
---

# 鸣谢

> 渲染与解析这两项基础能力，均建立在他人已公开的工作之上。本页列出具体出处。

## 渲染：`flutter_widget_from_html`

项目初版用的是自编渲染树，遇到嵌套容器（引用里套表格、隐藏块里套代码块）会反复出错。现在整条正文渲染建立在 **flutter_widget_from_html** 上：

- 常规排版交给它（段落、列表、表格、颜色、对齐、行内样式）；
- 代码块 / 图片 / 公式 / 附件用**占位元素 + 自定义组件**交回 App 自己画。

没有它，就没有"嵌套随便写、渲染不出错"这一条。它的作者与维护者值得专门感谢。

## 论友（MT 论坛）

这几位的内容被拿来做**真实样本**——不是抄代码，是拿真实帖子反复验证解析与渲染：

| 用户 | 贡献（帖子） | 用途 |
|---|---|---|
| [笑](https://bbs.binmt.cc/thread-161119-1-1.html) | 【论坛教程】mt 论坛语法总汇（bbcode） | 一份难得的 BBCode 整合帖，用来测渲染覆盖面 |
| [小白·马](https://bbs.binmt.cc/thread-79809-1-1.html) | 论坛 UBB 代码分享 | 另一个角度的语法清单；也是「MT 论坛 Lite」的作者 |
| [JiGuro](https://bbs.binmt.cc/thread-167438-1-1.html) | 【多栈实战】某黑产软件全链路逆向实录（中） | 超长、超嵌套的真实大帖，专治"长文渲染" |

App 内「关于 → 特别感谢」用的就是这份名单，可随仓库里的 `assets/config/thanks.json` 更新。

## 关键依赖

| 依赖 | 作用 |
|---|---|
| `dio` + `cookie_jar` | 请求与 Cookie 罐（多站点 / 多账号隔离的基础） |
| `go_router` | 路由；「页面接管」的唯一生效点也在这一层 |
| `provider` | 有状态 UI 数据 |
| `sembast` | 本地库（设置、历史、稍后再看、编辑器快照） |
| `cached_network_image` | 图片缓存（四层，带 Referer） |
| `highlight` / `flutter_highlight` / `re_highlight` | 代码高亮与语言自动检测（底层是 highlight.js 的语言表） |
| `photo_view` | 图片画廊的缩放与手势 |
| `flutter_inappwebview` | 内置浏览器、登录页、人机验证 |
| `markdown` | Markdown 解析（52 破解的 `[md]` 帖、Markdown 导入） |
| `flutter_math_fork` | LaTeX 公式渲染 |
| `mcp_dart` | MCP 协议实现 |
| `qr` + `image` + `gal` | 分享图的二维码、PNG 编码与相册保存 |
| `file_picker` | 选文件与另存为 |
| `flex_seed_scheme` | 主题色生成 |
| `flutter_qjs_next` | 站点挑战脚本的本地求解 |

版本与"行为上的坑"记在仓库的开发文档里，用户不需要关心。

## 工具与生态

- **Flutter / Dart**：跨平台的基础，Windows 桌面端可用。
- **[PiliPlus](https://github.com/bggRGjQaUbCoE/PiliPlus)**：开源的 B 站客户端，本项目的版本号规则、GitHub Actions 发布与打包流程参考了它的实践。
- **DeepSeek API**：本项目大量的开发、调试、文档与这次用户手册的整理，都有它的参与。
- **Trae**：可视化编辑器，降低了 Flutter 开发的上手门槛。

## 维护者

MT 论坛 **青春向上**（GitHub `qcxs`）。写这个 App 之前的那几年都在 MT 论坛写油猴脚本——上面说的解析方案就是从那里长出来的。

- 脚本与工具仓库：[qcxs/mtbbs](https://github.com/qcxs/mtbbs)（含[在线文档](https://qcxs.github.io/mtbbs/)与 [MT Convert 互转工具](https://qcxs.github.io/mtbbs/mt-convert/)）
- 开发流程（工具链、测试站、怎么让 AI 干活）：[《我是如何设计 MT 论坛 app 的》](https://bbs.binmt.cc/thread-174520-1-1.html)