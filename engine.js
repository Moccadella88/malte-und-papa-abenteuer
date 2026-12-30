/* SPIEL-ENGINE: Eingabe, Bewegung, Kamera, Dialoge, Inventar, Speichern */
const Spiel=(()=>{
const $=s=>document.querySelector(s), W=960, H=400, KEY='malte-papa-1';
const view=$('#view'),svg=$('#szene'),hinten=$('#hinten'),bgEl=$('#bg'),layer=$('#figuren'),talkEl=$('#rede'),satz=$('#satz');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let S=null,run=0,busy=false,fast=false,verb=null,item=null,hover=null,acts={},vis=W,scale=1,cam=0,manual=null,focus=null,skipSay=null,moveTok=0,zeigen=0,wahl=null,titel=true,mus=0;
const VERBEN=[['look','Schau an'],['talk','Rede mit'],['take','Nimm'],['use','Benutze'],['open','Öffne'],['give','Gib']];
const val=(v,...a)=>typeof v==='function'?v(...a):v;
const raum=()=>RAEUME[S.scene];
/* Malte und Papa sind fast immer zu zweit. Der andere läuft mit, außer f.solo ist gesetzt. */
const partner=()=>S.f.solo||val(raum().solo,S)?null:S.ctrl==='malte'?'papa':'malte';
const fo=id=>({...FIGUREN[id],...(KLEID[id]?.(S)||{})});
/* Bricht alte Abläufe ab, sobald ein neuer Spielstand geladen wird */
const guard=p=>{const r=run;return p.then(v=>r===run?v:new Promise(()=>{}))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- Figuren ---------- */
function bild(id){const o={...FIGUREN[id],...(KLEID[id]?.(S)||{})};
 if(o.bild){const h=190*(o.h||1);const im=(src,c)=>`<image class="${c}" href="${src}" x="${-h/2}" y="${-h}" width="${h}" height="${h}" preserveAspectRatio="xMidYMax meet"/>`;
  return `<g class="fig foto${o.bildRede?' r':''}${o.bildGeh?' g':''}">${im(o.bild,'steh')}${o.bildRede?im(o.bildRede,'rede'):''}${o.bildGeh?im(o.bildGeh,'geh'):''}</g>`}
 const g=`<g transform="scale(${o.h||1})">${dummy({...o,id})}</g>`;return o.liegt?`<g transform="translate(0 ${-(o.liegt>1?o.liegt:22)}) rotate(-88)">${g}</g>`:g}
/* Merkt sich die Kleidung, damit Figuren neu gezeichnet werden, sobald sie sich ändert */
const kl=id=>JSON.stringify(KLEID[id]?.(S)||0);
function mk(id,x,y,dir){const el=document.createElementNS('http://www.w3.org/2000/svg','g');el.setAttribute('class','akteur');el.innerHTML=`<ellipse cx="4" cy="0" rx="${44*(FIGUREN[id].dick||1)}" ry="10" fill="url(#fussschatten)"/><g class="dreh">${bild(id)}</g>`;
 const a={id,x,y,dir:dir||1,el,k:kl(id)};layer.append(el);acts[id]=a;pos(a);frischeFarben();return a}
function pos(a){a.el.setAttribute('transform',`translate(${a.x.toFixed(1)} ${a.y.toFixed(1)})`);a.el.querySelector('.dreh').setAttribute('transform',`scale(${a.dir} 1)`);a.el.dataset.y=a.y}
function sort(){const k=[...layer.children];const s=k.slice().sort((a,b)=>a.dataset.y-b.dataset.y);if(s.some((e,i)=>e!==k[i]))layer.append(...s)}
function frischeFarben(){farbenEintragen()}
const me=()=>acts[S.ctrl];
function redraw(){bgEl.innerHTML=KULISSE[S.scene](S);layer.querySelectorAll('.deko').forEach(e=>e.remove());
 for(const d of DEKO[S.scene]?.(S)||[]){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','deko');g.dataset.y=d.y;g.innerHTML=d.s;layer.append(g)}
 frischeFarben();sort();marken()}
function recast(frisch){const c=(raum().cast?.(S)||[]).slice();
 if(frisch){Object.values(acts).forEach(a=>a.el.remove());acts={}}
 if(!acts[S.ctrl])mk(S.ctrl,S.pos.x,S.pos.y,S.pos.dir);
 const p=partner();if(p&&!c.some(a=>a.id===p)){const l=raum(),w=val(l.walk,S);let lx=S.pos.x-S.pos.dir*84;if(lx<w[0]||lx>w[1])lx=S.pos.x+S.pos.dir*84;c.push({id:p,x:lx,y:Math.max(w[2],S.pos.y-6),dir:S.pos.dir,frei:1})}
 if(acts[S.ctrl]&&val(raum().fest,S)){const a=acts[S.ctrl],q=val(raum().fest,S);if(q.length){Object.assign(a,{x:q[0],y:q[1],dir:q[2]||1});pos(a);S.pos={x:a.x,y:a.y,dir:a.dir}}}
 const ids=c.map(a=>a.id).concat(S.ctrl);
 for(const id in acts)if(!ids.includes(id)){acts[id].el.remove();delete acts[id]}
 for(const a of c)if(!acts[a.id])mk(a.id,a.x,a.y,a.dir);else if(a.id===p&&!a.frei){Object.assign(acts[p],{x:a.x,y:a.y,dir:a.dir});pos(acts[p])}
 for(const id in acts)if(acts[id].k!==kl(id))neu(id);
 sort()}
function gehe(a,x,y){const tok=a.tok=(a.tok||0)+1,r=run;
 return new Promise(res=>{const dx=x-a.x,dy=y-a.y,d=Math.hypot(dx,dy*1.6);if(Math.abs(dx)>3)a.dir=dx>0?1:-1;
  if(d<3||(fast&&busy)){a.x=x;a.y=y;pos(a);sort();a.el.classList.remove('geht');return res(true)}
  const x0=a.x,y0=a.y,T=d/(FIGUREN[a.id].tempo||250)*1000;let t0=performance.now();a.el.classList.add('geht');
  const f=t=>{if(a.tok!==tok||r!==run)return res(false);const p=(fast&&busy)?1:Math.min(1,Math.max(0,(t-t0)/T));a.x=x0+dx*p;a.y=y0+dy*p;pos(a);sort();
   if(p<1)requestAnimationFrame(f);else{a.el.classList.remove('geht');res(true)}};requestAnimationFrame(f)})}
const walk=(id,x,y)=>acts[id]?guard(gehe(acts[id],x,y)):Promise.resolve();
const face=(id,d)=>{const a=acts[id];if(a){a.dir=d;pos(a)}};
const put=(id,x,y,d)=>{if(acts[id]){Object.assign(acts[id],{x,y,dir:d});pos(acts[id])}else mk(id,x,y,d);sort()};
const remove=id=>{acts[id]?.el.remove();delete acts[id]};
const wait=ms=>guard(fast?Promise.resolve():sleep(ms));
async function spieler(x,y){const w=val(raum().walk,S);x=Math.max(w[0],Math.min(w[1],x));y=Math.max(w[2],Math.min(w[3],y));manual=null;focus=null;
 const a=me(),pn=partner(),l=pn&&!(raum().cast?.(S)||[]).some(c=>c.id===pn)&&acts[pn];if(val(raum().fest,S))return true;if(l&&Math.abs(x-a.x)>20){const d=x>a.x?1:-1;setTimeout(()=>acts[pn]===l&&!busy&&gehe(l,Math.max(w[0],Math.min(w[1],x-d*84)),Math.max(w[2],y-6)),180)}
 return gehe(a,x,y)}

/* ---------- Kamera und Layout ---------- */
function layout(){const bw=innerWidth,bh=innerHeight,quer=bw>bh&&bh<520;document.body.classList.toggle('quer',quer);
 let vw=bw,vh; if(quer){vw=bw-Math.max(230,bw*.29);vh=bh}else{vh=Math.min(bh-(bw<600?300:210),Math.max(bw/2.4,bh*.56));if(vh>bw/2.4&&bw>900)vh=bw/2.4}
 scale=Math.max(vh/H,vw/W); if(!quer&&bw>900)scale=vw/W; if(scale*H>vh+1)scale=vh/H;
 const real=Math.min(vw,W*scale);view.style.width=real+'px';view.style.height=vh+'px';vis=real/scale;
 for(const s of[svg,hinten]){s.style.width=W*scale+'px';s.style.height=H*scale+'px'}view.style.setProperty('--fs',Math.max(17,Math.min(27,vh*.052))+'px');marken()}
function kamera(){let c=manual;if(c==null){const a=acts[focus]||me();c=a?a.x-vis/2:0}
 c=Math.max(0,Math.min(W-vis,c));cam=still||fast?c:cam+(c-cam)*(manual!=null?.5:.09);if(Math.abs(c-cam)<.3)cam=c;
 svg.style.transform=hinten.style.transform=`translate3d(${-cam*scale}px,0,0)`;$('#marken').style.transform=`translate3d(${-cam*scale}px,0,0)`;
 $('#li').hidden=titel||cam<12;$('#re').hidden=titel||cam>W-vis-12;
 if(!talkEl.hidden&&talkEl.dataset.id){const a=acts[talkEl.dataset.id],vw=vis*scale,w=talkEl.offsetWidth,h=talkEl.offsetHeight;
  let x=vw/2,y=16+h;if(a){const o=fo(a.id);x=(a.x-(o.liegt?a.dir*120:0)-cam)*scale;y=(a.y-(o.liegt?85:o.sitzt?176:o.eigen==='taube'?70:o.eigen?130:218)*(o.h||1))*scale}
  const oben=innerWidth<600||document.body.classList.contains('quer')?52:14;
  talkEl.style.transform=`translate(${Math.max(8,Math.min(vw-w-8,x-w/2))}px,${Math.max(oben,y-h)}px)`}}
(function tick(){if(S&&!titel)kamera();requestAnimationFrame(tick)})();

/* ---------- Sprache ---------- */
/* Nichts läuft von allein weiter: Jeder Satz und jede Kapitelkarte wartet auf Tippen, Klick, Leertaste oder Enter. */
const pfeil=()=>{const i=document.createElement('i');i.className='pfeil';i.setAttribute('aria-hidden','true');return i};
const weiterklick=async()=>{if(!fast)await new Promise(z=>skipSay=z);skipSay=null};
async function say(id,text,namen={}){id=id==='ich'?S.ctrl:id;const o=FIGUREN[id],a=acts[id];if(fast)return wait(0);
 focus=a?id:null;manual=null;talkEl.dataset.id=id;talkEl.style.color=o.farbe;talkEl.replaceChildren();
 if(!a){const b=document.createElement('b');b.textContent=tr(namen[id]||o.name);talkEl.append(b)}
 text=tr(text);talkEl.append(text,pfeil());talkEl.hidden=false;a?.el.classList.add('redet');kamera();
 const r=run,mundzu=setTimeout(()=>a?.el.classList.remove('redet'),Math.max(1200,400+text.length*62));await weiterklick();clearTimeout(mundzu);
 a?.el.classList.remove('redet');if(r===run)talkEl.hidden=true;await guard(Promise.resolve());if(!fast)await wait(90)}
async function D(t,namen){for(const z of t.split('\n')){const m=z.trim().match(/^(\w+):\s*(.+)$/);if(m)await say(m[1],m[2],namen)}}
function choose(o){fast=false;const l=o.map((x,i)=>Array.isArray(x)?x:[x,i]);
 return guard(new Promise(res=>{wahl=true;ui();const w=$('#wahl');w.replaceChildren(...l.map(([t,v])=>{const b=document.createElement('button');b.textContent=tr(t);b.dataset.de=t;b.dataset.v=v;b.onclick=async()=>{wahl=null;w.replaceChildren();ui();const r=run;if(!/^[\d(]/.test(t)&&!t.startsWith('"'))await say('ich',t);if(r===run)res(v)};return b}));w.scrollTop=0}))}
const storyVon=n=>STORYS.find(s=>s.von&&n>=s.von&&n<=s.bis);
async function card(n,text){const k=$('#karte');k.replaceChildren();const h=document.createElement('h2');if(n){const p=document.createElement('p');p.textContent=`${tr(storyVon(n).t)} · ${tr('Kapitel')} ${n-storyVon(n).von+1}`;k.append(p);h.textContent=tr(KAPITEL[n-1].t)}else h.textContent=tr(text);k.append(h);
 const w=document.createElement('span');w.className='weiter';w.append(tr('Weiter'),pfeil());k.append(w);
 k.hidden=false;const r=run;await weiterklick();if(r===run)k.hidden=true;await guard(Promise.resolve())}

/* ---------- Ablauf ---------- */
async function script(fn){if(busy)return;const r=++run;busy=true;moveTok++;ui();
 try{await fn()}catch(e){console.error(e)}
 if(r!==run)return;busy=false;fast=false;focus=null;talkEl.hidden=true;const a=me();if(a)S.pos={x:a.x,y:a.y,dir:a.dir};recast();redraw();schaukel();save();ui()}
async function go(scene,x,y,dir=1){$('#blende').classList.add('zu');await wait(260);S.scene=scene;S.pos={x,y,dir};recast(true);redraw();manual=null;focus=null;cam=Math.max(0,Math.min(W-vis,x-vis/2));schaukel();musik(raum().musik);
 $('#blende').classList.remove('zu');await wait(260);await raum().enter?.()}
async function kapitel(n){const k=JSON.parse(JSON.stringify(KAPITEL[n-1].s));
 Object.values(acts).forEach(a=>a.el.remove());acts={};S={v:2,ch:n,...k};save();await go(S.scene,S.pos.x,S.pos.y,S.pos.dir)}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));const m=Math.max(S.ch,+localStorage.getItem(KEY+'k')||1);localStorage.setItem(KEY+'k',m)}catch{}};
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));return s&&RAEUME[s.scene]&&s.f?s:null}catch{return null}};
const give=i=>{if(!S.inv.includes(i))S.inv.push(i);sfx('ding');ui()};
const drop=i=>{S.inv=S.inv.filter(x=>x!==i);if(item===i)item=null;ui()};
const has=i=>S.inv.includes(i);
const floskel=k=>{const l=FLOSKELN[S.ctrl][k];S.z=(S.z||0)+1;return l[S.z%l.length]};
async function antwort(v,arg=S){v=typeof v==='function'?await v(arg):v;if(Array.isArray(v))for(const t of v)await say('ich',t);else if(typeof v==='string')await say('ich',v)}

