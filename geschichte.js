/* GESCHICHTE: Grundlagen für alle Welten. Die Kapitel stehen in mallorca1.js und mallorca2.js.
   D(`figur: Text`) spricht Zeile für Zeile. "ich:" ist die gerade gespielte Figur.
   Hotspot: n Name, r [x,y,b,h] oder a Figur, at Standort, d Standardaktion,
   look/talk/take/use/open = Text oder Funktion, items = Gegenstand benutzen. */
const S_=()=>Spiel.S, F=()=>Spiel.S.f;
const {D,say,walk,face,put,remove,wait,choose,give,drop,go,card,redraw,sfx,has}=Spiel;
const ch=n=>Spiel.kapitel(n);

/* Eine Welt bündelt mehrere Kapitel (von, bis). Neue Welten hier anhängen. */
const STORYS=[{t:'Urlaub auf Mallorca',von:1,bis:10},{t:'Nächste Welt'}];
const KAPITEL=[], RAEUME={}, KOMBI={}, SELBST={};
/* Je Kapitel: TIPPS (Ziel und Hinweis), REDE (was der Partner sagt), GIB (was er annimmt) */
const TIPPS={}, REDE={}, GIB={};
const tipp=S=>TIPPS[S.ch]?.(S.f,i=>S.inv.includes(i),S.scene)||['Urlaub machen','Schau dich in Ruhe um.'];

/* ---------- Helfer ---------- */
const K=(t,scene,ctrl,inv,x,y,dir,f={})=>KAPITEL.push({t,s:{scene,ctrl,inv,pos:{x,y,dir},f}});
const wenn=(n,l)=>l.map(h=>({...h,if:h.if?S=>S.ch===n&&!!h.if(S):S=>S.ch===n}));
const hol=(i,k,t,z)=>async()=>{const f=F();if(f[k])return D(z);f[k]=1;sfx('plopp');give(i);redraw();return D(t)};
const alle=fn=>({use:fn,take:fn,open:fn});
const schau=fn=>({look:fn,talk:fn,use:fn,take:fn});
const wahlbis=async(l,antw,ok)=>{for(;;){const a=await choose(l.map((x,i)=>[x,i]));await D(antw[a]);if(a==ok)return}};
const rausgehen=async(...ids)=>{for(const id of ids){await walk(id,-120,360);remove(id)}};

/* Der Partner steht in jedem Raum und hat immer etwas zu sagen */
const PARTNER={
 papa:{a:'papa',d:'talk',look:'Papa. Eins sechsundachtzig groß, null Komma null cool. Aber der Beste.',take:'Papa tragen? Bruder, ich wiege halb so viel.',
  talk:()=>REDE[S_().ch]?.(F()),get items(){return GIB[S_().ch]||{}}},
 malte:{a:'malte',d:'talk',look:'Mein Sohn. Zehn Jahre alt, eins fünfzig groß, davon zehn Zentimeter Kappe.',take:'Huckepack? Mein Rücken hat Urlaub.',
  talk:()=>REDE[S_().ch]?.(F()),get items(){return GIB[S_().ch]||{}}}
};

/* ---------- Standardantworten ---------- */
const FLOSKELN={
 malte:{
  look:['Joa. Ist da. Mehr kann man dazu nicht sagen.','Sieht aus wie ein NPC. Steht nur rum.','Fünf von zehn. Solide.'],
  talk:['Es ghostet mich.','Hallo? ... Okay, dann nicht.','Es antwortet nicht. Voll unhöflich.'],
  take:['Passt nicht in meine Tasche. Da sind schon Krümel drin.','Lass mal. Das ist fest.','Nee. Das wäre sus.'],
  use:['Digga, wie soll das gehen?','Hab ich versucht. In Gedanken. War peinlich.','Das macht hier keinen Sinn. Nicht mal für Papa.'],
  open:['Zu. Bleibt zu. Hat wohl Feierabend.','Geht nicht auf. Skill Issue.'],
  item:['Die zwei Sachen matchen nicht.','Kreativ. Aber nein.','Das ist so falsch, das ist fast schon Kunst.','Minus zehn Aura für diese Idee.']},
 papa:{
  look:['Schön. Wirklich schön. Kommt auf die Liste der schönen Dinge.','Ich habe es gesehen. Haken dran.','So was gab es früher auch. Nur in Braun.'],
  talk:['Keine Antwort. Wie beim Handwerker.','Ich rede schon mit Gegenständen. Das ist der Urlaub.','Schweigen ist Gold. Dann ist das hier sehr wertvoll.'],
  take:['Nein, nein. Der Koffer ist voll.','Das bleibt hier. Wir sind Gäste.','Mein Rücken stimmt dagegen.'],
  use:['Dafür bräuchte ich eine Anleitung. Und eine Brille.','Ich lasse das. Ich habe Urlaub.','Malte lacht schon. Ich höre auf.'],
  open:['Geht nicht auf. Vielleicht muss man drücken. ... Nein.','Zu. Ich habe auch mal zu.'],
  item:['Das passt zusammen wie Socken und Sandalen. Also ... mir gefällt es. Klappt aber nicht.','Gute Idee! Für ein anderes Problem.','Malte schüttelt den Kopf. Dann lieber nicht.']}
};
