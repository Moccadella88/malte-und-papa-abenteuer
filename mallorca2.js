/* WELT 1: "Urlaub auf Mallorca", Kapitel 6 bis 10. */

/* ================= 6. DER KLEINE UMWEG ================= */
TIPPS[6]=(f,h,s)=>{
 if(s==='hotelzi'){if(!f.tas)return['Die Strandtasche packen','Im Schrank liegen die Tasche und das Handtuch.'];
  return(f.gepackt||0)>2?['Zum Strand gehen','Die Tasche ist voll. Raus durch die Tür links.']:['Die Strandtasche packen','Nimm Wasser und Sonnencreme vom Tisch. Benutze dann jeden Gegenstand mit der Strandtasche.']}
 if(s==='huegel'){if(!f.zoe)return['Den Weg zum Strand finden',h('apfel')?'Die Ziege Zoe versperrt den Weg. Sie mag Äpfel.':'Die Ziege versperrt den Weg. Señor Tomeu hat vielleicht etwas für sie.'];
  if(!f.gesehen)return['Den Weg zum Strand finden','Schau durch das Fernrohr.'];
  return['Den Weg zum Strand finden','Benutze den Wegweiser. Links runter, an den Oliven vorbei.']}
 return['Etwas Kaltes trinken','Rede mit Bea. Papa will den Kaffee mit Eis zum LÖFFELN.']};
REDE[6]=f=>D({hotelzi:`papa: Handtuch, Wasser, Sonnencreme. Mehr braucht der Mensch nicht.
   malte: Und Internet.`,huegel:f.zoe?`papa: Laut meinem Handy sind wir mitten im Meer.
   malte: Laut meinen Füßen sind wir mitten in den BERGEN.`:`papa: Das ist kein Umweg. Das ist eine Entdeckungsreise.
   malte: Ich hab entdeckt, dass ich nicht mehr kann.`,strandbar:`papa: Fünf Kilometer! Aber die Aussicht!
   malte: Ich habe hauptsächlich deinen Rücken gesehen.`}[S_().scene]);
GIB[6]={apfel:()=>D(`papa: Nein, danke. Ich spare mich auf für ein Eis.`),wasserf:()=>D(`papa: Gluck, gluck. Danke!
   malte: Lass was drin!`)};
const rein=(i,t)=>async()=>{const f=F();drop(i);f.gepackt=(f.gepackt||0)+1;sfx('plopp');await D(t);if(f.gepackt>2)await D(`malte: Tasche voll! Ab zum Strand!`)};
KOMBI['handtuch+tasche']=rein('handtuch',`malte: Handtuch rein. Gerollt, nicht geknüllt. Papa guckt zu.`);
KOMBI['tasche+wasserf']=rein('wasserf',`malte: Wasser rein. Deckel zu. GANZ zu. Ich habe aus der Schule gelernt.`);
KOMBI['creme+tasche']=rein('creme',`malte: Sonnencreme rein.`);
KOMBI['apfel+tasche']='Den Apfel behalte ich in der Hand. Für Notfälle.';
SELBST.tasche='Ich passe rein! ... Aber Papa sagt, er trägt mich nicht bis zum Strand.';
SELBST.apfel='Ich hatte schon drei Pfannkuchen. Der Apfel ist für später.';
Object.assign(RAEUME.hotelzi,{
 async enter6(){const f=F();if(f.i1)return;f.i1=1;await card(6);await D(`papa: Das war ein Frühstück! Ich hatte vier Brötchen.
   malte: Sieben. Ich hab gezählt. Seit dem Zug zähle ich ALLES.
   papa: Jetzt packen wir die Strandtasche und gehen an den Strand!`)},
 async schrank(){const f=F();if(f.tas)return D(`malte: Nur noch Papas Hemden. Alle mit Sternen. Er ist sein eigenes Sternehotel.`);f.tas=1;sfx('plopp');give('tasche');give('handtuch');return D(`malte: Die Strandtasche und ein Handtuch. Das Handtuch kommt rein. Und dann noch Wasser und Sonnencreme.`)},
 async los6(){const f=F();if(!((f.gepackt||0)>2))return D(`malte: Erst die Strandtasche packen: Handtuch, Wasser, Sonnencreme. Sonst sind wir da und haben nur uns.`);await D(`papa: Zum Strand geht es geradeaus. Zehn Minuten.
    malte: Easy.
    papa: ABER! Ich habe gehört, hier rechts geht es AUCH zum Strand. Ein kleiner Umweg. Mit Aussicht!
    malte: Papa. "Kleiner Umweg" hast du auch beim Möbelhaus gesagt.`);await card(0,'Vierzig Minuten später');return go('huegel',150,372,1)},
 /* Kapitel 8 */
 async enter8(){const f=F();if(f.i1)return;f.i1=1;await card(8);await D(`malte: Sechs Uhr morgens. Wer hat sich DAS ausgedacht?
   malte: Ach so. Die Delfine.
   malte: Papa! PAPA! Wir müssen los! ... Und ich sehe nichts.`)},
 async licht(){const f=F();if(f.licht)return D(`malte: Es wird langsam hell. Sehr langsam. Die Sonne ist auch kein Morgenmensch.`);f.licht=1;sfx('plopp');redraw();return D(`malte: Vorhang auf! ... Okay, viel heller wird es nicht. Aber jetzt sehe ich wenigstens, wo Papa schnarcht.`)},
 async wecken8(){const f=F();if(!f.liegtp)return D(`papa: Frühstück?
     malte: Gibt es erst um acht. Da sind wir schon auf dem Meer.
     papa: Kein ... Frühstück? *schluchz*`);if(!f.licht)return D(`papa: Chrrr ... Licht aus ... chrrr ...
     malte: Es IST aus! Ich mach mal den Vorhang auf.`);
  await D(`papa: Chrrrr ...
   malte: Der Kaffee-Trick klappt nicht zweimal. Ich brauche was Neues.`);await wahlbis(['Papa! Frühstücksbuffet!','Papa! DELFINE!','Papa, ich habe deinen Bart gebügelt.'],[`papa: Chrrr ... ist erst um acht ... chrrr ...
    malte: Er kennt die Öffnungszeiten IM SCHLAF.`,`papa: DELFINE! Wo? Wie spät? Wer bin ich?`,`papa: Chrrr ... aber bitte nur auf Stufe eins ... chrrr ...`],1);f.liegtp=0;f.schlaf=0;put('papa',400,362,1);Spiel.recast();sfx('treffer');return D(`papa: Ich bin wach. Mein linker Arm noch nicht. Der ist eingeschlafen.
   malte: Wo sind die Tickets?
   papa: An einem sicheren Ort. Ich weiß nur nicht mehr, an welchem.`)},
 async los8(){const f=F();if(f.liegtp)return D(`malte: Ohne Papa? Verlockend. Aber allein darf ich nicht aufs Boot.`);if(!has('tickets'))return D(`papa: Hast du die Tickets?
    malte: Hast DU die Tickets?
    papa: Sie sind an einem sicheren Ort ...
    malte: Ich such ja schon.`);await D(`papa: Der Steg ist nur einen Kilometer weit weg.
    malte: Bei dir ist "nur einen Kilometer" eine DROHUNG.`);return go('promenade',160,366,1)}});