/* ---------- Hotspots ---------- */
function rect(h){if(h.a){const a=acts[h.a];if(!a)return null;const o=fo(h.a),w=(o.kind?64:72)*(o.dick||1);if(o.eigen){const g=o.eigen==='taube'?56:125;return[a.x-w/2,a.y-g*(o.h||1),w,g*(o.h||1)]}if(o.liegt){const l=205*(o.h||1);return[a.dir>0?a.x-l:a.x,a.y-(o.liegt>1?o.liegt+34:62),l,64]}return[a.x-w/2,a.y-(o.sitzt?165:205)*(o.h||1),w,(o.sitzt?165:205)*(o.h||1)]}return h.r}
const nm=h=>tr(val(h.n,S)||FIGUREN[h.a]?.name);
const dn=i=>tr(DINGE[i].n);
const SATZ={de:{geh:z=>`Gehe: ${z}`,look:z=>`Schau ${z} an`,talk:z=>`Rede mit ${z}`,take:z=>`Nimm ${z}`,use:z=>`Benutze ${z}`,open:z=>`Öffne ${z}`,give:()=>'Gib ...',mit:(a,b)=>`Benutze ${a} mit ${b}`,an:(a,b)=>`Gib ${a} an ${b}`,ziel:z=>`Ziel: ${z}`,hoert:z=>`${z} hört mir zu. Aber es antwortet nicht. Unhöflich.`},
 en:{geh:z=>`Go: ${z}`,look:z=>`Look at ${z}`,talk:z=>`Talk to ${z}`,take:z=>`Pick up ${z}`,use:z=>`Use ${z}`,open:z=>`Open ${z}`,give:()=>'Give ...',mit:(a,b)=>`Use ${a} with ${b}`,an:(a,b)=>`Give ${a} to ${b}`,ziel:z=>`Goal: ${z}`,hoert:z=>`${z}: listening, but not answering. Rude.`}};
