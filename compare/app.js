'use strict';
const $=id=>document.getElementById(id);
const icon=n=>'<svg class="ic" aria-hidden="true"><use href="#'+n+'"/></svg>';
const {makers,themes}=catalog;
const params=new URLSearchParams(location.search);
const sortButtons=document.querySelectorAll('[data-sort]');
let sort=params.get('sort')==='topic'?'topic':'newest';
const chips=(w,limit=Infinity)=>'<span class="chips" aria-label="使用技術とツール">'+(w.tags||[]).slice(0,limit).map(t=>'<span>'+t+'</span>').join('')+'</span>';
const works=catalog.works.map(w=>({...w,...{ai:makers[w.maker]}}));
const frames=new Map(),seen=new Set();
let company='',tool='',theme='',visible=[],active=-1,originY=0;
if(works.some(w=>w.theme===params.get('theme')))theme=params.get('theme');
if(works.some(w=>(!theme||w.theme===theme)&&w.ai.company===params.get('company')))company=params.get('company');
if(works.some(w=>(!theme||w.theme===theme)&&(!company||w.ai.company===company)&&w.ai.tool===params.get('tool')))tool=params.get('tool');
function shuffle(){
 for(let i=works.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [works[i],works[j]]=[works[j],works[i]];
 }
}
function meta(w){
 return [w.time&&'動画 '+w.time,w.questions&&'診断 '+w.questions+'問',w.format].filter(Boolean).join('　/　');
}
const provider=w=>w.ai.company+(w.ai.name!==w.ai.tool?' · '+w.ai.tool:'');
function poster(i){
 const w=works[i],finished=seen.has(i);
 return `<article data-work="${w.id}" class="poster ${w.skin||'ink'}">
 <button class="work" data-index="${i}" aria-label="${themes[w.theme].title}・${w.ai.name}・${w.name}を開く　${meta(w)}${w.external?'　別タブで開く':''}　${(w.tags||[]).join('、')}${finished?(w.external?'　表示済み':'　体験済み'):''}">
 <span class="art" aria-hidden="true">
 ${w.wordmark?'<img class="type" src="art/'+w.wordmark+'" alt="">':'<b class="altType">'+(w.posterText||w.ai.name)+'</b>'}
 <img class="actor" src="art/${w.character||'char-boss.webp'}" alt="">
 <span class="go">${icon(w.external?'arrow':'play')}</span>
 </span>
 <span class="copy">${sort==='newest'?'<span class="subject"><span>'+themes[w.theme].title+'</span></span>':''}<span class="maker">${w.ai.name}</span><span class="provider">${provider(w)}</span>
 <strong>${w.name.replace(/(〜.+〜)$/,'<span class="subtitle">$1</span>')}</strong><span class="meta">${meta(w)}${w.external?'　↗ 別タブ':''}</span>${chips(w,4)}</span>
 </button>
 <button class="detail" data-about="${i}" aria-label="${w.ai.name}・${w.name}の制作詳細">制作詳細 ${icon('arrow')}</button>
 ${finished?'<span class="status">'+icon('done')+(w.external?'表示済み':'体験済み')+'</span>':''}</article>`;
}
function filteredIndices(){
 return works.map((_,i)=>i).filter(i=>{
  const w=works[i];
  return (!theme||w.theme===theme)&&(!company||w.ai.company===company)&&(!tool||w.ai.tool===tool);
 });
}
function listURL(address=new URL(location.href)){
 for(const [name,value] of Object.entries({theme,company,tool,sort:sort==='topic'?'topic':''})){
  if(value)address.searchParams.set(name,value);else address.searchParams.delete(name);
 }
 return address;
}
function grid(indices){
 return '<div class="grid">'+indices.map(poster).join('')+'</div>';
}
function cards(){
 const address=listURL();
 if(address.href!==location.href)history.replaceState(history.state,'',address.href);
 const matches=filteredIndices();
 // 並び替えるのは番号だけ。開いた作品や回答を保持し、同日は初回シャッフルの順を保つ。
 if(sort==='newest'){
  visible=matches.sort((a,b)=>works[b].updated.localeCompare(works[a].updated));
  $('cards').innerHTML=grid(visible);
 }else{
  visible=[];
  $('cards').innerHTML=Object.entries(themes).map(([key,t])=>{
   const group=matches.filter(i=>works[i].theme===key);
   if(!group.length)return '';
   visible.push(...group);
   const count=group.filter(i=>seen.has(i)).length;
   return `<section class="collection" id="topic-${key}">
   <div class="topic"><span class="tag">${t.title}</span><span class="progress">${count} / ${group.length} ${group.some(i=>works[i].external)?'表示済み':'体験済み'}</span></div>
   <h2>${t.question}</h2><p class="intro">${t.intro.split('、').map((line,k,all)=>'<span>'+line+(k<all.length-1?'、':'')+'</span>').join('')}</p>
   ${grid(group)}
   </section>`;
  }).join('');
 }
 if(!visible.length)$('cards').innerHTML='<p>条件に合う作品がありません。</p>';
 for(const b of sortButtons)b.setAttribute('aria-pressed',String(sort===b.dataset.sort));
 $('total').textContent=(visible.length===works.length?'全':'')+visible.length+'作品';
 $('summary').hidden=!(company||tool||theme);
 $('summary').innerHTML=[company,tool,themes[theme]?.title].filter(Boolean).join(' / ')+' <button id="remove">絞り込み解除 ×</button>';
 $('remove').onclick=()=>{company=tool=theme='';cards()};
 $('filter').classList.toggle('chosen',!$('summary').hidden);
 $('authors').hidden=!visible.length;
 $('reset').hidden=!frames.size&&!seen.size;
}
for(const b of sortButtons)b.onclick=()=>{
 if(sort!==b.dataset.sort){sort=b.dataset.sort;cards()}
};
function nextIndex(){
 const current=visible.indexOf(active);
 for(let n=1;n<visible.length;n++){
  const i=visible[(current+n)%visible.length];if(!seen.has(i))return i;
 }
 return -1;
}
function nav(){
 $('which').textContent=works[active].ai.name;
 $('next').innerHTML=(nextIndex()<0?'制作詳細':'次の作品')+icon('arrow');
}
function pause(frame){
 try{frame.contentDocument.querySelectorAll('video,audio').forEach(v=>v.pause())}catch{}
}
function hideCurrent(){
 const pane=frames.get(active);
 if(pane){pause(pane.frame);pane.el.hidden=true}
}
function mount(i){
 const w=works[i],el=document.createElement('div'),frame=document.createElement('iframe');
 frame.title=w.ai.name+' '+w.name;
 frame.allow='fullscreen';frame.allowFullscreen=true;
 const load=document.createElement('div');
 load.className='load';load.textContent='作品を読み込んでいます…';
 const pane={el,frame};
 frames.set(i,pane);
 function fail(){
  load.hidden=false;
  load.innerHTML='<p>作品を読み込めませんでした。</p><button class="outline">もう一度開く</button>';
  load.querySelector('button').onclick=()=>{destroy(i);openWork(i)};
 }
 pane.timer=setTimeout(fail,20000);
 frame.onload=()=>{
  clearTimeout(pane.timer);
  const d=frame.contentDocument;
  if(!d?.body||(w.time&&!d.querySelector('video')))return fail();
  load.hidden=true;
  if(w.adapter==='clay'){
   const style=d.createElement('style');
   style.textContent='#btn-video-to-quiz.highlight{animation:none}';
   d.head.append(style);
  }
  // 結果画面の有無だけを判定。回答は収集しない。
  const observe=()=>{
   if(!seen.has(i)&&(!w.result||d.querySelector(w.result))){
    seen.add(i);if(active>=0)nav();cards();pane.observer.disconnect();
   }
  };
  pane.observer=new MutationObserver(observe);
  pane.observer.observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  observe();
  if(w.adapter==='ink')d.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');if(!a)return;
   e.preventDefault();frame.contentWindow.location.replace(a.href);
  });
 };
 frame.src=w.src;el.append(frame,load);$('films').append(el);
}
function destroy(i){
 const pane=frames.get(i);if(!pane)return;
 clearTimeout(pane.timer);pane.observer?.disconnect();pause(pane.frame);pane.el.remove();frames.delete(i);
}
function openWork(i){
 if($('sheet').open)$('sheet').close();
 const w=works[i];
 if(w.external){
  window.open(w.src,'_blank','noopener,noreferrer');seen.add(i);cards();if(active>=0)nav();return;
 }
 if(active<0){originY=window.scrollY;history.pushState({view:true},'',location.href)}
 else hideCurrent();
 active=i;$('home').hidden=true;$('viewer').hidden=false;document.body.classList.add('playing');
 nav();
 if(!frames.has(i))mount(i);else frames.get(i).el.hidden=false;
 $('back').focus({preventScroll:true});
}
function library(){
 if(active<0)return;
 const prev=active;
 hideCurrent();active=-1;
 $('viewer').hidden=true;$('home').hidden=false;document.body.classList.remove('playing');cards();
 window.scrollTo(0,originY);document.querySelector('.work[data-index="'+prev+'"]')?.focus({preventScroll:true});
}
function back(){if(history.state?.view)history.back();else library()}
if(history.state?.view)history.replaceState(null,'',location.href);
window.onpopstate=()=>{if($('sheet').open)$('sheet').close();library()};
$('back').onclick=back;
$('next').onclick=()=>{const i=nextIndex();if(i<0)details(active);else openWork(i)};
$('cards').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-about'))details(+b.dataset.about);
 else if(b.hasAttribute('data-index'))openWork(+b.dataset.index);
};
function dialog(title,content){
 if(active>=0)pause(frames.get(active).frame);
 $('dTitle').textContent=title;$('inside').innerHTML=content;
 if(!$('sheet').open)$('sheet').showModal();
 $('sheet').scrollTop=0;
}
function details(index){
 const w=works[index];
 const peers=visible.filter(i=>works[i].theme===w.theme);
 dialog('制作の詳細',`<div class="scope">${themes[w.theme].title}</div><div class="tabs">${peers.map(i=>`<button data-tab="${i}" aria-pressed="${i===index}">${works[i].ai.name}${peers.some(k=>k!==i&&works[k].maker===works[i].maker)?'<small>'+works[i].name+'</small>':''}</button>`).join('')}</div>
  <div class="bio">${w.still?'<img src="'+w.still+'" alt="">':''}<div><small>${provider(w)}</small><h3>${w.name}</h3><p>${meta(w)}</p></div></div>
  ${chips(w)}${w.specs?'<p class="specs">'+w.specs+'</p>':''}
  <dl>${(w.notes||[]).map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')}</dl>
  <button id="try" class="solid">${active===index?'作品に戻る':w.name+'を開く'} ${icon('arrow')}</button>`);
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{details(+b.dataset.tab);$('inside').querySelector('[aria-pressed="true"]').focus({preventScroll:true})});
 $('try').onclick=()=>active===index?$('sheet').close():openWork(index);
}
$('authors').onclick=()=>{
 const keys=[...new Set(visible.map(i=>works[i].theme))];
 if(keys.length<2)return details(visible[0]);
 dialog('どのお題を見比べる？',keys.map(k=>'<button class="solid" data-scope="'+k+'">'+themes[k].title+icon('arrow')+'</button>').join(''));
 document.querySelectorAll('[data-scope]').forEach(b=>b.onclick=()=>details(visible.find(i=>works[i].theme===b.dataset.scope)));
};
$('filter').onclick=()=>{
 const list=(items,val,title)=>'<option value="">'+title+'</option>'+[...new Set(items)].map(v=>'<option '+(v===val?'selected':'')+'>'+v+'</option>').join('');
 dialog('作品を絞り込む',`<div class="filters"><label>会社<select id="org">${list(works.map(w=>w.ai.company),company,'すべての会社')}</select></label>
 <label>制作ツール<select id="tool"></select></label>
 <label ${new Set(works.map(w=>w.theme)).size<2?'hidden':''}>お題<select id="theme"><option value="">すべてのお題</option>${Object.entries(themes).filter(([k])=>works.some(w=>w.theme===k)).map(([k,v])=>'<option value="'+k+'" '+(theme===k?'selected':'')+'>'+v.title+'</option>').join('')}</select></label>
 <button class="solid" id="apply"></button><button id="all">すべての作品を表示</button></div>`);
 const byOrg=()=>works.filter(w=>(!$('org').value||w.ai.company===$('org').value)&&(!$('theme').value||w.theme===$('theme').value));
 function count(){const n=byOrg().filter(w=>!$('tool').value||w.ai.tool===$('tool').value).length;$('apply').disabled=!n;$('apply').textContent=n?n+'作品を表示':'該当する作品がありません'}
 const refresh=val=>{
  $('tool').innerHTML=list(byOrg().map(w=>w.ai.tool),val,'すべてのツール');
  for(const option of [...$('tool').options].slice(1)){
   const key=option.value;
   const aliases=[...new Set(byOrg().filter(w=>w.ai.tool===key&&w.ai.name!==key).map(w=>w.ai.name))];
   if(aliases.length){option.value=key;option.textContent=key+'（'+aliases.join('・')+'）'}
  }
  count();
 };
 refresh(tool);$('org').onchange=$('theme').onchange=()=>refresh($('tool').value);$('tool').onchange=count;
 $('apply').onclick=()=>{company=$('org').value;tool=$('tool').value;theme=$('theme').value;cards();$('sheet').close()};
 $('all').onclick=()=>{$('remove').click();$('sheet').close()};
};
$('reset').onclick=()=>{
 dialog('最初から体験しますか？','<p>開いている作品の回答と結果を消して、作品の順番をシャッフルします。</p><button id="clear" class="solid">リセットする</button>');
 $('clear').onclick=()=>{[...frames.keys()].forEach(destroy);seen.clear();shuffle();cards();$('sheet').close();window.scrollTo(0,0)};
};
$('share').onclick=()=>{
 const url=listURL(new URL('./',location.href)).href;
 dialog('スマホで開く・共有する','<img class="qr" src="qr.png" alt="全作品を新しい順で開くQRコード"><p>QRコードで全作品を新しい順に開けます。</p><input id="addr" readonly aria-label="共有URL"><button id="copy" class="solid" aria-live="polite">リンクをコピー</button><p style="margin-top:12px">リンクには絞り込みと並び替えが反映されます。</p>');
 $('addr').value=url;$('addr').onclick=()=>$('addr').select();
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('copy').textContent='コピーしました'}catch{$('addr').select();$('copy').textContent='選択したURLをコピーしてください'}};
};
$('sheet').onclick=e=>{if(e.target===$('sheet')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
window.addEventListener('pagehide',()=>frames.forEach(p=>pause(p.frame)));
shuffle();cards();
