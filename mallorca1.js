/* WELT 1: "Urlaub auf Mallorca", Kapitel 1 bis 5. Reihenfolge der Kapitel = Reihenfolge der K(...)-Zeilen. */
K('Koffer packen','zimmer','malte',[],560,362,1);
K('Vier Stationen','bahnsteig','malte',[],180,364,1);
K('Das große Piepen','kontrolle','malte',['bordkarte','flasche'],130,364,1);
K('Ich mag das Wackeln','kabine','malte',['bordkarte'],120,366,1);
K('Peguera oder Paguera?','ankunft','malte',['gutschein'],420,366,1);
K('Der kleine Umweg','hotelzi','malte',[],520,364,1);
K('Wellen!','strand','malte',['handtuch','creme'],200,366,1,{barfuss:1});
K('Delfine in Sicht','hotelzi','malte',[],560,364,-1,{liegtp:70,schlaf:1});
K('Schockverliebt','pool','papa',[],420,366,1);
K('Adiós, Mallorca','laden','malte',[],180,364,1);

/* ================= 1. KOFFER PACKEN ================= */
TIPPS[1]=(f,h)=>{
 if(!f.mantel){
  if(h('tabletvoll'))return['Papa vom Wintermantel abbringen','Zeig Papa das Tablet mit der Wetter-App.'];
  if(!f.tablet)return['Papa vom Wintermantel abbringen','Papa glaubt nur der Wetter-App. Das Tablet liegt auf dem Bett.'];
  return['Papa vom Wintermantel abbringen',h('kabel')?'Benutze das Ladekabel mit dem Tablet.':'Das Tablet ist leer. Im Flur liegt ein Ladekabel in der Kommode.']}
 if(!f.k1)return['Schwimmsachen einpacken',h('badehose')?'Lege die Badehosen in den Koffer.':'Die Badehosen liegen in deiner Kommode.'];
 if(!f.k2)return['Schwimmsachen einpacken',h('brille')?'Lege die Schwimmbrille in den Koffer.':'Dino Dieter trägt die Schwimmbrille. Er tauscht gegen etwas anderes für den Kopf.'];
 if(!f.k3)return['Schwimmsachen einpacken',h('creme')?'Lege die Sonnencreme in den Koffer.':'Die Sonnencreme steht im Flur ganz oben im Regal. Rede dort mit Papa, er ist groß genug.'];
 if(!f.zu)return['Den Koffer schließen','Benutze den Koffer. Zu zweit geht alles zu.'];
 return['Losfahren','Geh durch die Haustür im Flur.']};
REDE[1]=f=>S_().scene==='flur'&&f.mantel&&!f.sonne1?RAEUME.flur.regal():!f.mantel?D(`papa: Ich habe schon gepackt! Wintermantel, Bommelmütze, Eiskratzer.
  malte: Papa. Wir fliegen nach MALLORCA.
  papa: Eben. Eine Insel. Mitten im kalten Wasser.
  malte: Da ist es WARM!
  papa: Das glaube ich erst, wenn es in der Wetter-App steht.`):!f.zu?D(`papa: Was fehlt noch? Badehosen, Schwimmbrille, Sonnencreme.
  malte: Und deine Würde.
  papa: Die passt nicht mehr rein.`):D(`papa: Alles dabei? Dann los. Die Bahn wartet nicht.
  malte: Die Bahn wartet nie. Man wartet auf SIE.`);
GIB[1]={tabletvoll:async()=>{const f=F();if(f.mantel)return D(`papa: Ich weiß. Sonne. Ich habe es verstanden.`);drop('tabletvoll');f.mantel=1;await D(`malte: Hier. Vierundzwanzig Grad. Sonne. Mehr Sonne.
  papa: Und dieser eine Tropfen da?
  malte: Das ist ein TROPFEN, Papa. Kein Schneesturm.
  papa: Na gut. Der Mantel kommt raus. Aber es fällt mir schwer. Es ist ein schwerer Mantel.`);sfx('plopp');redraw();give('muetze');return D(`papa: Die Mütze kannst du haben. Setz sie jemandem auf, der friert.
  malte: Aura plus fünfzig, weil du es eingesehen hast.
  papa: Aura? Ist das ansteckend?`)},
 tablet:()=>D(`papa: Da ist nichts drauf.
  malte: Der Akku ist leer.
  papa: Also ist das Wetter unbekannt. Also Mantel.`),
 muetze:()=>D(`papa: Nein, nein, geschenkt ist geschenkt.`)};
KOMBI['kabel+tablet']=async()=>{drop('kabel');drop('tablet');sfx('tasten');give('tabletvoll');await D(`malte: Drei Prozent. Vier Prozent. Reicht für die Wetter-App.
  malte: Mallorca, vierundzwanzig Grad. EASY. Das muss Papa sehen.`)};
SELBST.muetze='Mütze über Kappe? Das wäre ein Doppeldecker. Geflogen wird erst in Kapitel vier.';
SELBST.brille='Brille über Brille. Jetzt sehe ich alles doppelt scharf.';
SELBST.badehose='Ich ziehe mich doch nicht mitten im Spiel um.';
const einpacken=(i,k,t)=>async()=>{const f=F();if(!f.mantel)return D(`malte: Da passt nichts rein. Papas Wintermantel hat den ganzen Koffer besetzt.`);drop(i);f[k]=1;sfx('plopp');redraw();await D(t);if(f.k1&&f.k2&&f.k3)await D(`papa: Fertig! Jetzt muss er nur noch zugehen.
  malte: NUR noch. Schau ihn dir an, Papa. Der Koffer hat schon Bauch.`)};
RAEUME.zimmer={musik:0,walk:[60,900,350,388],
 async enter(){if(F().i1)return;F().i1=1;await card(1);await D(`malte: HEUTE! Heute geht es nach Mallorca!
  papa: Ich habe uns eine Liste gemacht. Punkt eins: Liste machen. Erledigt!
  malte: Läuft bei dir.
  papa: Es soll warm werden. Schwimmsachen dürfen auf keinen Fall fehlen.
  malte: Und warum guckt dann ein WINTERMANTEL aus dem Koffer?`)},
 hs:[
  {id:'bett',n:'Bett',r:[170,196,150,120],at:[250,362],d:'look',look:'Mein Bett. Ein Hochbett wollte ich nicht. Ich bin eher der bodenständige Typ.',use:'Schlafen? HEUTE? Ich bin seit fünf Uhr wach!'},
  {id:'tabletb',n:'Tablet',if:S=>!S.f.tablet,r:[322,216,66,46],at:[350,358],d:'take',look:'Mein Tablet. Es liegt da wie Papa nach dem Mittagessen.',...alle(hol('tablet','tablet',`malte: Akku leer. Null Prozent. Das Ladekabel ist bestimmt im Flur. Papa räumt immer auf, bis keiner mehr was findet.`,''))},
  {id:'poster',n:'Weltraumposter',r:[172,78,92,114],at:[230,358],d:'look',look:['Der Saturn. Er hat einen Ring, aber keiner weiß, mit wem er verheiratet ist.','Da will ich auch mal hin. Aber erst Mallorca. Da gibt es Pizza.']},
  {id:'fenster',n:'Fenster',r:[412,62,176,130],at:[500,356],d:'look',look:'Sonne! Sogar hier. Und Papa packt einen Mantel ein.',open:'Dann kommen Wespen rein. Die wollen auch in den Koffer.'},
  {id:'koffer',n:S=>S.f.zu?'Voller Koffer':'Offener Koffer',r:[430,226,166,118],at:[640,366],dir:-1,d:'use',look:S=>S.f.zu?'Zu! Wenn man ihn schief anguckt, explodiert er.':S.f.mantel?'Platz für Schwimmsachen: Badehosen, Schwimmbrille, Sonnencreme.':'Ein Wintermantel. Er füllt den Koffer aus wie Papa das Sofa.',
   ...alle(()=>RAEUME.zimmer.schliessen()),
   items:{badehose:einpacken('badehose','k1',`malte: Badehosen, check. Die Ananas gucken mich an.
     papa: Die sind frisch. Beide.`),brille:einpacken('brille','k2',`malte: Schwimmbrille, check.`),creme:einpacken('creme','k3',`malte: Sonnencreme, check. Faktor 50.
     papa: Damit bekommt man nicht mal in der Sonne einen Sonnenbrand.
     malte: Das ist der SINN, Papa.`),
    muetze:'Die kam gerade erst raus. Die geht da nicht wieder rein.',tablet:'Erst laden. Leer ist es nur ein teures Frühstücksbrett.'}},
  {id:'kommode',n:'Kommode',r:[608,212,148,90],at:[690,360],d:'open',look:'Drei Schubladen. Oben Socken, unten Socken. In der Mitte Hoffnung.',...alle(hol('badehose','badeh',`malte: Zwei Badehosen! Meine und die mit den Ananas.
    papa: Die Ananas ist zeitlos!
    malte: Die Ananas ist cringe, Papa.`,`malte: Nur noch Socken. Und eine einzelne. Die sucht ihren Partner seit Weihnachten.`))},
  {id:'dino',n:'Dino Dieter',r:[650,130,90,82],at:[700,358],d:'look',look:S=>S.f.brilleweg?'Dino Dieter mit Bommelmütze. Endlich ist er bereit für die Eiszeit.':'Dino Dieter. Er trägt meine Schwimmbrille und fühlt sich damit sehr sigma.',talk:'"Rooaar." Das heißt: "Gib mir was anderes für den Kopf." Ich spreche fließend Dino.',
   ...alle(()=>D(F().brilleweg?`malte: Dieter bleibt hier. Einer muss auf die Socken aufpassen.`:`malte: Die Brille wegnehmen? Einfach so? Dann friert er am Kopf.
    malte: Ein Dino ohne was auf dem Kopf ist nur eine Eidechse. Ich brauche einen Tausch.`)),
   items:{muetze:async()=>{const f=F();if(f.brilleweg)return;drop('muetze');f.brilleweg=1;sfx('ding');give('brille');redraw();await D(`malte: Mütze gegen Schwimmbrille. Fairer Deal, Dieter.
     papa: Er sieht aus wie Onkel Heinz beim Skifahren.
     malte: Dieter fährt nicht Ski. Seine Familie ist schon mal ausgestorben.`)}}},
  {id:'zumflur',n:'Zum Flur',r:[806,54,128,270],at:[850,360],dir:1,d:'use',exit:1,look:'Dahinter ist der Flur. Und dahinter die WELT.',use:()=>go('flur',110,362,1)}],
 async schliessen(){const f=F();if(f.zu)return D(`malte: Nicht anfassen! Der steht unter Druck. Wie Papa vor der Steuererklärung.`);
  if(!f.mantel)return D(`malte: Da ist Papas Wintermantel drin. Für MALLORCA. Ich rede mal mit ihm.`);
  if(!(f.k1&&f.k2&&f.k3))return D(`malte: Noch nicht zumachen. Es fehlt noch was zum Schwimmen.`);
  await D(`papa: Er geht nicht zu. Was machen wir?`);
  await wahlbis(['Papa setzt sich drauf.','Wir fragen ihn höflich.','Wir hüpfen BEIDE drauf!'],[`papa: Uff. Er ist zu! ... Aber wenn ich aufstehe, ist er wieder offen.
   malte: Dann fliegst du halt auf dem Koffer nach Mallorca.`,`malte: Lieber Koffer, würdest du bitte ...
   papa: Er zeigt sich verschlossen. Also, eben NICHT.`,`malte: Drei! Zwei! Eins! ARSCHBOMBE!
   papa: Man sagt "Popobombe".`],2);
  sfx('stempel');Spiel.wackel('malte');Spiel.wackel('papa');f.zu=1;redraw();await wait(300);sfx('quietsch');await D(`papa: ZU! Wir sind ein Dreamteam.
   malte: Der Koffer hat "Aua" gesagt. Ich hab es genau gehört.`)}};