RAEUME.huegel={musik:2,walk:[60,800,352,390],cast:S=>[{id:'tomeu',x:280,y:352,dir:1},{id:'ziege',x:S.f.zoe?720:620,y:S.f.zoe?350:366,dir:-1}],
 async enter(){if(F().i2)return;F().i2=1;await D(`malte: Papa. Wo ist der Strand?
  papa: Der muss hier irgendwo sein.
  malte: Hier ist ein BERG. Strände sind normalerweise UNTEN.
  papa: Genieß die Natur!
  ziege: Mäh.
  malte: Die Natur steht mitten im Weg.`)},
 hs:[
  {id:'meerh',n:'Meer (weit weg)',r:[0,190,250,46],at:[200,366],d:'look',look:'Da hinten. GANZ da hinten. Das Meer. Es lacht uns aus.'},
  {id:'wegweiser',n:'Wegweiser',r:[374,146,240,100],at:[480,364],d:'use',exit:1,look:'"Playa?" nach rechts. "¿Playa?" nach links. Sogar das Schild hat Fragezeichen.',use:()=>RAEUME.huegel.gehen()},
  {id:'fernrohr',n:'Fernrohr',r:[824,196,84,136],at:[790,366],dir:1,d:'use',look:'Ein Aussichtsfernrohr. Ohne Münzschlitz! Mallorca ist großzügig.',use:()=>F().zoe?(F().gesehen=1,sfx('ding'),D(`malte: Ich seh den Strand! Sonnenschirme! Und da: eine Bar mit EIS!
     papa: Wo lang?
     malte: Links runter, an den drei Olivenbäumen vorbei. Merk dir: LINKS, Olive, runter.`)):D(`malte: Da steht die Ziege davor. Sie guckt, als wäre das IHR Fernrohr.`)},
  {a:'tomeu',at:[360,368],dir:-1,d:'talk',look:'Señor Tomeu. Sein Hut ist älter als Papa. Sein Lächeln auch.',talk:async()=>{const f=F();await D(`malte: ¡Bon dia! Ist das hier der Weg zum Strand?
     tomeu: Ja, ja. Alle Wege führen zum Strand. Manche brauchen nur drei Tage.
     papa: Siehst du?
     tomeu: Die Ziege heißt Zoe. Sie lässt niemanden vorbei, der ihr nichts anbietet. Sie arbeitet hier als ZOLL-Ziege.`);if(!has('apfel')&&!f.zoe){f.apfel=1;await D(`tomeu: Hier, nimm einen Apfel. Du siehst aus wie jemand, der gleich einen braucht.`);give('apfel')}}},
  {a:'ziege',at:[510,372],dir:1,d:'talk',look:'Eine Ziege. Sie kaut. Auf nichts. Aus Prinzip.',talk:()=>D(F().zoe?`ziege: Mäh!
     malte: Sie sagt, der Apfel war bio.`:`malte: Dürfen wir mal durch?
     ziege: Mäh.
     malte: Warum nicht?
     ziege: Mäh.
     malte: Papa, sie ist total zickig.
     papa: Das liegt in der Familie.`),take:'Eine Ziege im Hotelzimmer? Ich habe schon einen Mitbewohner mit Bart.',use:()=>D(`malte: Schieben bringt nichts. Die hat Allradantrieb.`),
   items:{apfel:async()=>{const f=F();drop('apfel');sfx('schluck');await D(`ziege: MÄÄÄH! *knusper*`);f.zoe=1;await walk('ziege',720,350);face('ziege',-1);sfx('ding');await D(`malte: Zoe ist jetzt meine Bestie.
     papa: So wild sieht sie gar nicht aus.
     malte: BESTIE! Beste Freundin, Papa!`)},wasserf:'Zoe trinkt nur stilles Wasser. Das hier ist ihr zu laut.',tasche:()=>D(`malte: NEIN, Zoe! Nicht das HANDTUCH fressen!`)}}],
 async gehen(){const f=F();if(!f.zoe)return D(`ziege: Mäh!
    malte: Erst müssen wir an der Ziege vorbei.`);if(!f.gesehen)return D(`malte: Zwei Schilder, zwei Richtungen, null Ahnung. Von da hinten könnte man was SEHEN. Mit dem Fernrohr.`);
  await wahlbis(['Rechts rauf!','Links runter, an den Oliven vorbei!','Papas Gefühl folgen!'],[`papa: Noch höher? Da oben ist es ja noch schöner!
   malte: Und noch weiter weg vom Wasser. Zurück!`,`malte: Links. Olive, Olive, Olive ... RUNTER!`,`papa: Mein Gefühl sagt: geradeaus.
   malte: Geradeaus ist eine MAUER, Papa.`],1);await card(0,'Fünf Kilometer später');await D(`malte: Fünf. Kilometer. FÜNF.
   papa: Zehn Minuten wären es direkt gewesen.
   malte: Aber dann hätten wir Zoe nie kennengelernt.
   papa: Das ist die richtige Einstellung!
   malte: Trotzdem minus zweitausend Aura.`);return go('strandbar',180,368,1)}};
RAEUME.strandbar={musik:6,walk:[60,900,352,390],cast:S=>[{id:'bea',x:480,y:344,dir:1}],
 async enter(){if(F().i3)return;F().i3=1;await D(`malte: STRAND! SAND! SCHATTEN!
   papa: Und eine Bar. Ich brauche einen Eiskaffee.
   malte: Und ich eine Apfelschorle. Eine große. Eine in Badewannengröße.`)},
 hs:[
  {id:'meers',n:'Meer',r:[570,200,90,60],at:[640,364],d:'look',look:'Das Meer! Gleich, Meer! Ich trinke nur schnell was!'},
  {id:'tafels',n:'Getränketafel',r:[288,172,104,60],at:[340,364],d:'look',look:'"Café con hielo" und "Café helado". Beides klingt nach Eiskaffee. Eins davon ist eine Falle.'},
  {id:'tischs',n:'Tisch',r:[612,262,170,80],at:[640,372],d:'look',look:'Ein Tisch im Schatten. Meine Füße weinen vor Glück.'},
  {id:'schirms',n:'Sonnenschirm',r:[770,166,140,60],at:[820,368],d:'look',look:'Ein Sonnenschirm. Der einzige Schirm, der bei gutem Wetter arbeitet.'},
  {a:'bea',at:[570,368],dir:-1,d:'talk',look:'Bea von der Bar Olé-Olé. Sie schüttelt Getränke im Takt.',talk:()=>RAEUME.strandbar.bestell()}],
 async bestell(){const f=F();await D(`bea: ¡Hola! Ihr seht aus, als hättet ihr einen Umweg gemacht.
   malte: Sieht man das?
   bea: Dein Papa hat ein Olivenblatt im Bart.
   bea: Was bekommt er?`);await wahlbis(['Einen Café con hielo!','Einen Café helado!','Einen Eimer Wasser.'],[`bea: Bitte. Heißer Kaffee und ein Glas Eiswürfel.
   papa: Das ist kein Eiskaffee. Das ist ein Kaffee, der friert.`,`bea: Kaffee mit VANILLEEIS und Sahne! Kommt sofort!
   papa: Ich liebe dieses Land.`,`bea: Zum Trinken oder zum Reinsetzen?
   papa: Beides klingt gut.`],1);await D(`bea: Und du, junger Wanderer?`);await wahlbis(['Einen Apfel und eine Schorle, getrennt.','Eine Apfelschorle, bitte!','Einen Kaffee. Schwarz wie Papas Socken.'],[`bea: Das Zusammenrühren musst du dann selber machen.`,`bea: Eine große Apfelschorle! Mit Schirmchen!`,`papa: In acht Jahren.`],1);f.essen=1;redraw();sfx('prost');await D(`malte: *schlüüürf* ... Diese Apfelschorle hat mir das Leben gerettet.
   papa: *löffel* ... Auf den Umweg!
   malte: Auf ZOE!
   papa: Und jetzt laufen wir am Strand entlang zurück zum Hotel.
   malte: Laufen? SCHON WIEDER?`);return ch(7)}};

/* ================= 7. WELLEN! ================= */
TIPPS[7]=(f,h,s)=>{
 if(!f.tuch)return['Endlich ins Wasser','Leg zuerst das Strandtuch unter den Sonnenschirm.'];
 if(!f.creme)return['Endlich ins Wasser','Benutze die Sonnencreme mit Papa.'];
 if(!f.runde1)return['Endlich ins Wasser',s==='wasser'?'Benutze die Welle.':'Rein ins Meer!'];
 if(f.liegtp){if(h('eimervoll'))return['Papa wieder ins Wasser holen','Papa liegt da so trocken. Benutze den vollen Eimer mit ihm.'];
  if(h('eimer'))return['Papa wieder ins Wasser holen','Füll den Eimer am Meer.'];
  return['Papa wieder ins Wasser holen',h('muschel')?'Lina am Strand braucht für ihre Burg eine Muschel. Vielleicht tauscht sie.':'Lina am Strand hat einen Eimer.']}
 return['Die Riesenwelle','Geh ins Wasser und benutze die Welle.']};