const spots=()=>{const p=partner(),l=raum().hs;return(p&&acts[p]&&!l.some(h=>h.a===p&&(!h.if||h.if(S)))?[...l,PARTNER[p]]:l).filter(h=>(!h.if||h.if(S))&&rect(h))};
function treffer(x,y){let best=null,bs=1e9;for(const h of spots()){const[a,b,w,g]=rect(h),dx=Math.max(a-x,0,x-a-w),dy=Math.max(b-y,0,y-b-g),d=Math.hypot(dx,dy);if(d>12/Math.min(1,scale))continue;const s=h.a===partner()&&verb!=='talk'&&verb!=='look'&&!(item&&h.items?.[item])?1e8+d:d*1e4+w*g*(h.a?.4:1)+(h.a?(350-acts[h.a].y)*30:0);if(s<bs){bs=s;best=h}}
 if(item||verb==='look'){const a=me(),d=Math.abs(x-a.x)<34&&y>a.y-205&&y<a.y+4;if(d&&!(item&&best?.items?.[item])&&(!best||bs>14000*.45))return{ich:1,n:'sich selbst'}}
 return best}
function tun(h){const v=verb,it=item;verb=null;item=null;
 if(h.ich){ui();return script(()=>it?antwort(SELBST[it]||floskel('item')):antwort(S.ctrl==='malte'?'Das bin ich. Malte, zehn Jahre, Hauptcharakter.':'Das bin ich. Papa. Eins sechsundachtzig, davon zehn Zentimeter Vorfreude.'))}
 const a=v==='give'?'talk':v||h.d||'look',at=val(h.at,S),tok=++moveTok;satz.textContent=satzText(h,v,it);
 const p=at?spieler(at[0],at[1]):Promise.resolve(true);ui(true);
 p.then(ok=>{if(!ok||tok!==moveTok||busy)return;const r=rect(h);if(!r)return;const m=me(),mitte=r[0]+r[2]/2;m.dir=h.a?(mitte>=m.x?1:-1):(val(h.dir,S)||(mitte>=m.x?1:-1));pos(m);
  if(h.a&&h.a===partner()&&!val(raum().fest,S))face(h.a,m.x>=acts[h.a].x?1:-1);
  script(()=>{if(it)return antwort(h.items?.[it]??floskel('item'));
   let f=h[a];if(f==null&&(a==='open'||(a==='take'&&h.a==null&&h.exit)))f=h.exit||a==='open'?h.use:null;if(f==null&&a==='use'&&h.a)f=h.talk;if(f==null&&a==='look')f=h.exit?'Da geht es weiter.':null;
   return antwort(f??floskel(a))})})}