RAEUME.flur={musik:0,walk:[60,900,350,388],hs:[
  {id:'zurueck',n:'Zu meinem Zimmer',r:[26,86,90,216],at:[80,362],dir:-1,d:'use',exit:1,use:()=>go('zimmer',850,362,-1)},
  {id:'spiegel',n:'Spiegel',r:[222,74,104,122],at:[270,358],d:'look',look:['Hey, ich kenn den. Der hat richtig viel Aura.','Hinter mir steht Papa. Der zieht den Schnitt runter.']},
  {id:'schublade',n:'Flurkommode',r:[208,220,136,80],at:[280,358],d:'open',look:'Hier landet alles, was keiner mehr findet.',...alle(hol('kabel','kab',`malte: Das Ladekabel! Unter drei Taschenlampen, zwei Schnürsenkeln und einer Gurke.
    papa: Ach, DA ist die Gurke!`,`malte: Nur noch die Gurke. Die lasse ich lieber in Frieden.`))},
  {id:'regal',n:'Hohes Regal',r:[416,52,190,58],at:[520,360],d:'look',look:S=>S.f.sonne1?'Leer genug.':'Ganz oben steht die Sonnencreme. Das Regal ist zwei Meter hoch. Ich bin eins fünfzig. Mathe ist gemein.',...alle(()=>RAEUME.flur.regal())},
  {id:'bad',n:'Badezimmer',r:[450,110,116,182],at:[510,358],d:'look',look:'Das Bad. Da war ich heute schon. Zähne geputzt habe ich auch. Du kannst gern nachriechen.',use:'Ich muss nicht. Ich muss erst, wenn wir unterwegs sind. Das ist ein Naturgesetz.',open:'Papa hat da drin gesungen. Der Raum braucht noch eine Pause.'},
  {id:'schildw',n:'Schild',r:[644,118,100,64],at:[690,358],d:'look',look:'"Hier wohnen 2 Legenden." Das Schild habe ich gebastelt. Papa ist die Ersatzlegende.'},
  {id:'haustuer',n:'Haustür',r:[806,40,128,286],at:[860,362],dir:1,d:'use',exit:1,look:'Die Haustür. Dahinter: Urlaub.',use:()=>F().zu?RAEUME.flur.los():D(`malte: Ohne gepackten Koffer? Dann müsste ich eine Woche dieselbe Unterhose ...
    papa: STOPP. Wir packen fertig.`)}],
 async regal(){const f=F();if(f.sonne1)return D(`malte: Da oben ist nur noch Staub. Der ist älter als ich.`);
  if(!f.mantel)return D(`malte: Da oben steht die Sonnencreme. Aber solange Papa an Schnee glaubt, holt er die nie runter.`);
  await D(`malte: Papa! Du bist eins sechsundachtzig. Endlich bringt das mal was.
   papa: Ich soll etwas aus dem Regal holen? Dafür habe ich trainiert. Mein ganzes Leben.`);await walk('papa',527,352);Spiel.wackel('papa');sfx('plopp');f.sonne1=1;redraw();give('creme');return D(`papa: Bitte sehr. Einmal Sonne zum Schmieren.
   malte: Danke, menschliche Leiter.`)},
 async los(){await D(`papa: Schlüssel? Fenster zu? Herd aus?
   malte: Papa, wir haben heute Morgen MÜSLI gegessen.
   papa: Man kann nie wissen.`);return ch(2)}};

/* ================= 2. VIER STATIONEN ================= */
TIPPS[2]=(f,h,s)=>{
 if(s==='bahnsteig'){if(f.zug)return['In den Zug steigen','Der Zug steht da. Steig ein.'];
  if(h('muenze'))return['Eine Fahrkarte kaufen','Benutze die Münze mit dem Automaten.'];
  return['Eine Fahrkarte kaufen',h('kekse')?'Gib der Taube die Kekse. Sie sitzt auf der Münze.':f.weiss?'Die Taube tauscht nur gegen Futter. Papa hat bestimmt Proviant. Rede mit ihm.':'Der Automat nimmt nur Münzen. Schau dir die Taube genauer an.']}
 if(s==='zug')return f.st<4?['Vier Stationen mitzählen',f.schlaf?'Papa ist eingeschlafen. Weck ihn mit etwas, das er liebt.':f.knips?'Benutze die Zugtür, um auf den nächsten Halt zu warten. Erst beim vierten Halt aussteigen.':'Zeig dem Schaffner die Fahrkarte.']:['Umsteigen','Das ist der vierte Halt. Steig aus.'];
 return['Den Zug zum Flughafen finden',f.gefragt?'Ein Flugzeug auf dem Schild ist ein gutes Zeichen. Flöhe und Kuchen eher nicht.':'Lies die Schilder ganz genau. Frau Gleis hilft auch.']};
REDE[2]=async f=>{const s=S_().scene;
 if(s==='bahnsteig'){if(f.keks)return D(`papa: Mein Geldbeutel ist im Koffer. Ganz unten. Unter allem.
   malte: In dem Koffer, der "Aua" gesagt hat?
   papa: Den machen wir nicht mehr auf.`);f.keks=1;await D(`malte: Papa, hast du was zu essen?
   papa: Butterkekse. Reiseproviant. Eigentlich erst ab der Autobahn.
   malte: Wir fahren BAHN.
   papa: Dann eben ab der Bahn.`);return give('kekse')}
 if(s==='zug')return f.schlaf?RAEUME.zug.wecken():D(`papa: Vier Stationen, dann umsteigen. Zähl du mit. Ich zähle auf DICH.`);
 return D(`papa: Drei Züge. Einer davon fährt zum Flughafen. Ich hole mal meine Lesebrille.
   malte: Die steckt im Koffer, oder?
   papa: Lies du bitte.`)};
GIB[2]={kekse:'Wenn ich ihm die gebe, sind sie weg. Papa ist ein Krümelmonster mit Bart.'};
SELBST.kekse='Einer geht. ... Okay, drei. Der Rest ist für Notfälle.';
RAEUME.bahnsteig={musik:3,walk:[60,900,350,388],cast:S=>S.f.taubeweg?[]:[{id:'taube',x:705,y:352,dir:-1}],
 async enter(){if(F().i1)return;F().i1=1;await card(2);await D(`papa: Der Plan: Wir fahren vier Stationen, steigen um, und dann ab zum Flughafen.
  malte: Und wenn wir fünf Stationen fahren?
  papa: Dann machen wir Urlaub in Bad Schnarchingen.
  malte: Vier. Hab ich mir gemerkt. VIER.`)},
 hs:[
  {id:'automat',n:'Fahrkartenautomat',r:[256,164,86,160],at:[360,362],dir:-1,d:'use',look:'Ein Fahrkartenautomat. Er nimmt nur Münzen und schlechte Laune.',...alle(()=>D(F().zug?`malte: Eine Karte reicht. Der Automat ist jetzt fertig mit den Nerven.`:`malte: "Bitte zwei Euro einwerfen." Papa?
    papa: Ich habe nur eine Karte, einen Knopf und einen Einkaufschip.
    malte: Ich glaube, da hinten blinkt was. Unter der Taube.`)),
   items:{muenze:async()=>{drop('muenze');sfx('kasse');await D(`malte: So. "Wie viele Personen?"`);await wahlbis(['Anderthalb.','Zwei. Und ein müder Koffer.','Eine Person und ein Papa.'],[`malte: "Halbe Personen gibt es nur im Zirkus." Der Automat ist frech.`,`malte: "Danke. Gute Reise." Geht doch.`,`malte: "Papas gelten als Personen." Na ja. Meistens.`],1);const f=F();give('fahrkarte');sfx('zug');f.zug=1;redraw();await D(`papa: Da kommt er ja! Auf die Minute!
     malte: Papa, die Bahn ist PÜNKTLICH. Mach schnell ein Foto. Das glaubt uns keiner.`)},kekse:'Kekse in den Schlitz? Dann krümelt er Fahrkarten.'}},
  {id:'anzeige',n:'Anzeigetafel',r:[426,86,260,62],at:[555,360],d:'look',look:S=>S.f.zug?'"Fährt gleich ab!" Kein Stress. Doch. Stress.':'"10:24 über Umsteigingen." Das klingt, als müsste man da umsteigen.'},
  {id:'bankb',n:'Bank',r:[424,236,204,90],at:[530,366],d:'look',look:'Eine Bank. Sie gibt kein Geld. Ich habe gefragt.',use:'Sitzen kann ich im Zug. Und im Flugzeug. Und im Bus. Reisen ist hauptsächlich Sitzen.'},
  {a:'taube',at:[640,366],dir:1,d:'look',look:S=>{S.f.weiss=1;return'Eine Taube. Papa sagt, sie heißt Günther. Sie sitzt auf etwas Glänzendem. Zwei Euro!'},talk:()=>D(`malte: Hallo Günther. Kannst du mal kurz aufstehen?
    taube: Gurr.
    malte: Er hört mich nicht. Klar. Ist ja eine TAUBE.
    papa: HA! Der war gut!
    malte: Oh nein. Papa findet meinen Witz gut. Ich muss an mir arbeiten.`),
   take:()=>D(`taube: GURR!
    malte: Okay, okay! Er verteidigt die Münze wie ein Endboss. Vielleicht hat er Hunger.`),use:()=>D(`taube: Gurr?
    malte: Er guckt auf Papas Tasche. Da ist wohl was Essbares drin.`),
   items:{kekse:async()=>{const f=F();drop('kekse');await D(`malte: Schau mal, Günther. Butterkekse. Vom Feinsten.
     taube: GURRRR!`);await walk('taube',860,372);sfx('ding');give('muenze');remove('taube');f.taubeweg=1;await D(`malte: Zwei Euro! Und sie sind noch warm.
     papa: Meine Kekse ...
     malte: Die sind jetzt im Umlauf, Papa.`)}}},
  {id:'zugein',n:'Zug',if:S=>!!S.f.zug,r:[0,126,200,156],at:[150,358],dir:-1,d:'use',exit:1,look:'Der Zug! Rot, lang und pünktlich. Vielleicht träume ich.',use:async()=>{sfx('zug');await D(`papa: Einsteigen, bitte! Türen schließen selbsttätig!
     malte: Du bist nicht der Schaffner, Papa.
     papa: Ich wollte das schon immer mal sagen.`);return go('zug',300,366,1)}}]};
