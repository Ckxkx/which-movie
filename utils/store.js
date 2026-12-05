// 本地学习记录：每题的作答情况 + 总体统计
const KEY = 'wm_progress_v1'
const STAT = 'wm_stats_v1'

function load() { return wx.getStorageSync(KEY) || {} }
function save(p) { wx.setStorageSync(KEY, p) }
function k(deckId, answer) { return deckId + '|' + answer }

function record(deckId, answer, right) {
  const p = load()
  const r = p[k(deckId, answer)] || { seen: 0, right: 0, wrong: false }
  r.seen += 1
  if (right) r.right += 1
  r.wrong = !right          // 最近一次答错 → 进错题本；答对 → 移出
  r.t = Date.now()
  p[k(deckId, answer)] = r
  save(p)

  const s = stats()
  const today = new Date().toDateString()
  if (s.lastDay !== today) {
    const y = new Date(Date.now() - 864e5).toDateString()
    s.streak = s.lastDay === y ? s.streak + 1 : 1
    s.lastDay = today
  }
  s.total += 1
  if (right) s.right += 1
  wx.setStorageSync(STAT, s)
}

function stats() { return wx.getStorageSync(STAT) || { total: 0, right: 0, streak: 0, lastDay: '' } }

function mastered(deck) {
  const p = load()
  return deck.items.filter(it => { const r = p[k(deck.id, it.answer)]; return r && r.right > 0 && !r.wrong }).length
}

function wrongList(decks) {
  const p = load()
  const out = []
  decks.forEach(d => d.items.forEach(it => {
    const r = p[k(d.id, it.answer)]
    if (r && r.wrong) out.push({ ...it, deckId: d.id, deckName: d.name, color: d.color, t: r.t })
  }))
  return out.sort((a, b) => b.t - a.t)
}

function status(deckId, answer) { return load()[k(deckId, answer)] }

module.exports = { record, stats, mastered, wrongList, status }
