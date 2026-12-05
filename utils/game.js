const decks = require('../data/decks.js')
const store = require('./store.js')

function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] }
  return a
}

function getDeck(id) { return decks.find(d => d.id === id) }

// 干扰项优先从同一本词书里挑，更有挑战
function withOptions(item, pool) {
  const wrong = shuffle(pool.filter(t => t !== item.answer)).slice(0, 3)
  return { ...item, options: shuffle(wrong.concat(item.answer)) }
}

// 像背单词：先出没见过的，再出答错的，最后出已掌握的
function deckRound(id, n = 10) {
  const d = getDeck(id)
  const pool = d.items.map(i => i.answer)
  const rank = it => { const r = store.status(id, it.answer); return !r ? 0 : r.wrong ? 1 : 2 }
  const picked = shuffle(d.items).sort((a, b) => rank(a) - rank(b)).slice(0, n)
  return shuffle(picked).map(it => withOptions({ ...it, deckId: id }, pool))
}

function reviewRound(n = 10) {
  const list = store.wrongList(decks).slice(0, n)
  return shuffle(list).map(it => withOptions(it, getDeck(it.deckId).items.map(i => i.answer)))
}

module.exports = { decks, getDeck, deckRound, reviewRound }