REDE[7]=f=>D(f.liegtp?`malte: Papa! Komm wieder rein!
   papa: Gleich. Ich werde gerade knusprig.
   malte: Er liegt da wie ein Grillwürstchen. Da hilft nur kaltes Wasser. VIEL kaltes Wasser.`:S_().scene==='wasser'?`papa: Huuuu, ist das frisch!
   malte: Das ist nicht frisch, das ist EPISCH!`:!f.tuch?`papa: Erst das Handtuch, dann eincremen, dann das Meer.
   malte: Du bist wie ein Tutorial, das man nicht überspringen kann.`:!f.creme?`papa: Ohne Sonnencreme gehe ich nirgends hin.`:`papa: Bereit? Dann nichts wie rein!`);
GIB[7]={creme:async()=>{const f=F();if(!f.tuch)return D(`papa: Erst das Handtuch hinlegen. Dann schmieren.`);drop('creme');f.creme=1;sfx('quietsch');Spiel.recast();await D(`papa: Du bist eingecremt. Jetzt ich. Bitte auch ins Gesicht.
   malte: Okay. Halt still. ... Fertig!
   papa: Wie sehe ich aus?
   malte: Wie ein Schneemann, der sich verlaufen hat.
   papa: Dann ab ins WASSER!`)},
 eimervoll:async()=>{const f=F();if(!f.liegtp)return;await D(`malte: *flüster* Drei ... zwei ... eins ...`);drop('eimervoll');sfx('plopp');await wait(200);f.liegtp=0;f.schlaf=0;put('papa',800,366,-1);Spiel.recast();Spiel.wackel('papa');sfx('treffer');await D(`papa: WAAAAAAAAH! KALT! KALT! KALT!
   malte: Guten Morgen, Papa! Du warst gerade nicht ganz dicht.
   lina: HAHAHA! Zehn von zehn!
   papa: Na WARTE! Jetzt komme ich ins Wasser! Und dann gibt es RACHE!
   malte: Genau das war der Plan.`)},
 muschel:'Papa hört das Meer auch ohne Muschel. Er liegt ja direkt daneben.',eimer:'Leer bringt das nichts. Da muss erst Meer rein.'};
SELBST.creme='Papa hat mich schon eingecremt. Ich rutsche beim Gehen.';
SELBST.muschel='Rauschhh ... Ich höre das Meer! Es sagt: "Komm wieder reeeein."';
SELBST.eimervoll='Über MICH? Nein, nein. Der ist reserviert.';
RAEUME.strand={musik:6,walk:[60,900,350,388],cast:S=>[{id:'lina',x:440,y:352,dir:-1},...(S.f.liegtp?[{id:'papa',x:876,y:366,dir:1}]:[])],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(7);await D(`papa: Schuhe aus, Füße ins Wasser, und dann schön am Strand entlang zurück zum Hotel.
   malte: Das kitzelt! Das Wasser zieht mir den Sand unter den Füßen weg!
   malte: Papa ... Papa, schau mal ... DIE WELLEN!
   papa: Dein erstes Mal am Meer mit richtig großen Wellen. Und?
   malte: Das ist das KRASSESTE, was ich je gesehen habe! Ich will da rein! JETZT! SOFORT! GESTERN!`)},
 hs:[
  {id:'insmeer',n:'Meer',r:[60,196,540,104],at:[300,352],d:'use',exit:1,look:'Wellen! Richtige Wellen! Die sind so hoch wie ich! Fast!',use:()=>RAEUME.strand.insWasser(),items:{eimer:async()=>{drop('eimer');sfx('schluck');give('eimervoll');await D(`malte: Einmal Meer zum Mitnehmen, bitte.`)}}},
  {id:'hotels',n:'Hotels',r:[620,100,330,60],at:[700,360],d:'look',look:'Da hinten ist unser Hotel. Es kann warten.'},
  {id:'schirmp',n:'Sonnenschirm',r:[728,170,146,60],at:[740,368],dir:1,d:'use',look:'Ein perfekter Platz. Schatten für Papa, Meer für mich.',...alle(()=>D(F().tuch?`malte: Unser Hauptquartier.`:`malte: Hier muss das Strandtuch hin.`)),items:{handtuch:()=>RAEUME.strand.tuch()}},
  {id:'sandp',n:S=>S.f.tuch?'Strandtuch':'Platz im Schatten',if:S=>!S.f.liegtp,r:[650,336,220,40],at:[620,372],dir:1,d:'look',look:S=>S.f.tuch?'Unser Strandtuch. Schon jetzt mehr Sand als Tuch.':'Schöner, freier Sand. Da fehlt ein Tuch.',items:{handtuch:()=>RAEUME.strand.tuch()}},
  {id:'burg',n:'Sandburg',r:[276,262,108,78],at:[230,368],dir:1,d:'look',look:S=>S.f.muschelb?'Jetzt mit Muschel. Fünf Sterne, Meerblick.':'Eine Sandburg mit drei Türmen. Es fehlt was Schickes obendrauf.',use:'Nicht drauftreten! Das wäre Hausfriedensbruch. BURGfriedensbruch!'},
  {a:'lina',at:[520,370],dir:-1,d:'talk',look:'Ein Mädchen mit Sandburg. Sie baut besser als manche Firma.',talk:()=>D(F().muschelb?`lina: Meine Burg hat jetzt eine KLINGEL! Danke!`:`malte: Coole Burg!
     lina: Danke! Ich bin Lina. Mir fehlt nur noch eine große Muschel. Für ganz oben.
     malte: Brauchst du den Eimer noch?
     lina: Für eine richtig große Muschel kannst du ihn haben. Aber die gibt es nur unter den Wellen.`),
   items:{muschel:async()=>{const f=F();drop('muschel');f.muschelb=1;sfx('ding');give('eimer');redraw();await D(`lina: WOW! Die ist ja riesig!
     malte: Selbst getaucht.
     lina: Hier, der Eimer. Was hast du vor?
     malte: Siehst du den schlafenden Mann da drüben?
     lina: Oh. OH! Darf ich zugucken?`)}}}],
 async tuch(){const f=F();if(f.tuch)return;drop('handtuch');f.tuch=1;sfx('plopp');redraw();return D(`malte: Basis errichtet!
   papa: Sehr schön. Und jetzt: eincremen!
   malte: Und DANN Wellen?
   papa: Und dann Wellen.`)},
 async insWasser(){const f=F();if(!f.tuch)return D(`papa: Halt! Erst das Handtuch hinlegen. Ich bin doch kein Garderobenständer.`);if(!f.creme)return D(`papa: Stopp! Erst Sonnencreme!
    malte: Das Meer WARTET, Papa!`);return go('wasser',420,372,1)}};