RAEUME.zug={musik:3,walk:[60,880,350,388],schaukel:S=>S.f.halt?0:.25,
 cast:S=>[{id:'schaffner',x:790,y:356,dir:-1},...(S.f.schlaf?[{id:'papa',x:620,y:360,dir:1}]:[])],
 async enter(){if(F().i2)return;F().i2=1;F().st=0;await D(`durchsage: Nächster Halt: Krrrzz ... hausen. Ausstieg in Fahrtrichtung ... irgendwo.
  malte: Die Anzeige ist kaputt. Wir müssen selber zählen. Vier Halte.
  schaffner: Die Fahrkarten, bitte! Wer keine hat, muss die Lok anschieben!`)},
 hs:[
  {id:'zugtuer',n:S=>S.f.halt==4?'Aussteigen':'Zugtür',r:[56,54,136,244],at:[190,362],dir:-1,d:'use',exit:1,look:'Hier steigt man aus. Aber erst beim vierten Halt. Nicht vorher. Nicht nachher. Vier.',use:()=>RAEUME.zug.weiter()},
  {id:'zanzeige',n:'Kaputte Anzeige',r:[346,10,270,42],at:[480,362],d:'look',look:'"Nächster Halt: Fehler 404." Die Station wurde nicht gefunden.'},
  {id:'zfenster',n:'Fenster',r:[390,66,180,120],at:[480,360],d:'look',look:S=>S.f.halt?'Ein Bahnhof. Der Name steht dran. Und der Name ist ein Verbrechen.':'Baum, Baum, Haus, Kuh. Die Kuh hat gewunken. Glaub ich.'},
  {id:'zkoffer',n:'Koffer',r:[770,248,60,90],at:[700,372],dir:1,d:'look',look:'Unser Koffer. Er macht ganz leise "pfff". Alles gut. Bestimmt.',use:'Nicht aufmachen. Niemals.'},
  {a:'schaffner',at:[700,366],dir:1,d:'talk',look:'Herr Knips. Sein Schnurrbart ist frisch entwertet.',talk:()=>D(F().knips?`malte: Haben Sie schon mal jemanden die Lok anschieben lassen?
     schaffner: Einmal. Meinen Bruder. Er schiebt es mir heute noch in die Schuhe.`:`schaffner: Fahrkarte, bitte. Oder Anschieben. Sie haben die Wahl.`),
   items:{fahrkarte:async()=>{const f=F();if(f.knips)return;f.knips=1;drop('fahrkarte');sfx('stempel');await D(`schaffner: KNIPS! Wissen Sie, warum Züge nie allein sind?
     malte: Warum?
     schaffner: Weil sie immer ANSCHLUSS haben!
     papa: HAHAHAHA!
     malte: Oh nein. Es gibt ZWEI davon.`)}}}],
 async weiter(){const f=F();if(!f.knips)return D(`schaffner: Hoppla! Erst die Fahrkarte, dann die Freiheit!`);
  if(f.schlaf)return RAEUME.zug.wecken();
  if(f.halt==4){sfx('gong');await D(`malte: Müffelhausen, Pupsdorf, Klein Kleckersdorf, Umsteigingen. VIER! Raus hier!
    papa: Ich habe es genau gewusst.
    malte: Du hast GESCHNARCHT.`);f.halt=0;return go('umstieg',480,366,1)}
  f.halt=0;redraw();Spiel.schaukel();sfx('zug');await wait(900);f.st++;f.halt=f.st;redraw();Spiel.schaukel(0);sfx('gong');
  await D(['',`durchsage: Müffelhausen. Bitte beim Aussteigen die Luft anhalten.`,`durchsage: Pupsdorf-Süd. Zurückbleiben, bitte. Weit zurückbleiben.`,`durchsage: Klein Kleckersdorf. Vorsicht, der Bahnsteig ist noch nicht trocken.`,`durchsage: Umsteigingen. Hier haben Sie Anschluss an alles. Außer an den Zug davor.`][f.st]);
  if(f.st==4)return D(`malte: Das ist sie! Station vier!`);
  const a=await choose([[['','Aussteigen! Das ist bestimmt richtig!','Raus hier! Das klingt gemütlich!','Aussteigen und in Pfützen springen!'][f.st],0],[['','Sitzen bleiben. Das war Nummer eins.','Sitzen bleiben. Nummer zwei.','Sitzen bleiben. Nummer drei.'][f.st],1]]);
  if(a==0)await D(['',`papa: *schnüff* ... Wieder rein. SOFORT wieder rein.
    malte: Müffelhausen hält, was es verspricht.`,`malte: Papa, warst du das?
    papa: Das ist der ORT, Malte. Der heißt so. Wieder rein!`,`malte: PLATSCH.
    papa: Und wieder rein. Mit EINEM trockenen Schuh.`][f.st]);
  else await D(['',`papa: Eins! Sehr gut gezählt.`,`papa: Zwei. Halbzeit!`,`papa: Drei. Ich mache nur ganz kurz ... die Augen ...`][f.st]);
  if(f.st==3){f.schlaf=1;Spiel.recast();await wait(500);await D(`papa: Chrrrr ... pfff ... chrrrr ...
    malte: Er ist EINGESCHLAFEN. Eine Station vor dem Umsteigen! Er ist im Zug-Schlaf. Wie ein Schlafwagen. Nur lauter.`)}
  f.halt=0;redraw();Spiel.schaukel()},
 async wecken(){const f=F();await D(`papa: Chrrrr ... nur noch fünf Minuten ... chrrr ...`);await wahlbis(['Papa? Aufwachen, bitte.','Papa, jemand hat dein Auto zerkratzt.','Papa, da vorne gibt es gratis KAFFEE.'],[`papa: Chrrr ... Papa ist gerade nicht erreichbar ... chrrr ...`,`papa: Chrrr ... wir fahren doch Bahn ... chrrr ...
   malte: Er hat sogar im Schlaf recht.`,`papa: KAFFEE? WO?`],2);f.schlaf=0;Spiel.recast();sfx('treffer');await D(`malte: Guten Morgen. Es gibt keinen Kaffee. Aber gleich gibt es Station vier.
   papa: Das war gemein. Und sehr schlau. Von wem hast du das?
   malte: Ich bin selbst gemacht.`)}};
RAEUME.umstieg={musik:3,walk:[50,910,350,388],cast:S=>[{id:'bahnfrau',x:630,y:356,dir:-1}],
 async enter(){if(F().i3)return;F().i3=1;await D(`malte: Umsteigingen! Drei Züge. Und alle klingen gleich.
   papa: Einer geht zum Flughafen. Nur welcher?`)},
 hs:[
  {id:'gleisa',n:'Zug A',r:[70,40,224,250],at:[182,360],d:'use',exit:1,look:'"Flugplatz-Café. Nur Kuchen." Verlockend. Aber falsch.',use:()=>D(`papa: Kuchen!
    malte: Papa. NEIN. Mallorca.
    papa: ... Aber es ist Käsekuchen.
    malte: Mal-lor-ca.`)},
  {id:'gleisb',n:'Zug B',r:[372,40,220,250],at:[480,360],d:'use',exit:1,look:'"Flughafen." Mit einem kleinen Flugzeug darunter.',use:async()=>{sfx('zug');await D(`malte: Flughafen! Mit einem F, einem L und einem Flugzeug. Der ist es!
    papa: Sicher?
    malte: Sicherer als dein Parkplatz-Gedächtnis.
    durchsage: Nächster Halt: Flughafen. Bitte vergessen Sie nichts. Auch keine Kinder.`);return ch(3)}},
  {id:'gleisc',n:'Zug C',r:[672,40,222,250],at:[782,360],d:'use',exit:1,look:'"Flohhafen. Hundesalon." Floh, nicht Flug! Das ist ein ganz fieser Schreibfehler. Oder ein ehrlicher Hundesalon.',use:()=>D(`malte: Flohhafen ... Das juckt mich nicht.
    papa: MICH hätte es gleich gejuckt.`)},
  {a:'bahnfrau',at:[710,368],dir:-1,d:'talk',look:'Frau Gleis. Mit ihr kommt man nie aus der Spur.',talk:async()=>{F().gefragt=1;await D(`malte: Entschuldigung, welcher Zug fährt zum Flughafen?
    bahnfrau: Der, auf dem FLUGHAFEN steht, mein Schatz.
    malte: Das ist ... eigentlich fair.
    bahnfrau: Gestern ist einer in den Flohhafen gefahren. Er kratzt sich heute noch.`)}}]};

/* ================= 3. DAS GROSSE PIEPEN ================= */
TIPPS[3]=(f,h,s)=>{
 if(s==='kontrolle'){if(h('flasche'))return['Durch die Sicherheitskontrolle kommen','Die Flasche darf nicht voll sein. Neben dem Durchgang hat jemand Durst.'];
  if(!f.wanne)return['Durch die Sicherheitskontrolle kommen','Nimm dir eine Wanne vom Band.'];
  if(!f.w2)return['Durch die Sicherheitskontrolle kommen',f.gepiept?'Papa piept. Rede mit ihm und finde heraus, was er in den Taschen hat.':'Geh durch den Durchgang.'];
  return['Durch die Sicherheitskontrolle kommen','Alles gut. Geh durch den Durchgang.']}
 if(s==='gates')return f.tafel?['Das richtige Gate finden','Palma fliegt von Gate C 7.']:['Das richtige Gate finden','Du kannst die Tafel nicht sehen. Rede mit Papa. Seine Schultern sind hoch.'];
 return f.bingo>2?['Einsteigen','Zeig die Bordkarten am Schalter von Gate C 7.']:['Die Wartezeit überleben','Menschen-Bingo: Schau dir die drei anderen Wartenden an.']};
REDE[3]=()=>S_().scene==='kontrolle'?RAEUME.kontrolle.papa():S_().scene==='gates'?RAEUME.gates.schultern():D(`papa: Warten ist die Kunst, nichts zu tun, aber mit Gepäck.
   malte: Papa, das sagst du bei JEDER Schlange.`);
