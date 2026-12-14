'use strict';
const asset = name => 'assets/' + name;
const projects = [
 {
  id:'abyss', title:'临渊识界', en:'ABYSSAL INSIGHT', year:'2026', group:'VR', category:'VR / HMI / AI AGENT',
  subtitle:'深潜任务的智能辅助与 XR 交互', cover:'abyss-cover.jpg', video:'abyss.mp4', start:51, length:'01:58', accent:'#9da9ff',
  claim:'将遥远的深海，转化为可进入、可感知、可交互的任务空间。',
  paragraphs:['围绕未来深海科考与公众体验，设计一套融合虚拟驾驶、HMI、语音智能体和实体展具的沉浸式体验。观众从准备下潜进入深海世界，在观察、智能驾驶、协同及作业任务中感知深海生态与技术场景。','通过连续任务流程、深海生物发光视觉语言、数字化场景构建和交互信息反馈，把复杂科考情境转化为连贯的空间叙事。'],
  meta:[['体验形式','Unity VR / HMI / AI Agent'],['设计工作','空间叙事、交互流程、场景与展具'],['实现工具','Unity、Blender、OpenXR、Figma']],
  process:[
   ['世界构建','依据深海地形与生物特征展开视觉研究，结合 AI 三维生成、模型修整、材质设计和高斯泼溅场景制作。'],
   ['任务与交互','组织下潜、驾驶、环境探索、深海作业和上浮返回的任务链，探索手柄驾驶、观测、虚拟机械臂与智能体反馈。'],
   ['实体与虚拟融合','以实体展具提供入口与信息界面，将 VR 驾驶、HMI、视听内容和现场观展动线整合为一个可体验的系统。']
  ],
  gallery:[
   {src:'abyss-vehicle.jpg',label:'载人及无人潜水器 · 视觉与模型设计'},
   {src:'abyss-world.jpg',label:'深海环境效果图'},
   {src:'pdf-09.jpg',label:'场景概念与连续任务画面',fit:'contain'},
   {src:'pdf-10.jpg',label:'界面与智能体设计',fit:'contain'},
   {src:'abyss-installation.jpg',label:'实体交互展具效果图'},
   {src:'abyss-exhibit.jpg',label:'最终现场呈现'}
  ],
  result:'中国美术学院毕业创作；林风眠优秀毕业创作奖银奖。以真实现场展陈与交互演示呈现项目成果。'
 },
 {
  id:'bean', title:'种下一颗魔豆', en:'THE BEANSTALK', year:'2025', group:'MR', category:'MR / VISION PRO / SPATIAL STORYTELLING',
  subtitle:'让豆藤从虚拟世界中破土而出', cover:'bean-showcase-cover.jpg', video:'beanstalk.mp4', filmCover:'bean-cover.jpg', start:24, length:'00:58', accent:'#acdf54',
  highlight:{video:'bean-showcase.mp4',cover:'bean-showcase-cover.jpg',start:0,length:'00:07',label:'现场体验实拍'},
  claim:'一颗豆子掉出画框，在真实的房间里长成巨大的藤蔓。',
  paragraphs:['现实地面上的实体盆栽与 Story 中的虚拟盆栽形成空间对应。一颗豆子从画中掉落，进入盆栽，随后长成巨大的绿色藤蔓，延伸至真实环境。','以真实物体作为数字内容的空间锚点，通过画框、落种、破土、生长的连续变化，让观众感受从现实进入幻想、再回到现实的混合现实叙事。'],
  meta:[['体验形式','Apple Vision Pro · Story'],['设计工作','MR 体验策划、空间内容、现场呈现'],['核心媒介','实体盆栽与虚拟生长动画']],
  process:[
   ['真实空间的起点','在现实地面放置实体盆栽，并以画框在场景中建立叙事起点。'],
   ['跨越虚实边界','豆子从画作中落下，进入与实际位置相呼应的虚拟花盆。'],
   ['自然生长的高潮','巨大豆藤持续向上生长，叶片、蝴蝶与空间层次共同营造沉浸式体验。']
  ],
  gallery:[
   {src:'bean-stage-1.jpg',label:'故事起点 · 画框与盆栽'},
   {src:'bean-stage-2.jpg',label:'种子落下 · 空间衔接'},
   {src:'bean-stage-3.jpg',label:'藤蔓生长 · 虚实融合'},
   {src:'bean-stage-4.jpg',label:'进入幻想空间 · 生长高潮'}
  ],
  result:'作品上线 Story Vision Pro 平台；参与 MRtrix Fields·维度迷境空间体验活动及美国 WWDC 混合现实艺术展，获现场人气奖。'
 },
 {
  id:'garden', title:'疗愈后花园', en:'HEALING GARDEN', year:'2025', group:'AR', category:'AR / EMOTIONAL EXPERIENCE / IP DESIGN',
  subtitle:'面向年轻人的轻量情绪支持体验', cover:'garden-cover.jpg', video:'garden.mp4', start:31, length:'01:07', accent:'#c6aaff',
  claim:'把抽象的情绪变成可互动、可探索的微型世界。',
  paragraphs:['面向年轻用户的日常情绪支持需求，结合移动端情绪助手、九种植物情绪 IP 与 AR 轻互动关卡，把情绪表达和放松活动转化为具体的虚拟场景。','通过呼吸、情绪风筝、蝴蝶拍等互动主题，探索语音与手势在智能眼镜中的运用。原型以 Rokid AR 关卡展示基础场景调用和交互功能。'],
  meta:[['体验形式','Rokid AR / 移动端 App'],['设计工作','情绪 IP、关卡及交互流程'],['成果','国家级大创项目、AR 互动原型']],
  process:[
   ['问题与角色','基于年轻人日常情绪场景，整理痛点与需求，将不同情绪设计成具有故事背景的植物角色。'],
   ['关卡与视听体验','规划不同情绪主题的场景与轻量玩法，让用户通过呼吸、风筝和手势等互动参与体验。'],
   ['双端产品原型','设计手机端情绪表达、情绪陪伴和 AR 场景探索体验，呈现移动端与智能眼镜的产品协同。']
  ],
  gallery:[
   {src:'pdf-22.jpg',label:'九种情绪 IP 与卡牌设计',fit:'contain'},
   {src:'garden-scene.jpg',label:'关卡场景 · 情绪互动世界',fit:'contain'},
   {src:'garden-ar.jpg',label:'Rokid AR 使用效果'},
   {src:'pdf-24.jpg',label:'移动端 UI 与 AR 内容',fit:'contain'},
   {src:'garden-still-a.jpg',label:'情绪调色互动'},
   {src:'garden-still-b.jpg',label:'情绪风筝互动'}
  ],
  result:'获国家级大学生创新创业训练计划立项；完成 Rokid AR 情绪互动关卡基本原型。项目为非临床情绪支持设计探索。'
 },
 {
  id:'storybook', title:'知我境', en:'KNOW ME', year:'2025', group:'AR', category:'AI GENERATED STORIES / AR NARRATIVES',
  subtitle:'AI 生成叙事与沉浸式情绪体验', cover:'story-cover.jpg', video:'storybook.mp4', start:94, length:'02:08', accent:'#ffb6a0',
  claim:'把自己的心情写进故事，再走进故事里的空间。',
  paragraphs:['以 AR 环境中展开的故事书为媒介，用户表达个人情绪，AI 将输入转化为故事文本，并与虚拟场景建立联系。用户以空间探索与阅读的方式理解自身情绪，也可以阅读其他人的故事。','设计将“情绪表达—AI 故事生成—空间探索—阅读他人故事”串联为连续体验，利用角色引导、低多边形环境、场景变化及故事书界面构建个性化叙事。'],
  meta:[['体验形式','AI 生成故事 / Rokid AR'],['设计工作','空间叙事、故事与交互机制'],['调研','86 份问卷，77 份有效']],
  process:[
   ['情绪表达','由故事书与数字伙伴引导用户记录、表达当下的感受。'],
   ['AI 生成叙事','以用户输入生成故事内容，通过视觉语言和场景映射组织虚拟空间。'],
   ['故事空间与共鸣','用户探索与故事相关的场景，进一步阅读他人故事，构建具有情绪表达意义的 AR 体验。']
  ],
  gallery:[
   {src:'story-still-a.jpg',label:'场景叙事 · 虚拟世界'},
   {src:'story-still-b.jpg',label:'真实空间中的 AR 阅读'},
   {src:'pdf-30.jpg',label:'完整项目展板 · 中国设计智造大奖入选作品',fit:'contain'}
  ],
  result:'入选 2025 中国设计智造大奖创新孵化奖作品。'
 }
];