RAEUME.wasser={musik:4,walk:[120,840,358,388],schaukel:.5,solo:S=>!!S.f.liegtp,
 async enter(){const f=F();if(f.i2)return;f.i2=1;await D(`malte: AAAAAH! HAHAHA! Die hat mich fast umgeschubst!
   papa: Halt dich gut fest! Und immer in meiner Nähe bleiben!
   malte: Da kommt die nächste!`)},
 hs:[
  {id:'welle',n:S=>S.f.gross?'RIESENWELLE':'Welle',r:[60,150,840,90],at:[480,372],d:'use',look:'Sie kommt. Sie wächst. Sie schäumt vor Wut. Ich LIEBE sie.',...alle(()=>RAEUME.wasser.welle())},
  {id:'zumstrand',n:'Zurück zum Strand',r:[0,270,110,120],at:[140,372],dir:-1,d:'use',exit:1,use:()=>go('strand',300,360,1)}],
 async welle(){const f=F();
  if(!f.runde1){await D(`malte: Eine kleine Welle! Was mache ich?`);await wahlbis(['Drüberhüpfen!','Weglaufen!','Sie grüßen!'],[`malte: HOPP! Easy!`,`malte: Vor einer Babywelle? Nie im Leben.`,`malte: Hallo, Welle! ... *blubb* ... Sie hat zurückgegrüßt. Mitten ins Gesicht.`],0);sfx('treffer');Spiel.wackel('malte');await D(`papa: Die nächste ist größer!`);await wahlbis(['Stehen bleiben wie ein Fels!','Mit dem Bauch drauflegen und reiten!'],[`malte: Ich bin ein Feeeee ... *platsch* ... Ich bin ein Kieselstein.`,`malte: WUHUUUU! Ich bin ein SURFBRETT!`],1);sfx('zug');Spiel.wackel('malte');await D(`papa: Achtung, die ist RICHTIG groß!`);await wahlbis(['Papa als Mauer benutzen!','Luft anhalten und DRUNTERTAUCHEN!'],[`papa: *platsch* ... Ich habe jetzt einen Fisch im Hemd.`,`malte: *blubb* ... *blubb* ... PUAAH! Unter der Welle ist es ganz STILL! Und schau mal, was ich gefunden habe!`],1);sfx('ding');give('muschel');f.runde1=1;await D(`papa: Eine Riesenmuschel! Stark!
    papa: Puh. Ich gehe mal kurz raus und sonne mich ein bisschen.
    malte: Was? JETZT? Es fängt doch gerade erst an!
    papa: Nur fünf Minuten.`);await walk('papa',-100,370);f.liegtp=22;f.schlaf=1;return D(`malte: "Fünf Minuten." Ich kenne Papas fünf Minuten. Die haben Überlänge.
    malte: Ich hole ihn wieder rein. Aber wie?`)}
  if(f.liegtp)return D(`malte: HOPP! ... Macht Spaß. Aber zu zweit macht es DOPPELT Spaß. Ich hole Papa.`);
  f.gross=1;redraw();sfx('zug');await D(`papa: Malte ... siehst du DIE da?
   malte: Das ist keine Welle. Das ist ein HOCHHAUS!
   papa: Was machen wir?`);await wahlbis(['Zurück zum Strand!','ZUSAMMEN reinspringen!'],[`malte: Nein. Wir haben den Koffer besiegt. Wir schaffen auch DIE.`,`malte: DREI! ZWEI! EINS!
   papa: POPOBOMBEEEEE!`],1);sfx('treffer');Spiel.wackel('malte');Spiel.wackel('papa');await wait(500);sfx('plopp');f.gross=0;redraw();await D(`malte: PUAAAAAH! WAR DAS KRASS!
   papa: Ich habe Wasser in der Nase, im Ohr und in einem dritten Ohr, das ich noch gar nicht kannte.
   malte: NOCH MAL!`);await card(0,'Siebenundvierzig Wellen später');await D(`papa: Malte. Deine Finger sehen aus wie Rosinen.
   malte: Nur noch EINE!
   papa: Morgen früh sehen wir Delfine. SEHR früh.
   malte: Okay. Aber heute war der beste Tag. Plus eine Million Aura, Papa.`);return ch(8)}};

/* ================= 8. DELFINE IN SICHT ================= */
TIPPS[8]=(f,h,s)=>{
 if(s==='hotelzi')return!f.licht?['Papa wecken','Es ist zu dunkel. Benutze den Balkon, um die Vorhänge aufzuziehen.']:f.liegtp?['Papa wecken','Rede mit Papa. Was macht ihn heute richtig munter?']:!h('tickets')?['Die Tickets finden','Schau im Schrank nach.']:['Zum Steg','Raus durch die Tür.'];
 if(s==='promenade')return['Den Steg finden',f.fisch?'Folge dem Wegweiser. Fisch, Möwen, Meer.':'Frag den Fischer nach dem Weg.'];
 if(s==='steg')return['Aufs Boot kommen','Gib der Kapitänin die Tickets.'];
 if(s==='boot')return f.zurueck?['Ausruhen','Leg dich wieder auf die Bank.']:f.stopp?['Delfine sehen','Hoch aufs Deck!']:!f.kek?['Malte helfen',h('ingwer')?'Gib Malte die Ingwerkekse.':'In der Vorratskiste ist etwas gegen Übelkeit.']:['Malte helfen','Der Blick auf den Horizont hilft. Benutze das Fenster.'];
 return f.delfine?['Weiterfahren','Geh zurück in die Kajüte.']:['Delfine suchen','Schau dir alle Stellen im Wasser an, wo es blubbert.']};
REDE[8]=f=>S_().scene==='hotelzi'?RAEUME.hotelzi.wecken8():D({promenade:`papa: Mein Magen spielt Schlagzeug.
   malte: Meiner spielt Dudelsack.`,steg:`papa: Pünktlich! Ohne Frühstück, aber pünktlich!`,boot:f.zurueck?`papa: Leg dich hin, Großer. Ich passe auf.`:f.stopp?`malte: Komm, Papa! Hoch aufs Deck!`:`malte: Uuuuh. Papa. Der Boden bewegt sich. Und mein Bauch bewegt sich ANDERSHERUM.
   papa: Du bist ein bisschen seekrank. Bleib liegen. Ich hole dir was.`,deck:f.delfine?`papa: So was vergisst man nie.`:`papa: Halt dich am Geländer fest. Und schau nach Blubberblasen.`}[S_().scene]);
GIB[8]={ingwer:async()=>{const f=F();drop('ingwer');f.kek=1;sfx('schluck');await D(`papa: Hier. Ingwerkekse. Langsam kauen.
   malte: *knusper* ... Schmeckt wie ein Keks, der sauer auf mich ist.
   papa: Und? Besser?
   malte: Ein bisschen. Von voll schlecht zu halb schlecht.
   papa: Jetzt noch auf den Horizont schauen. Der wackelt nicht.`)}};
SELBST.tickets='Ich fächle mir Luft zu. Um sechs Uhr morgens. Was mache ich hier eigentlich?';
SELBST.ingwer='Mein Magen sagt ja. Mein Herz sagt: Die sind für Malte.';
Object.assign(RAEUME.promenade,{
 async gehen(){const f=F();if(!f.fisch)return D(`malte: Dahinter gibt es drei Wege. Ich frag lieber den Fischer. Sonst landen wir wieder bei der Ziege.`);
  const W=[[['Dem Geruch von frischem Brot nach.','Dem Geruch von Fisch nach.','Dem Geruch von Papa nach.'],[`papa: Broooot ...
    malte: Papa, nein! Zurück! PLATZ!`,`malte: Bäh. Perfekt. Noch 600 Meter!`,`papa: Ich habe geduscht! ... Vorgestern.`],1],[['Den Möwen nach.','Der Katze nach.','Dem Mond nach.'],[`malte: Die schreien wie Papa beim Fußball. Noch 300 Meter!`,`malte: Die Katze geht nach Hause und legt sich hin. Kluge Katze.`,`papa: Der Mond ist 384.000 Kilometer weg.
    malte: Für dich ist das ein kleiner Umweg, Papa.`],0],[['Zum großen Grünen.','Zum großen Grauen.','Zum großen Blauen.'],[`malte: Das ist ein Golfplatz.`,`malte: Das ist ein Parkhaus. Mir graut es davor.`,`malte: Das MEER! Und da ist der Steg!`],2]];
  sfx('ding');for(const [l,a,ok] of W)await wahlbis(l,a,ok);await D(`papa: Ein Kilometer! Und kein einziger Umweg!
   malte: Das schreibe ich in mein Tagebuch.`);return go('steg',130,366,1)},
 async paco10(){await D(`paco: Shuttle für Señor Apap und Etlam! Kennt ihr die?
   papa: Apap? Klingt griechisch.
   malte: Papa. Das ist RÜCKWÄRTS.`);await wahlbis(['Apap ist Papa! Und Etlam ist Malte!','Wir heißen heute Apap und Etlam.','Vielleicht sind das Zwillinge?'],[`paco: Ahhh! Ich habe das Schild von hinten beschriftet!
   malte: Das kann auch nur dir passieren, Ocap.
   paco: Wer ist Ocap?`,`paco: Aha! Und könnt ihr das beweisen?
   papa: Nein. Ich weiß ja selbst nicht, wer das ist.`,`papa: Dann warten wir, bis sie kommen.
   malte: Papa. Bitte.`],0);sfx('auto');return go('bus',434,346,1)}});