SELBST.flasche='Einen halben Liter auf ex? Dann muss ich im Flugzeug SOFORT. Und da ist immer Schlange.';
SELBST.bordkarte='Ich halte sie mir vors Gesicht. Ich bin jetzt offiziell Handgepäck.';
RAEUME.kontrolle={musik:1,walk:[60,620,350,388],cast:S=>[{id:S.ch==3?'piep':'pip',x:770,y:356,dir:-1}],
 async enter(){const f=F();if(S_().ch==10)return RAEUME.kontrolle.enter10();if(f.i1)return;f.i1=1;await card(3);await D(`piep: Willkommen bei der Sicherheitskontrolle! Mein Name ist Piep. Frau Piep.
  malte: Echt jetzt?
  piep: Ich hatte gar keine andere Berufswahl.
  piep: Nichts Flüssiges, nichts Spitzes und nichts, was piept. Außer mir.`)},
 hs:[
  {id:'zeichen',n:'Verbotsschild',r:[168,102,196,66],at:[260,360],d:'look',look:['Kein Wasser, keine Schere, kein Hammer, kein Feuerwerk.','Schade. Das wäre ein super Kindergeburtstag.']},
  {id:'scanner',n:'Röntgengerät',r:[330,176,124,72],at:[390,362],d:'look',look:'Der Kasten kann in Taschen gucken. Wie meine Lehrerin. Nur freundlicher.',use:'Ich passe da rein. Aber dann sieht jeder, dass ich zum Frühstück Kekse hatte.'},
  ...wenn(3,[
   {id:'wannen',n:'Wannen',if:S=>!S.f.wanne,r:[186,204,104,46],at:[250,362],d:'take',look:'Plastikwannen. Eine Badewanne für Handys.',...alle(async()=>{const f=F();if(has('flasche'))return D(`piep: Halt! Erst das Wasser weg. Flüssiges darf nicht in die Wanne. Auch wenn sie Wanne heißt.`);f.wanne=1;f.w1=1;sfx('plopp');redraw();await D(`malte: So. Mein Tablet kommt rein. Darf die Kappe aufbleiben?
      piep: Die Kappe ist in Ordnung. Die Kappe ist sogar SEHR in Ordnung.
      malte: Sie weiß, was gut ist.`)})},
   {id:'wanne',n:'Volle Wanne',if:S=>!!S.f.wanne,r:[190,204,104,46],at:[250,362],d:'look',look:'Mein Tablet auf Kreuzfahrt.'},
   {id:'pflanze',n:'Durstige Pflanze',r:[540,192,54,136],at:[500,364],dir:1,d:'look',look:S=>S.f.gegossen?'Sie sieht zehn Jahre jünger aus.':'Eine Topfpflanze. Trockener als Papas Witze.',talk:'"Waaasser", sagt sie. Oder das war die Klimaanlage.',
    items:{flasche:async()=>{const f=F();drop('flasche');f.gegossen=1;sfx('schluck');redraw();await D(`malte: Prost, Pflanze! Ein halber Liter vom Feinsten.
       piep: Seit drei Jahren kippen hier alle ihr Wasser in den Müll. Du bist der Erste, der an Gerda denkt.
       malte: Die Pflanze heißt Gerda?
       piep: Jetzt weint sie. Vor Glück. Oder es läuft unten raus.`)}}},
   {a:'piep',at:[600,366],dir:1,d:'talk',look:'Frau Piep. Sie hat einen Blick wie ein Röntgengerät.',talk:async()=>{const a=await choose([['Was war das Verrückteste, das Sie je gefunden haben?',0],['Piepen Sie auch zu Hause?',1],['Wir gehen dann mal.',2]]);return D([`piep: Einen Mann mit einem Waffeleisen unter dem Mantel.
      malte: Eine WAFFEL-Kontrolle!
      piep: Wir hatten eine sehr leckere Frühschicht.`,`piep: Nur beim Rückwärtsgehen.`,`piep: Sie gehen erst, wenn es NICHT piept. So herum.`][a])}},
   {id:'bogen',n:'Piep-Durchgang',r:[592,80,144,240],at:[590,364],dir:1,d:'use',exit:1,look:'Ein Bogen, der piept, wenn man heimlich ein Roboter ist.',use:()=>RAEUME.kontrolle.durch()}]),
  ...wenn(10,[
   {id:'wannen10',n:'Wanne',r:[186,204,104,46],at:[250,362],d:'look',look:'Eine Wanne. Alte Bekannte.',...alle(()=>D(F().magnetw?`malte: Schon voll.`:`malte: Da muss rein, was piept. Und das klebt gerade alles an Papa.`)),
    items:{magnete:async()=>{const f=F();drop('magnete');f.magnetw=1;f.piept=0;f.wanne=1;sfx('stempel');redraw();await D(`malte: Magnete in die Wanne. KLONK.
      pip: Jetzt klebt die Wanne am Band.
      papa: Und ich bin wieder frei! Leicht wie eine Feder!
      malte: Wie eine Feder aus Beton.`)}}},
   {a:'pip',at:[600,366],dir:1,d:'talk',look:'Señor Pip. Dieser Blick, dieser Name. Den kenne ich doch.',talk:()=>D(`malte: Kennen Sie eine Frau Piep?
     pip: Meine Cousine! Wir piepen jeden Sonntag am Telefon.`)},
   {id:'bogen10',n:'Piep-Durchgang',r:[592,80,144,240],at:[590,364],dir:1,d:'use',exit:1,look:'Da müssen wir durch. Wieder.',use:()=>RAEUME.kontrolle.durch10()}])],
 async papa(){const f=F();if(S_().ch==10)return D(f.magnetw?`papa: Ich piepe nicht mehr. Fast schade.`:`papa: Malte, warum zieht es mich zu diesem Geländer?
    malte: Weil wir zwölf MAGNETE dabeihaben!`);
  if(f.w2)return D(`papa: Ich bin leer. Bis auf den Hunger.`);if(!f.gepiept)return D(`papa: Ich bin ein Profi. Bei mir hat es noch NIE gepiept.
   malte: Bei dir piept es öfter, Papa.`);
  await D(`malte: Okay, Papa. Was hast du in den Taschen?`);const offen=[0,1,2];
  while(offen.length){const a=+await choose(offen.map(i=>[['Linke Hosentasche','Rechte Hosentasche','Hintere Hosentasche'][i],i]));offen.splice(offen.indexOf(a),1);sfx('plopp');await D([`papa: Schlüssel. Hausschlüssel, Kellerschlüssel und einer, von dem niemand weiß, wofür.`,`papa: Ein ... Teelöffel.
    malte: WARUM?
    papa: Für Joghurt. Man muss vorbereitet sein.`,`papa: Vierzehn Kronkorken und ein Flaschenöffner in Form einer Ente.
    malte: Du bist ein wandelnder Flohmarkt.`][a])}
  f.w2=1;f.piept=0;redraw();return D(`malte: Alles in die Wanne. Und den Gürtel auch.
   papa: Dann rutscht die Hose!
   malte: Dann HALT sie fest!
   malte: Minus dreihundert Aura.`)},
 async durch(){const f=F();if(has('flasche'))return D(`piep: Moment! Du hast eine volle Wasserflasche. Nichts Flüssiges!`);if(!f.wanne)return D(`piep: Und das Tablet? Bitte in eine Wanne legen.`);
  if(!f.w2){f.gepiept=1;await D(`malte: Ich zuerst. ... Kein Piep. Clean.
    papa: Jetzt ich.`);f.piept=1;redraw();sfx('alarm');Spiel.wackel('papa');return D(`piep: PIEP!
    malte: War das der Bogen oder Frau Piep?
    piep: Wir beide. Leeren Sie Ihre Taschen, mein Herr!`)}
  await D(`malte: Letzter Versuch. Geh, Papa. Und halt die Hose fest.`);await walk('papa',664,352);sfx('ding');await D(`piep: ... Nichts! Sauber! Guten Flug, ihr zwei!
    papa: Siehst du? Ein Profi.
    malte: Deine Unterhose hat auch ANANAS drauf.`);return go('gates',130,364,1)},
 async enter10(){const f=F();if(f.i5)return;f.i5=1;await D(`pip: ¡Hola! Ich bin Señor Pip. Bitte alles ablegen, was piept.
   papa: Diesmal habe ich NICHTS dabei. Keinen Löffel, keine Ente.`);f.piept=1;redraw();sfx('alarm');Spiel.wackel('papa');await D(`pip: PIEP!
   malte: Papa! An der Tüte klebt ein Schild. Und eine Schere. Und ein kleiner Mülleimer.
   papa: Ich fühle mich heute sehr anziehend.
   malte: Das sind die KÜHLSCHRANKMAGNETE!`)},
 async durch10(){const f=F();if(!f.magnetw)return D(`pip: ¡Alto! Erst die Magnete in die Wanne. Sonst fliegt das Flugzeug hinter deinem Papa her.`);
  await D(`pip: Un momento. Der Hund. Name?
   malte: Biglu.
   pip: Beruf?
   malte: Plüschtier.
   pip: Hat er Flüssigkeiten dabei?
   malte: Nur Abschiedstränen.
   pip: *stempel* Gute Reise, Señor Biglu!`);sfx('stempel');F().sitz=1;return go('kabine',652,340,1)}};
RAEUME.gates={musik:1,walk:[60,900,352,388],
 async enter(){if(F().i2)return;F().i2=1;await D(`papa: So. Welches Gate haben wir?
  malte: Auf der Bordkarte ist ein Schokofleck. Genau auf dem Gate.
  papa: Das war ... eine Turbulenz. Beim Essen.
  malte: Da hängt eine Tafel. Aber davor steht ein ganzer Wald aus Leuten!`)},
 hs:[
  {id:'tafel',n:'Abflugtafel',r:[250,54,352,120],at:[430,366],d:'look',look:S=>S.f.tafel?'Palma: C 7. Und Bielefeld gibt es vielleicht gar nicht.':'Ich sehe nur Hinterköpfe. Ich müsste größer sein. VIEL größer.',use:()=>RAEUME.gates.schultern()},
  {id:'leute',n:'Reisegruppe',if:S=>!S.f.tafel,r:[250,176,360,150],at:[430,372],d:'look',look:'Der Kegelclub "Alle Neune". Sie sind zu elft.',talk:()=>D(`malte: Entschuldigung, darf ich mal ...
    stimme: Pssst! Wir gucken, wo wir hinmüssen!
    malte: Ich AUCH!`,{stimme:'Kegelclub'}),use:()=>D(`malte: Da komme ich nicht durch. Die schieben hier eine ruhige Kugel. Aber vielleicht komme ich DRÜBER.`)},
  {id:'gatea',n:'Gate A',r:[22,66,98,236],at:[90,364],dir:-1,d:'use',exit:1,look:'Gate A. Da kommt es ganz schön kalt raus.',use:()=>D(`stimme: Willkommen zum Flug an den Nordpol! Haben Sie einen Mantel dabei?
    papa: ICH HATTE EINEN!
    malte: Falsches Gate. Tschüss!`,{stimme:'Eisbär am Schalter'})},
  {id:'gateb',n:'Gate B',r:[660,104,114,184],at:[715,362],d:'use',exit:1,look:'Gate B. Bielefeld. Verdächtig still dahinter.',use:()=>D(`stimme: Flug nach Bielefeld. Den Flug gibt es. Beim Rest sind wir nicht sicher.
    malte: Zu sus. Wir gehen.`,{stimme:'Schalter B'})},
  {id:'gatec',n:'Gate C',r:[806,50,130,280],at:[870,364],dir:1,d:'use',exit:1,look:'Gate C. C wie "Ciao".',use:()=>F().tafel?go('warten',110,364,1):D(`malte: Vielleicht. Vielleicht auch nicht. Ich will erst die Tafel sehen. Raten ist nicht mein Style.`)}],
 async schultern(){const f=F();if(f.tafel)return D(`papa: C 7. Rechts durch. Mein Nacken hat es sich gemerkt.`);await D(`malte: Papa, bück dich mal.
   papa: Oh nein.
   malte: Oh DOCH. Räuberleiter, Level zwei: Schultern!`);await walk('papa',430,378);put('malte',430,250,1);sfx('zug');await D(`malte: WOW. So sieht die Welt also für dich aus. Man sieht ja jede Glatze!
   papa: Beeil dich. Ich höre meine Wirbel Karten spielen.
   malte: Nordpol, A 1. Bielefeld, B 12. Und PALMA ... C 7! Da steht "NEU!"`);put('malte',540,370,1);sfx('plopp');f.tafel=1;redraw();await D(`papa: C 7. Perfekt. Ich bin jetzt übrigens nur noch eins vierundachtzig.
   malte: Und der Kegelclub ist auch weg. Die sind einfach losgerollt.`)}};
