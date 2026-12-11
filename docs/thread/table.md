---
title: 表格
outline: deep
---

# 表格

> 论坛表格最常见的毛病是"窄屏挤成一条、宽了又撑破屏"。这里的规则是：先尽量占满，占不下就折行，实在不行才横向滚动。

## 三种排布，按内容自动选

| 情况 | 排布 |
|---|---|
| 短表格（各列都不长、内容量接近） | **占满可用宽度**，看起来像一个整体，不会缩在中间 |
| 中等长度内容 | **按内容自适应 + 限制最大宽度**，内容自动折行 |
| 存在不可断的长串（长 URL、长哈希）且最窄宽度仍放不下 | 整表**横向滚动** |

判断在每一帧都按当前可用宽度重算，所以拉窗口、转屏都会即时变化。

<div class="shot-pair">
  <figure class="shot shot-auto">
    <img class="shot-light" src="/shots/thread-05-table-wide.png" alt="宽屏：三列表格占满可用宽度" />
    <img class="shot-dark" src="/shots/thread-05-table-wide-dark.png" alt="深色主题：三列表格占满可用宽度" />
    <figcaption>图 2-5 宽屏：占满宽度，长内容自动折行</figcaption>
  </figure>
  <figure class="shot shot-auto">
    <img class="shot-light" src="/shots/thread-06-table-narrow.png" alt="窄屏：表格按内容折行，没有横向滚动" />
    <img class="shot-dark" src="/shots/thread-06-table-narrow-dark.png" alt="深色主题：窄屏表格折行" />
    <figcaption>图 2-6 窄屏：折行而不是横向滚动</figcaption>
  </figure>
</div>

::: tip 为什么不给所有表格都加横向滚动
横向滚动意味着"你永远只能看到一部分"，而论坛表格多为 `# | 说明` 这种两列结构。优先折行能让人一次读完整段；只有真的无法折行（长 URL）时才牺牲整体性。
:::

## 支持合并单元格

表格里的 `colspan` / `rowspan` 会正确渲染（自研表格渲染器，不依赖第三方）。

## 窄屏与宽屏的差别

- **窄屏**：可用宽度就是屏宽，绝大多数表格会走"折行"分支。
- **宽屏**：窗口越宽，越多表格会走"占满"分支；列内容悬殊时（如 `#` 列 + 长描述列）仍按内容自适应——因为平均分配宽度会把数字列撑得很宽。

## 已知限制

- 表格内的代码块、图片等块级组件在"无限宽约束"下会退化为内容宽度（不强制撑满），这是为了避免撑破整张表。
- 极端嵌套（表格内套表格）只保证不崩，不保证好读——这类帖子建议用浏览器打开。
- Markdown 站点（吾爱破解）的表格会先转成标准表格再走同一套规则。

## 相关

- [阅读帖子](/thread/reading)：正文字号会同步影响表格字号
- [代码块](/thread/code)：表格里代码块的折叠规则