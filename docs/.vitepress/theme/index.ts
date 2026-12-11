import DefaultTheme from 'vitepress/theme'
import { onMounted, watch } from 'vue'
import { useRoute } from 'vitepress'
import './custom.css'

/**
 * 默认主题 + 一个自写的图片灯箱。
 *
 * 为什么不用 medium-zoom：它在 VitePress 的容器里会出现"放大后被祖先裁切/错位"
 * 的情况（图被遮住一半），而且要靠 transform 动画，容器一有 overflow 就翻车。
 * 这里改成"点开 → 全屏遮罩里按视口尺寸等比显示"，不依赖任何第三方库：
 *   - 点击正文里的截图 → 打开
 *   - 点遮罩 / 按 Esc → 关闭
 * 只拦截 `.main` 里 `.shot` 内的 img，正文其它图片（如内联示意图）不受影响。
 */

const LIGHTBOX_ID = 'vp-lightbox'

function closeLightbox() {
  const el = document.getElementById(LIGHTBOX_ID)
  if (!el) return
  el.remove()
  document.documentElement.style.overflow = ''
}

function openLightbox(src: string, alt: string) {
  closeLightbox()
  const box = document.createElement('div')
  box.id = LIGHTBOX_ID
  box.className = 'vp-lightbox'
  box.setAttribute('role', 'dialog')
  box.setAttribute('aria-label', alt || '图片预览')

  const img = document.createElement('img')
  img.src = src
  img.alt = alt
  img.addEventListener('click', (e) => e.stopPropagation())

  box.appendChild(img)
  box.addEventListener('click', closeLightbox)
  document.body.appendChild(box)
  // 遮罩打开时锁住页面滚动
  document.documentElement.style.overflow = 'hidden'
}

function onClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null
  if (!target) return
  const img = target.closest('.main figure.shot img') as HTMLImageElement | null
  if (!img) return
  e.preventDefault()
  openLightbox(img.currentSrc || img.src, img.alt)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') closeLightbox()
}

export default {
  extends: DefaultTheme,
  setup() {
    const route = useRoute()

    onMounted(() => {
      document.addEventListener('click', onClick)
      document.addEventListener('keydown', onKey)
    })

    // 切页时把可能残留的遮罩收掉
    watch(
      () => route.path,
      () => closeLightbox()
    )
  },
}