const bingo=(k,t)=>async()=>{const f=F();if(f[k])return D(`malte: Den Haken hab ich schon auf meinem Bingo-Zettel.`);f[k]=1;f.bingo=(f.bingo||0)+1;sfx('ding');await D(t);if(f.bingo==3)return D(`malte: BINGO!
  papa: Und was habe ich gewonnen?
  malte: Du? Erfahrung.
  durchsage: Der Flug nach Palma ist jetzt bereit zum Einsteigen. Bitte nicht alle auf einmal. ... Ich sagte: NICHT alle.`);return D(`malte: Noch nicht voll. Weiter suchen!`)};
RAEUME.warten={musik:1,walk:[60,900,352,388],cast:S=>[{id:'nacken',x:300,y:334,dir:1},{id:'opi',x:440,y:350,dir:1},{id:'hutfrau',x:590,y:352,dir:-1}],
 async enter(){if(F().i3)return;F().i3=1;F().bingo=0;await D(`papa: Gate C 7! Jetzt müssen wir nur noch warten.
  malte: Wie lange?
  papa: Eine Dreiviertelstunde.
  malte: Das sind FÜNFUNDVIERZIG Minuten. Das ist fast mein halbes Leben.
  papa: Dann spielen wir Menschen-Bingo! Such ein Nackenkissen, einen Riesenhut und nackte Füße.
  malte: Okay, das ist ... überraschend stark, Papa.`)},
 hs:[
  {id:'gross',n:'Unser Flugzeug',r:[172,70,552,110],at:[450,362],d:'look',look:['Unser Flugzeug! Es hat eine Nase. Warum haben Flugzeuge eine Nase?','Papa sagt: Damit sie den Urlaub riechen können.']},
  {a:'nacken',at:[380,366],dir:-1,d:'look',...schau(bingo('b1',`malte: Mann mit Nackenkissen! Er schläft im Sitzen. Respekt.
     nacken: Chrrrr ... Tomatensaft, bitte ... chrrrr ...`))},
  {a:'opi',at:[510,368],dir:-1,d:'look',...schau(bingo('b2',`malte: Barfuß im Flughafen! Legende!
     opi: Meine Schuhe sind schon im Koffer. Ich lebe auf großem Fuß. Auf zwei sogar.`))},
  {a:'hutfrau',at:[510,372],dir:1,d:'look',...schau(bingo('b3',`malte: Der RIESENHUT! Der braucht doch einen eigenen Sitzplatz.
     hutfrau: Hat er. 23 C. Alles gut behütet.`))},
  {id:'schalter',n:'Schalter C 7',r:[684,222,110,112],at:[650,366],dir:1,d:'use',look:'Hier geht es ins Flugzeug.',use:()=>RAEUME.warten.boarding(),items:{bordkarte:()=>RAEUME.warten.boarding()}},
  {id:'gang7',n:'Zum Flugzeug',r:[812,50,124,280],at:[860,364],dir:1,d:'use',exit:1,look:'Dahinter ist das Flugzeug.',use:()=>RAEUME.warten.boarding()}],
 async boarding(){if(!(F().bingo>2))return D(`malte: Noch zu. Wir müssen warten. WARTEN. Das schlimmste Wort der Welt. Also: Bingo weiterspielen.`);sfx('kasse');await D(`durchsage: Zwei Bordkarten, ein großer und ein cooler Passagier. Gute Reise!
   papa: Danke! ... Moment. Wer ist der Coole?
   malte: Komm, Papa.`);return ch(4)}};

/* ================= 4. ICH MAG DAS WACKELN ================= */
TIPPS[4]=(f,h)=>{
 if(!f.frei)return['Unsere Plätze finden','Wir haben 17 A und 17 B. Da sitzt aber schon jemand. Rede mit ihm.'];
 if(!f.koffer)return['Den Koffer verstauen','Das Gepäckfach ist hoch. Rede mit Papa oder benutze den Koffer.'];
 if(!f.sitz)return['Hinsetzen','Setz dich auf den Fensterplatz in Reihe 17.'];
 if(!f.flug)return['Abheben','Rede mit Flora und mach die Sicherheitsübung mit.'];
 return['Papa durch die Turbulenzen helfen',!f.hand?'Papa ist blass. Rede mit ihm.':h('gummis')?'Gib Papa die Gummibärchen.':!f.gum?'Flora hat etwas gegen weiche Knie. Rede mit ihr.':'Schau aus dem Fenster.']};
REDE[4]=f=>!f.frei?D(`papa: Reihe 17. Fensterplatz! Den habe ich extra gebucht.
   malte: Aber da sitzt schon einer.`):!f.koffer?RAEUME.kabine.koffer():!f.flug?D(`papa: Ich bin schon hundertmal geflogen.
   malte: Echt?
   papa: Viermal. Und einmal von der Leiter.`):RAEUME.kabine.mut();
GIB[4]={gummis:async()=>{const f=F();drop('gummis');sfx('schluck');f.gum2=1;await D(`papa: Mmmh. Mampf. ... Die Wolken schmecken nach Himbeere.
   malte: Besser?
   papa: Viel besser. Bärenstark!
   malte: Schau mal aus dem Fenster, Papa! Da ist was!`)}};
RAEUME.kabine={musik:4,walk:[50,900,358,390],schaukel:S=>S.f.turb?1.1:0,
 fest:S=>S.f.sitz&&[652,340,1],
 cast:S=>[...(S.f.sitz?[{id:'papa',x:556,y:374,dir:1}]:[]),...(S.ch==4?[{id:'brumm',x:S.f.frei?844:652,y:340,dir:1}]:[]),{id:'flora',x:S.f.sitz?340:420,y:354,dir:1}],
 async enter(){const f=F();if(S_().ch==10)return RAEUME.kabine.start10();if(f.i1)return;f.i1=1;await card(4);await D(`flora: Willkommen an Bord! Ich bin Flora.
   papa: Und ich bin Fauna! Haha!
   malte: Er meint: Guten Tag.
   flora: Reihe 17, Herr Fauna. Da hinten.`)},
 hs:[
  {id:'faecher',n:'Gepäckfächer',r:[10,24,900,58],at:[620,366],d:'look',look:'Gepäckfächer. Reine Papa-Höhe. Ganz schön überheblich.',...alle(()=>F().sitz?D(`malte: Ich bin angeschnallt. Der Koffer schläft da oben.`):RAEUME.kabine.koffer())},
  {id:'bkoffer',n:'Handgepäck',if:S=>S.ch==4&&!S.f.koffer,r:[268,252,64,96],at:[380,370],dir:-1,d:'use',look:'Unser Handgepäck. Muss nach oben.',...alle(()=>RAEUME.kabine.koffer())},
  {id:'platz',n:'Fensterplatz 17 A',if:S=>S.ch==4&&!S.f.sitz&&!!S.f.frei,r:[596,172,120,132],at:[640,364],d:'use',look:'17 A. Fenster. Der beste Platz der Welt.',...alle(()=>RAEUME.kabine.setzen())},
  {id:'fensterf',n:'Fenster',if:S=>!!S.f.sitz,r:[612,96,96,60],d:'look',look:()=>RAEUME.kabine.fenster(),use:()=>RAEUME.kabine.fenster(),open:'Fenster auf? In zehntausend Metern Höhe? Das wäre ein richtig zugiger Flug.'},
  {a:'brumm',if:S=>S.ch==4,at:[745,368],dir:-1,d:'talk',look:'Herr Brummel. Er sucht seit zwanzig Minuten seine Brille. Sie sitzt auf seinem Kopf.',talk:()=>RAEUME.kabine.brummel(),items:{bordkarte:()=>RAEUME.kabine.brummel()}},
  {a:'flora',at:[490,366],dir:-1,d:'talk',look:'Flora. Sie kann gleichzeitig lächeln, zeigen und Saft einschenken.',talk:()=>RAEUME.kabine.flora()}],
 async brummel(){const f=F();if(f.frei)return D(`brumm: Achtzehn A! Auch schön. Genau dieselben Wolken.`);await D(`malte: Entschuldigung, Sie sitzen auf unserem Platz.
   brumm: Unmöglich! Auf meiner Karte steht 17 A. Oder 18 A. Ohne Brille sehe ich nur Nebel.
   malte: Ihre Brille ist ...`);await wahlbis(['... unter Ihrem Sitz.','... auf Ihrem KOPF.','... im Meer.'],[`brumm: Da unten ist nur ein Kaugummi. Und noch einer. Es ist ein ganzes Dorf.`,`brumm: Auf meinem ...? OH! Da ist sie ja! Und da ist ja auch die Welt!`,`brumm: Wir sind doch noch gar nicht losgeflogen, Junge!`],1);f.frei=1;await D(`brumm: Achtzehn A. Eine Reihe weiter. Da habe ich mich wohl VERSEHEN!`);await walk('brumm',844,340);sfx('ding');return D(`papa: Sehr höflich gelöst!
   malte: Easy. Der hatte halt keinen Durchblick.`)},
 async koffer(){const f=F();if(f.koffer)return D(`malte: Ist schon drin. Papa hat ihn mit dem Kopf reingeschoben.`);if(!f.frei)return D(`malte: Erst brauchen wir unseren Platz.`);await D(`papa: Lass mich das machen. Einmal hoch ... hepp!`);Spiel.wackel('papa');sfx('stempel');await D(`papa: Aua. Das war mein Kopf.
   malte: Noch mal!`);Spiel.wackel('papa');sfx('stempel');f.koffer=1;redraw();sfx('plopp');return D(`papa: Drin!
   malte: Eins sechsundachtzig, und jeder Zentimeter hat eine Beule.`)},
 async setzen(){const f=F();if(!f.koffer)return D(`malte: Erst muss der Koffer nach oben. Sonst sitzt ER am Fenster.`);f.sitz=1;Spiel.recast();redraw();sfx('plopp');return D(`malte: FENSTERPLATZ! Ich sehe ALLES! Den Flügel! Den Mann mit den Leuchtstäben!
   papa: Der weist die Flugzeuge ein.
   malte: Oder er tanzt. Ist auch cool.
   flora: Bitte alle herschauen! Jetzt kommt meine Sicherheitsübung.`)},
 async flora(){const f=F();if(S_().ch==10)return D(`flora: Biglu ist der ruhigste Fluggast, den ich je hatte.`);if(f.flug){if(f.gum||!f.hand)return D(`flora: Alles nur ein bisschen Wind. Der Himmel hat Schluckauf.`);f.gum=1;await D(`malte: Mein Papa ist ein bisschen blass.
     flora: Dagegen habe ich eine Spezialmedizin. Streng geheim.`);give('gummis');return D(`malte: Gummibärchen!
     flora: Alle fünf Minuten eins. Für IHN, nicht für dich.
     malte: Ich mache nur die Qualitätskontrolle.`)}
  if(!f.sitz)return D(`flora: Bitte erst hinsetzen. Dann kommt die Show.`);
  await D(`flora: Mach einfach mit! Zuerst: Wo sind die Ausgänge?`);await wahlbis(['(Mit beiden Armen nach vorn und hinten zeigen)','(Mit dem Fuß auf Papa zeigen)'],[`flora: Perfekt! Wie ein Profi!`,`papa: Ich bin kein Ausgang.
     flora: Er ist höchstens ein Notausgang.`],0);
  await D(`flora: Und jetzt der Gurt!`);await wahlbis(['(Einen Knoten machen)','Klick!'],[`papa: Das kriegen wir nie wieder auf.`,`flora: Klick! Schönstes Geräusch der Welt.`],1);
  await D(`flora: Und zum Schluss?`);await wahlbis(['Dab!','(Verbeugen und LÄCHELN)'],[`papa: Ist das nicht schon wieder out?
     malte: Deswegen ist es ja wieder lustig.`,`flora: Du kannst sofort hier anfangen!`],1);
  await card(0,'Bereit zum Abheben!');sfx('zug');await wait(700);f.flug=1;redraw();await D(`malte: Wir rollen ... wir rasen ... wir ... FLIEGEN!
   papa: Mein Magen ist noch unten. Er kommt mit dem nächsten Flug.
   malte: Die Häuser sind wie Bauklötze! SHEESH!`);await wait(600);f.turb=1;Spiel.schaukel();sfx('zug');Spiel.wackel('papa');await D(`durchsage: Hier spricht der Kapitän. Wir fliegen durch leichte Turbulenzen. Bitte halten Sie Ihren Tomatensaft fest.
   papa: Oh. Oh oh. Oh oh oh.
   malte: HIHIHI! HAHAHA! Noch mal!`);await wait(300);return D(`malte: Also ich mag das wackeln.
   papa: ICH NICHT!`)},
 async mut(){const f=F();if(f.gum2)return D(`papa: Mir geht es super. Haben wir noch grüne?`);if(f.hand)return D(`papa: Ein kleiner Snack würde helfen. Rein medizinisch.`);await D(`malte: Papa? Du bist weiß wie Sonnencreme.
   papa: Mir geht es blendend. Ich umarme nur zufällig die Armlehne.`);await wahlbis(['Das ist nur wie Busfahren mit Schlaglöchern.','Sollen wir schreien?','Willst du meine Hand halten?'],[`papa: Busse haben aber einen Boden DRUNTER.`,`papa: Innerlich schreie ich schon.`,`papa: ... Ja. Aber nur, damit DU keine Angst hast.
   malte: Klar, Papa. Nur meinetwegen.`],2);f.hand=1;sfx('ding');return D(`malte: Plus tausend Aura für Ehrlichkeit.
   papa: Hat Flora vielleicht was zu naschen? Für die Nerven?`)},
 async fenster(){const f=F();if(S_().ch==10)return RAEUME.kabine.ende10();if(!f.flug)return D(`malte: Noch stehen wir. Der Flügel sieht aus wie ein sehr langes Lineal.`);if(!f.gum2)return D(`malte: Wolken von OBEN! Wie Zuckerwatte ohne Kleben. Aber erst mal muss ich mich um Papa kümmern.`);
  f.turb=0;f.insel=1;Spiel.schaukel(0);redraw();sfx('ding');await D(`malte: Papa! Da unten! Eine INSEL!
   papa: Das ist Mallorca! Wir sind fast da!
   malte: Und das Wackeln hat aufgehört. ... Schade eigentlich.
   durchsage: Wir landen gleich. Bitte klatschen Sie erst, wenn wir unten sind.`);sfx('zug');await card(0,'Willkommen auf Mallorca!');return ch(5)},
 async start10(){const f=F();if(f.i6)return;f.i6=1;await D(`flora: Ach, Herr Fauna! Und wieder Reihe 17!
    papa: Wieder am Fenster!
    malte: Und das ist Biglu. Er sitzt auf 17 A und ein halb.
    flora: Dann bekommt Biglu auch einen Keks.`);sfx('zug');await wait(500);f.flug=1;f.insel=1;redraw();await D(`malte: Wir fliegen! Tschüss, Hotel! Tschüss, Meer! Tschüss, Manolo!
    papa: Und? Was war das Beste?`);const a=await choose([['Die WELLEN!',0],['Die Delfine!',1],['Dein Spanisch, Papa.',2]]);await D([`papa: Ich habe heute noch Sand im Ohr.
    malte: Ich auch. Ich nehme ihn als Andenken.`,`papa: Und du bist trotz Seekrankheit an Deck gegangen. Das war stark.`,`papa: Mucho gracias, Sohn.
    malte: MuchAS, Papa. MuchAS.`][a]);return D(`papa: Schau noch mal raus. Da unten wird die Insel ganz klein.`)},
 async ende10(){await wait(500);await D(`malte: Ich vermisse Mallorca schon jetzt.... und Paella!`);await wait(700);return Spiel.abspann()}};

