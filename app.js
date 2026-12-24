"use strict";
const $=s=>document.querySelector(s), main=$('#main'), modal=$('#popup'), key='fox.b2l6.2026.v2';
const blank=()=>({stars:[],miss:[],done:[],page:{},last:null,played:0});
let data=blank(),persistent=true,run=null, place='home', current=0, p=0, example=0, nextID=1;
try{ data={...data,...JSON.parse(localStorage.getItem(key)||'{}')}; }catch{persistent=false}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{persistent=false}}
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const ui=(s)=>s.replace(/~([^~]+)~/g,'<em>$1</em>').replace(/\[([^\]]+)\]/g,'<strong>$1</strong>');
const sorter=[
 ['want','想要','to V','I want to paint.','想要做一件事，把 want to 和原形動詞放一起。'],
 ['enjoy','喜歡','V-ing','I enjoy painting.','享受畫畫這個活動，用 enjoy painting。'],
 ['like','平常喜歡','兩種都可以','I like to paint. ／ I like painting.','like 表示喜好時，這兩種說法都很自然。'],
 ['decide','決定','to V','We decided to go.','decided 已經是過去式，to 後面用原形 go。'],
 ['practice','練習','V-ing','We practice singing.','練習的活動用 ing 形，像是 singing、dancing。'],
 ['finish','做完','V-ing','I finished eating.','吃完就是 finish eating。說完成了什麼事，把那個動作變成 ing 形。'],
 ['would like','想要','to V','I would like to go.','看到 would，這裡的意思是想去，用 would like to。'],
 ['be busy','忙著','V-ing','I am busy reading.','be busy 是一整組。忙著做的事接 ing 形。'],
 ['start','開始下雨','兩種都可以','It started to rain. ／ It started raining.','開始做某件事，start 後面常見兩種形式。'],
 ['hope','希望自己能做到','to V','I hope to win.','說自己希望做什麼，用 hope to 加原形動詞。'],
 ['love','喜愛','兩種都可以','I love to sing. ／ I love singing.','一般喜好可以用兩種接法。加上 would 表示「很想」時，記得用 would love to。'],
 ['hate','討厭','兩種都可以','I hate to wait. ／ I hate waiting.','兩句都能表達我討厭等待。']
].map(([word,zh,ans,en,why],i)=>({word,zh,ans,en,why,id:'s'+i,type:'sort',hint:'想想前面的字怎麼搭配。如果兩個說法都常用，要選「兩種都可以」。'}));
const choices=QUIZ.map((q,i)=>({...q,id:'q'+i,type:'quiz'}));
const puzzles=PUZZLES.map((q,i)=>({...q,id:'p'+i,type:'puzzle'}));
const bank=[...choices,...puzzles,...sorter];
const get=id=>bank.find(q=>q.id===id);
const nStars=arr=>arr.filter(q=>data.stars.includes(q.id)).length;
const lt=g=>choices.filter(q=>q.g===g);
function label(q){return q.type==='puzzle'?'句子'+q.kind:q.type==='sort'?'動詞分分類':`第 ${q.g+1} 關`;}
function button(action,txt,cls='plain',extra=''){return `<button class="${cls}" data-do="${action}" ${extra}>${txt}</button>`}
function bar(n,d){return `<span class="bar" aria-hidden="true"><span style="width:${n/d*100}%"></span></span>`}
const done=i=>data.done.includes(i);
function header(){
 const active=place==='lesson'?'home':place==='play'||place==='result'?run.origin:place;
 $('#head').innerHTML=`<a class="brand" href="#home">${icon('compass',41)}<span>文法探險島</span></a><nav aria-label="主要功能">${[['home','map','學習地圖'],['games','game','遊戲樂園'],['review','notes','錯題本']].map(([path,ico,title])=>`<a href="#${path}" ${active===path?'aria-current="page"':''}>${icon(ico,21)}${title}${path==='review'&&data.miss.length?`<b>${data.miss.length}</b>`:''}</a>`).join('')}</nav><div class="util">${button('stars',icon('star',25)+'<b>'+data.stars.length+'</b>','score','aria-label="查看我的星星與進度" title="我的星星與進度"')}${button('guide',icon('help',26),'help','aria-label="遊戲說明" title="遊戲說明"')}</div>`;
 $('#footer').innerHTML=`<span>文法探險島　·　Book 2　Lesson 6</span><div>${button('cheat',icon('book',18)+'文法小抄')}${button('sources','教材與延伸練習')}</div>${!persistent?'<p>目前瀏覽器無法儲存進度，這次練習會暫時保留到離開網頁。</p>':''}`;
}
function draw(html,scroll=true){
 header();main.innerHTML=html;
 if(scroll){main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})}
}
function home(){
 place='home';
 const next=(data.last!==null&&!done(data.last))?data.last:lessons.findIndex((l,i)=>!done(i));
 const start=next===-1?'games':`lesson/${next}/${data.page[next]||0}`;
 draw(`<section class="hero">
 <div class="intro"><span class="kicker">${icon('book',18)} Book 2 <i></i> Lesson 6</span>
 <h1>不定詞與動名詞</h1>
 <p>什麼時候用 <b>to play</b>，什麼時候用 <b>playing</b>？</p>
 <a class="cta" href="#${start}">${icon('play',20)}${next===-1?'挑戰遊戲':data.last===null?'開始探險':'繼續探險'}</a></div></section>
 <section class="map"><div class="section-title"><h2>${icon('island',34)}學習地圖</h2><div class="progress"><span>已完成 <b>${data.done.length}</b> / 6 關</span>${bar(data.done.length,6)}</div></div>
 <div class="grid">${lessons.map((l,i)=>`<a href="#lesson/${i}/${done(i)?0:data.page[i]||0}" class="card">
 <div class="art">${scene(i)}<span class="tag ${done(i)?'complete':''}">${done(i)?icon('check',16):''}第 ${i+1} 關</span></div>
 <div class="card-body"><div><h3>${l.title}</h3><p>${l.sub}</p></div><span class="roundplay ${done(i)?'complete':''}">${icon(done(i)?'check':'play',19)}</span></div></a>`).join('')}</div></section>`);
}
function topRow(title,extra=''){return `<div class="rowtop"><h1>${title}</h1>${extra}</div>`}
const quick=()=>button("cheat",icon('book',19)+"文法小抄","btn faint small");
function lesson(i,j){
 place="lesson";current=i;p=j;example=0;
 const l=lessons[i], s=l.pages[j], last=j===l.pages.length-1;
 data.last=i;data.page[i]=j;save();
 draw(`<div class="narrow">
 ${topRow(`<span class="smalltag">第 ${i+1} 關</span>${l.title}`,quick())}
 <div class="tabs">${l.pages.map((v,k)=>`<a href="#lesson/${i}/${k}" ${k===p?'aria-current="step"':''}>${v.tab}</a>`).join('')}${button('quiz:'+i,icon('pencil',17)+'闖關練習','quiz-tab')}</div>
 <article class="panel lesson"><div class="page-count">第 ${j+1} 步，共 ${l.pages.length} 步</div>
 <h2>${s.title}</h2><p class="lead">${ui(s.intro)}</p>
 <div class="interaction">
 <h3>${icon('cards',21)}${s.prompt}</h3>
 <div class="chips">${s.examples.map((e,k)=>button('eg:'+k,e[0],"chip",`aria-pressed="${k===0}"`)).join('')}</div>
 <div id="sample" aria-live="polite">${sample(s.examples[0])}</div></div>
 <div class="tip">${icon('hint',24)}<p>${s.tip}</p></div>
 ${last?`<details class="oral"><summary>換你說說看</summary><p>${l.say}</p><details><summary>看看參考答案</summary><p>${l.model}</p></details></details>`:''}
 <div class="actions"><a class="btn faint" href="${p===0?'#home':`#lesson/${i}/${p-1}`}">${p===0?'回到地圖':'上一步'}</a>${last?button('quiz:'+i,'闖關練習 · 6 題','btn primary'):`<a class="btn primary" href="#lesson/${i}/${p+1}">下一步</a>`}</div>
 </article></div>`);
}
function sample(e){return `<div class="english" lang="en">${ui(e[1])}</div><p class="translation">${e[2]}</p><div class="observe">${e[3]}</div>`}
function games(){
 place="games";
 const list=[
 ['動詞分分類','選出每個動詞後面可以接的形式。','cards',4,'sort','開始分類 · 12 題'],
 ['句子拼圖','點選字塊，把英文句子拼回來。','puzzle',2,'build','選擇題型 · 18 題'],
 ['綜合挑戰','從六關抽出 10 題，看看你會幾題！','trophy',5,'mix','開始挑戰 · 10 題']];
 draw(`<div class="subpage">${topRow(`${icon('game',35)}遊戲樂園`,quick())}
 <div class="grid games">${list.map(([t,s,ic,i,act,txt])=>`<article class="card"><div class="art">${scene(i)}</div><div class="game-body"><h2>${icon(ic,25)}${t}</h2><p>${s}</p>${button(act,txt,'btn primary wide')}</div></article>`).join('')}</div>
 <section class="mini-list"><h2>${icon('pencil',24)}分關練習</h2><div class="pair">${lessons.map((l,i)=>button('quiz:'+i,`<span><span class="level">第 ${i+1} 關</span>${l.title}</span><span>${icon('star',18)} ${nStars(lt(i))} / 6</span>`,'listbtn')).join('')}</div></section></div>`);
}
function answer(q){
 return q.type==='quiz'?q.en.replace('___',q.opts[0]):q.type==='sort'?q.en:q.parts.slice(0,-1).join(' ')+q.parts.at(-1)
}
function stem(q){return q.type==='quiz'?q.en:q.type==='puzzle'?q.zh:q.word+'（'+q.zh+'）'}
function review(){
 place="review";
 draw(`<div class="narrow subpage">${topRow(`${icon('notes',33)}錯題本${data.miss.length?`<span class="count">${data.miss.length}</span>`:''}`,quick())}
 ${data.miss.length?`<div class="notice"><p>想再試一次嗎？答對就會從錯題本移除。</p>${button('retry','全部重練','btn primary')}</div>
 ${data.miss.map(id=>{let q=get(id);return `<article class="review-card"><div class="between"><span class="level">${label(q)}</span>${button('redo:'+q.id,'重練這題','btn small faint')}</div><h3>${stem(q)}</h3>${q.type==='quiz'?`<p>${q.zh}</p>`:''}<details><summary>看解題線索與答案</summary><p class="answer">${answer(q)}</p><p>${q.why}</p>${q.type==='quiz'?`<a class="read" href="#lesson/${q.g}/0">複習第 ${q.g+1} 關</a>`:''}</details></article>`}).join('')}`:
 `<div class="panel empty"><div class="stamp">${icon(data.played?'check':'notes',39)}</div><h2>${data.played?'目前沒有需要重練的題目':'錯題本還是空的'}</h2><p>答錯的題目會收在這裡，重新答對就會移除。</p><a class="btn primary" href="#games">去玩練習遊戲</a></div>`}</div>`)
}
function popup(title,body){
 modal.innerHTML=`<div class="dialog-head"><h2 id="popup-title">${title}</h2>${button("close",icon("x"),"close",'aria-label="關閉"')}</div><div class="dialog-body">${body}</div>`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
const sources=[
 ['教育雲','不定詞的基本句型','https://market.cloud.edu.tw/resources/video/1817022'],
 ['教育雲','動名詞當受詞和主詞','https://market.cloud.edu.tw/resources/video/1820465'],
 ['LearnEnglish Kids','用 Why 問目的，玩問答遊戲','https://learnenglishkids.britishcouncil.org/grammar-vocabulary/grammar-practice/infinitives'],
 ['LearnEnglish Kids','用 like + V-ing 描述喜好','https://learnenglishkids.britishcouncil.org/grammar-vocabulary/grammar-practice/like-ing'],
 ['British Council','A1–A2 動詞搭配練習','https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/verbs-followed-ing-or-infinitive'],
 ['British Council','不定詞的目的、原因與修飾用法','https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/infinitives'],
 ['British Council','動名詞和現在分詞','https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/ing-forms'],
 ['British Council','try 換了接法，意思有什麼不同？','https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/verbs-followed-ing-or-infinitive-change-meaning'],
 ['Cambridge Grammar','動詞搭配與語意差異','https://dictionary.cambridge.org/grammar/british-grammar/verbs-followed-by-to-infinitive-or-ing-form'],
 ['Cambridge Grammar','expect、hope 和 wait','https://dictionary.cambridge.org/us/grammar/british-grammar/expect-hope-or-wait'],
 ['Test-English','A2 不定詞和動名詞練習','https://test-english.com/explanation/a2/infinitives-and-gerunds/']
];
function info(type){
 if(type==='guide')popup("怎麼玩？",`<h3>先看例句，再試一題</h3><p>從學習地圖選一關。點不同的情境，觀察綠色的線索和橘色的動作。學完按「闖關練習」，做完 6 題就完成一關。</p><h3>收集星星</h3><p>每個不同的題目第一次答對會得到一顆星。不限時間，答錯也不扣星。點右上角的星星就能查看進度。</p><h3>不確定時</h3><p>可以按「給我提示」，也能打開文法小抄。到「錯題本」把題目再做一次，答對就會移除。</p><p>同一台裝置的同一個瀏覽器會記得進度。使用無痕模式或清除瀏覽資料，進度可能會消失。</p>${button('close','知道了','btn primary wide')}`);
 if(type==='stars')popup("我的探險紀錄",`<div class="bigstar">${icon('star',45)} ${data.stars.length} / ${bank.length}</div><p>每題第一次答對得一顆星。綜合挑戰和錯題重練共用原題的星星。</p>${[['完成關卡',data.done.length,6],['闖關練習',nStars(choices),36],['動詞分分類',nStars(sorter),12],['句子拼圖',nStars(puzzles),18]].map(([t,n,d])=>`<div class="milestone"><div class="between">${t}<b>${n} / ${d}</b></div>${bar(n,d)}</div>`).join('')}<p class="muted">${persistent?'進度只會儲存在這個瀏覽器。':'這個瀏覽器目前無法儲存進度。'}</p>${button('reset','清除學習紀錄','textbtn')}`);
 if(type==='reset')popup("清除這台裝置上的紀錄？",`<p>所有星星、關卡紀錄和錯題都會清空，清除後無法復原。</p><div class="actions">${button('close','取消','btn faint')}${button('wipe','確定清除','btn danger')}</div>`);
 if(type==='cheat')popup("文法小抄",`<p>V 是原形動詞，像 play。V-ing 就是動詞的 ing 形，像 playing。看空格前面的字，再決定動作怎麼接。</p>${[
 ['想做什麼？','want、hope、plan、decide、need、learn、would like 後面接 to V。','I want to play.'],
 ['誰來做？','ask、tell、want、need、teach 後面放人，再放 to V。「不要做」就用 not to V。','Mom asked me not to run.'],
 ['希望別人做','hope 後面用一個完整的小句子。','I hope you can come.'],
 ['東西、目的或心情','可以吃的東西，為了吃而停下來，很高興見到你。','something to eat ／ stop to eat ／ happy to see you'],
 ['把動作當成一件事','enjoy、finish、practice、keep、be busy、give up、mind 後面的動作用 V-ing。','I enjoy playing.'],
 ['介系詞後接動作','at、of、about、for、in、on 後面的動作用 V-ing。','Thank you for helping me.'],
 ['常可用兩種形式','like、love、hate、start、begin 後面常可用 to V 或 V-ing。','I like to swim. ／ I like swimming.'],
 ['特別注意 try','努力去做用 try to V。試個方法用 try V-ing。','try to open ／ try opening']
 ].map(([t,txt,eg])=>`<section class="rule"><h3>${t}</h3><p>${txt}</p><div class="answer">${eg}</div></section>`).join('')}`);
 if(type==='sources')popup('教材與延伸練習',`<p>依第二冊第六課第 78～85 頁的文法與句型範圍設計。站內使用生活情境重新編寫講解與題目。以下連結需連上網路，會在新分頁開啟。</p><h3>給老師的小提醒</h3><p>教「希望某人做」時用 I hope she can come. 對照 I want her to come. 學習技能先用 learn to swim。try 的兩種接法可配合同一個動作，換情境比較意思。</p>${sources.map(([n,t,url])=>`<a class="source" href="${url}" target="_blank" rel="noopener noreferrer"><small>${n}</small>${t}</a>`).join('')}`);
 if(type==='build')popup('選一種句子拼圖',`<p>點選字塊排出一句話。點已經放好的字塊，就能把它拿回來。</p>${['重組','改寫','合併'].map((k,i)=>button('puzzle:'+i,`<span>句子${k}</span><span>${icon('star',18)} ${nStars(puzzles.filter(q=>q.kind===k))} / 6</span>`,'listbtn wide')).join('')}`);
}

 const currentQ=()=>run.list[run.index];
 function launch(title,list,origin='games',level=-1){
   if(!list.length){location.hash='review';return}
   if(modal.open)modal.close();
   run={title,list,origin,level,index:0,results:[],start:data.stars.length,path:'#play/'+Date.now()+'-'+nextID++};
   prepare();location.hash=run.path;
 }
 function prepare(){
   let q=currentQ();Object.assign(run,{showHint:false,locked:false,selected:[],picked:'',ok:null});
   if(q.type==='puzzle'){
    const chunks=q.parts.slice(0,-1);
    run.order=shuffle(chunks.map((w,i)=>i));
    if(run.order.every((v,i)=>v===i))run.order.push(run.order.shift());
   }else if(q.type==='quiz')run.opts=shuffle(q.opts);
   else run.opts=['to V','V-ing','兩種都可以'];
 }
 function puzzleBody(q){
   let filled=run.selected;
   return `${q.source?`<p class="original">${q.source}</p>`:''}<h2>${q.zh}</h2>
   <p class="muted">依序點選字塊。點上方的字塊可以拿回來，句尾標點會自動補上。</p>
   <div class="slot ${run.locked?run.ok?'good':'bad':''}" aria-live="polite">${filled.map(k=>button('take:'+k,q.parts[k],"piece placed",run.locked?'disabled':'')).join('')||'<span>把字塊排在這裡</span>'}${filled.length===run.order.length?q.parts.at(-1):''}</div>
   <div class="tiles">${run.order.map(k=>button('put:'+k,q.parts[k],"piece"+(filled.includes(k)?' used':''),run.locked||filled.includes(k)?'disabled':'')).join('')}</div>
   ${run.locked?'':`<div class="pcontrol">${button('clear','重新排','textbtn',filled.length?'':'disabled')}${button('submit','檢查答案','btn primary',filled.length===run.order.length?'':'disabled')}</div>`}`;
 }
 function taskBody(q){
   if(q.type==='puzzle')return puzzleBody(q);
   let sort=q.type==='sort';
   return `${sort?`<p>接下一個動作時，這張卡片能放進哪一組？</p>
   <div class="wordcard"><span>${q.word}</span>${q.zh}</div>`:`<h2 class="question" lang="en">${q.en.replace('___',run.locked?`<strong>${q.opts[0]}</strong>`:'<span class="line" aria-label="空格">_____</span>')}</h2><p class="translation">${q.zh}</p>`}
   <div class="${sort?'baskets':'options'}">${run.opts.map((a,i)=>{
     let right=a===(sort?q.ans:q.opts[0]),wrong=a===run.picked&&!right;
     return button('choose:'+i,`${sort?icon(['flag','cards','star'][i],28):`<span class="letter">${'ABCD'[i]}</span>`}<span>${a}</span>${run.locked&&(right||wrong)?icon(right?'check':'x',20):''}`,'option'+(run.locked?(right?' good':wrong?' bad':' dim'):''),run.locked?'disabled':'')
   }).join('')}</div>`;
 }
 function play(scroll=true){
   if(run.index>=run.list.length){finish();return}
   place='play';
   let q=currentQ(), qn=run.index+1, total=run.list.length, now=run.locked?qn:qn-1;
   draw(`<div class="narrow subpage task">${topRow(run.title,quick())}
   <div class="between counter"><span>第 ${qn} / ${total} 題</span>${bar(now,total)}<span>${icon('star',21)}答對 ${run.results.filter(r=>r.ok).length} 題</span></div>
   <article class="panel activity">
   <div class="between"><span class="level">${label(q)}</span>${run.locked?'':button('hint',icon('hint',19)+(run.showHint?'收起提示':'給我提示'),'textbtn')}</div>
   ${run.showHint&&!run.locked?`<div class="hint">${q.type==='puzzle'?puzzleHint(q):q.hint}</div>`:''}
   <div id="question">${taskBody(q)}</div>
   <div id="response" role="status">${run.locked?feedback(q):''}</div></article>
   <div class="exit">${button('exit',run.origin==='games'?'回遊戲樂園':run.origin==='home'?'回學習地圖':'回錯題本','textbtn')}</div></div>`,scroll);
 }
 function puzzleHint(q){
  const place=run.selected.findIndex((v,i)=>i!==v);
  if(place>=0)return `先看看第 ${place+1} 個位置，試著換成「${q.parts[place]}」。`;
  if(run.selected.length===run.order.length)return '已經排好囉！讀一次，再按「檢查答案」。';
  return `下一個字塊可以選「${q.parts[run.selected.length]}」。`;
 }
 function feedback(q){
  const entry=run.results.at(-1);
  return `<div class="feedback ${run.ok?'yes':'no'}"><h3>${icon(run.ok?'check':'hint',22)}${run.ok?entry.fresh?'答對了！獲得 1 顆星':'答對了！':"差一點，看看這個線索"}</h3>
  <p class="answer">${q.type==='sort'?q.ans+' · ':''}${answer(q)}</p>
  <p>${q.why}</p>${!run.ok?'<p class="muted">這題已收進錯題本，等一下可以再試。</p>':''}
  </div><div class="next">${button('next',run.index===run.list.length-1?'看結果':'下一題','btn primary')}</div>`;
 }
 function grade(ok){
  if(run.locked)return;
  run.locked=true;run.ok=ok;let q=currentQ(),fresh=ok&&!data.stars.includes(q.id);
  if(fresh)data.stars.push(q.id);
  if(ok)data.miss=data.miss.filter(v=>v!==q.id);
  else if(!data.miss.includes(q.id))data.miss.unshift(q.id);
  data.played++;
  run.results.push({q,ok,fresh});
  if(run.level>=0&&run.index===run.list.length-1&&!done(run.level))data.done.push(run.level);
  save();play(false);
  let feedbackEl=$('#response');
  if(feedbackEl.getBoundingClientRect().bottom>innerHeight-12)feedbackEl.scrollIntoView({block:'nearest',behavior:'smooth'});
  $('#response button').focus({preventScroll:true});
 }
 function finish(){
  place='result';
  const wrong=run.results.filter(e=>!e.ok), n=run.results.length, i=run.level, next=lessons.findIndex((l,k)=>k>i&&!done(k)),earned=run.results.filter(e=>e.fresh).length;
  draw(`<div class="narrow subpage"><section class="panel result"><div class="stamp">${icon(wrong.length?'island':'trophy',51)}</div>
  <h1>${wrong.length?i>=0?'第 '+(i+1)+' 關完成！':'挑戰完成！':'全對！太棒了！'}</h1>
  <h2>答對 ${n-wrong.length} / ${n} 題</h2>
  <div class="winstars">${icon('star',26)}這次新收集 ${earned} 顆星</div>
  <p>${wrong.length?'把不熟的題目再練一次，答對就能補拿星星。':i>=0&&data.done.length===6?'六關全都完成了，去遊戲樂園試試句子拼圖吧！':'你已經掌握這一輪的題目了！'}</p>
  <div class="center-actions">${wrong.length?button('retryRun','重練這 '+wrong.length+' 題','btn primary'):''}${i>=0&&next!==-1?`<a class="btn ${wrong.length?'faint':'primary'}" href="#lesson/${next}/0">前往第 ${next+1} 關</a>`:`<a class="btn ${wrong.length?'faint':'primary'}" href="#games">遊戲樂園</a>`}<a class="btn faint" href="#home">回學習地圖</a></div>
  <details class="summary"><summary>這一輪的答案與解析</summary>${run.results.map(e=>`<div class="rule"><h3>${icon(e.ok?'check':'hint',19)}${e.q.zh}</h3><p class="answer">${answer(e.q)}</p>${e.q.why}</div>`).join('')}</details></section></div>`);
 }
 function route(){
  if(modal.open)modal.close();
  let [path,a,b]=location.hash.slice(1).split('/');
  if(path==='games')games();
  else if(path==='lesson'&&lessons[+a]?.pages[+b])lesson(+a,+b);
  else if(path==='review')review();
  else if(run&&location.hash===run.path)play();
  else home();
 }
 document.addEventListener('click',e=>{
  let target=e.target.closest('[data-do]');if(!target||target.disabled)return;
  let [action,arg]=target.dataset.do.split(':'),idx=Number(arg);
  if(['cheat','guide','stars','reset','sources','build'].includes(action)){info(action);return}
  if(action==='close'){modal.close();return}
  if(action==='wipe'){data=blank();run=null;save();modal.close();location.hash='home';route();return}
  if(action==='eg'){
    example=idx;document.querySelectorAll('.chip').forEach((b,k)=>b.setAttribute('aria-pressed',k===idx));
    $('#sample').innerHTML=sample(lessons[current].pages[p].examples[idx]);return;
  }
  if(action==='quiz'){launch(`第 ${idx+1} 關練習`,shuffle(lt(idx)),place==='games'?'games':'home',idx);return}
  if(action==='mix'){
    const fixed=lessons.map((l,i)=>shuffle(lt(i))[0]);
    launch('綜合挑戰',shuffle([...fixed,...shuffle(choices.filter(q=>!fixed.includes(q))).slice(0,4)]));return
  }
  if(action==='sort'){launch('動詞分分類',shuffle(sorter));return}
  if(action==='puzzle'){launch('句子'+['重組','改寫','合併'][idx],shuffle(puzzles.slice(idx*6,idx*6+6)));return}
  if(action==='retry'){launch('錯題重練',data.miss.map(get),'review');return}
  if(action==='redo'){launch('錯題重練',[get(arg)],'review');return}
  if(action==='retryRun'){launch('再試一次',run.results.filter(e=>!e.ok).map(e=>e.q),run.origin);return}
  if(place!=='play'||!run)return;
  if(action==='exit'){location.hash=run.origin;return}
  if(action==='next'&&run.locked){run.index++;if(run.index<run.list.length)prepare();play();return}
  if(run.locked)return;
  let q=currentQ();
  if(action==='hint'){run.showHint=!run.showHint;play(false);return}
  if(action==='choose'){
    run.picked=run.opts[idx];grade(run.picked===(q.type==='sort'?q.ans:q.opts[0]));return
  }
  if(q.type==='puzzle'){
   if(action==='put'&&!run.selected.includes(idx))run.selected.push(idx);
   if(action==='take')run.selected=run.selected.filter(v=>v!==idx);
   if(action==='clear')run.selected=[];
   if(action==='submit'&&run.selected.length===run.order.length){grade(run.selected.every((n,i)=>n===i));return}
   if(run.showHint)run.showHint=false;
   play(false);
   if(e.detail===0){let el=$('.tiles .piece:not(:disabled)')||$('[data-do="submit"]');el?.focus({preventScroll:true})}
  }
 });
 modal.addEventListener('click',e=>{if(e.target===modal&&!(e.clientX>=modal.getBoundingClientRect().left&&e.clientX<=modal.getBoundingClientRect().right&&e.clientY>=modal.getBoundingClientRect().top&&e.clientY<=modal.getBoundingClientRect().bottom))modal.close()});
 window.addEventListener('hashchange',route);route();