const archive = [
 {id:'abyss',src:'pdf-01.jpg',label:'项目主视觉 · 深潜任务智能辅助'},
 {id:'abyss',src:'pdf-03.jpg',label:'情境构建与用户'},
 {id:'abyss',src:'pdf-04.jpg',label:'深海生物数字化转译'},
 {id:'abyss',src:'pdf-06.jpg',label:'高斯泼溅与深海场景制作'},
 {id:'abyss',src:'pdf-07.jpg',label:'潜水器模型和材质设计'},
 {id:'abyss',src:'pdf-08.jpg',label:'连续任务流程'},
 {id:'abyss',src:'pdf-11.jpg',label:'界面、空间与交互'},
 {id:'abyss',src:'pdf-12.jpg',label:'交互体验设计'},
 {id:'abyss',src:'pdf-13.jpg',label:'展具设计和观展动线'},
 {id:'abyss',src:'pdf-14.jpg',label:'原型测试与效果展示'},
 {id:'abyss',src:'pdf-16.jpg',label:'最终效果与真实展览现场'},
 {id:'bean',src:'bean-stage-1.jpg',label:'画框与实体盆栽'},
 {id:'bean',src:'bean-stage-2.jpg',label:'种子落入虚拟花盆'},
 {id:'bean',src:'bean-stage-3.jpg',label:'藤蔓逐渐生长'},
 {id:'bean',src:'bean-stage-4.jpg',label:'巨型豆藤与空间叙事'},
 {id:'garden',src:'pdf-17.jpg',label:'疗愈后花园 · 主视觉'},
 {id:'garden',src:'pdf-18.jpg',label:'情绪需求调研'},
 {id:'garden',src:'pdf-19.jpg',label:'用户痛点与需求分析'},
 {id:'garden',src:'pdf-20.jpg',label:'竞品与机会分析'},
 {id:'garden',src:'pdf-21.jpg',label:'设计理念和角色定位'},
 {id:'garden',src:'pdf-22.jpg',label:'情绪 IP 与卡牌'},
 {id:'garden',src:'pdf-23.jpg',label:'关卡及场景设计'},
 {id:'garden',src:'pdf-24.jpg',label:'移动端与 AR 效果'},
 {id:'garden',src:'pdf-25.jpg',label:'玩法与技术实现'},
 {id:'storybook',src:'story-still-a.jpg',label:'生成故事的场景表达'},
 {id:'storybook',src:'story-still-b.jpg',label:'AR 场景中的个性化阅读'},
 {id:'storybook',src:'pdf-30.jpg',label:'知我境 · 设计智造大奖入选作品展板'}
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const heroVideo=$('#heroVideo'), hero=$('#hero'), carousel=$('#heroCarousel'), heroPoster=$('.hero-poster');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let active=0, rotating=!reduced, heroVisible=true, interval=null, inModal=false, pendingHero=null;

carousel.innerHTML=projects.map((p,i)=>`<button type="button" class="hero-tab ${i===0?'active':''}" role="tab" aria-selected="${i===0}" data-index="${i}"><img src="${asset(p.cover)}" alt="" loading="eager"><div><strong>${p.title}</strong><small>${p.group} / ${p.year}</small></div></button>`).join('');

function safePlay(video){const result=video.play();if(result)result.catch(()=>{});}
function setHero(index, manual=false){
 active=(index+projects.length)%projects.length;const p=projects[active];
 heroVideo.pause();heroVideo.classList.remove('ready');heroPoster.src=asset(p.cover);heroPoster.alt=p.title+'项目画面';
 heroVideo.poster=asset(p.cover);heroVideo.muted=true;heroVideo.src=asset(p.highlight?p.highlight.video:p.video);heroVideo.preload='metadata';heroVideo.load();pendingHero=p.id;
 heroVideo.onloadedmetadata=()=>{if(pendingHero!==p.id)return;heroVideo.currentTime=Math.min(p.highlight?p.highlight.start:p.start,Math.max(0,heroVideo.duration-1));if(heroVisible&&!inModal&&rotating)safePlay(heroVideo)};
 heroVideo.onseeked=()=>{if(pendingHero===p.id){heroVideo.classList.add('ready');if(heroVisible&&!inModal&&rotating)safePlay(heroVideo)}};
 heroVideo.onplaying=()=>heroVideo.classList.add('ready');
 $('#heroCategory').textContent=p.category;$('#heroTitle').textContent=p.title;$('#heroDescription').textContent=p.subtitle;$('#heroDetail').href='#'+p.id;
 $('#heroCount').textContent=String(active+1).padStart(2,'0')+' / 04';
 $$('.hero-tab').forEach((b,i)=>{b.classList.toggle('active',i===active);b.setAttribute('aria-selected',String(i===active))});
 const info=$('.hero-current');info.classList.remove('hero-changed');void info.offsetWidth;info.classList.add('hero-changed');
 if(manual) restartTimer();
}
function restartTimer(){clearInterval(interval);if(rotating&&heroVisible&&!inModal)interval=setInterval(()=>setHero(active+1),11000);}
function setRotate(value){rotating=value;$('#heroToggle').textContent=rotating?'暂停':'继续';$('#heroToggle').setAttribute('aria-label',rotating?'暂停精选作品轮播':'继续精选作品轮播');if(rotating&&heroVisible&&!inModal)safePlay(heroVideo);else heroVideo.pause();restartTimer()}
carousel.addEventListener('click',e=>{const tab=e.target.closest('.hero-tab');if(tab)setHero(Number(tab.dataset.index),true)});
carousel.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setHero(active+(e.key==='ArrowLeft'?-1:1),true);$('.hero-tab.active').focus()}});
$('#heroPrev').addEventListener('click',()=>setHero(active-1,true));$('#heroNext').addEventListener('click',()=>setHero(active+1,true));$('#heroToggle').addEventListener('click',()=>setRotate(!rotating));
setHero(0);restartTimer();if(reduced)setRotate(false);

