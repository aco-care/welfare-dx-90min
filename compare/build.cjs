/* 公開目録の生成。外部通信・追加パッケージなし。 */
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
process.chdir(__dirname);
const read=name=>fs.readFileSync(name,'utf8');
const {makers,themes}=JSON.parse(read('topics.json'));
const works=[],urls=new Set(),token=/^[a-z0-9][a-z0-9-]*$/;
function label(s){assert(typeof s==='string'&&s.trim()&&!/[<>"]/.test(s),'空欄・HTML・二重引用符は使えません')}
for(const [k,t] of Object.entries(themes)){assert(token.test(k));[t.title,t.intro,t.question].forEach(label)}
for(const [k,m] of Object.entries(makers)){assert(token.test(k));[m.company,m.tool,m.name].forEach(label)}
for(const file of fs.readdirSync('entries').filter(f=>f.endsWith('.json')).sort()){
 const w=JSON.parse(read('entries/'+file));
 assert(token.test(w.id)&&file===w.id+'.json',file);
 const date=new Date(w.updated+'T00:00:00Z');
 assert(typeof w.updated==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(w.updated)&&
  Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===w.updated,
  file+' の updated に実在する日付（YYYY-MM-DD）が必要です');
 assert(Object.hasOwn(makers,w.maker)&&Object.hasOwn(themes,w.theme),file);
 assert(Array.isArray(w.tags)&&w.tags.length>0&&new Set(w.tags).size===w.tags.length,file);
 assert(Array.isArray(w.notes)&&w.notes.length>0,file);
 for(const n of w.notes){assert(Array.isArray(n)&&n.length===2);n.forEach(label)}
 [w.name,w.src,...w.tags].forEach(label);
 for(const key of ['format','specs','posterText','time'])if(key in w)label(w[key]);
 if('questions' in w)assert(Number.isInteger(w.questions)&&w.questions>0);
 assert(!w.skin||['ink','clay','comic'].includes(w.skin));
 for(const key of ['character','wordmark','still'])if(w[key]){
  assert(/^[\w-]+\.(svg|png|jpg|webp)$/.test(w[key])&&fs.existsSync((key==='still'?'':'art/')+w[key]),file);
 }
 if(w.external===true){
  const u=new URL(w.src);assert(u.protocol==='https:'&&!u.username&&!u.password&&!u.hostname.endsWith('.local')&&u.hostname!=='localhost');
  assert(!urls.has(u.href),'同じ公開URLが登録済み');urls.add(u.href);
 }else{
  assert(!w.external&&/^(?:\.\.\/\?mode=video|[\w-]+\/(?:#[\w-]+)?)$/.test(w.src),file);
  assert(fs.existsSync(w.src.split(/[?#]/)[0]+'index.html'),file);
 }
 works.push(w);
}
const js='// 自動生成。追加手順は compare/README.md を参照。\nconst catalog='+JSON.stringify({makers,themes,works},null,2)+';\n';
const rev=crypto.createHash('sha256').update(js+read('style.css')+read('app.js')).digest('hex').slice(0,10);
const html=read('index.html').replace(/((?:style\.css|catalog\.js|app\.js)\?v=)[\w-]+/g,'$1'+rev);
for(const [f,v] of [['catalog.js',js],['index.html',html]]){
 if(process.argv.includes('--check'))assert.equal(read(f)===v,true,'再生成が必要です '+f);
 else fs.writeFileSync(f,v);
}
console.log(rev,works.map(w=>w.id));
