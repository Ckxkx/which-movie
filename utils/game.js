const all = require('../data/questions.js')
const EXTRA = ['琅琊榜', '仙剑奇侠传', '情深深雨濛濛', '流浪地球', '你好，李焕英', '夏洛特烦恼', '人在囧途', '天下无贼', '漫长的季节', '狂飙']

function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// 生成一局：n 道题，每道题 4 个选项
function newRound(n = 10) {
  const titles = all.map(q => q.answer).concat(EXTRA)
  return shuffle(all).slice(0, n).map(q => {
    const wrong = shuffle(titles.filter(t => t !== q.answer)).slice(0, 3)
    return { ...q, options: shuffle(wrong.concat(q.answer)) }
  })
}

module.exports = { newRound }