function renderCards(){
 $('#projectGrid').innerHTML=projects.map((p,i)=>`<a href="#${p.id}" class="project-card reveal" data-group="${p.group}"><div class="card-image"><img src="${asset(p.cover)}" loading="lazy" alt="${p.title}项目演示画面"><span class="card-chip">${p.group} · ${p.en}</span><span class="card-open" aria-hidden="true">＋</span></div><div class="card-caption"><div><h3>${p.title}</h3><span class="card-sub">${p.subtitle}</span></div><span>${p.year}</span></div></a>`).join('');
}
function galleryHTML(p){return p.gallery.map((g,i)=>`<button type="button" class="gallery-tile" data-gallery="${p.id}" data-image-index="${i}" data-fit="${g.fit||'cover'}"><div class="image-wrap"><img loading="lazy" src="${asset(g.src)}" alt="${p.title} ${g.label}"><span class="zoom" aria-hidden="true">＋</span></div><small>${g.label}</small></button>`).join('')}
function getFilm(p,clip='main'){
 if(clip==='highlight'&&p.highlight)return p.highlight;
 return {video:p.video,cover:p.filmCover||p.cover,length:p.length,label:p.highlight?'完整原型演示':'作品演示'};
}
function filmHTML(p,clip='main'){
 const f=getFilm(p,clip);
 return `<div class="film reveal" data-film="${p.id}-${clip}"><video playsinline muted loop preload="none" poster="${asset(f.cover)}" data-src="${asset(f.video)}" aria-label="${p.title} · ${f.label}"></video><img class="film-poster" src="${asset(f.cover)}" loading="lazy" alt="${p.title} · ${f.label}"><div class="film-bottom"><div class="film-label">${f.label} <span>${f.length}</span></div><div class="film-actions"><button type="button" data-action="full" data-project="${p.id}" data-clip="${clip}">${clip==='highlight'?'查看现场片段':'观看完整影片'}</button><button type="button" data-action="pause" aria-label="暂停影片">暂停</button><button type="button" data-action="sound" aria-label="开启声音">开启声音</button></div></div></div>`;
}
function renderCases(){
 $('#caseStudies').innerHTML=projects.map(p=>`<section class="case" id="${p.id}" style="--project-accent:${p.accent}"><div class="case-header reveal"><div><p class="eyebrow">${p.en} / ${p.category}</p><h2>${p.title}</h2><h3>${p.subtitle}</h3></div><div class="case-meta">${p.meta.map(m=>`<div><span>${m[0]}</span><span>${m[1]}</span></div>`).join('')}</div></div>
 ${filmHTML(p,p.highlight?'highlight':'main')}
 <div class="case-story reveal"><p class="statement">${p.claim}</p><div class="description">${p.paragraphs.map(t=>`<p>${t}</p>`).join('')}</div></div>
 <div class="process-grid reveal">${p.process.map(a=>`<article><i class="small-line"></i><h4>${a[0]}</h4><p>${a[1]}</p></article>`).join('')}</div>
 ${p.highlight?`<div class="case-secondary-film"><div class="gallery-title reveal"><h3>完整 MR 原型演示</h3><span>交互流程与空间动画</span></div>${filmHTML(p,'main')}</div>`:''}
 <div class="gallery-title reveal"><h3>${p.id==='bean'?'体验流程 · 真实作品画面':'效果图与设计过程'}</h3><span>点击查看大图</span></div>
 <div class="gallery-grid ${p.id==='bean'?'gallery-wide':''} reveal">${galleryHTML(p)}</div>
 <div class="result reveal"><p class="eyebrow">PROJECT OUTCOME</p><p>${p.result}</p></div></section>`).join('');
}
renderCards();renderCases();