RAEUME.steg={musik:2,walk:[60,900,352,388],cast:S=>[{id:'carmen',x:500,y:356,dir:-1}],
 async enter(){if(F().i3)return;F().i3=1;await D(`malte: Zwei Boote. Ein Schwan und eins mit Motor.
   papa: Bitte nicht der Schwan.
   carmen: ¡Buenos días! Wer will Delfine sehen?`)},
 hs:[
  {id:'schwan',n:'Schwanenboot',r:[186,206,126,102],at:[250,366],d:'look',look:'Ein Tretboot in Schwanenform. Mir schwant nichts Gutes.',use:()=>D(`papa: Da müsste ich ja TRETEN.
     malte: Ohne Frühstück kommst du damit bis zur Boje.`)},
  {id:'delfinb',n:'Delfin-Express',r:[640,186,240,130],at:[700,366],d:'use',exit:1,look:'Der Delfin-Express! Ein richtiges Boot!',use:()=>D(`carmen: Erst die Tickets, dann die Planken!`)},
  {id:'carmenp',n:'Poller',r:[352,286,34,50],at:[400,366],dir:-1,d:'look',look:'Ein Poller. Er steht hier und bindet Boote fest. Ein sehr verbindlicher Typ.'},
  {a:'carmen',at:[410,368],dir:1,d:'talk',look:'Kapitänin Carmen. Sie kennt jede Welle persönlich.',talk:()=>D(`malte: Sehen wir ganz SICHER Delfine?
     carmen: Delfine haben keinen Terminkalender. Aber sie sind neugierig.
     carmen: Wird einem von euch leicht schlecht?
     malte: Mir nicht.
     carmen: Das sagen sie alle. In der Vorratskiste sind Ingwerkekse. Nur falls.`),
   items:{tickets:async()=>{drop('tickets');sfx('kasse');await D(`carmen: Zwei Tickets! Willkommen an Bord! Leinen los!
     malte: Los geht's! Das wird VOLL ...`);sfx('auto');await card(0,'Zehn Minuten später');const f=F();f.uebel=1;f.liegtm=50;S_().ctrl='papa';return go('boot',620,366,-1)}}}]};
RAEUME.boot={musik:2,walk:[60,890,350,388],schaukel:S=>S.f.stopp?.2:1.3,
 cast:S=>S.f.liegtm&&S.ctrl==='papa'?[{id:'malte',x:470,y:328,dir:1}]:[],
 async enter(){const f=F();if(!f.i4){f.i4=1;await D(`malte: ... voll SCHLECHT. Uuuuh.
    papa: Oh je. Da geht wohl die Welle mit dir durch.
    malte: Mir ist so schlecht. Ich will einfach nur schlafen. Kann man das Meer kurz ausmachen?`);f.augenzu=1;return}
  if(f.zurueck)return D(`carmen: Weiter geht's! Festhalten!
    malte: Oh nein. Es geht wieder los. Ich leg mich lieber gleich hin.`,{carmen:'Kapitänin Carmen'})},
 hs:[
  {id:'fensterb',n:'Fenster zum Horizont',r:[250,76,170,104],at:[600,366],dir:-1,d:'use',look:'Der Horizont. Eine ganz gerade Linie. Das Einzige hier, was stillhält.',...alle(()=>RAEUME.boot.horizont())},
  {id:'ring',n:'Rettungsring',r:[444,8,72,52],at:[600,366],d:'look',look:'Ein Rettungsring. Sieht aus wie ein Donut.'},
  {id:'vorrat',n:'Vorratskiste',r:[644,256,84,76],at:[770,368],dir:-1,d:'open',look:'"Vorräte". Das schönste Wort auf einem Schiff.',...alle(()=>S_().ctrl==='papa'?hol('ingwer','ing',`papa: Ingwerkekse! Gegen Seekrankheit. Und gegen Papas Hunger. ... Nein. Die sind für Malte.`,`papa: Nur noch ein Netz und ein sehr altes Käsebrot. Ich bin stark. Ich bin stark.`)():D(`malte: Essen? Bitte sag nicht mal das WORT Essen.`))},
  {id:'bankm',n:'Bank',if:S=>S.ctrl==='malte',r:[140,206,430,120],at:[600,364],dir:-1,d:'use',look:'Die Bank. Meine neue Bestie. Sorry, Zoe.',...alle(()=>F().zurueck?RAEUME.boot.hinlegen():D(`malte: Jetzt hinlegen? Es gibt DELFINE!`))},
  {id:'zumdeck',n:'Zum Deck',r:[798,56,126,246],at:[840,364],dir:1,d:'use',exit:1,look:'Die Treppe zum Deck.',use:()=>F().zurueck?D(`malte: Lieber nicht. Meine Beine sind Wackelpudding.`):F().stopp?(S_().ctrl='malte',go('deck',180,364,1)):D(`papa: Erst muss es Malte besser gehen.`)}],
 async horizont(){const f=F();if(S_().ctrl==='malte')return D(`malte: Der Horizont hält still. Wenigstens einer.`);if(f.stopp)return D(`papa: Wir haben angehalten! Ab aufs Deck!`);if(!f.kek)return D(`papa: Der Horizont hilft gegen Seekrankheit. Aber erst braucht Malte etwas im Bauch. In der Vorratskiste ist vielleicht was.`);
  await D(`papa: Schau mal raus, Malte. Ganz weit hinten, zum Horizont.`);f.augenzu=0;Spiel.recast();await wahlbis(['Und jetzt an Mayonnaise denken.','Und jetzt ganz tief einatmen.','Und jetzt im Kreis drehen.'],[`malte: PAPA!!! Uuuuuh ...`,`malte: Einatmen ... ausatmen ... Okay. Das hilft echt.`,`malte: Mir dreht sich schon ALLES!`],1);await wait(400);f.stopp=1;f.uebel=0;f.liegtm=0;redraw();Spiel.schaukel(.2);sfx('gong');put('malte',470,362,1);Spiel.recast();return D(`carmen: Motor aus! Alle Mann an Deck! Ich habe eine FLOSSE gesehen!
   malte: EINE FLOSSE?! Mir geht es gut! Mir geht es SUPER!
   papa: Eine Wunderheilung.`,{carmen:'Kapitänin Carmen'})},
 async hinlegen(){const f=F();await D(`malte: Ich leg mich wieder hin.`);f.liegtm=50;f.uebel=1;f.augenzu=1;S_().ctrl='papa';S_().pos={x:620,y:364,dir:-1};Spiel.recast(true);await D(`papa: Und? Hat es sich gelohnt?
   malte: Delfine: zehn von zehn. Boot: zwei von zehn.
   papa: Und das frühe Aufstehen?
   malte: Fünf von zehn. Wegen deiner Frisur.
   papa: Schlaf ein bisschen, Großer.
   malte: Papa? ... Danke für die Delfine.`);await wait(500);return ch(9)}};
