'use strict';
const ASSETS = window.__EMBEDDED_ASSETS__ || {};
const asset = name => ASSETS[name] || 'assets/' + name;
const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => [...root.querySelectorAll(q)];
const esc = value => String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const uid = () => globalThis.crypto?.randomUUID?.() || 'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2);
const fresh = () => ({id:uid(),nickname:'',nicknameStatus:'',object:'',objectKey:'',song:'',artist:'',reason:'',consent:false,share:false});
const STORE='yijian-childhood-share-20261213-v1';
let data=fresh(), page=0, moving=false, toastTimer;
try {const draft=JSON.parse(localStorage.getItem(STORE)||'null'); if(draft && Date.now()-draft.at<7*864e5 && draft.data && typeof draft.data.id==='string'){data={...data,...draft.data,consent:false,share:false};page=Math.max(0,Math.min(5,Number(draft.page)||0));}else localStorage.removeItem(STORE);}catch(e){}
function save(){try{localStorage.setItem(STORE,JSON.stringify({at:Date.now(),page,data:{...data,consent:false,share:false}}));}catch(e){}}
function clear(){try{localStorage.removeItem(STORE);}catch(e){}}
const meta=[['entry','序章','01 / 06','成年人身份临时寄存处'],['room','相遇','02 / 06','音乐与记忆的小屋'],['name','记忆一','03 / 06','小时候的名字'],['treasure','记忆二','04 / 06','童年的百宝箱'],['music','记忆三','05 / 06','童年的背景音乐'],['memory','尾声','06 / 06','带走一点童年']];
const toys=[
 ['plane','纸飞机','<path d="M6 17L55 5 40 48 27 30 6 17z" fill="#f4e7c9"/><path d="M27 30L55 5 18 25 27 30 25 42 34 37" fill="#c6aa81"/>'],
 ['bear','毛绒玩具','<circle cx="16" cy="15" r="9" fill="#c48b4d"/><circle cx="47" cy="15" r="9" fill="#c48b4d"/><ellipse cx="32" cy="43" rx="19" ry="17" fill="#c68c4c"/><circle cx="32" cy="26" r="22" fill="#e1b16c"/><ellipse cx="32" cy="34" rx="12" ry="9" fill="#f3dbad"/><circle cx="23" cy="23" r="2.8" fill="#6a4937"/><circle cx="41" cy="23" r="2.8" fill="#6a4937"/><ellipse cx="32" cy="31" rx="4" ry="3" fill="#644635"/><path d="M32 34v4m-5-1q5 5 10 0"/><path d="M23 48l9-5 9 5-9 4z" fill="#aa5c41"/>'],
 ['car','玩具汽车','<path d="M8 31l5-15 15-6 18 4 10 16v15H8z" fill="#c5774e"/><path d="M17 19l12-5 13 4 6 10H14z" fill="#b8d3ce"/><path d="M30 14v14"/><rect x="5" y="33" width="54" height="12" rx="5" fill="#be6b45"/><circle cx="18" cy="46" r="8" fill="#584a3e"/><circle cx="46" cy="46" r="8" fill="#584a3e"/><circle cx="18" cy="46" r="3" fill="#e5c7a0"/><circle cx="46" cy="46" r="3" fill="#e5c7a0"/>'],
 ['book','漫画书','<path d="M7 11q16-4 25 4 10-8 25-4v42q-16-4-25 4-10-8-25-4z" fill="#e9d2a3"/><path d="M32 15v42M13 21h13m-13 7h13m-13 7h10m14-14h13m-13 8h13m-13 8h9"/><path d="M38 45l5-5 8 8" fill="#adbd88"/>'],
 ['game','游戏机','<rect x="10" y="5" width="44" height="54" rx="6" fill="#c0c4a7"/><rect x="16" y="11" width="32" height="25" rx="3" fill="#465a4e"/><rect x="20" y="15" width="24" height="17" rx="1" fill="#a5bd90"/><path d="M20 42v12m-6-6h12" stroke-width="5"/><circle cx="40" cy="45" r="3.8" fill="#b66b4a"/><circle cx="48" cy="51" r="3.8" fill="#b66b4a"/>'],
 ['kite','风筝','<path d="M32 3L55 25 32 47 9 25z" fill="#d7a952"/><path d="M32 3L55 25 32 25z" fill="#8ca8a2"/><path d="M9 25L32 25 32 47z" fill="#c87a55"/><path d="M32 3v44M9 25h46m-23 22q-11 4 0 10 8 5 0 5"/><path d="M25 52l14 4m-9-7l3 10"/>'],
 ['marble','玻璃弹珠','<circle cx="21" cy="35" r="16" fill="#9bbab2"/><circle cx="43" cy="43" r="15" fill="#c8a65d"/><circle cx="40" cy="16" r="12" fill="#83a7b7"/><path d="M9 31q10-6 17 8m10-2q9-8 15 5m-18-29q7-2 12 4" stroke="#f9e8bc" stroke-width="3"/><circle cx="17" cy="26" r="3" fill="#fff4d2" stroke="none"/>'],
 ['cassette','随身听','<rect x="6" y="11" width="52" height="42" rx="6" fill="#c4865c"/><rect x="10" y="17" width="44" height="27" rx="3" fill="#efdab0"/><rect x="17" y="25" width="30" height="14" rx="3" fill="#6d5541"/><circle cx="24" cy="32" r="5" fill="#e3c79b"/><circle cx="40" cy="32" r="5" fill="#e3c79b"/><path d="M23 48h18"/>'],
 ['paint','彩色画笔','<path d="M12 55L18 12 25 9 30 16 23 58z" fill="#c96f49"/><path d="M18 12l6-8 1 5m5 7l-5-7" fill="#e8cea3"/><path d="M28 57L36 10 43 6 48 14 40 59z" fill="#789991"/><path d="M36 10l8-7 0 3" fill="#eed5a6"/><path d="M43 59L49 21 55 16 60 24 53 61z" fill="#d9b05c"/>'],
 ['pinwheel','风车','<path d="M32 30v31" stroke-width="3"/><path d="M32 30L5 8Q18 2 32 30Z" fill="#d9a74b"/><path d="M32 30L55 6Q60 20 32 30Z" fill="#c87750"/><path d="M32 30L57 53Q43 59 32 30Z" fill="#7d9f9e"/><path d="M32 30L9 54Q4 38 32 30Z" fill="#d4bc78"/><circle cx="32" cy="30" r="4" fill="#f6dfaa"/>'],
 ['blocks','积木','<rect x="6" y="32" width="24" height="25" rx="2" fill="#c8835b"/><rect x="32" y="34" width="25" height="23" rx="2" fill="#9cae81"/><path d="M18 30L32 8 46 30z" fill="#e6bc65"/><path d="M12 39h12m-6 0v12m21-11h11m-6 0v11" stroke="#e8d9b6"/>'],
 ['other','其他物品','<path d="M10 21h44v34H10z" fill="#ddbf89"/><path d="M7 15h50v10H7z" fill="#eed6a6"/><path d="M28 15h8v40h-8z" fill="#b97c55"/><path d="M32 15q-21-20-23-8t23 8q21-20 23-8t-23 8z" fill="#b97c55"/>']
];
const icon = k => `<svg aria-hidden="true" viewBox="0 0 64 64" stroke="#866345" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${(toys.find(t=>t[0]===k)||toys.at(-1))[2]}</svg>`;
const short = s => s.trim();
function nickname(){return short(data.nickname)||({forgot:'记不太清了',none:'没有固定小名',skip:'暂不回答'}[data.nicknameStatus]||'暂未填写');}
function songLabel(){return short(data.song)?'《'+short(data.song)+'》'+(short(data.artist)?' · '+short(data.artist):''):'暂未填写';}
function nav(next='继续', skip=false){return `<div class="navrow"><button type="button" class="backbtn" data-action="back">← 返回</button><button type="button" class="mainbtn" data-action="next">${next}<span class="arrow">→</span></button></div>${skip?'<button type="button" class="quiet skip" data-action="skip">这题先跳过</button>':''}`;}
function art(i, extra=''){
 const m=meta[i];
 const dust=Array.from({length:7},(_,n)=>`<i style="--x:${12+n*12}%;--y:${18+(n*23)%63}%;--d:${n*.72}s;--t:${5+n%3}s"></i>`).join('');
 return `<div class="scene" data-scene="${m[0]}"><img src="${asset(m[0]+'.webp')}" alt="${m[3]}手绘插画" decoding="async"><div class="sunbeam" aria-hidden="true"></div><div class="dust" aria-hidden="true">${dust}</div><span class="scene-wash" aria-hidden="true"></span>${extra}<span class="scene-label">${m[3]}</span></div>`;
}
function panel(content){return `<section class="panel" data-page="${page}">${content}</section>`;}
function collectionStrip(){const entries=[['小名',!!data.nickname.trim()||['forgot','none'].includes(data.nicknameStatus)],['宝藏',!!data.object.trim()],['歌曲',!!data.song.trim()]];return `<div class="collection-strip" aria-label="童年记忆收藏进度">${entries.map(([name,done],i)=>`<span class="collect-token ${done?'filled':''}" data-token="${i}"><span class="token-dot">${done?'✓':i+1}</span>${name}</span>`).join('')}</div>`;}
function posterSection(){return `<section class="poster-section" id="invitation"><div class="invitation-copy"><span class="eyebrow">A Sunday for you</span><h2>周日，要不要一起玩？</h2><p>听听钢琴，翻翻卡牌，和几个刚认识的小朋友一起，过一个不着急的下午。</p><p class="event-details"><b>12月13日（周日）14:00–16:00</b><br>北京五道口附近<br>99元 / 人 · 限10位</p><p class="small">如果想来，长按海报上的二维码报名。填写这份问卷不代表报名或付款。</p><button class="subbtn" data-action="poster">放大海报 / 查看报名二维码 ↗</button><button class="quiet" data-action="video">再看一遍活动小短片</button></div><img class="poster-inline" src="${asset('poster.jpg')}" alt="今天不做大人完整活动海报，含报名二维码" loading="eager" decoding="async"></section>`;}
function render(direction='forward', animate=true){
 const m=meta[page];$('#chapter').textContent=m[1]+' · '+m[2];$('#segments').innerHTML=meta.map((_,i)=>`<span class="${i===page?'current':i<page?'done':''}" ${i===page?'aria-current="step"':''}></span>`).join('');
 $('#reset').hidden=page===0 && !data.nickname && !data.object && !data.song;
 let out='';
 if(page===0){out=art(0,`<div class="tags" aria-label="可以暂时放下的身份">${['忙碌','压力','工作','学业'].map(t=>`<button class="tag" type="button" aria-pressed="false" aria-label="暂时放下${t}">${t}</button>`).join('')}</div><span class="entry-counter" id="entry-counter" aria-live="polite">点一点纸条，把它留在门口</span>`)+panel(`<span class="eyebrow">A little holiday for yourself</span><h1>今天不做大人</h1><p class="cover-sub">音乐 × 心理卡牌 · 周末两小时</p><hr class="rule"><p class="lead cover-lead">还记得小时候的自己吗？</p><p class="small">这个周日，我们想邀请你一起听听歌、玩玩卡牌，暂时不赶时间，也不用扮演任何角色。</p><p class="small">见面之前，先来找找三个小小的童年碎片吧。</p><button class="mainbtn" data-action="enter">把大人身份暂时寄存<span class="arrow">→</span></button><div class="eventline"><span>12月13日 周日</span><span class="dot"></span><span>14:00–16:00</span><span class="dot"></span><span>五道口附近</span></div><div class="mini-actions"><button class="subbtn" data-action="video"><span aria-hidden="true">▷</span> 看看我们的10秒小短片</button></div><p class="footnote">填完后保存纪念卡，发到活动微信群。</p>`);}
 if(page===1){out=art(1,`<button class="scene-hotspot piano-hotspot" data-focus="0" aria-pressed="false" aria-label="了解现场音乐">♪ 听一听</button><button class="scene-hotspot cards-hotspot" data-focus="1" aria-pressed="false" aria-label="了解心理卡牌">✧ 翻一翻</button><div class="room-notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♩</i></div><span class="room-card" aria-hidden="true">✦</span><span class="room-play" aria-hidden="true">✈</span>`)+panel(`<span class="eyebrow">Come on in</span><h1 class="question">欢迎来到小朋友的世界</h1><p class="lead intro-copy">像周末去朋友家玩一样，想聊就聊，想听歌就听歌。我们准备了一些好玩的东西。</p><div class="activity-grid">${[['01','听听小时候的歌','有现场钢琴，也有大家带来的童年歌单。还可以拿起小乐器，一起给熟悉的旋律伴奏。'],['02','翻开一张卡牌','看看一张图会让你想到什么，聊聊小时候和现在。不想说的话，就听听别人也很好。'],['03','随便玩一会儿','桌游、小道具、猜歌，还有一点音乐共创。不需要会唱歌，也不需要提前认识谁。']].map((a,i)=>`<button class="activity" type="button" data-activity="${i}" aria-expanded="${i===0}"><span class="num">${a[0]}</span><span><strong>${a[1]}</strong><span class="copy" aria-hidden="${i!==0}"><span>${a[2]}</span></span></span><span class="toggle">${i===0?'−':'+'}</span></button>`).join('')}</div><p class="small">想先认识一下你心里的那个小朋友。接下来的三个问题，想到什么就写什么，想跳过也可以。</p>${nav('去看看小时候的我')}`);}
 if(page===2){out=art(2,`<div class="name-overlay" id="name-overlay" data-state="${data.nickname?'written':esc(data.nicknameStatus)}">${esc(nameOnPaper())}</div><span class="name-spark" aria-hidden="true">✦</span>`)+panel(`<span class="eyebrow">第一件童年碎片 · Name</span><h1 class="question">你还记得童年的小名吗？</h1><p class="lead">小时候，家里人或者朋友常怎么叫你？</p>${collectionStrip()}<div class="choices" aria-label="小名记忆状态">${[['remember','记得呀'],['forgot','有点想不起来了'],['none','没有特别的小名']].map(a=>`<button class="chip" data-nick="${a[0]}" aria-pressed="${data.nicknameStatus===a[0]}">${a[1]}</button>`).join('')}</div><div class="paperform"><label class="field" for="nickname">写一张属于你的姓名贴</label><input class="textinput" id="nickname" maxlength="40" value="${esc(data.nickname)}" placeholder="比如：阿宝、小鱼……" autocomplete="off"><span class="counter"><span id="nick-count">${data.nickname.length}</span>/40</span></div><p class="small" id="nick-greeting">${data.nickname?'好久不见，'+esc(data.nickname)+'小朋友！':'也可以给今天的自己取一个新名字。'}</p>${nav('把名字收好',true)}`);}
 if(page===3){out=art(3,`<div class="object-overlay" id="object-overlay" ${data.object?'':'hidden'}>${data.object?icon(data.objectKey)+'<span>'+esc(data.object)+'</span>':''}</div><span class="treasure-spark" aria-hidden="true">✧</span>`)+panel(`<span class="eyebrow">第二件童年碎片 · Treasure</span><h1 class="question">小时候，你最喜欢什么东西？</h1><p class="lead">有时候，只要看到一件旧东西，小时候的画面就回来了。你想到了哪一件？</p>${collectionStrip()}<div class="toygrid" aria-label="童年物品">${toys.map(t=>`<button class="toy" data-toy="${t[0]}" aria-pressed="${data.objectKey===t[0]}">${icon(t[0])}<span>${t[1]}</span></button>`).join('')}</div><div class="collection-tray ${data.object?'has-object':''}" id="collection-tray" aria-live="polite"><span class="tray-mark" aria-hidden="true">${data.object?icon(data.objectKey):'＋'}</span><span id="tray-text">${data.object?'收进百宝箱：'+esc(data.object):'挑一件，放进你的百宝箱'}</span></div><label class="field" for="object">这里也可以放下任何你想到的物品</label><input class="textinput" id="object" maxlength="80" value="${esc(data.object)}" placeholder="比如：外婆家的小毯子" autocomplete="off"><p class="small">不一定是玩具，也不一定是很特别的东西。</p>${nav('带走这件宝藏',true)}`);}
 if(page===4){out=art(4,'<div class="music-overlay" aria-hidden="true"><i>♫</i><i>♪</i><i>♩</i></div>')+panel(`<span class="eyebrow">第三件童年碎片 · Music</span><h1 class="question">哪首歌最像你的童年？</h1><p class="lead">如果给小时候的自己配一首背景音乐，你会选哪首？</p>${collectionStrip()}<div class="cassette ${data.song?'has-song':''}" id="cassette" aria-hidden="true"><div class="label"><small>MY CHILDHOOD · SIDE A</small><div class="tape-title" id="tape-title">${esc(data.song||'等一首属于你的歌')}</div><div class="tape-window"><span class="reel"></span><span class="reel"></span></div></div><span class="tape-note n1">♪</span><span class="tape-note n2">♫</span><span class="tape-note n3">♩</span></div><label class="field" for="song">把歌名写在磁带上</label><input class="textinput" id="song" maxlength="100" value="${esc(data.song)}" placeholder="一首儿歌、动画片主题曲，或其他歌" autocomplete="off"><input class="textinput" id="artist" aria-label="歌手或版本（选填）" maxlength="80" value="${esc(data.artist)}" placeholder="歌手或版本（选填）" autocomplete="off"><textarea id="reason" aria-label="推荐理由（选填）" rows="2" maxlength="300" placeholder="愿意的话，也可以说说为什么想到它。">${esc(data.reason)}</textarea><p class="small">说不定，这首歌会在周日的现场响起。</p>${nav('把歌收进磁带',true)}`);}
 if(page===5){
  out=art(5,`<div class="archive-float" aria-hidden="true"><span>✦</span><span>♪</span><span>♡</span></div>`)+panel(`
   <span class="eyebrow">Little things to keep</span>
   <h1 class="question">我的童年小档案</h1>
   <p class="lead">谢谢你陪小时候的自己待了一小会儿。</p>
   <div class="result-card">
    <div class="arch">THREE LITTLE MEMORIES</div>
    <div class="result-row"><span>童年小名</span><strong>${esc(nickname())}</strong></div>
    <div class="result-row"><span>童年宝藏</span><strong>${esc(data.object.trim()||'暂未填写')}</strong></div>
    <div class="result-row"><span>童年 BGM</span><strong data-memory-song>${esc(songLabel())}</strong></div>
    ${data.reason.trim()?`<div class="result-row"><span>歌曲记忆</span><strong>${esc(data.reason)}</strong></div>`:''}
   </div>
   <p class="small">生成纪念卡后，长按保存图片，再发到活动微信群。图片会包含上方填写的内容。</p>
   <div class="navrow">
    <button type="button" class="backbtn" data-action="back">修改内容</button>
    <button type="button" class="mainbtn" data-action="card">生成我的纪念卡</button>
   </div>
   <p class="footnote">答案保存在当前浏览器中，由你决定是否把纪念卡发到群里。</p>
  `)+posterSection();
 }
 $('#stage').innerHTML=out;$('#stage').className='stage page-'+page;save();
 if(animate)arrive(direction);
}
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const canAnimate=()=>!reduced() && typeof Element.prototype.animate==='function';
const finished=a=>a.finished.catch(()=>{});
const turnEase='cubic-bezier(.32,.08,.24,1)';
function arrive(direction='forward',turn=false){
 if(!canAnimate())return [];
 const sign=direction==='back'?-1:1, animations=[];
 const mobile=matchMedia('(max-width: 740px)').matches;
 const animate=(el,from,duration,delay=0,to={opacity:1,transform:'none'})=>{
  if(el)animations.push(el.animate([from,to],{duration,delay,easing:turnEase,fill:'backwards'}));
 };
 animate($('.scene > img'),{opacity:.74,translate:mobile?`0 ${sign*24}px`:`${sign*40}px`,scale:1.16},920,0,{opacity:1,translate:'none',scale:1});
 animate($('.scene-wash'),{opacity:.55,transform:`translateX(${sign*-28}%)`},830,0,{opacity:0,transform:`translateX(${sign*25}%)`});
 const textDelay=turn?230:80;
 animate($('.scene-label'),{opacity:0,transform:'translateY(9px) rotate(-1.5deg)'},420,textDelay,{opacity:1,transform:'rotate(-1.5deg)'});
 $$('.panel > :not([hidden])').forEach((el,i)=>animate(el,{
  opacity:0,transform:`translateY(${sign*16}px)`
 },455,textDelay+Math.min(i,5)*48));
 animate($('.poster-section'),{opacity:.2,transform:'translateY(18px)'},570,turn?280:120);
 return animations;
}
// Keep the outgoing viewport visible while the real next page is laid out underneath.
// This also hides the mobile scroll reset, instead of jumping from the bottom to the top.
function captureView(){
 const snapshot=document.createElement('div');snapshot.className='turn-snapshot';snapshot.setAttribute('aria-hidden','true');
 snapshot.style.background=getComputedStyle(document.body).background;
 const content=document.createElement('div');content.className='snapshot-content';content.inert=true;content.style.width=document.body.clientWidth+'px';content.style.transform=`translate3d(0,${-window.scrollY}px,0)`;
 for(const original of [$('.mast'),$('.shell')]){
  const clone=original.cloneNode(true), originals=[original,...original.querySelectorAll('*')], copies=[clone,...clone.querySelectorAll('*')];
  const animated=new Set((original.getAnimations?.({subtree:true})||[]).map(animation=>animation.effect?.target));
  originals.forEach((el,i)=>{
   const copy=copies[i];copy.removeAttribute('id');
   if(el instanceof HTMLInputElement){copy.value=el.value;copy.checked=el.checked;}
   if(el instanceof HTMLTextAreaElement)copy.value=el.value;
   if(animated.has(el)){
    const style=getComputedStyle(el);
    for(const property of ['transform','opacity','translate','rotate','scale','height','visibility']){
     copy.style[property]=style[property];
    }
   }
  });content.appendChild(clone);
 }
 snapshot.addEventListener('wheel',event=>event.preventDefault(),{passive:false});
 snapshot.appendChild(content);document.body.appendChild(snapshot);return snapshot;
}
function leave(snapshot,direction){
 const back=direction==='back';
 const mobile=matchMedia('(max-width: 740px)').matches;
 const axis=mobile?'y':'x', from=back?'0%':'100%', to=back?'100%':'0%';
 snapshot.dataset.wipe=axis+(back?'-back':'');
 const keyframes=globalThis.CSS?.supports('mask-image','linear-gradient(black, transparent)')
  ? [{maskPosition:mobile?`50% ${from}`:`${from} 50%`},{maskPosition:mobile?`50% ${to}`:`${to} 50%`}]
  : [{opacity:1},{opacity:0}];
 const animations=[snapshot.animate(keyframes,{duration:775,easing:turnEase,fill:'both'})];
 for(const item of $$('.panel > :not([hidden]), .scene-label, .entry-counter, .scene-hotspot, .progressline, .footer, .invitation-copy',snapshot)){
  animations.push(item.animate([{opacity:item.style.opacity||1},{opacity:0}],{duration:235,easing:'ease-out',fill:'forwards'}));
 }
 return animations;
}
function carryMemory(carry){
 if(!carry||!canAnimate())return null;
 const destination=$(`[data-token="${carry.token}"] .token-dot`)||$('[data-memory-song]');
 if(!destination)return null;
 const r=destination.getBoundingClientRect(),piece=document.createElement('div');piece.className='carry-piece';piece.textContent=carry.label;
 const x=carry.x,y=carry.y;Object.assign(piece.style,{left:x+'px',top:y+'px'});document.body.appendChild(piece);
 const dx=r.left+r.width/2-x,dy=r.top+r.height/2-y;
 const a=piece.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.82)'},{opacity:1,transform:'translate(-50%,-72%) rotate(-5deg) scale(1)',offset:.18},{opacity:1,transform:`translate(calc(-50% + ${dx*.55}px),calc(-50% + ${dy*.38-26}px)) rotate(3deg) scale(.85)`,offset:.58},{opacity:0,transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(0deg) scale(.24)`}],{duration:860,easing:'cubic-bezier(.4,0,.28,1)',fill:'both'});
 a.finished.then(()=>pulse(destination,'token-land'),()=>{}).finally(()=>piece.remove());return a;
}
async function goto(p,carry=null){
 if(moving)return;
 const target=Math.min(5,Math.max(0,p)),direction=target<page?'back':'forward';
 if(target===page||!canAnimate()){page=target;render(direction,false);showPageTop();return;}
 moving=true;let snapshot,animations=[];const shell=$('.shell');
 try{
  // Decode before replacing the old picture. A missing picture must never lock navigation.
  const image=new Image();image.src=asset(meta[target][0]+'.webp');
  if(typeof image.decode==='function')await Promise.race([image.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,150))]);
  snapshot=captureView();
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  shell.inert=true;document.body.classList.add('is-turning');$('#stage').setAttribute('aria-busy','true');
  page=target;render(direction,false);window.scrollTo({top:0,behavior:'instant'});
  const carried=carryMemory(carry);
  if(carried)animations.push(carried);
  animations.push(...arrive(direction,true),...leave(snapshot,direction));
  await Promise.all(animations.map(finished));
 }finally{
  snapshot?.remove();animations.forEach(a=>a.cancel());shell.inert=false;document.body.classList.remove('is-turning');$('#stage').removeAttribute('aria-busy');moving=false;
   focusHeading();
 }
}
function focusHeading(){
 const heading=$('.panel h1');
 heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});
}
function showPageTop(){
 window.scrollTo({top:0,behavior:'instant'});
 focusHeading();
}
function refreshStrip(){const strip=$('.collection-strip');if(strip)strip.outerHTML=collectionStrip();}
function nameOnPaper(){
 return data.nickname||({forgot:'慢慢想，没关系',none:'今天，也可以有个新小名'}[data.nicknameStatus]||'');
}
function refreshName(choice=false){
 const paper=$('#name-overlay');
 paper.textContent=nameOnPaper();
 paper.dataset.state=data.nickname?'written':data.nicknameStatus;
 $('#nick-count').textContent=data.nickname.length;
 $('#nick-greeting').textContent=data.nickname?'好久不见，'+data.nickname+'小朋友！':'也可以给今天的自己取一个新名字。';
 for(const button of $$('[data-nick]')){
  const selected=button.dataset.nick===data.nicknameStatus;
  button.setAttribute('aria-pressed',String(selected));
  if(choice&&selected)pulse(button,'nick-chosen');
 }
 if(choice)pulse(paper,'name-arrival');
 refreshStrip();
}
// Animate actual interactive objects from their current location, not from a pre-recorded video.
function fly(el,to,opts={}){
 if(!el||!to||reduced()||!Element.prototype.animate)return;
 const a=el.getBoundingClientRect();const ghost=el.cloneNode(true);ghost.removeAttribute('id');ghost.setAttribute('aria-hidden','true');ghost.setAttribute('tabindex','-1');ghost.classList.add('flight-ghost');
 Object.assign(ghost.style,{position:'fixed',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',margin:'0',zIndex:'65',pointerEvents:'none',transform:'none',opacity:'1'});
 document.body.appendChild(ghost);const dx=to.x-(a.left+a.width/2),dy=to.y-(a.top+a.height/2);const endScale=opts.scale??.45;
 const rotation=opts.rotate??-12, lift=opts.lift??36, land=opts.land??opts.rotate??16;
 const anim=ghost.animate([
  {transform:'translate(0,0) rotate(0deg) scale(1)',opacity:1},
  {transform:`translate(${dx*.38}px,${dy*.24-lift}px) rotate(${rotation}deg) scale(1.2)`,opacity:1,offset:.38},
  {transform:`translate(${dx}px,${dy}px) rotate(${land}deg) scale(${endScale})`,opacity:0}
 ],{duration:opts.duration||620,easing:'cubic-bezier(.28,.5,.38,1)',fill:'forwards'});
 anim.onfinish=()=>ghost.remove();anim.oncancel=()=>ghost.remove();
 return anim;
}
function stashTag(b,delay=0){if(b.classList.contains('stored'))return;const scene=b.closest('.scene');if(!scene)return;const r=scene.getBoundingClientRect();b.disabled=true;b.setAttribute('aria-pressed','true');const run=()=>{if(!b.isConnected)return;fly(b,{x:r.left+r.width*.29,y:r.top+r.height*.65},{duration:620,rotate:25,scale:.22});b.classList.add('stored');const count=$$('.tag.stored',scene).length;const label=$('#entry-counter');if(label)label.textContent=count===4?'今天，先做一会儿自己。':`已寄存 ${count} / 4 张纸条`;scene.classList.remove('box-glow');void scene.offsetWidth;scene.classList.add('box-glow');};if(delay&&!reduced())setTimeout(run,delay);else run();}
function focusRoom(i){
 const scene=$('.scene[data-scene="room"]');if(!scene)return;
 scene.dataset.feature=String(i);
 for(const hotspot of $$('[data-focus]',scene))hotspot.setAttribute('aria-pressed',String(hotspot.dataset.focus===String(i)));
 pulse(scene,'room-react');
}
function pulse(el,cl){if(!el)return;el.classList.remove(cl);void el.offsetWidth;el.classList.add(cl);}
const toyMotion={
 plane:{lift:56,rotate:-24,land:13},
 bear:{lift:28,rotate:-17,land:11},
 car:{lift:7,rotate:0,land:0},
 book:{lift:24,rotate:19,land:-9},
 game:{lift:32,rotate:-9,land:23},
 kite:{lift:64,rotate:31,land:-18},
 marble:{lift:39,rotate:80,land:160},
 cassette:{lift:24,rotate:-24,land:4},
 paint:{lift:38,rotate:43,land:12},
 pinwheel:{lift:54,rotate:148,land:325},
 blocks:{lift:24,rotate:40,land:-25}
};
let toyFlight;
function selectToy(button){
 const key=button.dataset.toy;
 const item=toys.find(toy=>toy[0]===key);
 data.objectKey=key;
 data.object=key==='other'?'':item[1];
 const field=$('#object');
 field.value=data.object;
 toyFlight?.cancel();
 if(data.object){
  const tray=$('.tray-mark').getBoundingClientRect();
  toyFlight=fly($('svg',button),{
   x:tray.left+tray.width/2,y:Math.min(innerHeight-32,Math.max(32,tray.top+tray.height/2))
  },{duration:630,scale:.78,...toyMotion[key]});
  pulse($('.scene'),'treasure-react');
 }else{
  field.focus({preventScroll:true});
 }
 updateObject(Boolean(data.object));
 pulse(button,'toy-chosen');
 save();
}
function collectNext(){
 if(page<2||page>4||reduced()){goto(page+1);return;}
 if(page===2&&!data.nickname.trim()&&!['forgot','none'].includes(data.nicknameStatus)||page===3&&!data.object.trim()||page===4&&!data.song.trim()){goto(page+1);return;}
 const rect=$('.navrow .mainbtn')?.getBoundingClientRect(),text=['','',data.nickname.trim()||nickname(),data.object.trim(),data.song.trim()][page];
 goto(page+1,{token:page-2,label:['','','✦  ','✧  ','♪  '][page]+text.slice(0,20),x:rect?rect.left+rect.width/2:innerWidth/2,y:Math.max(28,Math.min(innerHeight-28,rect?rect.top+rect.height/2:innerHeight*.65))});
}
function notify(t){$('#toast').textContent=t;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,3000);}
function updateObject(animate=false){$$('[data-toy]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.toy===data.objectKey?'true':'false'));const el=$('#object-overlay');if(el){el.hidden=!data.object.trim();el.innerHTML=data.object?icon(data.objectKey)+`<span>${esc(data.object)}</span>`:'';if(animate)pulse(el,'object-arrival');}const tray=$('#collection-tray');if(tray){tray.classList.toggle('has-object',!!data.object.trim());$('.tray-mark',tray).innerHTML=data.object.trim()?icon(data.objectKey):'＋';$('#tray-text').textContent=data.object.trim()?'收进百宝箱：'+data.object:'挑一件，放进你的百宝箱';if(animate)pulse(tray,'tray-arrival');}refreshStrip();}
function skip(){if(page===2){data.nickname='';data.nicknameStatus='skip';}if(page===3){data.object='';data.objectKey='';}if(page===4){data.song='';data.artist='';data.reason='';}goto(page+1);}
function media(title,html){$('#media-title').textContent=title;$('#media-body').innerHTML=html;const d=$('#media');if(typeof d.showModal==='function'){if(!d.open)d.showModal();}else d.setAttribute('open','');}
async function closeMedia(){
 const d=$('#media');if(d.classList.contains('closing'))return;
 d.classList.add('closing');
 let animation;
 if(canAnimate()){
  const {opacity,transform}=getComputedStyle(d);
  animation=d.animate([{opacity,transform},{opacity:0,transform:'translateY(12px) scale(.98)'}],{duration:220,easing:'ease-in',fill:'forwards'});
  await finished(animation);
 }
 if(d.open&&typeof d.close==='function')d.close();else d.removeAttribute('open');
 animation?.cancel();d.classList.remove('closing');$('#media-body').replaceChildren();syncBgm();
}
$('#media .close').addEventListener('click',closeMedia);$('#media').addEventListener('click',e=>{if(e.target===$('#media'))closeMedia()});
$('#media').addEventListener('cancel',e=>{e.preventDefault();closeMedia();});
function showPoster(){media('活动海报 · 长按二维码报名',`<img class="modal-media" src="${asset('poster.jpg')}" alt="活动海报：12月13日14:00–16:00，五道口附近，99元，10位，包含原始报名二维码"><p class="small">报名方式以原海报中的二维码为准。填写本问卷不代表已报名。</p>`);}
function showVideo(){media('活动宣传视频',`<video class="modal-media" src="${asset('intro.mp4')}" poster="${asset('video-cover.jpg')}" controls playsinline webkit-playsinline preload="metadata" aria-label="十秒活动宣传片"></video><p class="small">原宣传片，点击播放；默认不自动播放声音。</p>`);}
function lines(ctx,text,maxWidth){const out=[];let line='';for(const ch of String(text)){if(ch==='\n'){out.push(line);line='';continue}if(line&&ctx.measureText(line+ch).width>maxWidth){out.push(line);line=ch;}else line+=ch;}if(line||!out.length)out.push(line);return out;}
function loadImg(src){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});}
async function makeCard(){try{
 const c=document.createElement('canvas');c.width=1000;const ctx=c.getContext('2d');const font='"Songti SC","Noto Serif CJK SC","Microsoft YaHei",serif';ctx.font='bold 40px '+font;
 const rows=[['童年小名',nickname()],['童年宝藏',data.object.trim()||'暂未填写'],['童年 BGM',songLabel()]];if(data.reason.trim())rows.push(['歌曲记忆',data.reason.trim()]);const wrapped=rows.map(([a,b])=>[a,lines(ctx,b,786)]);const bodyH=wrapped.reduce((s,r)=>s+55+48*r[1].length+34,0);c.height=360+bodyH+340;ctx.fillStyle='#f7ead1';ctx.fillRect(0,0,c.width,c.height);ctx.strokeStyle='#cdb08a';ctx.lineWidth=3;ctx.strokeRect(40,40,920,c.height-80);
 ctx.fillStyle='#795941';ctx.font='24px sans-serif';ctx.fillText('一见｜洞见生活AI成长实验室',86,102);ctx.fillStyle='#463024';ctx.font='bold 65px '+font;ctx.fillText('我的童年小档案',86,205);ctx.fillStyle='#977650';ctx.font='24px Georgia';ctx.fillText('music · cards · childhood',86,254);ctx.strokeStyle='#c8a982';ctx.beginPath();ctx.moveTo(86,290);ctx.lineTo(914,290);ctx.stroke();let y=350;
 for(const [label,values] of wrapped){ctx.fillStyle='#96704f';ctx.font='26px sans-serif';ctx.fillText(label,86,y);y+=54;ctx.fillStyle='#50382a';ctx.font='bold 40px '+font;for(const l of values){ctx.fillText(l,86,y);y+=48;}ctx.strokeStyle='#d1b792';ctx.setLineDash([5,8]);ctx.beginPath();ctx.moveTo(86,y+3);ctx.lineTo(914,y+3);ctx.stroke();ctx.setLineDash([]);y+=36;}
 const im=await loadImg(asset('memory.webp'));ctx.save();ctx.beginPath();ctx.rect(86,y+5,828,180);ctx.clip();ctx.drawImage(im,0,Math.floor(im.height*.30),im.width,Math.floor(im.height*.43),86,y+5,828,180);ctx.restore();ctx.fillStyle='#694a35';ctx.font='30px '+font;ctx.fillText('谢谢你陪小时候的自己待了一小会儿。',86,y+243);ctx.fillStyle='#9a7756';ctx.font='23px sans-serif';ctx.fillText('今天不做大人 · 2026.12.13',86,y+288);
 const src=c.toDataURL('image/png');media('我的童年纪念卡',`<img class="modal-media" id="saved-card" src="${src}" alt="根据填写内容生成的童年纪念卡"><p class="small">长按图片保存到相册，再发到活动微信群。发送前请确认卡片上的内容。</p><a class="mainbtn" style="margin-top:10px;width:100%;text-decoration:none" href="${src}" download="我的童年纪念卡.png">保存图片</a>`);
 }catch(e){notify('纪念卡生成失败，可以稍后重试或截图保存档案。');}}
$('#stage').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||moving)return;
 if(b.classList.contains('tag')){stashTag(b);return;}
 if(b.dataset.focus!==undefined||b.dataset.activity!==undefined){const i=Number(b.dataset.focus??b.dataset.activity);const target=$(`[data-activity="${i}"]`);const open=b.dataset.focus!==undefined||target.getAttribute('aria-expanded')!=='true';target.setAttribute('aria-expanded',String(open));$('.copy',target).setAttribute('aria-hidden',String(!open));$('.toggle',target).textContent=open?'−':'+';focusRoom(i);return;}
 if(b.dataset.nick){
  data.nicknameStatus=b.dataset.nick;
  refreshName(true);
  if(b.dataset.nick==='remember'){
   pulse($('.paperform'),'form-invite');
   if(e.detail===0)$('#nickname').focus({preventScroll:true});
  }
  save();return;
 }
 if(b.dataset.toy){selectToy(b);return;}
 switch(b.dataset.action){
  case 'enter':{
   const tags=$$('.tag:not(.stored)');
   tags.forEach((tag,i)=>stashTag(tag,i*52));
   if(!canAnimate()||!tags.length){goto(1);break;}
   moving=true;b.setAttribute('aria-disabled','true');
   setTimeout(()=>{moving=false;goto(1);},330);
   break;
  }
  case 'back':goto(page-1);break;
  case 'next':collectNext();break;
  case 'skip':skip();break;
  case 'poster':if(page===5)showPoster();break;
  case 'video':showVideo();break;
  case 'card':await makeCard();break;
 }
});
let tapeTimer;
$('#stage').addEventListener('input',e=>{const el=e.target;if(['nickname','object','song','artist','reason'].includes(el.id)){data[el.id]=el.value;if(el.id==='nickname'){if(data.nickname.trim())data.nicknameStatus='remember';refreshName();}if(el.id==='object'){data.objectKey=toys.find(t=>t[1]===el.value)?.[0]||'other';updateObject();}if(el.id==='song'){const tape=$('#cassette');$('#tape-title').textContent=data.song||'等一首属于你的歌';tape.classList.toggle('has-song',!!data.song.trim());if(data.song.trim()){tape.classList.add('recording');$('.scene')?.classList.add('playing');clearTimeout(tapeTimer);tapeTimer=setTimeout(()=>{tape.classList.remove('recording');tape.closest('.stage')?.querySelector('.scene')?.classList.remove('playing');},2000);}else{tape.classList.remove('recording');$('.scene')?.classList.remove('playing');}refreshStrip();}save();}});
$('#reset').addEventListener('click',()=>{if(moving)return;if(confirm('清除这个浏览器中的草稿，重新填写？')){data=fresh();clear();goto(0);}});$('.brand').addEventListener('click',e=>{e.preventDefault();if(!moving)goto(0)});
let bgmEnabled=false;
function syncBgm(){
 const audio=$('#bgm'), video=$('#media-body video');
 if(!bgmEnabled||video&&!video.paused&&!video.ended){audio.pause();return;}
 if(!audio.paused)return;
 audio.play().catch(error=>{
  if(error.name==='AbortError'||error.name==='NotAllowedError'||!bgmEnabled)return;
  bgmEnabled=false;
  notify('背景音乐暂时无法播放');
 });
}
function setupBgm(){
 const audio=$('#bgm'), source=ASSETS['bgm.mp3']||audio.dataset.track;
 if(!source)return;
 const button=$('#bgm-toggle');
 audio.src=source;
 audio.volume=.24;
 button.hidden=false;
 const firstGesture=new AbortController();
 const tryOnGesture=event=>{
  if(event.isTrusted&&!button.contains(event.target))syncBgm();
 };
 for(const event of ['click','keydown']){
  document.addEventListener(event,tryOnGesture,{capture:true,signal:firstGesture.signal});
 }
 const updateLabel=()=>{
  button.dataset.playing=String(!audio.paused);
  $('#bgm-label').textContent=audio.paused?'播放配乐':'暂停配乐';
 };
 audio.addEventListener('play',()=>{firstGesture.abort();updateLabel();});
 audio.addEventListener('pause',updateLabel);
 button.addEventListener('click',()=>{
  firstGesture.abort();
  bgmEnabled=audio.paused;
  syncBgm();
 });
 const mediaBody=$('#media-body');
 for(const event of ['playing','pause','ended'])mediaBody.addEventListener(event,syncBgm,true);
 bgmEnabled=true;
 syncBgm();
}
render();
setupBgm();
// Load the next scenes in the background without delaying first render.
setTimeout(()=>meta.slice(1).forEach(m=>{const im=new Image();im.src=asset(m[0]+'.webp');}),600);