const revealObserver='IntersectionObserver'in window?new IntersectionObserver((entries,observer)=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}}},{threshold:.08,rootMargin:'0px 0px 30px 0px'}):null;
function observeReveals(){for(const el of $$('.reveal:not(.revealed)')){if(revealObserver&&!reduced)revealObserver.observe(el);else el.classList.add('revealed')}}
observeReveals();
$('#workFilters').addEventListener('click',e=>{const b=e.target.closest('button[data-filter]');if(!b)return;$$('#workFilters button').forEach(x=>x.classList.toggle('active',x===b));const filter=b.dataset.filter;$$('.project-card').forEach(c=>{c.hidden=filter!=='all'&&c.dataset.group!==filter;if(!c.hidden)c.classList.add('revealed')})});

const filmVisibility=new Map();
function loadFilm(video){if(!video.getAttribute('src')){video.src=video.dataset.src;video.load()}}
const filmObserver='IntersectionObserver'in window?new IntersectionObserver(entries=>{for(const e of entries){const film=e.target,v=film.querySelector('video');filmVisibility.set(film,e.isIntersecting&&e.intersectionRatio>=.25);if(e.isIntersecting&&e.intersectionRatio>=.25){loadFilm(v);if(!reduced&&!inModal&&v.dataset.manualPause!=='true')safePlay(v)}else v.pause()}},{threshold:[0,.25,.5]}):null;
for(const film of $$('.film')){
 const v=film.querySelector('video');v.muted=true;
 v.addEventListener('loadeddata',()=>film.classList.add('video-ready'));
 v.addEventListener('playing',()=>{film.classList.add('video-ready');const b=film.querySelector('[data-action=pause]');b.textContent='暂停';b.setAttribute('aria-label','暂停影片')});
 v.addEventListener('pause',()=>{const b=film.querySelector('[data-action=pause]');b.textContent='播放';b.setAttribute('aria-label','播放影片')});
 if(filmObserver)filmObserver.observe(film);else{loadFilm(v);if(!reduced)safePlay(v)}
 film.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;const action=b.dataset.action;if(action==='full'){openVideo(projects.find(p=>p.id===b.dataset.project),b.dataset.clip||'main');return}if(action==='pause'){loadFilm(v);if(v.paused){v.dataset.manualPause='false';safePlay(v)}else{v.dataset.manualPause='true';v.pause()}}else if(action==='sound'){loadFilm(v);v.muted=!v.muted;b.textContent=v.muted?'开启声音':'静音';b.setAttribute('aria-label',v.muted?'开启声音':'静音');if(!v.muted){for(const other of $$('.film video'))if(other!==v){other.muted=true;const sound=other.closest('.film').querySelector('[data-action=sound]');sound.textContent='开启声音'}safePlay(v)}}});
}
const heroObserver='IntersectionObserver'in window?new IntersectionObserver(entries=>{heroVisible=entries[0].intersectionRatio>.2;if(heroVisible&&rotating&&!inModal)safePlay(heroVideo);else heroVideo.pause();restartTimer()},{threshold:[0,.2,.5]}):null;if(heroObserver)heroObserver.observe(hero);
let archiveVisible=[...archive];const strip=$('#archiveStrip');
function renderArchive(filter='all'){archiveVisible=archive.filter(a=>filter==='all'||a.id===filter);strip.innerHTML=archiveVisible.map((a,i)=>`<button type="button" class="archive-tile" data-archive-index="${i}"><div class="image-wrap"><img src="${asset(a.src)}" loading="lazy" alt="${a.label}"></div><div class="card-caption"><b>${a.label}</b><span>${projects.find(p=>p.id===a.id).title}</span></div></button>`).join('');strip.scrollLeft=0}
renderArchive();$('#archiveFilters').addEventListener('click',e=>{const b=e.target.closest('button[data-collection]');if(!b)return;$$('#archiveFilters button').forEach(x=>x.classList.toggle('active',x===b));renderArchive(b.dataset.collection)});
$('#archivePrev').addEventListener('click',()=>strip.scrollBy({left:-strip.clientWidth*.85,behavior:'smooth'}));$('#archiveNext').addEventListener('click',()=>strip.scrollBy({left:strip.clientWidth*.85,behavior:'smooth'}));
let dragStart=null,dragScroll=0,dragged=false;
strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dragStart=e.clientX;dragScroll=strip.scrollLeft;dragged=false;strip.classList.add('dragging')});
window.addEventListener('pointermove',e=>{if(dragStart===null)return;const dx=e.clientX-dragStart;if(Math.abs(dx)>6)dragged=true;if(dragged){strip.scrollLeft=dragScroll-dx;e.preventDefault()}},{passive:false});
window.addEventListener('pointerup',()=>{dragStart=null;strip.classList.remove('dragging');setTimeout(()=>{dragged=false},70)});
strip.addEventListener('dragstart',e=>e.preventDefault());