function satzText(h,v=verb,it=item){const s=SATZ[sprache],z=h?nm(h):'...';if(it)return v==='give'?s.an(dn(it),z):s.mit(dn(it),z);
 v=v||(h?(h.exit&&h.d==='use'?'geh':h.d||'look'):null);return v?s[v](z):''}
function dingKlick(i){if(busy)return;
 if(verb==='look'){verb=null;ui();return script(()=>antwort(DINGE[i].look))}
 if(item&&item!==i){const k=[item,i].sort().join('+');item=null;verb=null;ui();return script(()=>antwort(KOMBI[k]??floskel('item')))}
 if(item===i){item=null;verb=null;return ui()}
 if(verb==='talk'||verb==='take'||verb==='open'){const t={talk:SATZ[sprache].hoert(dn(i)),take:'Habe ich schon. Ich bin sehr gründlich.',open:'Das geht nur einmal auf. Danach ist es kaputt.'}[verb];verb=null;ui();return script(()=>antwort(t))}
 item=i;ui()}

/* ---------- Oberfläche ---------- */
function ui(keep){document.body.classList.toggle('szene',busy&&!wahl);document.body.classList.toggle('waehlen',!!wahl);
 document.querySelectorAll('#verben button').forEach(b=>b.setAttribute('aria-pressed',verb===b.dataset.v));
 $('#skip').hidden=!busy||!!wahl;if(!S)return;
 const inv=$('#inv');inv.replaceChildren(...S.inv.map(i=>{const b=document.createElement('button');b.dataset.i=i;b.title=dn(i);b.setAttribute('aria-label',dn(i));b.setAttribute('aria-pressed',item===i);b.innerHTML=`<svg viewBox="0 0 48 48">${DINGE[i].i}</svg>`;b.onclick=()=>dingKlick(i);b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!busy)satz.textContent=item&&item!==i?SATZ[sprache].mit(dn(item),dn(i)):verb==='look'?SATZ[sprache].look(dn(i)):dn(i)};return b}));
 if(!keep)satz.textContent=busy?'':item?satzText(null):verb?tr(VERBEN.find(v=>v[0]===verb)[1])+' ...':SATZ[sprache].ziel(tr(tipp(S)[0]))}
