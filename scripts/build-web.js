// 生成网页预览：node scripts/build-web.js → docs/index.html
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..')
const decks=require(path.join(root,'data','decks.js'))
const tpl=fs.readFileSync(path.join(root,'web','app.html'),'utf8')
fs.mkdirSync(path.join(root,'docs'),{recursive:true})
fs.writeFileSync(path.join(root,'docs','index.html'),tpl.replace('/*__DECKS__*/','const DECKS='+JSON.stringify(decks)+';'))
console.log('docs/index.html', fs.statSync(path.join(root,'docs','index.html')).size)
