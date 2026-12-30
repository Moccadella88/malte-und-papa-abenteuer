/* FIGUREN UND GEGENSTÄNDE
   h ist die Größe (1 = normal), kind:1 macht Kinderproportionen.
   Malte ist 1,50 m groß, Papa 1,86 m: Das Verhältnis der gezeichneten Höhen ist genau das. */
HAARE.malte=(c,h,t)=>flaeche('M-23 -34C-26 -48 -24 -58 -26 -68L-35 -64C-39 -48 -36 -30 -31 -22C-26 -20 -23 -26 -23 -34Z',W(c),t)+strich('M-31 -60q-3 16 2 32M-27 -60q-2 14 1 28',h,1.1,'opacity=".7"')
 +flaeche('M30 -66l6 1-1 12-4-3z',W(c),t,.8)
 +flaeche('M-37 -62C-43 -96 -20 -111 5 -111C30 -111 42 -95 39 -66C16 -73 -14 -73 -37 -62Z',W('#e9e8f2'),'#17141f',1.6)
 +strich('M-31 -73l5-7 5 6 4-8 6 7M-30 -88q6-7 9 0t-7 5M-14 -97q7-6 9 1t-8 5M-8 -84l7-5 5 7 6-7 4 7M4 -104q8-4 9 3t-9 3M14 -92q7-5 9 1t-7 5M26 -80l5-6 4 8M24 -100l6 6M-22 -101l6-3M0 -96l4 4M18 -79l5 3M-24 -80l-3-3','#2b2740',2.2)
 +flaeche('M-37 -62C-14 -73 16 -73 39 -66L39 -61C16 -67 -14 -67 -36 -57Z','#22202c')
 +flaeche('M8 -67C26 -70 46 -69 64 -57C67 -53 62 -51 58 -52C42 -58 24 -60 8 -60Z',W('#22202c'),'#0d0c12',1.2)+strich('M11 -60.500C26 -60 44 -57 60 -51.500','#b6f03c',3);