function marken(){const m=$('#marken');if(!m)return;m.replaceChildren();if(!zeigen||!S||titel)return;
 for(const h of spots()){const[x,y,w,g]=rect(h),e=document.createElement('span');e.textContent=nm(h);e.style.left=(x+w/2)*scale+'px';e.style.top=Math.max(26,Math.min(H-20,y+g/2))*scale+'px';m.append(e)}}
function schaukel(n){const g=n??val(raum()?.schaukel,S)??0;view.style.setProperty('--sw',g+'deg');view.classList.toggle('schwankt',g>0)}
function tanz(l,an){for(const id of l){const e=acts[id]?.el;e?.classList.toggle('tanzt',an==1);e?.classList.toggle('walzer',an==2);e?.classList.toggle('faellt',an==3);e?.classList.toggle('schunkelt',an==4)}}
function neu(id){const e=acts[id]?.el;if(e){e.querySelector('.dreh').innerHTML=bild(id);acts[id].k=kl(id);farbenEintragen()}}
const wackel=id=>{const e=acts[id]?.el;e?.classList.add('wackelt');setTimeout(()=>e?.classList.remove('wackelt'),600)};
function dialog(id,auf){for(const d of['#menue','#hilfe','#keinvoll'])$(d).hidden=true;if(id)$(id).hidden=!auf}

VERBEN.forEach(([v,t])=>{const b=document.createElement('button');b.textContent=tr(t);b.dataset.de=t;b.dataset.v=v;b.onclick=()=>{if(busy)return;verb=verb===v?null:v;if(!(item&&v==='give'))item=null;ui()};$('#verben').append(b)});

/* Zeiger: tippen, ziehen zum Umsehen, Maus zum Zeigen */
let ptr=null;
const welt=e=>{const b=view.getBoundingClientRect();return[(e.clientX-b.left)/scale+cam,(e.clientY-b.top)/scale]};
view.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;ptr={x:e.clientX,c:cam,zog:false,id:e.pointerId}});
/* Beim Reden zählt auch ein Tipp auf die Leiste unten */
$('#tafel').addEventListener('pointerdown',e=>{if(skipSay)ptr={x:e.clientX,c:cam,zog:false,unten:true,id:e.pointerId}});
addEventListener('pointermove',e=>{if(titel)return;if(ptr&&ptr.id===e.pointerId){const d=e.clientX-ptr.x;if(Math.abs(d)>12&&vis<W-5)ptr.zog=true;if(ptr.zog&&!busy)manual=Math.max(0,Math.min(W-vis,ptr.c-d/scale));return}
 if(e.pointerType==='mouse'&&!busy&&S){const drin=e.target.closest('#view'),h=drin&&treffer(...welt(e));view.style.cursor=h?'pointer':'crosshair';if(h!==hover){hover=h;if(h)satz.textContent=satzText(h);else ui()}}});
