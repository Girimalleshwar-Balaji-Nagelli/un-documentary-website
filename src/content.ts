import a from './content/p1.txt?raw'
import b from './content/p2.txt?raw'
import c from './content/p3.txt?raw'
const para = (s: string) =>
  s
    .split(/\n\s*\n/)
    .map((x) => x.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean)
const parts = [a, b, c]
  .map((s) => s.replace(/\r/g, ''))
  .join('\n\n')
  .split(/\n(?=CHAPTER \d+ —)/)
export const opening = para(parts[0].split('[OPENING]')[1] || '')
export const chapters = parts.slice(1).map((p) => {
  const [h, ...r] = para(p)
  const m = h.match(/CHAPTER (\d+) — (.*)/)
  return { n: +m[1], title: m[2], body: r }
})
