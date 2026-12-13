'use strict';
// 作品を入れ替える場合は、動画付き入口と結果表示の目印をここに指定。
const works = [
 {id:'clay',name:'クレイアニメ',by:'Antigravity',time:'1分17秒',src:'../?mode=video',result:'#screen-result.active'},
 {id:'ink',name:'レトロな版画',by:'Codex',time:'1分33秒',src:'ink/#movie',result:'.result'},
 {id:'clock',name:'モノクロ漫画',by:'firstmate',time:'1分10秒',src:'clock/',result:'.res'}
];
const $=id=>document.getElementById(id);
const icon=n=>'<svg aria-hidden="true" class="ic"><use href="#'+n+'"/></svg>';
const url=new URL('./',location.href).href;
const letter=i=>'ABC'[i];
let active=-1, originY=0, seen=new Set(), revealed=false;
const frames=new Map();
function shuffle(){
 for(let i=works.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [works[i],works[j]]=[works[j],works[i]];
 }
}
function cards(){
 $('cards').innerHTML=works.map((w,i)=>`<button class="work" data-index="${i}" aria-label="作品${letter(i)}　${w.name}　動画${w.time}と6問の診断${seen.has(i)?'　診断済み':''}">
 <img class="pic" src="${w.id}.jpg" alt=""><span class="letter">${letter(i)}</span>
 <span class="detail"><strong>${w.name}</strong><span class="meta">${icon('movie')}${w.time}<em></em>6問</span></span>
 <span class="go">${icon('arrow')}</span>${seen.has(i)?'<span class="status">'+icon('done')+'診断済み</span>':''}</button>`).join('');
 $('progress').innerHTML=works.map((w,i)=>'<i aria-hidden="true" class="'+(i<seen.size?'on':'')+'"></i>').join('')+'<b>'+seen.size+' / 3 診断済み</b>';
 $('home').classList.toggle('complete',seen.size===3);
 $('reset').hidden=!frames.size&&!revealed;
}
function nextIndex(){
 for(let n=1;n<=3;n++){const i=(active+n)%3;if(i!==active&&!seen.has(i))return i}
 return -1;
}
function nav(){
 $('which').textContent='作品 '+letter(active);
 $('next').innerHTML=(seen.size===3?'AIを見る':(nextIndex()<0?'一覧へ':'次の作品'))+icon('arrow');
}
function pause(frame){
 try{frame.contentDocument.querySelectorAll('video,audio').forEach(v=>v.pause())}catch{}
}
function hideCurrent(){
 if(active<0)return;
 const pane=frames.get(active);
 if(pane){pause(pane.frame);pane.el.hidden=true}
}
function mount(i){
 const w=works[i],el=document.createElement('div'),frame=document.createElement('iframe');
 frame.title='作品 '+letter(i)+' '+w.name;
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
  if(!d?.querySelector('video'))return fail();
  load.hidden=true;
  if(w.id==='clay'){
   // 再生後もボタンの位置を安定させる。元の公開ページには影響しない。
   const style=d.createElement('style');
   style.textContent='#btn-video-to-quiz.highlight{animation:none}';
   d.head.append(style);
  }
  // 作品内の結果表示だけを判定。回答・カードの内容は取得しない。
  const observe=()=>{
   if(!seen.has(i)&&d.querySelector(w.result)){
    seen.add(i);if(active>=0)nav();cards();pane.observer.disconnect();
   }
  };
  pane.observer=new MutationObserver(observe);
  pane.observer.observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  observe();
  // 作品内の画面切替でブラウザの履歴を増やさない。
  if(w.id==='ink')d.addEventListener('click',e=>{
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
 if(active<0){
  originY=window.scrollY;
  history.pushState({view:true},'',location.href);
 }else hideCurrent();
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
 window.scrollTo(0,originY);$('cards').children[prev].focus({preventScroll:true});
}
function back(){if(history.state?.view)history.back();else library()}
if(history.state?.view)history.replaceState(null,'',location.href);
window.onpopstate=()=>{if($('sheet').open)$('sheet').close();library()};
$('back').onclick=back;
$('next').onclick=()=>{if(seen.size===3)return authors();const i=nextIndex();if(i<0)back();else openWork(i)};
$('cards').onclick=e=>{const b=e.target.closest('.work');if(b)openWork(+b.dataset.index)};
function dialog(title,content){
 if(active>=0)pause(frames.get(active).frame);
 $('dTitle').textContent=title;$('inside').innerHTML=content;
 if(!$('sheet').open)$('sheet').showModal();
}
function credits(){
 revealed=true;$('reset').hidden=false;
 dialog('作品をつくったAI',works.map((w,i)=>`<button class="credit" data-index="${i}"><img alt="" src="${w.id}.jpg"><span><small>${letter(i)}　${w.name}</small><b>${w.by}</b></span>${icon('arrow')}</button>`).join('')+'<p>作品をタップすると、もう一度開けます。</p>');
 document.querySelectorAll('.credit').forEach(b=>b.onclick=()=>openWork(+b.dataset.index));
}
function authors(){
 if(revealed||seen.size===3)return credits();
 dialog('つくったAIを表示しますか？','<p>3つの作品を先に試すと、作者を知らずに<br>見比べることができます。</p><button class="solid" id="show">今すぐ見る</button><button id="later" style="min-height:44px;margin-top:8px">あとで見る</button>');
 $('show').onclick=credits;$('later').onclick=()=>$('sheet').close();
}
$('authors').onclick=authors;
$('reset').onclick=()=>{
 dialog('最初から体験しますか？','<p>開いている3作品の回答と結果を消して、<br>作品の並びをシャッフルします。</p><button id="clear" class="solid">リセットする</button>');
 $('clear').onclick=()=>{[...frames.keys()].forEach(destroy);revealed=false;seen.clear();shuffle();cards();$('sheet').close();window.scrollTo(0,0)};
};
$('share').onclick=()=>{
 dialog('スマホで開く・共有する','<img class="qr" src="qr.png" alt="この比較ページのQRコード"><input id="addr" readonly aria-label="共有URL"><button id="copy" class="solid" aria-live="polite">リンクをコピー</button><p style="margin-top:12px">作品の並びは開くたびに変わります。</p>');
 $('addr').value=url;$('addr').onclick=()=>$('addr').select();
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('copy').textContent='コピーしました'}catch{$('addr').select();$('copy').textContent='選択したURLをコピーしてください'}};
};
$('sheet').onclick=e=>{if(e.target===$('sheet')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
window.addEventListener('pagehide',()=>frames.forEach(p=>pause(p.frame)));
shuffle();cards();
