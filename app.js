{
const C=window.CONTENT,T=window.TEXTS,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],R=document.documentElement;
gsap.registerPlugin(ScrollTrigger,SplitText,DrawSVGPlugin);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,langs=['en','fr','ar'];let L=langs.indexOf(R.lang),live=false,people=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),t=k=>T[k][L],v=a=>esc(a[L]),x=k=>esc(t(k)),save=(k,z)=>{try{localStorage.setItem(k,z)}catch{}},rtl=()=>L===2,phone=()=>innerWidth<801;
const pic=f=>`<img src="img/${f}.webp" alt="" loading="lazy">`,logo=(f,alt)=>`<img src="img/${f}.svg" alt="${alt}" width="210" height="60">`;
const words=(e=document)=>{$$('[data-i]',e).forEach(n=>n.textContent=t(n.dataset.i));$$('[data-a]',e).forEach(n=>n.setAttribute('aria-label',t(n.dataset.a)));$$('[data-alt]',e).forEach(n=>n.alt=t(n.dataset.alt))};

/* smooth scrolling */
const lenis=calm?null:new Lenis({lerp:.11,anchors:false});
if(lenis){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(z=>lenis.raf(z*1000));gsap.ticker.lagSmoothing(0)}
const top=(y,soft)=>{if(lenis){lenis.resize();lenis.scrollTo(y,{immediate:!soft,force:true})}else scrollTo(0,y)};