const DINO='<g transform="translate(3 -112) scale(1.05)"><path d="M-4 0h16v4h3v9H4v3h7v4H4v6h4v4H1v-4h-7v4h-7v-5h-4v-5h-3v-6h4v3h4v-4h4z" fill="#6fae3a"/><path d="M-4 0h4v4h-4zM-8 9h4v5h-4zM0 16h4v5h-4zM8 9h5v2H8z" fill="#4c8428"/><path d="M5 4h3v3H5z" fill="#1d2a14"/></g>';
const FIGUREN = {
  malte: { name:'Malte', farbe:'#c4ff5e', haut:'#f3c8a8', haar:'#33211a', kopf:'malte', kind:1, lacht:1, brille:1, auge:'#4b3524', lippe:'#cf7a70', oben:'#e6efd6', unten:'#6f9fd0', schuh:'#f2f0ea', tshirt:1, shorts:1, sneaker:1, dick:.98, h:.835, extra:DINO },
  papa:  { name:'Papa', farbe:'#7fe3ff', haut:'#efb48e', haar:'#3a241b', kopf:'papa', vollbart:'#6e4329', lacht:1, auge:'#5f8aa8', lippe:'#c4705f', oben:'#25232e', unten:'#b9a27c', schuh:'#f0ece0', shorts:1, sneaker:1, dick:1.18, h:1.05 },
  schaffner:{ name:'Herr Knips', farbe:'#ffb3a0', haut:'#f0c09c', haar:'#8d8f99', frisur:'muetze', oben:'#2f5a8c', unten:'#26303f', schuh:'#111111', uniform:1, bart:1, krawatte:'#c8323c', h:1.03 },
  bahnfrau: { name:'Frau Gleis', farbe:'#ffd27a', haut:'#c98f68', haar:'#241812', frisur:'dutt', lacht:1, oben:'#c8323c', unten:'#26303f', schuh:'#111111', uniform:1, h:.98 },
  taube:    { name:'Taube Günther', farbe:'#d8d0f0', eigen:'taube', dick:.8, h:1 },
  piep:     { name:'Frau Piep', farbe:'#ffb0d0', haut:'#f0c2a4', haar:'#c4702c', frisur:'dutt', brille:1, oben:'#3f6a8c', unten:'#26384c', schuh:'#222222', uniform:1, krawatte:'#e0b040', h:.98 },
  pip:      { name:'Señor Pip', farbe:'#ffd0a0', haut:'#d8a07a', haar:'#241812', frisur:'scheitel', bart:1, oben:'#3f6a8c', unten:'#26384c', schuh:'#222222', uniform:1, krawatte:'#c8323c', h:1.02 },
  nacken:   { name:'Mann mit Nackenkissen', farbe:'#d6c6ff', haut:'#eab892', haar:'#5b3a20', frisur:'glatze', oben:'#7d9a5a', unten:'#4d4a5c', schuh:'#3a2a20', sitzt:1, schlaeft:1, dick:1.15, h:1, extra:'<path d="M-24 -104Q-30 -84 4 -82Q36 -84 30 -106Q26 -92 4 -92Q-16 -92 -24 -104Z" fill="#ff8ab0" stroke="#7a2a4a" stroke-width="1.500"/>' },
  hutfrau:  { name:'Frau mit Riesenhut', farbe:'#ffc4f0', haut:'#f3cdb2', haar:'#d8a850', frisur:'sonnenhut', lacht:1, oben:'#f08a5a', unten:'#f2e2b8', schuh:'#d84a5a', rock:1, h:.98 },
  opi:      { name:'Barfuß-Opa', farbe:'#c8f0c0', haut:'#e8b894', haar:'#e8e4da', frisur:'glatze', bart:1, alt:1, lacht:1, oben:'#e8c23c', unten:'#4a7a9a', schuh:'#e8b894', tshirt:1, shorts:1, barfuss:1, h:.96 },
  flora:    { name:'Flora', farbe:'#ffc0d8', haut:'#e2b08c', haar:'#2a1c16', frisur:'dutt', lacht:1, lippe:'#c8323c', oben:'#1f6f8c', unten:'#184f66', schuh:'#111111', rock:1, krawatte:'#ffcf3d', h:1 },
  brumm:    { name:'Herr Brummel', farbe:'#ff9d7a', haut:'#dd9c84', haar:'#4a4a52', frisur:'brilleoben', bart:1, brauen:1, oben:'#8a6a3c', unten:'#3b3f4a', schuh:'#222222', sitzt:1, dick:1.3, h:1.02 },
  paco:     { name:'Paco', farbe:'#ffcf3d', haut:'#c78a5c', haar:'#2a2020', frisur:'kappe', bart:1, lacht:1, oben:'#f2f2ee', unten:'#54402f', schuh:'#2b1d14', dick:1.15, h:1 },
  sonja:    { name:'Sonja', farbe:'#ffb0b0', haut:'#e8a084', haar:'#e8c46a', frisur:'lang', lacht:1, oben:'#e8509a', unten:'#ffffff', schuh:'#d84a5a', tshirt:1, sitzt:1, dick:.95, h:.96 },
  ralf:     { name:'Ralf', farbe:'#ffd0a8', haut:'#ea8f76', haar:'#a8622c', frisur:'platt', lacht:1, oben:'#3aa0c0', unten:'#e8d8b0', schuh:'#8a5a34', tshirt:1, sitzt:1, dick:1.2, h:1.03 },
  lena:     { name:'Lena', farbe:'#b8f0d8', haut:'#c98f68', haar:'#241812', frisur:'locken', lacht:1, oben:'#3f8f5a', unten:'#5a5048', schuh:'#6a4a2a', tshirt:1, sitzt:1, dick:.92, h:.97 },
  tim:      { name:'Tim', farbe:'#d8d0ff', haut:'#eab892', haar:'#c98a3a', frisur:'scheitel', brille:1, oben:'#c86a2c', unten:'#5a5048', schuh:'#6a4a2a', tshirt:1, sitzt:1, dick:.95, h:1.02 },
  marisol:  { name:'Señora Marisol', farbe:'#ffb8e0', haut:'#d8a07a', haar:'#241812', frisur:'lang', lacht:1, lippe:'#c8323c', oben:'#f2f2ee', jacke:'#2f7f8f', unten:'#26303f', schuh:'#111111', h:.98 },
  manolo:   { name:'Manolo', farbe:'#ffd27a', haut:'#c98a5e', haar:'#2a2020', frisur:'platt', bart:1, lacht:1, oben:'#f6f4ee', unten:'#26262e', schuh:'#111111', krawatte:'#c8323c', dick:1.25, h:1.02, vorn:'<path d="M-24 -84H26L30 -40H-28Z" fill="#c8323c" stroke="#5a1226" stroke-width="1.300"/>' },
  ziege:    { name:'Ziege Zoe', farbe:'#fff0c8', eigen:'ziege', dick:1.6, h:.9 },
  tomeu:    { name:'Señor Tomeu', farbe:'#e8d8a0', haut:'#c08a60', haar:'#e8e4da', frisur:'strohhut', bart:1, alt:1, lacht:1, oben:'#8a9ab0', unten:'#6a5a48', schuh:'#4a3424', h:.95 },
  bea:      { name:'Bea', farbe:'#ffc890', haut:'#d8a07a', haar:'#7a3a20', frisur:'locken', lacht:1, oben:'#2fa08f', unten:'#f2ead8', schuh:'#d84a5a', tshirt:1, rock:1, h:.98 },
  lina:     { name:'Lina', farbe:'#ffd0f0', haut:'#a8704a', haar:'#241812', frisur:'locken', kind:1, lacht:1, auge:'#2e1a10', oben:'#ff8a3a', unten:'#e8509a', schuh:'#a8704a', tshirt:1, shorts:1, barfuss:1, dick:.9, h:.7 },
  carmen:   { name:'Kapitänin Carmen', farbe:'#a8e0ff', haut:'#c98f68', haar:'#241812', frisur:'muetze', lacht:1, oben:'#f6f6f2', unten:'#1f3a5a', schuh:'#ffffff', uniform:1, h:1.02 },
  fischer:  { name:'Fischer Biel', farbe:'#c8e8c0', haut:'#b97a4c', haar:'#8d8f99', frisur:'strohhut', bart:1, alt:1, oben:'#e8c23c', unten:'#3a5a7a', schuh:'#2f6b4a', dick:1.1, h:.98 },
  lucia:    { name:'Lucía', farbe:'#ffe68a', haut:'#efc2a0', haar:'#f0cc6a', frisur:'lang', lacht:1, auge:'#4a7a5a', lippe:'#cf6a70', oben:'#f6f6f2', unten:'#2f7f8f', schuh:'#f2f0ea', dick:.92, h:.98, vorn:'<path d="M-18 -80H20L24 -42H-22Z" fill="#2f9fb0" stroke="#144a5a" stroke-width="1.200"/>' },
  rosa:     { name:'Doña Rosa', farbe:'#ffb0c8', haut:'#d8a07a', haar:'#b8b2b8', frisur:'dutt', alt:1, brille:1, lacht:1, oben:'#c84a7a', unten:'#5a3a6a', schuh:'#4a2a22', rock:1, dick:1.1, h:.9 },
  hilde:    { name:'Hilde', farbe:'#f0c8ff', haut:'#f3cdb2', haar:'#e9e6f2', frisur:'dutt', alt:1, brille:1, lacht:1, oben:'#a8568c', unten:'#6d3a66', schuh:'#4a2a22', rock:1, sitzt:0, h:.9 },
  erwin:    { name:'Erwin', farbe:'#d8e0a8', haut:'#ecc0a0', haar:'#d5d2cc', frisur:'glatze', alt:1, bart:1, lacht:1, oben:'#e6dcc4', weste:'#4f7a5a', unten:'#5a5048', schuh:'#5b3a28', h:.97 },
  durchsage:{ name:'Durchsage', farbe:'#ffffff', unsichtbar:1 },
  stimme:   { name:'Stimme', farbe:'#ffe9c0', unsichtbar:1 }
};
Object.assign(HAARE,{
 lang:(c,h,t)=>flaeche('M-20 -46C-20 -64 -10 -76 6 -78C20 -78 30 -72 35 -60C40 -86 26 -103 4 -102C-24 -102 -40 -84 -38 -50C-36 -30 -46 -8 -40 14C-32 22 -18 20 -14 10C-22 -8 -24 -26 -20 -46Z',W(c),t)+strich('M30 -72C20 -84 0 -92 -18 -90M20 -78C0 -84 -22 -74 -28 -50C-28 -30 -36 -10 -32 10M4 -80C-14 -78 -24 -62 -24 -44C-26 -24 -28 -6 -24 12M-34 -60C-34 -36 -42 -14 -38 6',h,1.3,'opacity=".75"'),
 locken:(c,h,t)=>flaeche('M-22 -42C-24 -56 -20 -66 -10 -70C0 -76 20 -74 34 -62C44 -66 44 -80 36 -86C36 -98 22 -106 12 -102C2 -110 -14 -106 -20 -98C-34 -96 -42 -82 -36 -72C-44 -62 -40 -46 -32 -40Z',W(c),t)+strich([...Array(22)].map((_,i)=>{const a=3.05-i%11*.27,r=i<11?40:31;return`M${(2+Math.cos(a)*r).toFixed(1)} ${(-60-Math.sin(a)*r).toFixed(1)}q5 -7 9 0t-6 5`}).join(''),h,1.5,'opacity=".8"'),
 strohhut:(c,h,t)=>flaeche('M-22 -40C-22 -52 -20 -60 -22 -66L-31 -64C-33 -52 -31 -42 -27 -36Z',W(c),t)+flaeche('M-30 -70C-30 -100 -14 -108 4 -108C26 -108 36 -96 36 -72Z',W('#e8c878'),'#6a4a1a')+flaeche('M-30 -80Q4 -72 36 -82L37 -70Q4 -62 -31 -70Z','#8a3a2a')+flaeche('M-58 -66Q-30 -78 4 -74Q40 -78 66 -64Q40 -56 4 -60Q-34 -56 -58 -66Z',W('#e8c878'),'#6a4a1a')+strich('M-46 -66q50 -9 100 1M-20 -96q20-8 44 0M-24 -88q26-6 54 0','#a8803a',1),
 sonnenhut:(c,h,t)=>HAARE.lang(c,h,t)+flaeche('M-34 -72C-34 -102 -16 -112 4 -112C28 -112 40 -98 40 -74Z',W('#ff7fae'),'#7a1f4a')+flaeche('M-86 -58Q-40 -84 4 -78Q52 -84 98 -56Q60 -48 4 -58Q-50 -48 -86 -58Z',W('#ff7fae'),'#7a1f4a')+flaeche('M-34 -82Q4 -72 40 -84L41 -72Q4 -62 -35 -70Z','#fff3dc')+`<g fill="#ffd84a" stroke="#a8701a"><circle cx="30" cy="-84" r="9"/><circle cx="30" cy="-84" r="3" fill="#d8353c"/></g>`,
 brilleoben:(c,h,t)=>HAARE.glatze(c,h,t)+'<g fill="#cfe8ff" fill-opacity=".5" stroke="#1a1418" stroke-width="2.200"><rect x="-10" y="-92" width="20" height="14" rx="6"/><rect x="14" y="-93" width="19" height="14" rx="6"/><path d="M10 -86h4M-10 -86l-16 8" fill="none"/></g>'
});
Object.assign(EIGEN,{
 ziege:()=>{const f='#f2ead8',d='#5a4a38',b=(k,x,c=f)=>`<g transform="translate(${x} -52)"><g class="${k}">${flaeche('M-6 -6C-7 14 -5 30 -5 44H7C8 28 8 10 7 -6Z',W(c),d,1.1)}${flaeche('M-6 43H8L9 52H-7Z','#3a2c22')}</g></g>`;
  return`<g class="fig">${b('l2',-30,'#cfc4ac')}${b('l1',26,'#cfc4ac')}${flaeche('M-50 -88q-14 -10 -10 -20 10 2 18 12z',W(f),d)}${flaeche('M-52 -72C-54 -98 -30 -102 0 -100C26 -102 46 -104 48 -84C50 -60 38 -44 20 -42C0 -36 -20 -40 -36 -46C-48 -46 -52 -58 -52 -72Z',W(f),d)}${flaeche('M-30 -99C-20 -84 4 -80 14 -100Z',W('#a8764a'),null)}${b('l1',-38)}${b('l2',34)}
  <g class="kopf">${flaeche('M50 -138C44 -158 30 -166 18 -164C30 -156 34 -146 38 -134Z',W('#a89a80'),d)}${flaeche('M58 -140C54 -162 42 -174 28 -174C42 -164 46 -150 48 -136Z',W('#c8b898'),d)}${flaeche('M26 -86C28 -108 34 -124 44 -136C54 -146 68 -142 74 -132C84 -124 98 -120 100 -112C100 -102 90 -98 78 -100C66 -100 62 -92 58 -78C50 -68 34 -72 26 -86Z',W(f),d)}${flaeche('M44 -130C32 -134 20 -130 14 -122C24 -118 36 -118 46 -122Z',W('#e0d4ba'),d)}${flaeche('M78 -100q2 18 10 24 4 -12 0 -25z',W('#d8ccb0'),d)}
  <circle cx="64" cy="-126" r="6.500" fill="#ffe28a" stroke="${d}"/><path d="M59 -126h10" stroke="#1a0f0a" stroke-width="3"/><ellipse cx="95" cy="-114" rx="2.500" ry="1.800" fill="#3a2420"/><g class="m0">${strich('M80 -104Q90 -102 98 -107','#3a2420',1.6)}</g><g class="mA">${flaeche('M78 -106Q90 -102 100 -108Q98 -92 86 -92Z','#5a1220',d)}</g><g class="mB">${flaeche('M78 -106Q90 -102 100 -108Q97 -98 86 -97Z','#5a1220',d)}</g><g class="mC">${flaeche('M84 -106Q90 -103 98 -107Q97 -96 88 -95Z','#5a1220',d)}</g></g></g>`},
 taube:()=>`<g class="fig">${strich('M-3 -14L-5 0M5 -14L6 0','#e8705c',2.4)}${flaeche('M-40 -20C-30 -30 -22 -36 -8 -38C6 -40 18 -34 18 -24C16 -12 4 -10 -8 -12C-20 -12 -30 -14 -40 -20Z',W('#8d94a8'),'#2f3444')}${flaeche('M-30 -22C-20 -32 -4 -32 4 -26C-4 -16 -18 -16 -30 -22Z',W('#6a7288'),'#2f3444')}<g class="kopf">${flaeche('M4 -34C6 -44 8 -54 18 -54C28 -54 28 -44 24 -36C22 -28 14 -24 8 -26Z',W('#4f8a7a'),'#2f3444')}<circle cx="20" cy="-48" r="3" fill="#ff9a3a"/><circle cx="20.500" cy="-48" r="1.400" fill="#111"/>${flaeche('M26 -48l10 3-10 3z','#3a3a44')}</g></g>`
});
/* Kleidung je nach Kapitel und Ort */
const BIGLU=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${flaeche('M-12 4Q-16 -14 0 -15Q16 -14 13 5Q8 14 0 13Q-9 13 -12 4Z',W('#c98f52'),'#4a2e14')}${flaeche('M-13 -24Q-22 -22 -20 -8Q-14 -4 -11 -14ZM13 -24Q22 -22 20 -8Q14 -4 11 -14Z',W('#7a4a28'),'#3a2210')}<circle cy="-19" r="13" fill="${W('#d8a468')}" stroke="#4a2e14"/><ellipse cy="-14" rx="7" ry="5.500" fill="#f6e8cc"/><circle cx="-5" cy="-22" r="2.300" fill="#1a0f0a"/><circle cx="5" cy="-22" r="2.300" fill="#1a0f0a"/><path d="M-3 -17h6l-3 4z" fill="#1a0f0a"/>${flaeche('M-10 -8Q0 -4 10 -8L10 -4Q0 0 -10 -4Z','#d8353c')}</g>`;
const hemd='<g fill="#ffe28a"><path d="M-16 -118l4 5 6-1-4 5 2 6-6-3-5 3 1-6-4-4 5-1zM16 -100l4 5 6-1-4 5 2 6-6-3-5 3 1-6-4-4 5-1zM-8 -88l3 4 5-1-3 4 1 5-5-2-4 2 1-5-3-3 4-1z"/></g>';
const KLEID={
 malte:S=>{const o={};if(S.ch>4&&S.ch<10)Object.assign(o,{sneaker:0,sohle:'#2f9c5a',schuh:'#1f6b3f'});
  if(S.scene==='wasser')Object.assign(o,{barfuss:1,oben:'#1fa0b8',unten:'#ff8a3a',extra:'<path d="M-22 -104Q2 -96 25 -104" fill="none" stroke="#c4ff5e" stroke-width="5"/>'});
  if(S.scene==='strand')o.barfuss=S.f.barfuss?1:0;
  if(S.ch===8&&S.f.uebel)Object.assign(o,{haut:'#c4d2a0',lippe:'#8a9a6a',lacht:0});
  if(S.f.liegtm)Object.assign(o,{liegt:S.f.liegtm>1?S.f.liegtm:1,schlaeft:S.f.augenzu?1:0});
  if(val2(S,'sitz'))o.sitzt=1;
  if(S.f.biglu)o.vorn=BIGLU(8,-88,1.05);return o},
 papa:S=>{const o={};if(S.ch>4&&S.ch<10)Object.assign(o,{sneaker:0,sohle:'#3a2a22',schuh:'#6a4a2a'});
  if(S.ch===7||S.ch===9)Object.assign(o,{oben:'#2f8fb0',tshirt:1,extra:hemd,unten:'#d8563c'});
  if(S.scene==='wasser'||(S.scene==='strand'&&S.f.barfuss))o.barfuss=1;
  if(S.f.creme)o.extra=(o.extra||'')+'<g fill="#fff" opacity=".9"><path d="M-8 -172q10-6 18 0l-2 6q-8-4-14 0zM8 -160q6 0 7 8l-6 2z"/></g>';
  if(S.f.liegtp)o.liegt=S.f.liegtp>1?S.f.liegtp:1;
  if(S.f.schlaf)o.schlaeft=1;
  if(val2(S,'sitz'))o.sitzt=1;return o},
 erwin:S=>S.scene==='bus'?{sitzt:1,weste:'#4f7a5a'}:{},hilde:S=>S.scene==='bus'?{sitzt:1,rock:0}:{},paco:S=>S.scene==='bus'?{sitzt:1}:{},
 taube:()=>({})
};
/* Sitzen die beiden gerade? Bus immer, Flugzeug nach dem Hinsetzen, Restaurant am Tisch */
const val2=(S,k)=>S.scene==='bus'||(S.scene==='kabine'&&S.f.sitz)||(S.scene==='restaurant'&&S.f.sitz)||(S.scene==='warten'&&S.f.sitz);