addEventListener('pointercancel',()=>ptr=null);
addEventListener('pointerup',e=>{const p=ptr;ptr=null;if(!p||titel||!S)return;if(skipSay)return skipSay();if(p.zog||p.unten||busy)return;
 const[x,y]=welt(e),h=treffer(x,y);if(h)return tun(h);if(y>280){const t=++moveTok;if(!verb&&!item||y>330)spieler(x,y).then(()=>{if(t===moveTok&&!busy){const a=me();S.pos={x:a.x,y:a.y,dir:a.dir};save()}})}
 verb=null;item=null;ui()});
view.addEventListener('contextmenu',e=>{e.preventDefault();if(busy||titel)return;const h=treffer(...welt(e));if(h){verb='look';item=null;tun(h)}});
const seite=d=>{manual=Math.max(0,Math.min(W-vis,(manual??cam)+d*vis*.6))};$('#li').onclick=()=>seite(-1);$('#re').onclick=()=>seite(1);
const ueberspringen=()=>{if(busy&&!wahl){fast=true;skipSay?.()}};$('#skip').onclick=ueberspringen;
$('#b-zeigen').onclick=()=>{zeigen=!zeigen;$('#b-zeigen').setAttribute('aria-pressed',!!zeigen);marken()};
let stufe=0,tkey='';$('#b-tipp').onclick=()=>{if(!S)return;const t=tipp(S);$('#ziel').textContent=tr(t[0]);$('#tipptext').textContent=tr(t[1]);if(tkey!==t[1]){tkey=t[1];stufe=0}$('#tipptext').hidden=!stufe;$('#mehr').hidden=!!stufe;dialog('#hilfe',true)};
$('#mehr').onclick=()=>{stufe=1;$('#tipptext').hidden=false;$('#mehr').hidden=true};
$('#b-menue').onclick=()=>{kapitelListe('#kapitel2');dialog('#menue',true)};
document.querySelectorAll('[data-zu]').forEach(b=>b.onclick=()=>dialog());
$('#zumtitel').onclick=()=>{dialog();zeigTitel()};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.querySelector('.dlg:not([hidden])'))dialog();else ueberspringen()}else if(skipSay&&!titel&&!e.repeat&&!document.querySelector('.dlg:not([hidden])')&&/^([. ]|Enter)$/.test(e.key)&&!e.target.closest?.('#skip,#leiste')){e.preventDefault();skipSay()}else if(e.key==='f'||e.key==='F')vollbild();else if(!busy&&!titel&&/^[1-6]$/.test(e.key)){$('#verben').children[e.key-1].click()}else if(wahl&&/^[1-9]$/.test(e.key))$('#wahl').children[e.key-1]?.click()});