/* ================= 5. PEGUERA ODER PAGUERA? ================= */
TIPPS[5]=(f,h,s)=>{
 if(s==='ankunft')return['Den Shuttlebus nach Peguera finden',f.paco?'Peguera und Paguera sind dasselbe. Gib Paco den Gutschein.':'Auf dem weißen Bus steht fast der richtige Name. Rede mit dem Fahrer.'];
 if(s==='bus')return['Mit dem Shuttle nach Peguera',f.p1&&f.p2?'Rede mit Paco. Dann fährt er zum nächsten Hotel.':'Frag die beiden Pärchen nach ihrem Hotel. Rede dann mit Paco.'];
 if(s==='lobby')return f.zimmer?['Etwas zu essen finden','Durch die Tür links geht es nach draußen.']:f.key?['Das Zimmer beziehen','Geht rechts hoch zu Zimmer 204.']:['Im Hotel einchecken','Rede mit Señora Marisol an der Rezeption.'];
 if(s==='hotelzi')return f.bett?['Etwas zu essen finden','Zurück in die Lobby und raus auf die Straße.']:['Das Zimmer beziehen','Probier das Bett aus.'];
 if(s==='promenade')return['Ein Restaurant finden','Schau dir alle drei Restaurants an. Es muss Fisch UND Salami-Pizza geben.'];
 return['Endlich essen','Rede mit Manolo und bestell das Richtige.']};
REDE[5]=f=>D({ankunft:`papa: Riechst du das? Meer, Palmen, Kerosin!
   malte: Wir brauchen den Shuttle nach Peguera. P, E, G.
   papa: Augen auf!`,bus:`papa: Hinten sitzen zwei Pärchen, vorne sitzt Paco, und in der Mitte sitzen die VIPs.
   malte: Wer?
   papa: WIR!`,lobby:`papa: Ein Hotel mit Klingel! Darf ich?
   malte: Du bist erwachsen, Papa.
   papa: *Ping!*`,hotelzi:f.bett?`papa: Mein Magen knurrt.
   malte: Ich dachte, das war ein Hund.`:`papa: Erst mal das Bett testen. Das ist Tradition.`,promenade:`papa: Das ist kein Regen. Das ist flüssige Sonne.
   malte: Meine Kappe ist flüssig nass, Papa.
   papa: Ich will Fisch, du willst Salami-Pizza. Irgendwo hier gibt es beides!`,restaurant:`papa: Riecht das gut!
   malte: Ich könnte einen ganzen Koffer essen.`}[S_().scene]);
RAEUME.ankunft={musik:6,walk:[80,880,350,388],cast:S=>[{id:'paco',x:860,y:354,dir:-1}],
 async enter(){if(F().i1)return;F().i1=1;await card(5);await D(`malte: Boah, ist das WARM! Papa, dein Mantel wäre hier geschmolzen.
  papa: Willkommen auf Mallorca! Jetzt suchen wir unseren Shuttlebus.
  malte: Auf dem Gutschein steht "Peguera".`)},
 hs:[
  {id:'busp',n:'Pinker Bus',r:[146,206,266,140],at:[330,368],dir:-1,d:'look',look:'"Party-Express". Er wackelt. Und zwar im Stehen. Drinnen singt jemand über einen Eimer.',use:()=>D(`malte: Hallo? Fahren Sie nach Peguera?
    stimme: NEIN! WIR FAHREN IM KREIS! OLÉ, OLÉ!
    papa: Falscher Bus. Ganz falscher Bus.`,{stimme:'Bus'})},
  {id:'busw',n:'Weißer Bus',r:[556,208,250,140],at:[690,370],d:'look',look:'"Paguera". Mit A! Wir wollen aber nach Peguera, mit E. Ist das ein Tippfehler oder eine Falle?',use:()=>D(F().paco?`malte: Erst den Gutschein abgeben. Bei Paco.`:`malte: Da steht PAGUERA. Wir wollen nach PEGUERA. Ich frag mal den Fahrer.`)},
  {id:'flugh',n:'Flughafen Palma',r:[200,130,340,70],at:[400,362],d:'look',look:'"Palma de Mallorca". Und davor stehen Palmen. Die nehmen das hier sehr wörtlich.'},
  {a:'paco',at:[790,370],dir:1,d:'talk',look:'Der Fahrer. Auf seinem Namensschild steht "Paco". Er hat die Ruhe weg. Wohin, weiß keiner.',talk:async()=>{F().paco=1;await D(`malte: Hola! Fahren Sie nach Peguera? Mit E?
    paco: Ich fahre nach Paguera. Mit A.
    malte: Mist. Falscher Bus.
    paco: Nein, nein! Richtig! Peguera ist Mallorquinisch, Paguera ist Spanisch. Selber Ort, selber Strand, selbe Eisdiele!
    malte: Ein Ort mit zwei Namen? Wie ein Superheld!
    paco: Genau. Eine Geheim-Identität. Gutschein, bitte!`)},
   items:{gutschein:async()=>{if(!F().paco)return D(`malte: Moment. Auf dem Bus steht PAGUERA. Ich frage lieber erst.`);drop('gutschein');sfx('auto');await D(`paco: ¡Perfecto! Einsteigen! Zwei Pärchen warten schon. Sie halten Händchen seit der Landung.
     papa: ¡Vamos!
     malte: Sein erstes spanisches Wort. Merkt es euch.`);return go('bus',434,346,1)}}}]};
