/**
 * Theme-aware images.
 *
 * Convention: every image in docs/public can have a dark-mode twin next to it
 * with a `-dark` suffix, e.g. `screenshots/image-grid.png` +
 * `screenshots/image-grid-dark.png`.
 *
 * This markdown-it plugin rewrites `![alt](/path.png)` to `<ThemeImage>` when
 * the twin exists (checked at build time), so new screenshots only need the
 * extra file. Images without a twin render as a normal <img>.
 */
import fs from 'node:fs'
import path from 'node:path'
import type MarkdownIt from 'markdown-it'

const publicDir = path.resolve(__dirname, '../public')

export function darkVariant(src: string): string | null {
  if (!src.startsWith('/')) return null
  const dark = src.replace(/(\.[a-z0-9]+)$/i, '-dark$1')
  return dark !== src && fs.existsSync(path.join(publicDir, dark)) ? dark : null
}

export function imageSize(src: string): { width: number; height: number } | null {
  try {
    const buf = fs.readFileSync(path.join(publicDir, src))
    if (buf.toString('ascii', 1, 4) === 'PNG') {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
    }
    if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = buf.toString('ascii', 12, 16)
      if (chunk === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) }
      if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff }
      if (chunk === 'VP8L') {
        const bits = buf.readUInt32LE(21)
        return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 }
      }
    }
  } catch {}
  return null
}

const attr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function themeImages(md: MarkdownIt) {
  const fallback = md.renderer.rules.image!

  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const src = token.attrGet('src') || ''
    const dark = darkVariant(src)

    if (!dark) return fallback(tokens, idx, options, env, self)

    const alt = self.renderInlineAsText(token.children || [], options, env)
    const size = imageSize(src)
    const dims = size ? ` :width="${size.width}" :height="${size.height}"` : ''

    return `<ThemeImage src="${attr(src)}" dark="${attr(dark)}" alt="${attr(alt)}"${dims} />`
  }
}
