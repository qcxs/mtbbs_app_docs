// 截图自检：markdown 里引用的图片必须存在；shots/ 里不应有长期未被引用的孤儿图。
// 用法：node scripts/check-shots.mjs   （退出码 1 = 有缺图）
//
// 只做两件事，不联网、不依赖第三方包：
//   1. 扫 docs/**/*.md，提取 ![](…)、<img src="…">、<source src="…">、[链接](/shots/…)
//   2. 与 docs/public/shots 下的实际文件比对
//
// 注意：路径一律用 posix 形式（"/"）拼接，**不要**把 "/" 换成 "\\"。
// Windows 两种都认，Linux 不认反斜杠 —— 早期版本在 Windows 上通过、CI 上全部误报缺图。
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()
const docsDir = join(root, 'docs')
const shotsDir = join(docsDir, 'public', 'shots')

/** 递归收集 markdown 文件 */
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.vitepress' || name === 'node_modules') continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full, out)
    else if (name.endsWith('.md')) out.push(full)
  }
  return out
}

/** 从一段 markdown/html 里提取所有指向 /shots/ 的资源路径 */
function extractRefs(raw) {
  const refs = []
  // 注释掉的图位（<!-- shot: … --> 或包住的 <figure>）不算引用：
  // 写作期会先占位再补图，这里要放过它们，否则每次检查都报缺图。
  const text = raw.replace(/<!--[\s\S]*?-->/g, '')
  const patterns = [
    /!\[[^\]]*\]\((\/shots\/[^)\s]+)/g, // markdown 图片
    /<img[^>]+src="(\/shots\/[^"]+)"/g, // <img>
    /<source[^>]+src="(\/shots\/[^"]+)"/g, // <video><source>
    /\]\((\/shots\/[^)\s]+)/g, // 普通链接（少数场景会链到图）
  ]
  for (const re of patterns) {
    for (const m of text.matchAll(re)) refs.push(m[1])
  }
  // 去掉 #hash / ?query
  return refs.map((r) => r.split('#')[0].split('?')[0])
}

/** 相对路径统一成 posix 形式（Windows 的 relative() 给的是 "a\\b"） */
function toPosix(p) {
  return p.split(/[\\/]/).filter(Boolean).join('/')
}

/** 所有已存在的截图文件（相对 /shots/ 的 posix 路径） */
function existingShots(dir, base = dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) existingShots(full, base, out)
    else if (/\.(png|jpe?g|webp|gif|webm|mp4|svg)$/i.test(name)) {
      out.push(toPosix(relative(base, full)))
    }
  }
  return out
}

/** /shots/x/y.png → 磁盘上的绝对路径（平台无关） */
function shotPath(ref) {
  const rel = ref.replace(/^\//, '') // shots/x/y.png
  return join(docsDir, 'public', ...rel.split('/'))
}

const files = walk(docsDir)
const used = new Map() // 路径 -> 引用它的页面
let total = 0

for (const file of files) {
  const text = readFileSync(file, 'utf8')
  for (const ref of extractRefs(text)) {
    total++
    if (!used.has(ref)) used.set(ref, [])
    used.get(ref).push(toPosix(relative(docsDir, file)))
  }
}

const missing = []
for (const ref of used.keys()) {
  try {
    if (!statSync(shotPath(ref)).isFile()) missing.push(ref)
  } catch {
    missing.push(ref)
  }
}

const onDisk = existingShots(shotsDir)
const orphanNames = []
for (const name of onDisk) {
  if (!used.has(`/shots/${name}`)) orphanNames.push(name)
}

console.log(
  `引用 ${total} 处，去重后 ${used.size} 个资源；磁盘上 ${onDisk.length} 个文件。`
)

if (missing.length) {
  console.error(`\n缺图 ${missing.length} 个：`)
  for (const ref of missing) {
    console.error(`  ${ref}`)
    for (const page of used.get(ref)) console.error(`      ← ${page}`)
  }
}

if (orphanNames.length) {
  console.warn(
    `\n未被引用的图 ${orphanNames.length} 个（可能已过期，或还没写进正文）：`
  )
  for (const name of orphanNames) console.warn(`  /shots/${name}`)
}

if (missing.length) {
  console.error('\n结论：有缺图，先补齐或用注释包住图位。')
  process.exit(1)
}

console.log('\n结论：图片引用完整。')