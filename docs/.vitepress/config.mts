import { defineConfig } from 'vitepress'
import container from 'markdown-it-container'
import type MarkdownIt from 'markdown-it'

/**
 * 侧边栏：按路径前缀分区。
 * 首版只列**已存在**的页面（空链会让 build 报错、阅读体验更差）；
 * 后续每写完一篇就往对应数组里 append 一项，顺序即阅读顺序。
 */
const guideSidebar = [
  {
    text: '开始',
    items: [
      { text: '这是什么', link: '/guide/' },
      { text: '安装与更新', link: '/guide/install' },
      { text: '第一次打开', link: '/guide/first-run' },
      { text: '概念地图', link: '/guide/concepts' },
    ],
  },
]

const threadSidebar = [
  {
    text: '帖子',
    items: [
      { text: '阅读', link: '/thread/reading' },
      { text: '代码块', link: '/thread/code' },
      { text: '表格', link: '/thread/table' },
      { text: '图片与画廊', link: '/thread/images' },
      { text: '评论、点评与评分', link: '/thread/comments' },
      { text: '楼层操作', link: '/thread/actions' },
    ],
  },
]

const writeSidebar = [
  {
    text: '写作',
    items: [
      { text: '编辑器', link: '/write/editor' },
      { text: '工具栏与快捷键', link: '/write/toolbar' },
      { text: '图片与附件', link: '/write/upload' },
      { text: '发帖验证', link: '/write/captcha' },
    ],
  },
]

const settingsSidebar = [
  {
    text: '设置全景',
    items: [
      { text: '设置地图', link: '/settings/' },
      { text: '外观与启动', link: '/settings/appearance' },
      { text: '阅读与渲染', link: '/settings/reading' },
      { text: '编辑与快捷键', link: '/settings/editor' },
      { text: '站点设置', link: '/settings/site' },
      { text: '存储与工具', link: '/settings/storage' },
    ],
  },
]

const designSidebar = [
  {
    text: '设计理念',
    items: [
      { text: '它凭什么', link: '/design/why' },
      { text: '十条原则', link: '/design/principles' },
      { text: '一页架构', link: '/design/arch' },
      { text: '取舍记录', link: '/design/trade-offs' },
      { text: '鸣谢', link: '/design/credits' },
    ],
  },
]

const offlineSidebar = [
  {
    text: '离线',
    items: [
      { text: '帖子缓存', link: '/offline/thread-cache' },
      { text: '导出与迁移', link: '/offline/export' },
    ],
  },
]

const accountSidebar = [
  {
    text: '账号与站点',
    items: [
      { text: '多站点', link: '/account/multi-site' },
      { text: '多账号与默认用户', link: '/account/multi-account' },
      { text: '跨站打开', link: '/account/cross-site' },
    ],
  },
]

const featuresSidebar = [
  {
    text: '其它能力',
    items: [
      { text: '搜索', link: '/features/search' },
      { text: '消息与提醒', link: '/features/message' },
      { text: '个人空间与留言板', link: '/features/profile' },
      { text: '圈子', link: '/features/groups' },
      { text: '内置浏览器', link: '/features/browser' },
      { text: '生成分享图', link: '/features/share-image' },
      { text: '稍后再看与历史', link: '/features/read-later' },
      { text: '工具箱', link: '/features/tools' },
    ],
  },
  {
    text: '给 AI',
    items: [{ text: 'MCP 服务', link: '/mcp/' }],
  },
  {
    text: '自建',
    items: [
      { text: '自建与分发', link: '/fork/' },
      { text: '页面改版了怎么办', link: '/fork/parse-fix' },
    ],
  },
]

const appendixSidebar = [
  {
    text: '附录',
    items: [
      { text: '网页支持情况', link: '/appendix/coverage' },
      { text: '术语表', link: '/appendix/glossary' },
      { text: '快捷键总表', link: '/appendix/shortcuts' },
      { text: '常见问题', link: '/appendix/faq' },
      { text: '已知限制', link: '/appendix/known-issues' },
    ],
  },
]

/**
 * 自定义容器 `principle`：
 *
 * ::: principle 现象
 * 用户遇到的具体麻烦（一句）
 * :::
 *
 * 用于设计理念页的「原则四段式」第一段。写法见 docs/design/principles.md。
 */
function principleContainer(md: MarkdownIt) {
  md.use(container, 'principle', {
    render(tokens: any[], idx: number) {
      const token = tokens[idx]
      if (token.nesting === 1) {
        const title = token.info.trim().slice('principle'.length).trim()
        const label = title || '现象'
        return `<div class="vp-principle"><p class="vp-principle-title">${md.utils.escapeHtml(label)}</p>\n`
      }
      return '</div>\n'
    },
  })
}

// 部署目标：GitHub Pages 项目站点 https://qcxs.github.io/mtbbs_app_docs/
// 本地想用根路径预览时设 DOCS_BASE=/；换自定义域名也改成 '/'
const base = process.env.DOCS_BASE ?? '/mtbbs_app_docs/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'MTBBS 用户手册',
  description: 'MTBBS（MT 论坛 BBS）——MT 论坛与 52 破解的跨平台客户端：Android / Windows / 鸿蒙同一套代码，完整解析与渲染、边写边渲染的编辑器、只读 MCP。',
  base,
  cleanUrls: true,
  // 生成 sitemap.xml（配合 public/robots.txt）；hostname 需含 base 前缀，
  // 否则 loc 会缺 /mtbbs_app_docs/ 而指向不存在的地址
  sitemap: { hostname: 'https://qcxs.github.io/mtbbs_app_docs/' },
  // 需要先 git init 才有提交时间；没有 git 时保持关闭，避免每页显示当前时间
  lastUpdated: false,
  head: [
    ['meta', { name: 'theme-color', content: '#3f7d5b' }],
    ['meta', { name: 'viewport', content: 'width=device-width,initial-scale=1' }],
    // 与应用同款图标（favicon 不会被自动加 base，这里显式拼）
    ['link', { rel: 'icon', type: 'image/png', href: `${base}logo.png` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}logo.png` }],
  ],

  markdown: {
    lineNumbers: true,
    image: { lazyLoading: true },
    config: (md) => {
      principleContainer(md)
    },
  },

  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'MTBBS 手册',

    nav: [
      { text: '开始使用', link: '/guide/', activeMatch: '^/guide/' },
      { text: '帖子', link: '/thread/reading', activeMatch: '^/thread/' },
      { text: '写作', link: '/write/editor', activeMatch: '^/write/' },
      { text: '更多能力', link: '/features/search', activeMatch: '^/(features|offline|account|mcp|fork)/' },
      { text: '设置', link: '/settings/', activeMatch: '^/settings/' },
      { text: '设计理念', link: '/design/why', activeMatch: '^/design/' },
      { text: '源码', link: 'https://github.com/qcxs/mtbbs_app' },
    ],

    sidebar: {
      '/guide/': guideSidebar,
      '/thread/': threadSidebar,
      '/write/': writeSidebar,
      '/settings/': settingsSidebar,
      '/design/': designSidebar,
      '/offline/': offlineSidebar,
      '/account/': accountSidebar,
      '/features/': featuresSidebar,
      '/mcp/': featuresSidebar,
      '/fork/': featuresSidebar,
      '/appendix/': appendixSidebar,
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色',
    darkModeSwitchTitle: '切换到深色',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    langMenuLabel: '语言',
    externalLinkIcon: true,
    footer: {
      message: '文档以 CC BY-SA 4.0 提供；应用本体为 GPLv3。',
      copyright: 'MTBBS · 非官方客户端，与 Discuz 官方无关',
    },
  },
})