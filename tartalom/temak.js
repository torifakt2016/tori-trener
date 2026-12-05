/* A vizsgakövetelmények témarendje. Új korszak: új elem a listában + modulfájlok. e:true = emelt szintű téma. */
window.KORSZAKOK=[
{id:"okor",nev:"1. Az ókor",csoportok:[
 {nev:"1.1 Politika",temak:[
  {id:"1.1-athen",nev:"Az athéni államszervezet és működése a demokrácia virágkorában"},
  {id:"1.1-roma",nev:"Köztársaságból egyeduralom: a római köztársaság működése, Caesar és Augustus",e:true},
  {id:"1.1-hun",nev:"A sztyeppei állam: a Hun Birodalom és hódításainak iránya",e:true}]},
 {nev:"1.2 Ókori civilizációk öröksége",temak:[
  {id:"1.2-epiteszet",nev:"A görög és a római építészet"},
  {id:"1.2-penz",nev:"A pénz megjelenése, formái és szerepe az ókori gazdaságban",e:true},
  {id:"1.2-iras",nev:"Ókori írások, a görög filozófia, a római jog alapelvei",e:true}]},
 {nev:"1.3 Vallások",temak:[
  {id:"1.3-zsido",nev:"A zsidó monoteizmus"},
  {id:"1.3-keresztenyseg",nev:"A kereszténység kialakulása, tanai, elterjedése"},
  {id:"1.3-politeizmus",nev:"Politeizmus az ókori Keleten",e:true}]}]},
{id:"kozepkor",nev:"2. A középkor",csoportok:[
 {nev:"2.1 Az iszlám világ",temak:[{id:"2.1-iszlam",nev:"Mohamed tanításai és a Korán; az arab hódítás és feltartóztatása Európában"}]},
 {nev:"2.2 Gazdaság, társadalom, állam",temak:[
  {id:"2.2-uradalom",nev:"Az uradalom, a földbirtokosok és jobbágyok kötelességei és jogai"},
  {id:"2.2-varos",nev:"A középkori város, a céhek, a helyi és távolsági kereskedelem"},
  {id:"2.2-hatalom",nev:"Az uralkodói hatalom és korlátai (hűbériség, rendiség, rendi monarchia)",e:true}]},
 {nev:"2.3 Egyház és kultúra",temak:[
  {id:"2.3-egyhaz",nev:"Egyházi hierarchia, intézményrendszer, szerzetesség Európában és Magyarországon"},
  {id:"2.3-epiteszet",nev:"Román, gótikus és reneszánsz építészet – európai és magyar példák"},
  {id:"2.3-kultura",nev:"Egyházi és lovagi kultúra, középkori egyetemek Európában és Magyarországon",e:true},
  {id:"2.3-szakadas",nev:"Az egyházszakadás, a nyugati és a keleti kereszténység fő jellemzői",e:true}]},
 {nev:"2.4 Magyar őstörténet és honfoglalás",temak:[
  {id:"2.4-honfoglalas",nev:"A honfoglalás okai és menete, a kalandozások"},
  {id:"2.4-eredet",nev:"Az eredet kérdései, a magyar törzsszövetség az Etelközben",e:true}]},
 {nev:"2.5 Államalapítás és Árpád-kor",temak:[
  {id:"2.5-istvan",nev:"Géza és I. (Szent) István államszervező tevékenysége"},
  {id:"2.5-laszlo",nev:"A magyar állam megszilárdulása: Szent László és Könyves Kálmán törvényei",e:true},
  {id:"2.5-bela3",nev:"A kül- és belpolitika új irányai: III. Béla uralkodása",e:true},
  {id:"2.5-aranybulla",nev:"Az Aranybulla legfontosabb elemei"},
  {id:"2.5-bela4",nev:"IV. Béla uralkodása: tatárjárás és újjáépítés"}]},
 {nev:"2.6 A vegyesházi királyok kora",temak:[
  {id:"2.6-karoly",nev:"I. (Anjou) Károly és a visegrádi királytalálkozó"},
  {id:"2.6-lajos",nev:"Nagy Lajos külpolitikája és az 1351-es törvények",e:true},
  {id:"2.6-hunyadi",nev:"Luxemburgi Zsigmond, Hunyadi János és Hunyadi Mátyás törökellenes harcai"},
  {id:"2.6-matyas",nev:"Hunyadi Mátyás: központosított királyi hatalom, jövedelmek, birodalomépítő tervek"}]}]},
{id:"kora",nev:"3. A kora újkor",csoportok:[
 {nev:"3.1 A földrajzi felfedezések és következményeik",temak:[
  {id:"3.1-felf",nev:"A portugál és spanyol felfedezések, a korai kapitalizmus"},
  {id:"3.1-gyarm",nev:"A gyarmatosítás a 16–17. században, a világkereskedelem kialakulása",e:true},
  {id:"3.1-mo",nev:"Magyarország gazdasága az európai munkamegosztásban (16–17. század)",e:true}]},
 {nev:"3.2 A reformáció és a katolikus megújulás",temak:[
  {id:"3.2-ref",nev:"A reformáció, a protestáns egyházak megszerveződése, elterjedése Európában és Magyarországon"},
  {id:"3.2-ellenref",nev:"Az ellenreformáció, a katolikus megújulás és a barokk Európában és Magyarországon"}]},
 {nev:"3.3 Törökellenes és rendi küzdelmek",temak:[
  {id:"3.3-mohacs",nev:"A mohácsi csata és közvetlen előzményei, a kettős királyválasztás"},
  {id:"3.3-haromresz",nev:"Az ország három részre szakadása; a várháborúk (1541–1568)"},
  {id:"3.3-rendi",nev:"Rendi és abszolutista törekvések a 17. században: Bocskai, Bethlen, Zrínyi",e:true}]},
 {nev:"3.4 Erdély",temak:[
  {id:"3.4-erdely",nev:"Erdély sajátos etnikai és vallási helyzete"},
  {id:"3.4-fejedelemseg",nev:"Az Erdélyi Fejedelemség államszervezete",e:true}]},
 {nev:"3.5 Magyarország a Habsburg Birodalomban",temak:[
  {id:"3.5-rakoczi",nev:"A Rákóczi-szabadságharc okai, céljai, fordulópontjai és a szatmári béke"},
  {id:"3.5-ujranep",nev:"Magyarország újranépesülése és újranépesítése"},
  {id:"3.5-torokkiuzes",nev:"A török kiűzése",e:true},
  {id:"3.5-habsburg",nev:"Magyarország a Habsburg Birodalomban: Pragmatica Sanctio, kormányzat",e:true}]},
 {nev:"3.6 A felvilágosodás",temak:[
  {id:"3.6-brit-amer",nev:"A brit alkotmányos monarchia és az amerikai köztársaság működése"},
  {id:"3.6-felv",nev:"A felvilágosodás államelméletei; az Emberi és polgári jogok nyilatkozata"},
  {id:"3.6-maria",nev:"Mária Terézia és II. József reformjai"},
  {id:"3.6-jakobinus",nev:"A jakobinus diktatúra, a napóleoni háborúk és a bécsi kongresszus",e:true},
  {id:"3.6-vilagkep",nev:"Az európai világkép változása",e:true}]}]},
{id:"vilaghaboruk",nev:"5. A világháborúk kora",csoportok:[
 {nev:"5.1 Az első világháború",temak:[{id:"5.1-ww1",nev:"A háború jellemzői, hadviselő felek – Magyarország részvétele a háborúban"}]},
 {nev:"5.2 Politikai változások a háború után",temak:[
  {id:"5.2-forradalom",nev:"A forradalmi átalakulás kísérlete, tanácsköztársaság, ellenforradalom Magyarországon 1918–1920-ban"},
  {id:"5.2-bolsevik",nev:"Bolsevik hatalomátvétel Oroszországban",e:true}]},
 {nev:"5.3 Párizs környéki békék",temak:[
  {id:"5.3-trianon",nev:"A trianoni békediktátum születése, tartalma és következményei"},
  {id:"5.3-bekek",nev:"A Párizs környéki békék, Közép-Európa átalakítása",e:true}]},
 {nev:"5.4 Állam, ideológia és gazdaság a két világháború között",temak:[
  {id:"5.4-nsz",nev:"A nemzetiszocialista Németország"},
  {id:"5.4-szu",nev:"A kommunista Szovjetunió"},
  {id:"5.4-fasizmus",nev:"A fasiszta állam és ideológia",e:true},
  {id:"5.4-valsag",nev:"A világgazdasági válság, kezelése az USA-ban",e:true}]},
 {nev:"5.5 Politika és gazdaság Magyarországon",temak:[
  {id:"5.5-20as",nev:"Politikai és gazdasági konszolidáció Magyarországon az 1920-as években"},
  {id:"5.5-30as",nev:"A világgazdasági válság hatása, kezelése és következményei Magyarországon az 1930-as években",e:true}]},
 {nev:"5.6 Társadalom és életmód Magyarországon",temak:[
  {id:"5.6-kultura",nev:"Oktatás és kultúrpolitika Magyarországon"},
  {id:"5.6-tarsadalom",nev:"A társadalom és az életmód átalakulása Magyarországon",e:true}]}]}
];
window.MODULOK=[];
