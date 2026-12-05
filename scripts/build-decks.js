// 把 bank/*.json 题库合成小程序可 require 的 data/decks.js
// 用法：node scripts/build-decks.js
const fs = require('fs')
const path = require('path')

const META = {
  guoju:    { emoji: '📺', color: '#E9785F', soft: '#FCE9E3', desc: '童年回忆，一开口就是那个味儿' },
  xinju:    { emoji: '🔥', color: '#D9A13B', soft: '#FBF1DC', desc: '最近几年刷过的爆款' },
  huayu:    { emoji: '🎬', color: '#5B8DB8', soft: '#E3EDF6', desc: '大银幕上的名场面' },
  gangpian: { emoji: '🌃', color: '#8A6FB8', soft: '#EDE7F6', desc: '港味十足，越老越香' },
  oumei:    { emoji: '🍿', color: '#4E9E86', soft: '#E1F1EC', desc: '经典译制腔，台词刻进 DNA' },
  donghua:  { emoji: '🐼', color: '#E07AA0', soft: '#FBE6EE', desc: '动画片里的童年金句' }
}
const ORDER = ['guoju', 'xinju', 'huayu', 'gangpian', 'oumei', 'donghua']

const decks = []
for (const id of ORDER) {
  const f = path.join(__dirname, '..', 'bank', id + '.json')
  if (!fs.existsSync(f)) continue
  const d = JSON.parse(fs.readFileSync(f, 'utf8'))
  const seen = new Set()
  const items = d.items.filter(it => {
    if (!it.answer || !Array.isArray(it.lines) || it.lines.length !== 4 || seen.has(it.answer)) return false
    seen.add(it.answer); return true
  })
  decks.push({ id, name: d.name, ...META[id], items })
}
const out = '// 自动生成，请改 bank/*.json 后运行 node scripts/build-decks.js\nmodule.exports = ' + JSON.stringify(decks, null, 1) + '\n'
fs.writeFileSync(path.join(__dirname, '..', 'data', 'decks.js'), out)
console.log(decks.map(d => `${d.name}: ${d.items.length}`).join('\n'), '\n合计', decks.reduce((s, d) => s + d.items.length, 0))
