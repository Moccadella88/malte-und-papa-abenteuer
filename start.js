/* Titelbild und Start */
document.querySelector('#titelbild').innerHTML=`<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMax slice"><defs>${G2('z1','#1f7fd0','#c8f0ff')}${G2('z2','#1b86b4','#5fd8d8')}</defs>`
 +R(0,0,960,600,'url(#z1)')+`<circle cx="770" cy="120" r="62" fill="#ffe45a"/><circle cx="770" cy="120" r="84" fill="#ffe45a" opacity=".25"/>`
 +wolke(90,150,1.1)+wolke(560,210,.8)+`<g transform="rotate(-8 240 120)">${flieger(70,120,.5)}</g>`
 +P('M0 372Q120 300 260 338T470 372V400H0Z','#6fa85a')+P('M620 372Q760 312 960 346V400H620Z','#5a9a5a')
 +R(0,366,960,130,'url(#z2)')+P('M0 400q60-12 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0M0 432q60-12 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0','none','stroke="#fff" stroke-width="4" opacity=".55"')
 +P('M0 478Q240 446 480 470T960 456V600H0Z','#f4dca0')+P('M0 478Q240 446 480 470T960 456','none','stroke="#fff" stroke-width="7" opacity=".8"')
 +palme(120,560,1.5)+palme(880,566,1.6)
 +`<g transform="translate(640 560)">${kofferD(0,0,'#e2553d',1.15)}</g>`
 +`<g transform="translate(556 566) scale(1.2)">${dummy({...FIGUREN.papa,id:'papa'})}</g><g transform="translate(436 572) scale(${1.2*(FIGUREN.malte.h||1)})">${dummy({...FIGUREN.malte,id:'malte'})}</g></svg>`;
/* Welche Fassung läuft hier? Auf GitHub Pages die Spielversion, sonst die Demo. */
const NUMMER='1.2',live=/\.github\.io$/.test(location.hostname),ver=document.querySelector('#version');
ver.innerHTML='<span></span> '+NUMMER;document.querySelector('#farbtipp').hidden=!/SamsungBrowser/.test(navigator.userAgent);ver.firstChild.dataset.de=live?'Spielversion':'Demoversion';
Spiel.init();