RAEUME.bus={musik:6,walk:[60,900,344,388],schaukel:S=>S.f.halt?0:.3,fest:()=>[434,346,1],
 cast:S=>[{id:'papa',x:604,y:346,dir:1},{id:'paco',x:738,y:342,dir:1},...(S.ch==5?[...(S.f.weg1?[]:[{id:'sonja',x:74,y:338,dir:1},{id:'ralf',x:140,y:352,dir:1}]),...(S.f.weg2?[]:[{id:'lena',x:244,y:338,dir:1},{id:'tim',x:308,y:352,dir:1}])]:S.f.st>=3?[{id:'hilde',x:244,y:340,dir:1},{id:'erwin',x:308,y:352,dir:1}]:[])],
 async enter(){const f=F();if(f.i2)return;f.i2=1;f.st=0;if(S_().ch==10)return D(`paco: Bis zum Flughafen halten wir fünfmal!
   malte: Fünfmal? Steigen denn so viele Leute ein?
   paco: Mal sehen. Manchmal steigt auch nur Wind ein.`);return D(`paco: Festhalten! Ich habe vergessen, wer in welches Hotel gehört. Aber ihr helft mir, sí?
   malte: Ein Rätsel! Let's go!`)},
 hs:[
  {id:'busfenster',n:'Fenster',r:[340,64,270,100],d:'look',look:S=>S.f.halt?'Wir halten. Da draußen steht was dran.':'Palmen, Hügel, Meer! Und eine Ziege auf einem Dach. Warum auch nicht.'},
  {id:'busschild',n:'Hinweisschild',r:[330,14,300,34],d:'look',look:'"Bitte nicht mit dem Fahrer tanzen." Das heißt, es ist schon mal passiert.'},
  {a:'papa',d:'talk',look:'Papa macht Fotos aus dem fahrenden Bus. Siebenundvierzig Bilder. Alle zeigen Leitplanke.',talk:()=>REDE[S_().ch](F())},
  {a:'paco',d:'talk',look:'Paco. Er lenkt mit einem Finger. Mit den anderen neun erzählt er Geschichten.',talk:()=>S_().ch==10?RAEUME.bus.weiter10():RAEUME.bus.weiter()},
  {a:'sonja',d:'talk',look:'Sonja. Sie ist schon knallrot, obwohl sie gerade erst angekommen ist.',talk:()=>RAEUME.bus.paar1()},{a:'ralf',d:'talk',look:'Ralf. Er trägt eine Badehose unter der Hose. Er hat es mir erzählt. Ungefragt.',talk:()=>RAEUME.bus.paar1()},
  {a:'lena',d:'talk',look:'Lena. Mit Wanderschuhen. Auf einer Badeinsel.',talk:()=>RAEUME.bus.paar2()},{a:'tim',d:'talk',look:'Tim liest eine Landkarte. Eine aus PAPIER. Wie ein Pirat.',talk:()=>RAEUME.bus.paar2()},
  {a:'hilde',d:'talk',look:'Hilde. Sie hat Bonbons. Das spürt man.',talk:()=>RAEUME.bus.alte()},{a:'erwin',d:'talk',look:'Erwin. Er hört gut. Aber nur, was er will.',talk:()=>RAEUME.bus.alte()}],
 paar1(){F().p1=1;return D(`malte: Wie heißt denn Ihr Hotel?
   ralf: Vergessen! Aber da steht so ein großer rosa Vogel davor.
   sonja: Auf einem Bein!
   malte: Entweder ein Flamingo oder eine sehr müde Taube.`)},
 paar2(){F().p2=1;return D(`lena: Unser Hotel heißt irgendwas mit einer Farbe.
   tim: Azul! Das heißt ... Moment, das steht auf der Rückseite der Karte.
   papa: Blau! Azul heißt blau!
   malte: Papa kann ja doch was!`)},
 async weiter(){const f=F();
  if(!(f.p1&&f.p2))return D(`paco: Gleich kommt das erste Hotel. Frag mal die zwei Pärchen, wo sie hinmüssen!`);
  f.halt=0;redraw();Spiel.schaukel();sfx('auto');await wait(900);f.st++;f.halt=f.st>2?5:f.st;redraw();Spiel.schaukel(0);sfx('quietsch');
  if(f.st==1){await D(`paco: Erster Halt! Wer steigt hier aus?`);await wahlbis(['Lena und Tim!','Papa!','Sonja und Ralf!'],[`tim: Hier ist nichts blau. Außer dem Himmel.`,`papa: Ich bin kein Flamingo!
     malte: Du stehst morgens beim Sockenanziehen auch auf einem Bein.`,`sonja: Der Flamingo! Das ist es!
     ralf: Ich spring direkt in den Pool! Ich bin vorbereitet!`],2);await rausgehen('ralf','sonja');f.weg1=1}
  else if(f.st==2){await D(`paco: Zweiter Halt! Und hier?`);await wahlbis(['Lena und Tim! Blaue Tür, blaues Hotel!','Der Koffer!'],[`lena: Casa Azul! Das blaue Haus! Danke!
     tim: Auf der Karte war das ein Kaffeefleck.`,`papa: Der Koffer bleibt schön hier.`],0);await rausgehen('tim','lena');f.weg2=1}
  else{await D(`paco: Und jetzt: Peguera! Paguera! Endstation!
     malte: Zwei Namen, ein Hotel. Wir sind DA!
     papa: ¡Gracias, Paco!
     paco: ¡Hasta luego! Und tanzt nicht zu viel!`);f.halt=0;return go('lobby',130,364,1)}
  f.halt=0;redraw();Spiel.schaukel();return D(f.weg2?`papa: Jetzt sind wir allein. VIP-Bus!`:`malte: Ein Pärchen geschafft. Eins fehlt noch.`)}};
RAEUME.lobby={musik:6,walk:[60,900,350,388],cast:S=>[{id:'marisol',x:560,y:322,dir:-1}],
 async enter(){if(F().i3)return;F().i3=1;await D(`marisol: ¡Bienvenidos im Hotel Peguera Sol!
  papa: Guten Tag! Wir haben ein Zimmer gebucht. Mit Meerblick!
  malte: Sag "Hola", Papa.
  papa: Hola, Papa!`)},
 hs:[
  {id:'raus',n:'Nach draußen',r:[24,86,94,216],at:[90,364],dir:-1,d:'use',exit:1,look:'Draußen tröpfelt es. Der EINE Tropfen aus der Wetter-App!',use:async()=>{if(!F().zimmer)return D(`papa: Erst einchecken und das Zimmer beziehen, dann essen.
     malte: Mein Magen sieht das anders.`);await D(`malte: Eben war noch Sonne. Jetzt regnet es!
     papa: Nur ein bisschen. Nehmen wir einen Schirm?
     marisol: Die Schirme sind leider alle kaputt. Der Wind hat mit ihnen gespielt.
     malte: Dann RENNEN wir!`);return go('promenade',100,366,1)}},
  {id:'klingel',n:'Klingel',r:[424,192,42,34],at:[430,364],d:'use',look:'Eine Klingel. Sie bettelt förmlich darum.',use:async()=>{sfx('ding');await wait(200);sfx('ding');await D(`marisol: Ich stehe direkt vor dir.
     malte: Ich weiß. Aber es war so SCHÖN.`)}},
  {id:'brett',n:'Schlüsselbrett',r:[418,102,194,74],at:[520,362],d:'look',look:'Zehn Schlüssel, zehn Haken. Die Sache hat also zehn Haken.',take:'Das macht die Señora. Sonst erwische ich das Zimmer mit dem Schnarcher.'},
  {id:'bild',n:'Bild',r:[188,94,94,100],at:[250,360],d:'look',look:'Meer mit Sonne. Gemalt von jemandem, der nur zwei Farben hatte.'},
  {id:'schirme',n:'Schirmständer',r:[698,216,52,120],at:[680,366],dir:1,d:'take',look:'Zwei Schirme. Beide sehen aus wie traurige Fledermäuse.',...alle(()=>D(`malte: *klapp* ... Der hat mehr Loch als Schirm. Eher ein Sieb am Stiel.`))},
  {a:'marisol',at:[470,366],dir:1,d:'talk',look:'Señora Marisol. Sie kennt jeden Gast beim Vornamen. Und jede Mücke.',talk:()=>RAEUME.lobby.check()},
  {id:'hoch',n:'Zum Zimmer 204',r:[806,46,130,284],at:[870,364],dir:1,d:'use',exit:1,look:'Hier geht es hoch zu unserem Zimmer.',use:()=>F().key?go('hotelzi',130,364,1):D(`malte: Ohne Schlüssel müssten wir auf dem Flur schlafen. Papa schnarcht. Das wäre unfair für alle.`)}],
 async check(){const f=F();if(f.key)return D(`marisol: Frühstück gibt es ab acht. Das Meer ist rund um die Uhr offen.`);await D(`marisol: Auf welchen Namen ist das Zimmer?`);await wahlbis(['Auf den Namen "Der Boss".','Malte und Papa, bitte.','Auf Spanisch oder auf Deutsch?'],[`marisol: Der Boss ist gestern abgereist. Er hat den Bademantel mitgenommen.`,`marisol: ¡Aquí! Malte und Papa. Zimmer 204.`,`marisol: Auf Papier, mein Schatz.`],1);await D(`marisol: Kleine Prüfung für schlaue Gäste. Zimmer 204. In welchem Stock?`);await wahlbis(['Im 204. Stock!','Im zweiten Stock.','Im Keller.'],[`papa: Dann bräuchten wir Astronauten als Nachbarn.`,`marisol: Richtig! Die erste Ziffer ist der Stock. Das weiß dein Papa bestimmt auch.
   papa: Selbstverständlich! ... Seit gerade eben.`,`marisol: Da wohnen nur die Kartoffeln. Mit Kellerblick.`],1);f.key=1;f.schluessel=1;sfx('kasse');give('zschluessel');redraw();return D(`malte: Wir haben den Schlüssel! Zimmer, wir kommen!`)}};
RAEUME.hotelzi={musik:6,walk:[60,890,350,388],
 cast:S=>S.ch==8&&S.f.liegtp?[{id:'papa',x:396,y:326,dir:1}]:[],
 async enter(){const f=F(),c=S_().ch;if(c==6)return RAEUME.hotelzi.enter6();if(c==8)return RAEUME.hotelzi.enter8();if(f.i4)return;f.i4=1;await D(`malte: WOOOW! Ein eigener Balkon! Ich sehe das MEER!
  papa: Und ich sehe ein BETT.`)},
 hs:[
  {id:'zurlobby',n:'Tür',r:[24,86,94,216],at:[90,364],dir:-1,d:'use',exit:1,look:'Die Tür nach draußen.',use:()=>S_().ch==6?RAEUME.hotelzi.los6():S_().ch==8?RAEUME.hotelzi.los8():go('lobby',866,364,-1)},
  {id:'balkon',n:'Balkon',r:[420,64,180,186],at:[510,362],d:'look',look:S=>S.ch==8?'Draußen ist es noch fast dunkel. Sogar die Möwen gähnen.':'Das Meer! Es ist einfach DA. Den ganzen Tag. Gratis.',...alle(()=>S_().ch==8?RAEUME.hotelzi.licht():D(`malte: *schnüff* Salz, Sonne, und irgendwo brät einer Knoblauch.`))},
  {id:'bildh',n:'Bild',r:[648,108,114,74],at:[700,362],d:'look',look:'Noch ein Sonnenuntergang. Die Insel hat wirklich nur ein Motiv.'},
  ...wenn(5,[{id:'hbett',n:'Bett',r:[164,196,236,126],at:[440,366],dir:-1,d:'use',look:'Ein riesiges Bett. Federung: ungetestet.',...alle(async()=>{const f=F();if(f.bett)return D(`malte: Getestet und genehmigt.`);await D(`papa: Welche Seite willst du?`);await wahlbis(['Die Mitte.','Die am Fenster!'],[`papa: Dann liege ich auf dem Balkon.`,`papa: Abgemacht. Und wer hüpft zuerst?`],1);Spiel.wackel('malte');sfx('quietsch');await wait(300);Spiel.wackel('papa');sfx('stempel');f.bett=1;f.zimmer=1;return D(`malte: Zehn von zehn. Federt wie ein Trampolin.
     papa: *KNARZ* ... Bei mir ist es eher eine Hängematte.
     malte: Zimmer bezogen! Und jetzt: HUNGER!`)})},
   {id:'hschrank',n:'Schrank',r:[812,64,120,280],at:[790,366],dir:1,d:'open',look:'Ein Schrank.',...alle(()=>D(`malte: Sechs Bügel. Und kein einziger Mantel. Gut so.`))}]),
  ...wenn(6,[
   {id:'schrank6',n:'Schrank',r:[812,64,120,280],at:[790,366],dir:1,d:'open',look:'Der Schrank. Papa hat alles nach Farben sortiert. Es gibt zwei Farben.',...alle(()=>RAEUME.hotelzi.schrank())},
   {id:'bett6',n:'Bett',r:[164,196,236,126],at:[420,366],dir:-1,d:'look',look:'Papa hat das Bett gemacht. Im Hotel. Er kann nicht anders.'},
   {id:'apfelh',n:'Apfel',if:S=>!S.f.apfel,r:[676,236,28,30],at:[690,362],d:'take',look:'Den Apfel habe ich vom Frühstück mitgenommen. Gemopst? Nein. GERETTET.',...alle(hol('apfel','apfel',`malte: Notfall-Apfel. Man weiß nie, wen man trifft.`,''))},
   {id:'wasserh',n:'Wasserflasche',if:S=>!S.f.wasserf,r:[640,216,34,50],at:[660,362],d:'take',look:'Eine Flasche Wasser. Wichtig bei Hitze.',...alle(hol('wasserf','wasserf',`malte: Wasser. Check.`,''))},
   {id:'cremeh',n:'Sonnencreme',if:S=>!S.f.creme6,r:[712,226,32,40],at:[730,362],d:'take',look:'Faktor 50. Unser alter Freund aus dem Regal.',...alle(hol('creme','creme6',`malte: Sonnencreme. Check.`,''))}]),
  ...wenn(8,[
   {a:'papa',at:[440,366],dir:-1,d:'talk',look:S=>S.f.liegtp?'Papa. Er schläft, als würde er dafür bezahlt.':'Papa. Er steht. Aber sein Gehirn liegt noch.',talk:()=>RAEUME.hotelzi.wecken8(),use:()=>RAEUME.hotelzi.wecken8()},
   {id:'schrank8',n:'Schrank',r:[812,64,120,280],at:[790,366],dir:1,d:'open',look:'Da drin sind unsere Sachen. Irgendwo.',...alle(async()=>{const f=F();if(!f.licht)return D(`malte: Viel zu dunkel. Ich hab gerade in was Weiches gefasst. Ich hoffe, es war eine Socke.`);if(f.tick)return D(`malte: Nur noch Socken.`);f.tick=1;sfx('plopp');give('tickets');return D(`malte: Die Delfin-Tickets! Sie waren in Papas linkem SCHUH.
      malte: Papa nennt das "einen sicheren Ort". Da traut sich ja auch keiner ran.`)})}])]};