const dialog=$('#lightbox'), lightContent=$('#lightboxContent');let lightImages=[],lightIndex=0,lightTitle='',modalType='';
function modalOpened(){inModal=true;heroVideo.pause();clearInterval(interval);$$('.film video').forEach(v=>v.pause());document.body.style.overflow='hidden';if(!dialog.open)dialog.showModal()}
function showImage(){const g=lightImages[lightIndex];if(!g)return;$('#lightboxType').textContent='PROJECT IMAGERY';$('#lightboxTitle').textContent=lightTitle;lightContent.innerHTML='';const img=document.createElement('img');img.src=asset(g.src);img.alt=g.label;lightContent.appendChild(img);$('#lightboxCaption').textContent=`${g.label} · ${lightIndex+1} / ${lightImages.length}`;$('#lightboxPrev').hidden=lightImages.length<2;$('#lightboxNext').hidden=lightImages.length<2;}
function openImages(images,index,title){lightImages=images;lightIndex=index;lightTitle=title;modalType='image';showImage();modalOpened()}
function openVideo(p,clip='main'){if(!p)return;const f=getFilm(p,clip);modalType='video';$('#lightboxType').textContent='PROJECT FILM';$('#lightboxTitle').textContent=p.title+' · '+p.en;$('#lightboxCaption').textContent=f.label+' · '+f.length;$('#lightboxPrev').hidden=true;$('#lightboxNext').hidden=true;lightContent.innerHTML='';const v=document.createElement('video');v.src=asset(f.video);v.poster=asset(f.cover);v.controls=true;v.playsInline=true;v.preload='auto';v.autoplay=true;lightContent.appendChild(v);modalOpened();safePlay(v)}
function shiftImage(delta){if(modalType!=='image'||!lightImages.length)return;lightIndex=(lightIndex+delta+lightImages.length)%lightImages.length;showImage()}
$('#lightboxPrev').addEventListener('click',()=>shiftImage(-1));$('#lightboxNext').addEventListener('click',()=>shiftImage(1));$('#closeLightbox').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{const v=lightContent.querySelector('video');if(v)v.pause();lightContent.innerHTML='';inModal=false;document.body.style.overflow='';if(heroVisible&&rotating)safePlay(heroVideo);restartTimer();for(const [film,visible] of filmVisibility){const v=film.querySelector('video');if(visible&&!reduced&&v.dataset.manualPause!=='true')safePlay(v)}});
document.addEventListener('keydown',e=>{if(dialog.open&&modalType==='image'){if(e.key==='ArrowLeft'){e.preventDefault();shiftImage(-1)}if(e.key==='ArrowRight'){e.preventDefault();shiftImage(1)}}});
document.addEventListener('click',e=>{const g=e.target.closest('[data-gallery]');if(g){const p=projects.find(p=>p.id===g.dataset.gallery);openImages(p.gallery,Number(g.dataset.imageIndex),p.title);return}const a=e.target.closest('[data-archive-index]');if(a&&!dragged){openImages(archiveVisible,Number(a.dataset.archiveIndex),'空间图谱')}});
let scrollTick=false;
function renderScroll(){scrollTick=false;const y=window.scrollY,max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);$('.read-progress i').style.width=(100*y/max)+'%';$('.header').classList.toggle('scrolled',y>45);if(!reduced&&y<hero.offsetHeight){const shift=Math.min(160,y*.22);heroPoster.style.transform='translateY('+shift+'px) scale(1.035)';heroVideo.style.transform='translateY('+shift+'px) scale(1.035)'}}
window.addEventListener('scroll',()=>{if(!scrollTick){scrollTick=true;requestAnimationFrame(renderScroll)}},{passive:true});renderScroll();
document.addEventListener('visibilitychange',()=>{if(document.hidden){heroVideo.pause();clearInterval(interval);$$('.film video').forEach(v=>v.pause())}else if(!inModal){if(heroVisible&&rotating)safePlay(heroVideo);restartTimer();for(const [film,visible] of filmVisibility){const v=film.querySelector('video');if(visible&&!reduced&&v.dataset.manualPause!=='true')safePlay(v)}}});