const blubb=(k,t)=>async()=>{const f=F();f[k]=1;redraw();sfx('plopp');await D(t)};
RAEUME.deck={musik:4,walk:[60,900,352,388],schaukel:.25,
 async enter(){if(F().i5)return;F().i5=1;await D(`malte: Frische Luft! Und so viel BLAU!
   papa: Da vorne blubbert es. An drei Stellen!
   malte: Wo sind sie? WO?`)},
 hs:[
  {id:'blub1',n:'Blubberblasen links',if:S=>!S.f.b0&&!S.f.delfine,r:[250,206,100,44],at:[300,362],d:'look',...schau(blubb('b0',`malte: Da! Da kommt was hoch!
     stimme: *prust* Guten Morgen! Hat jemand meine Flosse gesehen?
     malte: Das war die FLOSSE? Ein Taucher! Reingefallen.
     papa: Er auch.`))},
  {id:'blub2',n:'Blubberblasen in der Mitte',if:S=>!S.f.b1&&!S.f.delfine,r:[430,180,100,44],at:[480,362],d:'look',...schau(blubb('b1',`malte: Blubb, blubb ... Das ist nur ein Fisch, der gepupst hat.
     papa: Woher weißt du das?
     malte: Er guckt so unschuldig. Wie du immer.`))},
  {id:'blub3',n:'Blubberblasen rechts',if:S=>!S.f.delfine,r:[610,210,100,44],at:[660,362],d:'look',...schau(()=>RAEUME.deck.delfine())},
  {id:'delfineh',n:'Delfine',if:S=>!!S.f.delfine,r:[230,120,490,110],at:[480,362],d:'look',look:'In echt. In freier Wildbahn. Ich kriege Gänsehaut. DELFINhaut!',talk:()=>D(`malte: Iiik! Ik ik iiik!
     papa: Was hast du gesagt?
     malte: Keine Ahnung. Aber der eine hat gelacht.`)},
  {id:'zurkaj',n:'Zur Kajüte',r:[20,90,112,214],at:[110,364],dir:-1,d:'use',exit:1,use:async()=>{const f=F();if(!f.delfine)return D(`malte: Jetzt? Ohne Delfine? Niemals!`);await D(`malte: Tschüss, Delfine! Bleibt so, wie ihr seid!`);sfx('auto');f.zurueck=1;f.stopp=0;return go('boot',800,364,-1)}}],
 async delfine(){const f=F();if(!f.b0||!f.b1)return D(`malte: Da blubbert es nur ganz leise. Ich schau erst mal bei den anderen zwei Stellen.`);await D(`malte: Pssst ... da war was ... ganz leise ...`);await wait(500);f.delfine=1;redraw();sfx('treffer');await wait(600);return D(`malte: DELFINE! PAPA! ECHTE DELFINE!
   papa: Eins, zwei ... DREI! Schau, wie sie springen!
   malte: Die sind ganz FREI. Kein Zaun, kein Eintritt. Die sind einfach gekommen, um Hallo zu sagen.
   papa: Ich hab da was im Auge.
   malte: Das ist Meerwasser, oder?
   papa: Ja. Genau. Meerwasser.`)}};

/* ================= 9. SCHOCKVERLIEBT ================= */
TIPPS[9]=(f,h,s)=>{
 if(s==='pool')return h('plan')?['Zur besten Paella der Insel',f.gezeigt?'Links geht es raus zum Restaurant.':'Zeig Malte den Plan.']:h('buch')?['Nach der besten Paella fragen','Rede mit Lucía. "Dónde" heißt "wo", "está" heißt "ist".']:['Nach der besten Paella fragen','Auf der Liege liegt ein Wörterbuch.'];
 return f.a1&&f.a2&&f.a3?['Malte zum Probieren überreden','Rede mit Malte. Für jedes Gegenargument hast du jetzt eine Antwort.']:['Gute Gründe für Paella sammeln','Rede mit Manolo, schau dir das Bild an der Wand an und wirf einen Blick in die Küche.']};
REDE[9]=()=>S_().scene==='pool'?D(has('plan')?`malte: Zeig mal den Plan!`:`malte: Frag sie doch einfach auf Deutsch.
   papa: Niemals! Ich lerne seit elf Jahren Spanisch.
   malte: Und was kannst du?
   papa: "Hola", "Gracias" und "Paella".`):RAEUME.restaurant.ueberreden();
GIB[9]={plan:async()=>{const f=F();f.gezeigt=1;await D(`malte: Moment mal. Rechts, geradeaus, rotes Dach ... Papa. Das ist CASA MANOLO.
   papa: Wo wir am ersten Abend waren?
   malte: Mit der Salami-Pizza! Du hast auf Spanisch nach einem Restaurant gefragt, das wir schon KENNEN.
   papa: Aber jetzt kenne ich es auf SPANISCH.`)},buch:()=>D(`malte: Seite eins: "Hallo". Seite zwei fehlt.`)};
SELBST.buch='Ich lege es mir auf den Kopf. Vielleicht sickert was durch.';
RAEUME.pool={musik:6,walk:[60,900,352,388],cast:S=>[{id:'lucia',x:840,y:354,dir:-1}],
 async enter(){if(F().i1)return;F().i1=1;await card(9);await D(`papa: Unser letzter Abend. Da essen wir etwas ganz Besonderes: PAELLA!
   malte: Paella? Mit Reis? Und Tomate? Und KANINCHEN? Und Zeug aus dem MEER?
   papa: Die beste der ganzen Insel! Ich frage mal die Kellnerin da drüben. Auf Spanisch!
   malte: Oh nein. Ich gehe schon mal unter Wasser.`)},
 hs:[
  {id:'poolh',n:'Pool',r:[60,298,470,46],at:[300,372],d:'look',look:'Blau, kühl und erfrischend. Wie mein Spanisch. Nur ohne kühl und erfrischend.',use:'Mit dem Hemd? Das Hemd ist neu!'},
  {id:'buchh',n:'Wörterbuch',if:S=>!S.f.buch,r:[634,280,50,30],at:[640,374],d:'take',look:'Mein Wörterbuch! "Spanisch in fünf Minuten".',...alle(hol('buch','buch',`papa: Damit kann nichts mehr schiefgehen.
     malte: Berühmte letzte Worte.`,''))},
  {id:'liege',n:'Liege',r:[596,268,190,72],at:[680,374],d:'look',look:'Meine Liege. Ich habe sie NICHT mit einem Handtuch reserviert. Ich habe an sie geglaubt.',use:'Wenn ich mich jetzt hinlege, gibt es Paella erst morgen.'},
  {a:'lucia',at:[750,370],dir:1,d:'talk',look:'Lucía, die Kellnerin von der Poolbar. Sie weiß bestimmt, wo es gutes Essen gibt.',talk:()=>RAEUME.pool.frage(),items:{buch:()=>RAEUME.pool.frage()}},
  {id:'zumrest',n:'Zum Restaurant',r:[0,120,110,176],at:[90,366],dir:-1,d:'use',exit:1,look:'Hier geht es raus auf die Straße.',use:async()=>{if(!has('plan'))return D(`papa: Aber wohin? Ich will die BESTE Paella. Da muss man jemanden fragen, der sich auskennt.`);if(!F().gezeigt)return D(`papa: Ich zeige Malte erst mal den Plan. Er kann besser Karten lesen als ich. Seit den Hügeln gebe ich das zu.`);await card(0,'Am selben Abend');return go('restaurant',150,366,1)}}],
 async frage(){if(has('plan'))return D(`lucia: Guten Appetit! Und viel Glück mit dem Spanisch!`);if(!has('buch'))return D(`papa: ¡Hola! Äh. ¡Paella! ... ¡Gracias!
    lucia: ... ¿De nada?
    papa: Das lief gut. Aber mir fehlen die Wörter dazwischen. Irgendwo ist mein Wörterbuch.`);
  await D(`papa: So. Seite drei. Wie fange ich an?`);await wahlbis(['"¿Cuándo ...','"¿Dónde ...','"Soy ...'],[`papa: ¿Cuándo ...?
    lucia: Wann? Wann was? Jetzt?
    malte: Du hast "wann" gesagt, Papa. Nicht "wo".`,`papa: ¿Dónde ...?
    lucia: Dónde ... Wo ... ja? Weiter!`,`papa: Soy ...
    lucia: Sie SIND ...?
    malte: "Soy" heißt "ich bin". Papa, du bist keine Paella.`],1);
  await wahlbis(['"... está la mejor ...','"... baila la mejor ...','"... duerme la mejor ...'],[`papa: ... está la mejor ...
    lucia: Wo ist die beste ... ja, ja! Die beste WAS?`,`papa: ... baila la mejor ...
    lucia: Wo TANZT die beste ...?
    malte: Ich würde gern im Boden versinken. Oder im Pool.`,`papa: ... duerme la mejor ...
    lucia: Wo SCHLÄFT die beste ...?
    papa: Pssst, nicht wecken!`],0);
  await wahlbis(['"... ballena?"','"... botella?"','"... paella?"'],[`papa: ... ballena?
    lucia: Der beste WAL?
    malte: Du liegst gerade in seiner Badehose, Papa.`,`papa: ... botella?
    lucia: Die beste FLASCHE?
    malte: Steht vor dir.`,`papa: ... PAELLA?
    lucia: Ahhh! Die beste Paella!`],2);
  sfx('treffer');await D(`papa: ¿Dónde está la mejor paella?
    lucia: ¡Perfecto! Ich zeichne es Ihnen auf. Übrigens: Ich spreche auch Deutsch. Ich komme aus Dortmund.
    papa: ...
    malte: HAHAHAHAHA! Minus fünftausend Aura!`);give('plan');return D(`lucia: Das Lokal ist wirklich das allerbeste. Zeigen Sie den Plan mal Ihrem Sohn.`)}};