RAEUME.promenade={musik:6,walk:[60,900,350,388],
 cast:S=>S.ch==8?[{id:'fischer',x:780,y:356,dir:-1}]:S.ch==10?[{id:'paco',x:520,y:354,dir:-1}]:[],
 async enter(){const f=F(),c=S_().ch;if(c==5){if(f.i5)return;f.i5=1;return D(`malte: Es regnet! Es regnet auf MALLORCA!
   papa: Das ist nur ein ganz leichter Regen. Den trocknet mein Bart.
   malte: Schnell, wir brauchen ein Restaurant! Mit Pizza!`)}
  if(c==8){if(f.i2)return;f.i2=1;return D(`malte: Noch keiner wach. Nur wir und ein Fischer.
   papa: Tausend Meter bis zum Steg. In welche Richtung?
   malte: Das Schild zeigt nach rechts. Dahinter gibt es drei Wege. Natürlich.`)}
  if(f.i3)return;f.i3=1;return D(`papa: So. Jetzt brauchen wir den Shuttle zum Flughafen.
   malte: Da steht Paco! Aber was steht da auf seinem Schild?`)},
 hs:[
  {id:'r1',n:'Zur Dicken Wurst',r:[36,120,252,176],at:[160,360],d:'look',look:S=>S.ch==5?'"Zur Dicken Wurst". Zu. Die Wurst hat Ruhetag.':'"Zur Dicken Wurst". Mir ist das gerade wurst.',use:()=>D(`malte: Zu. Da ist nicht mal eine dünne Wurst.`)},
  {id:'r2',n:'Spinat-Palast',r:[346,120,252,176],at:[470,360],d:'look',look:'"Spinat-Palast". Spinatsuppe, Spinatschnitzel, Spinateis. Wer TUT so was?',use:()=>S_().ch!=5?D(`malte: Nein. Einfach nein.`):D(`papa: Gibt es hier Fisch?
     stimme: Aus Spinat!
     malte: Und Salami-Pizza?
     stimme: Die Salami ist aus Spinat! Der Käse auch!
     malte: LAUF, PAPA!`,{stimme:'Koch'})},
  {id:'r3',n:'Casa Manolo',r:[646,120,254,176],at:[740,362],d:'use',exit:1,look:'"Casa Manolo". Warmes Licht, und es riecht nach Pizza. Und nach Fisch.',use:async()=>{if(S_().ch!=5)return D(S_().ch==8?`malte: Manolo schläft noch. Glückspilz.`:`malte: Tschüss, Manolo! Tschüss, Paella!`);await D(`malte: Papa, auf der Karte: Fisch! Und da: SALAMI-PIZZA!
     papa: Zwei Fliegen mit einer Klappe!
     malte: Hoffentlich nicht auf der Pizza.`);return go('restaurant',150,366,1)}},
  ...wenn(5,[{id:'pfuetze',n:'Pfütze',r:[230,350,140,34],at:[220,376],dir:1,d:'use',look:'Eine Pfütze. Tief genug für einen Fuß. Oder für zwei.',...alle(async()=>{sfx('plopp');Spiel.wackel('malte');await D(`malte: PLATSCH!
     papa: Malte! Meine Hose!
     malte: Nass werden wir sowieso.
     papa: ... Stimmt. PLATSCH!`)})}]),
  ...wenn(8,[
   {id:'wegw',n:'Wegweiser',r:[584,186,116,144],at:[610,366],d:'use',exit:1,look:'"Steg 1 km." Ein Kilometer ohne Frühstück. Das sind gefühlt sieben.',use:()=>RAEUME.promenade.gehen()},
   {a:'fischer',at:[700,368],dir:1,d:'talk',look:'Fischer Biel. Er riecht nach Meer und nach Erfahrung.',talk:async()=>{F().fisch=1;await D(`malte: Entschuldigung, wie kommen wir zum Steg?
     fischer: Immer der Nase nach. Wo es nach Fisch riecht, da geht es lang.
     papa: Und dann?
     fischer: Dann den Möwen nach. Und zum Schluss dem Meer. Das ist das große Blaue.
     malte: Fisch, Möwen, Meer. Hab ich.`)}}]),
  ...wenn(10,[
   {a:'paco',at:[620,368],dir:-1,d:'talk',look:'Paco! Auf seinem Schild steht: "SEÑOR APAP UND ETLAM".',talk:()=>RAEUME.promenade.paco10()},
   {id:'halte',n:'Haltestelle',r:[276,146,70,184],at:[380,366],dir:-1,d:'look',look:'"Aeropuerto". Das heißt Flughafen. Hab ich mir gemerkt, weil da "Aero" drinsteckt. Wie bei Aerobic. Nur mit Flügeln.'}])]};
RAEUME.restaurant={musik:6,walk:[60,890,350,388],
 fest:S=>S.f.sitz&&(S.ctrl==='papa'?[384,366,1]:[594,366,-1]),
 cast:S=>[{id:'manolo',x:S.f.sitz?730:660,y:352,dir:-1},...(S.f.sitz?[S.ctrl==='papa'?{id:'malte',x:594,y:366,dir:-1}:{id:'papa',x:384,y:366,dir:1}]:[])],
 async enter(){const f=F();if(S_().ch==9)return RAEUME.restaurant.enter9();if(f.i6)return;f.i6=1;await D(`manolo: ¡Buenas noches! Zwei nasse Gäste! Setzt euch, setzt euch!`);f.sitz=1;Spiel.recast();redraw();await D(`malte: Ich tropfe auf die Tischdecke.
   manolo: Macht nichts! Die Tischdecke hatte auch Durst!`)},
 hs:[
  {id:'cocina',n:'Küche',r:[24,86,94,216],at:[100,364],dir:-1,d:'look',...schau(()=>S_().ch==9?RAEUME.restaurant.kueche():D(`malte: Da drin zischt es. Und jemand singt.`))},
  {id:'flaschen',n:'Regal',r:[388,108,174,94],d:'look',look:'Bunte Flaschen. Olivenöl, Essig, Limo. Zum Glück beschriftet.'},
  {id:'pbild',n:'Bild an der Wand',r:[618,116,70,78],d:'look',look:()=>S_().ch==9?RAEUME.restaurant.bild9():D(`malte: "Seit 1962". Eine Pfanne mit gelbem Reis. Sieht verdächtig nach REIS aus.`)},
  ...wenn(5,[{a:'manolo',d:'talk',look:'Manolo. Seine Schürze hat mehr erlebt als mancher Krimi.',talk:()=>RAEUME.restaurant.bestellen()}]),
  ...wenn(9,[{a:'manolo',d:'talk',look:'Manolo. Er strahlt, seit er das Wort Paella gehört hat.',talk:()=>RAEUME.restaurant.manolo9()},
   {a:'malte',d:'talk',look:'Malte. Die Arme verschränkt, die Kappe tief. Ein Gesicht wie sieben Tage Regenwetter.',talk:()=>RAEUME.restaurant.ueberreden()}])],
 async bestellen(){const f=F();await D(`manolo: Was darf es sein für den großen Señor?`);await wahlbis(['Papa nimmt den Fisch!','Papa nimmt das Kindermenü!','Papa nimmt nichts.'],[`manolo: ¡Pescado! Heute Morgen schwamm er noch.
   papa: Dann hat er mehr Sport gemacht als ich.`,`manolo: Mit Malbuch?
   papa: ... Welche Farben gibt es?
   malte: PAPA.`,`papa: Moment mal! Ich nehme IMMER was!`],0);await D(`manolo: Und für den jungen Señor?`);await wahlbis(['Salami ohne Pizza.','SALAMI-PIZZA, bitte!','Pizza Spinat.'],[`manolo: Also ... eine Wurst.
   malte: Nein! Mit ALLEM drunter!`,`manolo: ¡Una pizza con salami! Kommt sofort!`,`manolo: Der Spinat-Palast ist nebenan.
   malte: NIE WIEDER.`],1);await wait(400);f.essen=1;redraw();sfx('kasse');await D(`papa: Mein Fisch guckt mich an.
   malte: Der ist nur baff, weil du ihn mit dem Löffel isst.
   malte: Salami-Pizza! Meine LIEBLINGSPIZZA! *mampf* W! Riesen-W!
   papa: Weh? Tut dir was weh?
   malte: W wie WIN, Papa.
   papa: Ach so. Dann ist mein Fisch auch ein großes Aua.`);await wait(500);await D(`papa: Der erste Tag. Und? Wie war er?
   malte: Zug, Flugzeug, Bus, Regen, Pizza. Zehn von zehn. Würde ich wieder machen.
   papa: Morgen gehen wir an den Strand. Ich kenne da eine Abkürzung.
   malte: Oh nein.`);return ch(6)}};