/* content in the chosen language */
const views=['home','program','speakers','partners','team','register'];let cur='home';
const ICON=['<path d="M6 34V14h22v20M6 20h22M12 27h6M34 34V8M30 12l4-4 4 4"/>','<path d="M6 8h32v20H22l-9 8v-8H6Z"/><path d="M14 18h.1M22 18h.1M30 18h.1"/>','<path d="M13 6h18v10a9 9 0 0 1-18 0ZM13 9H6c0 8 3 10 8 11M31 9h7c0 8-3 10-8 11M22 25v8M14 38h16"/>'];
function render(){
words();const set=(s,h)=>$$(s).forEach(e=>e.innerHTML=h);
set('#nav',views.slice(0,5).map(n=>`<a href="#/${n==='home'?'':n}">${x('nav.'+n)}</a>`).join('')+`<a class="btn" href="#/register"><span>${x('cta')}</span></a>`);
set('#say',t('say').split(' ').map(w=>`<span class="wd">${esc(w)}</span>`).join(' '));
const date=new Intl.DateTimeFormat({ar:'ar-DZ-u-nu-latn',fr:'fr-DZ',en:'en-GB'}[R.lang],{dateStyle:'full',timeZone:'Africa/Algiers'}).format(new Date(C.opening));
set('#info',`<p class="when">${x('when')}</p><p class="date">${esc(date)}${C.dateConfirmed?'':`<small>${x('tbc')}</small>`}</p><div class="clock" id="clock" role="timer">${[['d','cd.d'],['h','cd.h'],['m','cd.m'],['s','cd.s']].map(([k,n])=>`<div><b data-c="${k}"><span>00</span></b><span>${x(n)}</span></div>`).join('')}</div><dl class="facts"><div><dt>${x('where')}</dt><dd>${v(C.place)}</dd></div><div><dt>${x('size')}</dt><dd>${x('sizev')}</dd></div><div><dt>${x('reg')}</dt><dd id="pc">${people??'–'}</dd></div></dl>`);
const tint=['var(--yellow)','var(--violet)','var(--orange)','var(--purple)','var(--yellow)'];
set('#tracks',[1,2,3,4,5].map(i=>`<li style="--i:${i-1};--c:${tint[i-1]}"><img src="img/track-${i}.webp" alt=""><div><h3>${x('t'+i)}</h3><p>${x('t'+i+'p')}</p></div></li>`).join(''));
set('#stages',[1,2,3].map(i=>`<li><span class="ic"><svg viewBox="0 0 44 44" aria-hidden="true">${ICON[i-1]}</svg></span><span class="n">${x('w'+i)}</span><h3>${x('s'+i)}</h3><p>${x('s'+i+'p')}</p></li>`).join(''));
const face=p=>`<div class="ph">${pic(p.photo)}</div>`,sp=C.speakers.map(p=>`<li>${face(p)}<h3>${v(p.name)}</h3><p>${v(p.role)}</p><p class="talk">${v(p.talk)}</p></li>`).join('');set('#sp1',sp);set('#sp2',sp);
set('#guests',C.guests.map(p=>`<li>${face(p)}<div><h3>${v(p.name)}</h3><p>${v(p.role)}</p></div><p class="part">${v(p.part)}</p></li>`).join(''));
set('#winners',C.winners.map((w,i)=>`<li>${face(w)}<div class="step"><b>${x('p'+(i+1))}</b><h3>${v(w.team)}</h3><p>${v(w.project)}</p></div></li>`).join(''));
set('.gold',C.gold.map(g=>`<li><div class="t">${logo(g.logo,'')}</div><div class="d"><h3>${v(g.name)}</h3><p>${v(g.gives)}</p></div></li>`).join(''));
const tile=(a,k)=>a.map((f,i)=>`<li>${logo(f,x(k)+' '+(i+1))}</li>`).join('');set('#silver',tile(C.silver,'pt.silver'));set('#partners',tile(C.partners,'pt.part'));
const all=[...C.gold.map(g=>g.logo),...C.silver,...C.partners],row=(a,first)=>{const one=(h)=>a.concat(a).map((f,i)=>`<span${h||i>=a.length?' aria-hidden="true"':''}>${logo(f,h||i>=a.length?'':f.replace('-',' '))}</span>`).join('');return `<div class="row"${first?'':' aria-hidden="true"'}>${one(!first)}${one(true)}</div>`};set('#marq',row(all,true)+row([...all].reverse(),false));
set('#clubs',C.clubs.map(c=>`<li><div class="t">${logo(c.logo,'')}</div><h3>${v(c.name)}</h3><p>${v(c.part)}</p></li>`).join(''));
set('#team',C.team.map(p=>`<li>${face(p)}<h3>${v(p.name)}</h3><p>${v(p.role)}</p></li>`).join(''));
set('#days',[['w1',['bp','mv']],['w2',['s2']],['s3',['k4v','jq','jr']]].map(([d,l])=>`<section class="day"><h2>${x(d)}</h2><ul>${l.map(k=>`<li><h3>${x(k)}</h3><p>${x(k==='s2'?'s2p':k==='k4v'?'hero':k+'s')}</p></li>`).join('')}</ul></section>`).join(''));
if($('#tr')){set('#tro',tint.map((c,i)=>`<li role="option" id="o${i}" data-v="t${i+1}" style="--c:${c}"><i class="dot"></i>${x('t'+(i+1))}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></li>`).join(''));pick($('#tr').value);number()}
mark();clock(true)}
const mark=()=>{$$('#nav a').forEach(a=>(a.getAttribute('href').slice(2)||'home')===cur?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));$$('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===R.lang));$('#theme').setAttribute('aria-label',t(R.dataset.theme==='dark'?'light':'dark'));document.title=(cur==='home'?'':(cur==='register'?t('cta'):t('nav.'+cur))+' | ')+t('full')};
function clock(now){const el=$('#clock');if(!$('[data-c=d]'))return;const s=Math.max(0,Math.floor((new Date(C.opening)-Date.now())/1000));if(!s){el.innerHTML=`<div>${x('go')}</div>`;return}
for(const [k,n] of [['d',Math.floor(s/86400)],['h',Math.floor(s/3600)%24],['m',Math.floor(s/60)%60],['s',s%60]]){const e=$(`[data-c=${k}] span`),z=String(n).padStart(2,'0');if(e.textContent!==z){e.textContent=z;if(!now&&!calm)gsap.fromTo(e,{yPercent:70,opacity:0},{yPercent:0,opacity:1,duration:.5,ease:'expo.out'})}}}
setInterval(()=>{if(!document.hidden)clock()},1000);

/* circuit board behind the hero */
const board=Board($('#board')),art=$('#art'),bulb=$('#bulb'),hero=$('#hero');let still=0,heroSeen=true,booting=R.classList.contains('boot');
const seat=()=>{let x=art.offsetWidth/2,y=art.offsetHeight/2+Math.min(art.offsetWidth,art.offsetHeight)*.12;for(let e=art;e&&e!==hero;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return{x,y}};
const fit=()=>{if(cur!=='home'||booting)return;const s=seat();board.resize(s.x,s.y)};
new IntersectionObserver(e=>heroSeen=e.at(-1).isIntersecting).observe(hero);
if(!calm)gsap.ticker.add((z,ms)=>{if(heroSeen&&cur==='home'&&!document.hidden&&performance.now()>still)board.tick(Math.min(ms,50)/1000)});
if(matchMedia('(hover:hover)').matches&&!calm){const tilt=$('#lamp div');const rx=gsap.quickTo(tilt,'rotationY',{duration:1,ease:'power3'}),ry=gsap.quickTo(tilt,'rotationX',{duration:1,ease:'power3'}),px=gsap.quickTo(tilt,'x',{duration:1.2,ease:'power3'});gsap.set(tilt,{transformPerspective:900});hero.addEventListener('pointerleave',()=>{rx(0);ry(0);px(0)});
hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect(),y=e.clientY-b.top;hero.style.setProperty('--mx',e.clientX+'px');hero.style.setProperty('--my',y+'px');const n=e.clientX/innerWidth-.5;rx(n*22);ry((e.clientY/innerHeight-.5)*-16);px(n*26)});
document.addEventListener('pointermove',e=>{const b=e.target.closest?.('.btn');if(b){const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.16,y:(e.clientY-r.top-r.height/2)*.22,duration:.5,ease:'power3.out'})}});document.addEventListener('pointerout',e=>{const b=e.target.closest?.('.btn');if(b&&!b.contains(e.relatedTarget))gsap.to(b,{x:0,y:0,duration:.9,ease:'elastic.out(1,.4)'})})}