Object.assign(RAEUME.restaurant,{
 async enter9(){const f=F();if(f.i2)return;f.i2=1;await D(`manolo: Meine nassen Freunde! Heute ganz trocken!
   papa: Einmal die beste Paella der Insel, bitte!
   manolo: ¡PAELLA! *wischt sich eine Träne weg* Setzt euch!`);f.sitz=1;Spiel.recast();redraw();await wait(300);f.essen=2;redraw();sfx('kasse');await D(`malte: Da sind MUSCHELN drin. Und die Gambas haben AUGEN.
   papa: Probier doch mal.
   malte: Reis mag ich nicht. Tomate mag ich nicht. Kaninchen: nein. Meeresfrüchte: doppelnein. Das ist eine Pfanne voller NEIN!
   papa: Hm. Ich brauche gute Argumente. Am besten drei.`)},
 async manolo9(){const f=F();if(f.a1)return D(`manolo: Jeder Koch ein anderer Geschmack!`);f.a1=1;sfx('ding');await D(`papa: Manolo, schmeckt eigentlich jede Paella gleich?
   manolo: GLEICH? Meine Oma kocht sie anders als mein Bruder. Mein Bruder anders als ich. Und ich anders als gestern!
   papa: Argument eins: Nicht jedes Gericht schmeckt bei jedem Koch gleich.`);return RAEUME.restaurant.genug()},
 async bild9(){const f=F();if(f.a2)return D(`papa: Lauter einzelne Zutaten. Zusammen eine Band.`);f.a2=1;sfx('ding');await D(`papa: Reis, Safran, Tomate, Zitrone ... Lauter einzelne Zutaten. Und zusammen etwas völlig Neues.
   papa: Argument zwei: Gute Geschmäcker entstehen manchmal erst, wenn man Zutaten kombiniert.`);return RAEUME.restaurant.genug()},
 async kueche(){const f=F();if(f.a3)return D(`papa: Es brutzelt. Und es singt immer noch.`);f.a3=1;sfx('ding');await D(`papa: Aha! Die Pfanne steht über echtem Feuer, und keiner rührt um. Unten wird der Reis knusprig!
   manolo: ¡Socarrat! Die Kruste! Das Beste!
   papa: Argument drei: Auch die Kochmethode macht einen Unterschied.`);return RAEUME.restaurant.genug()},
 genug(){const f=F();if(f.a1&&f.a2&&f.a3)return D(`papa: Drei Argumente! Jetzt rede ich mit Malte.`)},
 async ueberreden(){const f=F();if(!(f.a1&&f.a2&&f.a3))return D(`malte: Nein.
   papa: Ich habe noch gar nichts gesagt.
   malte: Vorsorglich nein.
   papa: Ich brauche mehr Argumente. Manolo, das Bild da, die Küche ... irgendwo stecken sie.`);
  await D(`malte: Ich hab schon mal Reis mit Tomate gegessen. In der Schule. Das war wie Tapete.`);await wahlbis(['Tapete ist gesund.','Nicht jedes Gericht schmeckt bei jedem Koch gleich.','Dann iss die Pfanne.'],[`malte: Das hast du dir gerade ausgedacht.`,`malte: Hm. Du meinst, die Schulküche ist nicht das Maß aller Dinge?
   papa: Die Schulküche ist nicht mal das Maß aller Schulküchen.`,`manolo: Bitte nicht. Die ist von meiner Oma.`],1);
  await D(`malte: Okay, aber ich mag KEINE von den Zutaten. Null plus null plus null ist NULL.`);await wahlbis(['Es kommt auf die Kombination der Zutaten an.','Dann nimm mal zwei.'],[`malte: Das ist mathematisch falsch.
   papa: Magst du Mehl pur? Butter pur? Rohes Ei?
   malte: IGITT!
   papa: Und KUCHEN?
   malte: ... Oh. OH. Okay. Das war stark.`,`malte: Null mal zwei ist immer noch null, Papa.`],0);
  await D(`malte: Und warum ist das da unten so braun? Ist das angebrannt?`);await wahlbis(['Ja. Pech gehabt.','Das ist Magie.','Das ist die Kruste. Die Kochmethode macht den Unterschied.'],[`manolo: PECH? Das ist KUNST!`,`malte: Ich bin zehn, Papa. Nicht vier.`,`malte: Knusprig? Wie beim Pizzarand?
   papa: GENAU wie beim Pizzarand.`],2);
  await D(`papa: Bitte, Malte. Ein Löffel. Nur einer.
   malte: ... Ein Löffel. EINER. Aber ich mache dabei die Augen zu.`);sfx('schluck');await wait(1100);await D(`malte: ...
   papa: Und?
   malte: ...
   manolo: UND?`);await wait(500);sfx('treffer');Spiel.wackel('malte');Spiel.musik(4);await D(`malte: WAS. IST. DAS.
   malte: Das ist ja MEGA! Das ist das Beste, was mein Mund je erlebt hat!
   malte: Ich bin SCHOCKVERLIEBT!
   papa: Lässt du mir auch was ...
   malte: MEINS!
   malte: Paella ist ab sofort in meinen TOP 3 Essen ALLER ZEITEN!
   manolo: *schluchz* Das kommt an die Wand. Unter "Seit 1962".
   papa: Und was hast du heute gelernt?`);const a=await choose([['Man muss Sachen probieren, bevor man Nein sagt.',0],['Dass Papa AUSNAHMSWEISE recht hatte.',1]].map(([t,v])=>['"'+t+'"',v]));await D([`malte: Man muss Sachen probieren, bevor man Nein sagt.
   papa: Das hätte ich nicht schöner sagen können. Nicht mal auf Spanisch.`,`malte: Dass Papa AUSNAHMSWEISE recht hatte.
   papa: Kannst du das bitte noch mal sagen? Ich nehme es auf.`][a]);await wait(400);return ch(10)}});

/* ================= 10. ADIÓS, MALLORCA ================= */
TIPPS[10]=(f,h,s)=>{
 if(s==='laden')return!f.biglu?['Andenken kaufen','Im Plüschregal sitzt ein kleiner Hund.']:!f.mag?['Andenken kaufen','Such mit Papa Kühlschrankmagnete für die ganze Familie aus.']:!f.bez?['Andenken kaufen','Bezahl bei Doña Rosa.']:['Den Shuttle finden','Raus durch die Tür links.'];
 if(s==='promenade')return['Den Shuttle finden','Rede mit Paco. Lies die Namen auf seinem Schild mal rückwärts.'];
 if(s==='bus')return['Fünf Stopps bis zum Flughafen','Rede mit Paco, damit er weiterfährt.'];
 if(s==='kontrolle')return['Noch einmal durch die Kontrolle',f.magnetw?'Jetzt durch den Durchgang.':'Leg die Magnete in die Wanne.'];
 return['Abschied nehmen','Schau noch einmal aus dem Fenster.']};
REDE[10]=f=>S_().scene==='kontrolle'?RAEUME.kontrolle.papa():D({laden:!f.biglu?`papa: Such dir was Schönes aus. Ein Andenken!`:!f.mag?`papa: Und jetzt Kühlschrankmagnete. Für die ganze Familie!
   malte: Papa, dann kleben ja alle am Kühlschrank.
   papa: Das tun sie doch jetzt schon.`:`papa: Bezahlen, und dann ab zum Shuttle.`,bus:`papa: Fünfmal halten wir. Zähl mit!
   malte: Ich bin der KÖNIG des Mitzählens.`,kabine:`papa: Schau noch mal raus. Da unten wird die Insel ganz klein.`,promenade:`papa: Siehst du unseren Shuttle?
   malte: Ich sehe Paco. Und ein sehr seltsames Schild.`}[S_().scene]);