/* ---------- Sprache und Vollbild ---------- */
function setzeSprache(l){sprache=l;try{localStorage.setItem(KEY+'l',l)}catch{}document.documentElement.lang=l;
 document.querySelectorAll('[data-de]').forEach(e=>e.textContent=tr(e.dataset.de));document.querySelectorAll('[data-lab]').forEach(e=>e.setAttribute('aria-label',tr(e.dataset.lab)));
 document.querySelectorAll('.spr button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));tonKnopf();if($('#kapitel2').children.length)kapitelListe('#kapitel2');if(!$('#kap').hidden)kapitelListe('#kap');if(S){redraw();ui()}}
document.querySelectorAll('.spr button').forEach(b=>b.onclick=()=>setzeSprache(b.dataset.l));
const voll=()=>document.fullscreenElement||document.webkitFullscreenElement;
async function vollbild(){const d=document,e=d.documentElement;try{if(voll()){await(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
  const f=e.requestFullscreen||e.webkitRequestFullscreen;if(!f)throw 0;await f.call(e,{navigationUI:'hide'});screen.orientation?.lock?.('landscape').catch(()=>{})}catch{dialog('#keinvoll',true)}}
document.querySelectorAll('.vb').forEach(b=>b.onclick=vollbild);
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{document.body.classList.toggle('voll',!!voll());layout()});

/* ---------- Titel ---------- */
function kapitelListe(ziel){$(ziel).replaceChildren(...STORYS.flatMap((s,n)=>{const h=document.createElement('h4');h.append(tr(s.t));if(!s.von){const e=document.createElement('em');e.append(tr('Bald'));h.append(e);h.className='bald';return[h]}
 return[h,...KAPITEL.slice(s.von-1,s.bis).map((k,i)=>{const b=document.createElement('button');b.dataset.kap=s.von+i;b.innerHTML=`<b>${i+1}</b>`;b.append(tr(k.t));b.onclick=()=>starte(()=>kapitel(s.von+i));return b})]}))}
function starte(fn){dialog();titel=false;$('#titel').hidden=true;$('#abspann').hidden=true;run++;busy=false;wahl=skipSay=null;fast=false;$('#wahl').replaceChildren();$('#karte').hidden=true;talkEl.hidden=true;verb=item=null;tonAn();layout();script(fn)}
function zeigTitel(){run++;busy=false;wahl=skipSay=null;fast=false;talkEl.hidden=true;$('#karte').hidden=true;$('#abspann').hidden=true;titel=true;$('#titel').hidden=false;$('#weiter').hidden=!load();$('#kap').hidden=true;musik(0)}
$('#neu').onclick=()=>starte(()=>kapitel(STORYS[0].von));
$('#weiter').onclick=()=>{const s=load();if(!s)return;starte(()=>{Object.values(acts).forEach(a=>a.el.remove());acts={};if(s.v!==2){S=s;return kapitel(s.ch)}S=s;return go(S.scene,S.pos.x,S.pos.y,S.pos.dir)})};
$('#kapbtn').onclick=()=>{$('#kap').hidden=!$('#kap').hidden;kapitelListe('#kap')};
async function abspann(){await wait(900);$('#abspann').hidden=false;musik(8);S=JSON.parse(JSON.stringify({v:2,ch:KAPITEL.length,...KAPITEL.at(-1).s}));save();await new Promise(()=>{})}
$('#nochmal').onclick=zeigTitel;

/* ---------- Ton ---------- */
let ac=null,master=null,laut=true,takt=null,schritt=0;try{laut=localStorage.getItem(KEY+'t')!=='0'}catch{}
const tonKnopf=()=>{$('#b-ton').setAttribute('aria-pressed',laut);$('#b-ton').setAttribute('aria-label',tr(laut?'Ton ausschalten':'Ton einschalten'))};tonKnopf();
function tonAn(){if(!laut)return;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.5;master.connect(ac.destination)}ac.resume();if(!takt)takt=setInterval(spiel,60),naechst=ac.currentTime+.1}catch{}}
$('#b-ton').onclick=()=>{laut=!laut;try{localStorage.setItem(KEY+'t',laut?'1':'0')}catch{}tonKnopf();if(laut)tonAn();else{ac?.suspend();clearInterval(takt);takt=null}};
document.addEventListener('visibilitychange',()=>{if(!ac||!laut)return;document.hidden?ac.suspend():ac.resume()});
let naechst=0;const hz=n=>440*2**((n-69)/12);
function ton(n,t,d,typ,v,ende){if(!ac||!laut)return;const o=ac.createOscillator(),g=ac.createGain();o.type=typ;o.frequency.setValueAtTime(hz(n),t);if(ende)o.frequency.exponentialRampToValueAtTime(hz(ende),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.03)}
/* Eigene kleine Melodien: Akkorde (Grundton, Moll?) und Melodiestufen, 0 = Pause */
const LIEDER=[
 {bpm:104,a:[[57,1],[53,0],[48,0],[55,0]],m:[76,0,0,74,72,0,69,0,72,0,0,69,65,0,0,0,67,0,0,67,72,0,74,0,71,0,74,0,67,0,0,0]},
 {bpm:76,a:[[50,1],[50,1],[46,0],[45,0]],m:[62,0,0,0,65,0,0,0,69,0,68,0,65,0,0,0,62,0,0,0,58,0,0,0,57,0,61,0,64,0,0,0]},
 {bpm:122,a:[[55,0],[52,1],[48,0],[50,0]],m:[71,0,74,0,79,0,74,71,0,0,71,0,67,0,0,0,72,0,76,0,79,0,76,72,0,0,74,0,69,0,0,0]},
 {bpm:98,a:[[53,0],[50,1],[55,1],[48,0]],m:[69,0,0,72,0,0,77,0,74,0,0,0,69,0,0,0,70,0,0,74,0,0,72,70,67,0,0,0,64,0,0,0]},
 {bpm:132,a:[[48,0],[53,0],[55,0],[48,0]],m:[72,0,76,0,79,0,76,0,81,0,79,0,77,0,72,0,79,0,77,0,74,0,71,0,72,0,67,0,72,0,0,0]},
 {bpm:116,a:[[53,1],[56,0],[51,0],[48,0]],m:[65,65,0,68,0,65,0,0,72,0,68,0,65,0,63,0,67,67,0,70,0,67,0,0,64,0,67,0,72,0,0,0]},
 {bpm:150,drei:1,a:[[48,0],[45,1],[53,0],[55,0]],m:[76,0,0,79,0,0,84,0,83,81,0,0,76,0,0,0,77,0,0,81,0,0,84,0,83,0,79,74,0,0,0,0]},
 {bpm:178,a:[[57,1],[50,1],[52,0],[57,1]],m:[69,0,72,76,0,72,0,76,77,0,74,0,69,0,74,0,76,0,71,68,0,71,0,76,81,0,76,0,72,0,69,0]},
 {bpm:92,a:[[55,0],[60,0],[62,0],[55,0]],m:[67,0,71,0,74,0,71,0,76,0,74,0,72,0,0,0,74,0,72,0,69,0,66,0,67,0,0,0,71,0,74,0]},
 {bpm:168,a:[[45,1],[45,1],[52,0],[45,1]],m:[57,0,60,64,0,60,57,0,0,0,64,0,62,60,57,0,59,0,56,52,0,56,59,0,62,0,59,0,57,0,0,0]}];
function musik(n){mus=n??0}
function spiel(){if(!ac||ac.state!=='running')return;if(naechst<ac.currentTime-.3)naechst=ac.currentTime+.05;
 while(naechst<ac.currentTime+.18){const L=LIEDER[mus],s=schritt%32,d=60/L.bpm/2,k=L.a[s>>3],t=naechst,b=L.drei?schritt%6:s%8;
  if(L.drei){if(b===0)ton(k[0]-12,t,d*2.4,'triangle',.26);if(b===2||b===4)[0,k[1]?3:4,7].forEach(i=>ton(k[0]+12+i,t,d*1.2,'triangle',.05))}else if(b===0||b===3||b===6)ton(k[0]-12+(b===6?7:0),t,d*1.8,'triangle',.26);
  if(!L.drei&&(b===2||b===4||b===7))[0,k[1]?3:4,7].forEach(i=>ton(k[0]+12+i,t,d*.6,'square',.022));
  const m=L.m[s];if(m&&(schritt>>5)%3<2)ton(m,t,d*1.9,'triangle',.13);
  if(b%2)ton(108,t,.03,'square',.008);schritt++;naechst+=d}}
function sfx(n){if(!ac||!laut||fast)return;const t=ac.currentTime+.01,q=(l,ty='square',v=.08)=>l.forEach(([n,o,d,e])=>ton(n,t+o,d,ty,v,e));
 ({ding:()=>q([[84,0,.09],[91,.08,.2]],'triangle',.16),plopp:()=>q([[55,0,.12,79]],'sine',.3),stempel:()=>q([[36,0,.18,24],[40,.02,.1,28]],'triangle',.6),alarm:()=>q([[81,0,.16],[76,.18,.16],[81,.36,.16],[76,.54,.16]]),
 tasten:()=>q([[79,0,.08],[83,.13,.08],[76,.26,.08],[86,.39,.08]],'sine',.18),ring:()=>q([[88,0,.3],[84,.05,.3]],'sine',.15),kasse:()=>q([[88,0,.06],[93,.07,.06],[100,.14,.35]],'triangle',.18),zug:()=>q([[69,0,.7],[73,0,.7],[45,.5,1.6,57]],'sawtooth',.05),
 quietsch:()=>q([[86,0,.12,98],[98,.14,.14,84]],'sine',.22),gong:()=>q([[79,0,.6],[75,.25,.6],[72,.5,.9]],'sine',.25),schluck:()=>q([[50,0,.1,60],[52,.16,.1,62]],'sine',.3),treffer:()=>q([[72,0,.07],[79,.07,.07],[84,.14,.2]]),prost:()=>q([[96,0,.5],[103,.03,.6]],'triangle',.2),auto:()=>q([[33,0,1.6,45]],'sawtooth',.09)})[n]?.()}

function init(){$('#b-tipp').hidden=false;setzeSprache(sprache);farbenEintragen();layout();addEventListener('resize',layout);new ResizeObserver(layout).observe(document.documentElement);zeigTitel()}
return{get S(){return S},get mus(){return mus},D,say,walk,face,put,remove,wait,choose,give,drop,go,card,redraw,sfx,has,kapitel,wackel,schaukel,tanz,neu,recast,musik,abspann,init,
 test:{busy:()=>busy,wahl:()=>wahl,treffer,skip:ueberspringen,spots,rect,pan:x=>{manual=Math.max(0,Math.min(W-vis,x-vis/2));cam=manual},schirm:(x,y)=>{const b=view.getBoundingClientRect();return[b.left+(x-cam)*scale,b.top+y*scale]}}}
})();