/* scroll motion for the page on screen; rebuilt when the page or language changes */
let scene=null,cable=null;
/* the bulb leaves its chip while scrolling, shrinks and settles in the corner, where it leads back to the top */
const lamp=$('#lamp'),dock=$('#dock');let flown=false;
const lampOff=()=>{lamp.hidden=dock.hidden=true;R.classList.remove('lamp-on')};
dock.onclick=()=>{top(0,true);$('#main').focus({preventScroll:true})};
function lampOn(){
lamp.hidden=dock.hidden=false;R.classList.add('lamp-on');flown=false;
let x=0,y=0;for(let e=art;e;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}const w=art.offsetWidth,h=art.offsetHeight,d=dock.offsetWidth;
Object.assign(lamp.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
const dx=dock.offsetLeft+d/2-x-w/2,dy=dock.offsetTop+d/2-y-h/2-d*.06,k=d*1.22/Math.min(w,h),lean=dx<0?-1:1;
gsap.set(lamp,{x:0,y:0,scale:1,rotation:0});gsap.set(dock,{autoAlpha:0,scale:.4});
gsap.timeline({defaults:{duration:1,ease:'none'},scrollTrigger:{trigger:hero,start:'top top',end:()=>'+='+innerHeight*.85,scrub:.8,onUpdate(s){const f=s.progress>.03;if(f&&!flown&&heroSeen)board.burst(false);flown=f}}})
.to(lamp,{x:dx,ease:'sine.inOut'},0).to(lamp,{y:-innerHeight*.07,duration:.3,ease:'sine.out'},0).to(lamp,{y:dy,duration:.7,ease:'sine.inOut'},.3).to(lamp,{scale:k,ease:phone()?'power2.out':'power2.inOut'},0)
.to(lamp,{rotation:16*lean,duration:.5,ease:'sine.inOut'},0).to(lamp,{rotation:0,duration:.5,ease:'sine.inOut'},.5)
.to(dock,{autoAlpha:1,scale:1,duration:.22,ease:'back.out(1.8)'},.78);
gsap.to($('img',lamp),{y:-14,duration:2.2,ease:'sine.inOut',yoyo:true,repeat:-1})}
function motion(){
scene?.revert();cable=null;lampOff();if(calm){$$('.route li').forEach(e=>e.classList.add('hit'));drawRoute();return}
const view=$(`[data-view=${cur}]`),one=(el,from,to={})=>gsap.from(el,{...from,duration:1.1,ease:'expo.out',...to,scrollTrigger:{trigger:to.trigger||el,start:'top 86%',once:true}});
scene=gsap.context(()=>{
$$('h2,.head h1',view).forEach(h=>{const sp=new SplitText(h,{type:'words',wordsClass:'w',aria:'none'});one(sp.words,{yPercent:70,opacity:0,rotation:rtl()?0:3},{trigger:h,stagger:.055});gsap.fromTo(h,{'--r':0},{'--r':1,duration:1.1,delay:.3,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 86%',once:true}})});
$$('.ph',view).forEach((p,i)=>{if(p.closest('.podium'))return;const col=i%4;one(p,{'--z':0,clipPath:'polygon(0% 100%,100% 100%,100% 100%,84% 100%,0% 100%)'},{delay:col*.09,duration:1.3,clearProps:'clipPath'});one($('img',p),{scale:1.35},{trigger:p,delay:col*.09,duration:1.6,clearProps:'transform'})});
$$('.tiles li,.clubs li,.day,.guests li',view).forEach((e,i)=>one(e,{y:50,opacity:0},{delay:i%4*.07}));
$$('.ring,.chev',view).forEach(e=>gsap.fromTo(e,{yPercent:-14},{yPercent:18,ease:'none',scrollTrigger:{trigger:e.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
$$('.glass',view).forEach(e=>gsap.to(e,{y:-18,duration:2.4,ease:'sine.inOut',yoyo:true,repeat:-1}));
if(cur!=='home')return;
lampOn();
gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'bottom 15%',scrub:.6}}).fromTo('.txt',{y:0,opacity:1},{y:90,opacity:0,ease:'power1.in'},0);
gsap.fromTo('#say .wd',{opacity:.14},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'#say',start:'top 78%',end:'bottom 48%',scrub:.4}});
one('.pin',{y:120,opacity:0},{duration:1.4});one($$('#info>*'),{y:46,opacity:0},{trigger:'#info',stagger:.1});
$$('.stack li').forEach((c,i,a)=>{gsap.fromTo($('img',c),{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:true}});if(i<a.length-1)gsap.to(c,{scale:.9+i*.018,ease:'none',scrollTrigger:{trigger:a[i+1],start:'top bottom',end:'top 110px',scrub:true}})});
$$('.podium li').forEach((e,i)=>one(e,{yPercent:[70,50,40][i],opacity:0},{trigger:'.podium',delay:[.45,.2,0][i],duration:1.5}));
one('.plaques li',{y:60,opacity:0},{trigger:$('.plaques',view),stagger:.12});
drawRoute();
const path=$('.p1'),spark=$('.spark'),box=$('#route'),items=$$('.route li');gsap.fromTo(path,{drawSVG:'0%'},{drawSVG:'100%',ease:'none',scrollTrigger:{trigger:box,start:'top 62%',end:'bottom 62%',scrub:.5},onUpdate(){if(!cable)return;const p=path.getPointAtLength(cable.len*this.progress());spark.setAttribute('transform',`translate(${p.x} ${p.y})`);items.forEach((e,i)=>e.classList.toggle('hit',p.y>=cable.y[i]-30))}});
$$('.route li').forEach(e=>one([$('.n',e),$('h3',e),$('p',e)],{y:40,opacity:0},{trigger:e,stagger:.08}));
},view);
ScrollTrigger.refresh()}
/* the agenda trace runs through the three chips with 45 degree bends */
function drawRoute(){const box=$('#route');if(!box.offsetParent)return;const b=box.getBoundingClientRect(),pt=$$('.ic',box).map(e=>{const r=e.getBoundingClientRect();return{x:r.left-b.left+r.width/2,y:r.top-b.top+r.height/2}});let px=pt[0].x,py=phone()?-20:-50,d=`M${px} ${py}`;
for(const p of pt){const dx=p.x-px,a=Math.abs(dx),bend=p.y-py-56>a?p.y-56-a:py+10;d+=`L${px} ${bend}L${p.x} ${Math.max(bend+Math.min(a,p.y-56-bend),bend)}L${p.x} ${p.y}`;px=p.x;py=p.y}
$('.p0').setAttribute('d',d);$('.p1').setAttribute('d',d);cable={len:$('.p1').getTotalLength(),y:pt.map(p=>p.y)}}
let rw=innerWidth,rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth===rw)return;rw=innerWidth;fit();motion()},180)});