SELBST.magnete='An mir bleibt nichts kleben. An Papa schon. Interessant.';
RAEUME.laden={musik:6,walk:[60,890,350,388],cast:S=>[{id:'rosa',x:745,y:322,dir:-1}],
 async enter(){if(F().i1)return;F().i1=1;await card(10);await D(`malte: Der letzte Tag. Warum ist Urlaub immer so kurz und Schule immer so lang?
   papa: Dafür nehmen wir uns etwas mit. Ein Andenken!
   rosa: Schaut euch um! Anfassen erlaubt, Ablecken nicht!`)},
 hs:[
  {id:'ltuer',n:'Nach draußen',r:[24,86,94,216],at:[90,364],dir:-1,d:'use',exit:1,use:()=>F().bez?go('promenade',140,366,1):D(F().biglu?`rosa: Halt! Erst bezahlen, dann winken!`:`malte: Ohne Andenken gehe ich hier nicht raus.`)},
  {id:'plueschhund',n:'Kleiner Plüschhund',if:S=>!S.f.biglu,r:[258,174,54,50],at:[290,360],d:'take',look:'Ein kleiner Hund mit Schlappohren. Er guckt mich an. NUR mich.',talk:'Er sagt nichts. Aber er sagt es sehr süß.',...alle(()=>RAEUME.laden.hund())},
  {id:'plueschregal',n:'Plüschtiere',r:[196,104,230,180],at:[330,360],d:'look',look:S=>S.f.biglu?'Tschüss, ihr anderen. Ihr findet auch noch wen.':'Bären, Mäuse, irgendwas mit drei Ohren. Und mittendrin ein kleiner Hund, der auf mich gewartet hat.',take:'Die sind süß. Aber der kleine Hund ist SÜSSER.'},
  {id:'magnetw',n:'Magnetwand',r:[478,102,156,176],at:[550,360],d:'take',look:'Magnete! Palmen, Eidechsen, Paella-Pfannen. Die Wand hat eine große Anziehungskraft.',...alle(()=>RAEUME.laden.magnete())},
  {a:'rosa',at:[640,366],dir:1,d:'talk',look:'Doña Rosa. Sie verkauft Krimskrams, Krempel und Kram. In dieser Reihenfolge.',talk:()=>RAEUME.laden.zahlen(),items:{magnete:()=>RAEUME.laden.zahlen()}},
  {id:'kasse10',n:'Kasse',r:[640,250,160,80],at:[640,366],dir:1,d:'use',look:'Die Kasse. Sie macht "Kling", und Papa macht "Seufz".',use:()=>RAEUME.laden.zahlen()}],
 async hund(){const f=F();await D(`malte: Papa. PAPA. Schau ihn dir an. Er braucht mich.
   papa: Dann braucht er auch einen Namen.`);await wahlbis(['Hasso.','Biglu.','Papa Junior.'],[`malte: Nee. Hasso klingt nach Hausmeister.`,`malte: Biglu! Er heißt BIGLU!
   papa: Biglu? Wie kommst du darauf?
   malte: Schau ihn doch an. Er SIEHT AUS wie ein Biglu.
   papa: ... Stimmt. Eindeutig.`,`papa: Ich fühle mich geehrt.
   malte: Aber er hat keinen Bart. Nächster Versuch.`],1);f.biglu=1;sfx('ding');redraw();Spiel.recast();return D(`malte: Willkommen in der Familie, Biglu!`)},
 async magnete(){const f=F();if(f.mag)return D(`malte: Wir haben schon zwölf. Die Wand sieht ganz nackt aus.`);if(!f.biglu)return D(`malte: Gleich. Erst muss ich mir die Plüschtiere anschauen. Da guckt mich einer an.`);
  await D(`papa: Für die ganze Familie! Zuerst einen für die, die so gern kochen.`);await wahlbis(['Den mit dem Kaktus','Den mit der Paella-Pfanne'],[`papa: Damit kocht man höchstens vor Wut.`,`malte: Paella! Damit alle neidisch werden.`],1);
  await D(`papa: Und einen für die, die immer frieren?`);await wahlbis(['Den mit der Sonne','Den mit dem Pinguin'],[`papa: Perfekt. Wärmt schon beim Hinschauen.`,`malte: Das wäre eiskalt von uns. Lustig, aber eiskalt.`],0);
  await D(`papa: Und für unseren eigenen Kühlschrank?`);await wahlbis(['Den mit dem Spinat','Den mit der Ziege!'],[`malte: Papa, NEIN. Nie wieder das S-Wort.`,`malte: Die sieht aus wie ZOE! Die MÜSSEN wir nehmen!`],1);
  f.mag=1;sfx('plopp');give('magnete');return D(`papa: Und noch neun zur Sicherheit. Zwölf!
   malte: Papa, das ist kein Andenken. Das ist eine SAMMLUNG.`)},
 async zahlen(){const f=F();if(f.bez)return D(`rosa: ¡Adiós, ihr zwei! Und Biglu!`);if(!f.biglu||!f.mag)return D(`rosa: Habt ihr alles? Schaut euch ruhig noch um: Plüschtiere links, Magnete in der Mitte.`);await D(`rosa: Ein Hund und zwölf Magnete. Das macht zwanzig Euro.
   papa: Haben Sie einen Rabatt für Leute, die gleich weinen, weil der Urlaub vorbei ist?
   rosa: Dann hätte ich keinen Laden mehr. Aber der Hund bekommt ein Bonbon.`);f.bez=1;sfx('kasse');return D(`malte: Danke! Komm, Biglu. Wir müssen den Bus finden.`)}};
Object.assign(RAEUME.bus,{
 alte(){return D(`hilde: Fliegt ihr auch nach Hause? Möchtest du ein Bonbon?
   malte: Immer.
   erwin: WAS HAT ER GESAGT?
   hilde: ER HAT GESAGT, DU SOLLST DEIN HÖRGERÄT ANMACHEN.
   erwin: Nein danke, ich hatte schon Kaffee.`)},
 async weiter10(){const f=F();f.halt=0;redraw();Spiel.schaukel();sfx('auto');await wait(900);f.st++;f.halt=f.st%2?3:4;redraw();Spiel.schaukel(0);sfx('quietsch');
  if(f.st==1)await D(`paco: Halt Nummer eins! ... Niemand.
    malte: Doch. Eine Plastiktüte. Sie winkt.`);
  if(f.st==2)await D(`paco: Halt Nummer zwei! ... Wer ist das?
    ziege: Mäh.
    malte: ZOE! Das ist die Ziege aus den Hügeln!
    paco: Hast du eine Fahrkarte?
    ziege: ... Mäh.
    paco: Dann leider nein. Keine Meckerei, bitte!`);
  if(f.st==3){await D(`paco: Halt Nummer drei! Ah! Ein älteres Paar!`);Spiel.recast();await D(`hilde: Guten Tag! Ist hier noch frei?
    papa: Hier ist ALLES frei!
    erwin: WER HAT EIN EI?
    hilde: FREI, Erwin!`)}
  if(f.st==4)await D(`paco: Halt Nummer vier! ... Wieder keiner.
    malte: Die Haltestelle ist ein NPC. Steht nur rum und macht nichts.`);
  if(f.st==5){await D(`paco: Halt Nummer fünf! Hier steigt keiner ein. Hier steige ICH kurz aus.
    papa: Was? Warum?
    paco: Meine Tante wohnt hier. Sie hat Ensaimadas gebacken!
    malte: Schnecken aus Teig? Bester Halt von allen! *mampf*`);sfx('schluck')}
  f.halt=0;redraw();Spiel.schaukel();
  if(f.st<5)return D(`malte: Weiter geht's! Fahr, Paco, fahr!`);
  await D(`paco: Und jetzt: Flughafen! Alle Mann aussteigen!
    malte: Fünf Stopps, ein älteres Paar, eine Ziege. Was für eine Statistik.
    hilde: Komm, Erwin. Wir fliegen nach Hause.
    erwin: WER HAT DIE FLIEGEN IM HAUS?
    malte: Ich liebe die zwei.`);return go('kontrolle',130,364,1)}});