/* header */
const hd=$('#hd'),burger=$('#burger');let last=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('solid',y>60);if(Math.abs(y-last)>8){hd.classList.toggle('up',y>last&&y>400&&!hd.classList.contains('open')&&!hd.contains(document.activeElement));last=y}},{passive:true});hd.addEventListener('focusin',()=>hd.classList.remove('up'));
const menu=o=>{if(o===hd.classList.contains('open'))return;const b=burger.getBoundingClientRect();hd.style.setProperty('--bx',b.left+b.width/2+'px');hd.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);o?lenis?.stop():lenis?.start();if(o&&!calm)gsap.fromTo('#nav a',{y:44,opacity:0},{y:0,opacity:1,duration:.8,stagger:.06,delay:.12,ease:'expo.out',clearProps:'all'})};
burger.onclick=()=>menu(!hd.classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('open')){menu(false);burger.focus()}});matchMedia('(max-width:1180px)').addEventListener('change',()=>menu(false));

/* page change: purple, yellow and base angles sweep across */
let busy=false;const want=()=>{const z=location.hash.replace(/^#\/?/,'');return views.includes(z)?z:'home'};
const show=z=>{cur=z;$$('[data-view]').forEach(e=>e.hidden=e.dataset.view!==z);mark()};
const turn=f=>{busy=true;const s=$('#sweep'),i=$$('i',s),k=rtl()?-1:1,end=()=>{busy=false;if(want()!==cur)route()};if(calm){f();motion();return end()}
gsap.set(i,{scaleX:k,xPercent:-100*k});gsap.set(s,{visibility:'visible'});
gsap.timeline({onComplete(){gsap.set(s,{visibility:'hidden'});end()}}).to(i,{xPercent:0,duration:.75,stagger:.09,ease:'power3.inOut'}).add(()=>{menu(false);f();fit();motion()}).to(i,{xPercent:100*k,duration:.8,stagger:{each:.07,from:'end'},ease:'power3.inOut'},'+=.08')};
const route=()=>{if(location.hash==='#main'||busy)return;if(want()===cur)return menu(false);turn(()=>{show(want());top(0);hd.classList.remove('up','solid');$('#main').focus({preventScroll:true})})};
addEventListener('hashchange',route);document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(a&&(a.getAttribute('href').slice(2)||'home')===cur){menu(false);top(0,true)}});
$('#lang').onclick=e=>{const l=e.target.closest('button')?.dataset.l;if(!l||l===R.lang||busy)return;save('iew-lang',l);turn(()=>{scene?.revert();scene=null;R.lang=l;R.dir=l==='ar'?'rtl':'ltr';L=langs.indexOf(l);render();top(0)})};
/* light and dark: the light opens from the button and goes back into it; in the dark the bulb flickers on and feeds the board */
const glow=dark=>{const g=$$(`[data-view=${cur}] :is(#bulb,.glass)${cur==='home'?',#lamp img':''}`);gsap.killTweensOf(g,'filter');const q=gsap.timeline({onComplete(){gsap.set(g,{clearProps:'filter'})}});
if(dark){q.set(g,{filter:'brightness(.12)'});[[1.5,.05],[.2,.07],[1.1,.05],[.3,.11],[1.9,.12]].forEach(([n,d],i)=>q.to(g,{filter:`brightness(${n})`,duration:d,ease:'none'},i?'>':.42));q.to(g,{filter:'brightness(1)',duration:.9,ease:'power2.out'})}
else q.fromTo(g,{filter:'brightness(2.2)'},{filter:'brightness(1)',duration:.9,ease:'power2.out'},.1);
if(cur==='home'&&heroSeen&&!booting)q.add(()=>board.burst(!dark),dark?.82:.95)};
let flip=null;const paintTheme=n=>{R.dataset.theme=n;mark();$('[name=theme-color]').content=n==='dark'?'#080414':'#ffffff';if(cur==='home'&&!booting)board.finish()};
$('#theme').onclick=async e=>{const dark=R.dataset.theme!=='dark',n=dark?'dark':'light';save('iew3-theme',n);if(calm)return paintTheme(n);
R.classList.add('flip');if(!document.startViewTransition){R.classList.add('fade');paintTheme(n);glow(dark);clearTimeout(flip);flip=setTimeout(()=>R.classList.remove('fade','flip'),700);return}
const b=e.currentTarget.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+30,h=$('#halo');h.style.left=x+'px';h.style.top=y+'px';R.classList.toggle('todark',dark);
const vt=flip=document.startViewTransition(()=>paintTheme(n));vt.finished.finally(()=>{if(flip===vt)R.classList.remove('flip','todark')});
try{await vt.ready}catch{return}still=performance.now()+(dark?780:950);glow(dark);
const o={duration:dark?850:1000,easing:dark?'cubic-bezier(.6,0,.2,1)':'cubic-bezier(.5,0,.15,1)',fill:'both'},c=[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`],k=['scale(0)',`scale(${r/225})`];if(dark){c.reverse();k.reverse()}
const run=[R.animate({clipPath:c},{...o,pseudoElement:`::view-transition-${dark?'old':'new'}(root)`}),R.animate({transform:k},{...o,pseudoElement:'::view-transition-new(halo)'})];vt.finished.finally(()=>run.forEach(a=>a.cancel()))};
/* the other mode's pictures are ready before the first switch */
addEventListener('load',()=>setTimeout(()=>['bulb','pin','chat','ask'].forEach(f=>{new Image().src=`img/glass-${f}${R.dataset.theme==='dark'?'-light':''}.webp`}),1500));

/* track list: a listbox in the page's own style, with full keyboard use */
const tr=$('#tr'),list=$('#tro');let on=-1,typed='',tt;
function pick(z){const o=$$('li',list).find(e=>e.dataset.v===z);tr.value=z;$('#trv').textContent=o?o.textContent:t('pick');tr.classList.toggle('has',!!o);tr.style.setProperty('--c',o?o.style.getPropertyValue('--c'):'');$$('li',list).forEach(e=>e.setAttribute('aria-selected',e===o))}
const at=i=>{const o=$$('li',list);on=Math.max(0,Math.min(o.length-1,i));o.forEach((e,k)=>e.classList.toggle('on',k===on));tr.setAttribute('aria-activedescendant',o[on].id)},
drop=o=>{if(o===(tr.getAttribute('aria-expanded')==='true'))return;tr.setAttribute('aria-expanded',o);if(!o)return tr.removeAttribute('aria-activedescendant');at(Math.max(0,$$('li',list).findIndex(e=>e.dataset.v===tr.value)));const over=list.getBoundingClientRect().top+list.offsetHeight+20-innerHeight;if(over>0)top(scrollY+over,true)},
choose=()=>{pick($$('li',list)[on].dataset.v);drop(false);if(tr.getAttribute('aria-invalid')==='true')check(tr)};
tr.onclick=()=>drop(tr.getAttribute('aria-expanded')!=='true');tr.onblur=()=>drop(false);
list.onpointerdown=e=>e.preventDefault();list.onmousedown=e=>e.preventDefault();list.onclick=e=>{const o=e.target.closest('li');if(o){at($$('li',list).indexOf(o));choose()}};list.onpointermove=e=>{const o=e.target.closest('li');if(o)at($$('li',list).indexOf(o))};
tr.onkeydown=e=>{const open=tr.getAttribute('aria-expanded')==='true',k=e.key;if(k==='Tab'){if(open)choose();return}if(k==='Escape')return drop(false);
if(['ArrowDown','ArrowUp','Home','End','Enter',' '].includes(k)){e.preventDefault();if(!open)return drop(true);if(k==='Enter'||k===' ')return choose();at(k==='Home'?0:k==='End'?9:on+(k==='ArrowDown'?1:-1))}
else if(k.length===1&&!e.ctrlKey&&!e.metaKey){clearTimeout(tt);typed+=k.toLowerCase();tt=setTimeout(()=>typed='',700);const i=$$('li',list).findIndex(o=>o.textContent.trim().toLowerCase().startsWith(typed));if(i>=0){drop(true);at(i)}}};

/* registration */
const mems=$('#mems'),form=$('#form');let uid=0;
function number(){const m=$$('.mem',mems);m.forEach((e,i)=>{$('.n',e).textContent=i+1;const b=$('button',e);b.style.visibility=m.length>3?'':'hidden';b.setAttribute('aria-label',t('rm')+' '+(i+1))});$('#add').hidden=m.length>4}
const add=()=>{const i=++uid,d=document.createElement('div');d.className='mem';d.innerHTML=`<span class="n"></span><label for="n${i}"><span data-i="fn"></span><input id="n${i}" required autocomplete="off"><span class="err"></span></label><label for="e${i}"><span data-i="em"></span><input id="e${i}" type="email" dir="ltr" required autocomplete="off"><span class="err"></span></label><button type="button" class="icon"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;$('button',d).onclick=()=>{d.remove();number();$('#add').focus()};mems.append(d);words(d);number();return d};
add();add();add();$('#add').onclick=()=>$('input',add()).focus();
const flag=(i,m)=>{const er=$('.err',i.parentNode);if(m)er.dataset.i=m;else delete er.dataset.i;er.textContent=m?t(m):'';er.id=i.id+'x';i.setAttribute('aria-invalid',!!m);i.setAttribute('aria-describedby',er.id);return !m},check=i=>flag(i,!i.value.trim()?'e1':i.type==='email'&&!i.validity.valid?'e2':'');
form.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')check(e.target)});
form.onsubmit=async e=>{e.preventDefault();const fe=$('#ferr'),say=k=>{fe.dataset.i=k;fe.textContent=t(k)};fe.textContent='';delete fe.dataset.i;const bad=$$('input,#tr',form).filter(i=>!check(i));if(bad.length)return bad[0].focus();if(!live)return say('rg.pv');
const mail=$$('input[type=email]',form);let q,o={};$('#send').disabled=true;try{q=await fetch('/api/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({team:$('#tn').value,school:$('#sc').value,track:$('#tr').value,members:$$('.mem',mems).map(d=>{const [a,b]=$$('input',d);return{name:a.value,email:b.value}})})});o=await q.json()}catch{}$('#send').disabled=false;
if(q?.status===409&&o.emails){const hit=mail.filter(i=>o.emails.includes(i.value.trim().toLowerCase()));hit.forEach(i=>flag(i,'e3'));return hit[0]?.focus()}if(!q?.ok)return say('rg.off');
people=o.participants;$('#pc').textContent=people;const d=document.createElement('div');d.className='done';d.tabIndex=-1;d.innerHTML='<h2 data-i="dn"></h2><p data-i="dn.p"></p><a class="btn" href="#/program"><span data-i="see"></span></a>';words(d);$('#regbox').replaceChildren(d);top(0);d.focus({preventScroll:true})};
/* with server.mjs running, registration and the participant count are real; otherwise this is a preview */
const poll=async()=>{if(document.hidden||location.protocol==='file:'||location.hostname.endsWith('.github.io'))return;try{const q=await fetch('/api/stats');if(!q.ok)return;people=(await q.json()).participants;$('#pc').textContent=people;if(!live){live=true;const n=$('#note');if(n){n.dataset.i='rg.n';n.textContent=t('rg.n')}}}catch{}};


/* entry: current runs to the chip, the three stars land on it, it opens into the logo and flies to the header */
function boot(){
const f=$('.field'),svg=$('svg',f),img=$('img',f),stars=['.s1','.s2','.s3'].map(s=>$(s,f)),w=innerWidth,h=innerHeight,mid={x:w/2,y:h/2},goal=seat();
board.resize(mid.x,mid.y,0);const side=board.chip*2,U=board.unit,lw=Math.min(w*.74,460),k=lw/441,lh=130*k,pad=29*k,fw=lw+2*pad,fh=lh+2*pad,m=side*.66/126,cam={p:0,x:mid.x,y:mid.y};
gsap.set(f,{width:side,height:side,xPercent:-50,yPercent:-50,backgroundColor:'#fff0',borderRadius:14*U});gsap.set([svg,img],{width:lw,height:lh,left:'50%',top:'50%',xPercent:-50,yPercent:-50,x:0});gsap.set(img,{clipPath:'inset(0 100% 0 0)'});
// star mark centred on the chip: its middle is at x=50 of 441
gsap.set(svg,{scale:m/k,transformOrigin:'11.4% 48%',x:lw*(.5-.114)});gsap.set(stars,{transformOrigin:'50% 50%'});
const out=()=>{const a=$('#logo').getBoundingClientRect(),i=$('#logo img').getBoundingClientRect();const s=i.width/lw;return{x:a.left+a.width/2-mid.x,y:a.top+a.height/2-mid.y,s,w:a.width/s,h:a.height/s,dy:(i.top+i.height/2-a.top-a.height/2)/s,r:14/s}};
const tl=gsap.timeline({defaults:{ease:'expo.out'},onComplete(){R.classList.remove('boot');booting=false;busy=false;f.removeAttribute('style');board.finish();lenis?.start();motion();if(want()!==cur)route()}});
tl.to(cam,{p:1,duration:1.5,ease:'power2.inOut',onUpdate:()=>board.move(cam.x,cam.y,cam.p)})
.add(()=>board.burst(true),.95)
.from(stars,{scale:0,rotation:i=>[-220,200,-180][i],x:i=>[-90,-120,130][i],y:i=>[90,-40,-110][i],opacity:0,duration:1.15,stagger:.13,ease:'back.out(1.5)'},1.5)
.to(f,{backgroundColor:'#ffffff',duration:.45,ease:'power2.out'},2.35)
.fromTo(f,{boxShadow:'0 0 0 0 #ffc62dcc'},{boxShadow:'0 0 0 60px #ffc62d00',duration:.9},2.35)
.to(f,{width:fw,height:fh,duration:.95,ease:'expo.inOut'},2.5).to(svg,{scale:1,x:0,duration:.95,ease:'expo.inOut'},2.5)
.to(img,{clipPath:'inset(0 0% 0 0)',duration:.8,ease:'power2.inOut'},3.05)
.addLabel('fly',4.15)
.to(f,{x:()=>out().x,y:()=>out().y,scale:()=>out().s,width:()=>out().w,height:()=>out().h,borderRadius:()=>`0px 0px ${out().r}px ${out().r}px`,boxShadow:'0 0 0 0 #0000',duration:1.05,ease:'expo.inOut'},'fly')
.to([svg,img],{y:()=>out().dy,duration:1.05,ease:'expo.inOut'},'fly').to(cam,{x:goal.x,y:goal.y,duration:1.15,ease:'expo.inOut',onUpdate:()=>board.move(cam.x,cam.y,1)},'fly')
.set('.txt',{visibility:'visible'},'fly+=.55').from('.ln b',{yPercent:112,duration:1.1,stagger:.1},'fly+=.6').from('.up',{y:34,opacity:0,duration:.9,stagger:.07},'fly+=.85')
.fromTo(bulb,{opacity:0,y:190,scale:.45},{opacity:1,y:0,scale:1,duration:1.35},'fly+=.75').add(()=>board.burst(false),'fly+=.8')
.from('#nav a,.tools',{y:-34,opacity:0,duration:.8,stagger:.05,clearProps:'all'},'fly+=.75');
const skip=()=>tl.timeScale(5);addEventListener('pointerdown',skip,{once:true});addEventListener('keydown',skip,{once:true})}

/* start */
if('scrollRestoration' in history)history.scrollRestoration='manual';
{const b=$('#bar');let off;try{off=sessionStorage.getItem('iew-bar')}catch{}b.hidden=!C.sample||!!off;b.onclick=()=>{b.hidden=true;try{sessionStorage.setItem('iew-bar',1)}catch{}}}show(want());render();poll();setInterval(poll,10000);
document.fonts.ready.then(()=>{if(booting){busy=true;lenis?.stop();scrollTo(0,0);boot()}else{fit();motion()}});
}
