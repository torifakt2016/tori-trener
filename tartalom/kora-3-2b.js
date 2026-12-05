(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

MODULOK.push({id:"ref-b",tema:"3.2-ref",cim:"Kálvin, a protestáns egyházak és a vallásbékék",forras:"10. évf. tankönyv, 20–24. o.",kerdesek:[
q("rb01","alap","Lexika","par","a protestáns egyházak","Párosítsd az egyházat a jellemzőjével!",{
parok:[["evangélikus","Luther követői, Krisztus jelen van az úrvacsorában, de a kenyér nem lényegül át"],["református","Kálvin követői, az egyházszervezetben fontos szerepet kapnak a presbiterek"],["anglikán","VIII. Henrik hozta létre, az uralkodó az egyház feje"],["unitárius","tagadták a Szentháromságot és Krisztus istenségét"]],
tamp:"Az unitáriusok másik neve antitrinitáriusok.",
magy:"Az evangélikusok Luthert, a reformátusok Kálvint követik. Az anglikán egyházat VIII. Henrik hozta létre, az unitáriusok a Szentháromságot is tagadták.",
fun:"Az angol kálvinistákat puritánoknak nevezték."}),
q("rb02","alap","Lexika","beir","Kálvin városa","Melyik svájci városban vált Kálvin János a város életének legfőbb irányítójává?",{
valasz:["Genf","Genfben"],minta:"Genf",
tamp:"A kálvinista Róma néven is emlegették.",
magy:"Kálvin 1541-től haláláig Genfben élt, és a város irányítójává vált. Genfben tiltották a világias szórakozásokat.",
fun:"Genfet „kálvinista Rómának” nevezték."}),
q("rb03","alap","Lexika","egy","a predestináció","Mi a predestináció (eleve elrendelés) tana?",{
v:["Isten már előre eldöntötte, ki üdvözül, és ki jut kárhozatra","Az ember jócselekedetekkel kiérdemelheti az üdvösséget","Az ember a búcsúcédula megvásárlásával elkerülheti a kárhozatot","Az üdvösség csak a papok közvetítésével érhető el"],
tamp:"Kálvin tanítása, nem Luthere.",
magy:"Kálvin szerint Isten előre eldöntötte, ki üdvözül. Ebből nem következik, hogy az ember ne tegyen semmit: hálából istenfélően, takarékosan kell élnie, és szorgalmasan kell dolgoznia.",
fun:"Kálvin Krisztus jelenlétét az Oltáriszentségben is tagadta."}),
q("rb04","alap","Lexika","egy","Kálvin és a kapitalizmus","Miért segíthette elő a kálvini tanítás a kapitalista szemlélet elterjedését?",{
v:["Elfogadta a kölcsönzésből származó kamatot, és a szorgalmas munkát hirdette", "Megtiltotta a kereskedelmet, ezért a pénz a bankokból a kincstárba vándorolt", "Elvetette a magántulajdont, és a javak közös használatát hirdette a hívőknek", "Elrendelte, hogy a papok irányítsák a gazdaságot a városokban és a falvakban"],
tamp:"A középkori egyházi felfogás elítélte a kamatot.",
magy:"Kálvin a középkori felfogással szemben elfogadta a kamatot, és a takarékos, szorgalmas életvitelt tekintette Isten dicsőségének. Ez szerepet játszott a kapitalista szemlélet elterjedésében.",
fun:"A kálvini egyházszervezet és az ellenállás joga az alkotmányos államok kiépüléséhez is hozzájárult."}),
q("rb05","alap","Forrás + ismeret","egy","Kálvin az eleve elrendelésről","Kálvin 1559-ben az eleve elrendelés kutatásáról írt. Hogyan viszonyul hozzá?",{forrasSzoveg:"ahonnan nem találják meg a kivezető utat",forrasJel:EREDETI("Kálvin János: A keresztyén vallás rendszere, 1559"),
v:["Szerinte az ember csak Isten igéje szerint értheti meg, azon túl tévútra jut","Szerinte az eleve elrendelés kutatása az üdvösség legfontosabb feltétele","Szerinte az ember a saját értelmével pontosan megtudhatja, kiválasztott-e","Elveti az eleve elrendelés tanát, mert ellentmond Isten igéjének"],
tamp:"A forrás szerint az eleve elrendelés kutatói labirintusba keverednek.",
magy:"Kálvin figyelmeztet, hogy aki az eleve elrendelést a Biblián túl kutatja, labirintusba keveredik. Szerinte Isten döntését Isten igéje szerint kell megérteni.",
fun:"Kálvin szerint az Isten döntésén túli kutatás olyan, mintha valaki sötétben akarna látni."}),
q("rb06","alap","Forrás + ismeret","egy","az anglikán egyház","Mit állapít meg a VIII. Henrik-féle 1534-es törvény részlete?",{forrasSzoveg:"az angol egyháznak egyébként is jogszerűen és törvényesen feje",forrasJel:EREDETI("VIII. Henrik király 1534. évi törvényéből"),
v:["Az uralkodó az angol egyház feje, a pápa tehát nem","A pápa az angol egyház feje, a király pedig a világi ügyeket intézi","Az angol egyház a király helyett az országgyűlés irányítása alatt áll","Az angol egyház megszűnik, minden hívő katolikus lesz"],
tamp:"VIII. Henrik szakított Rómával.",
magy:"VIII. Henrik Rómával szakítva magát tette a helyi egyház fejévé azért, hogy elérje első házasságának érvénytelenítését. Az anglikán egyház megtartotta a katolikus szertartások nagy részét.",
fun:"A király a szerzetesrendeket feloszlatta, és birtokaikat szekularizálta."}),
q("rb07","alap","Lexika","egy","az augsburgi vallásbéke","Mit mondott ki az 1555-ös augsburgi vallásbéke?",{
v:["A rendek szabadon választhattak a lutheri és a katolikus tanítás között","Minden alattvaló szabadon választhatott vallást, bármelyiket is","A Német-római Császárságban a lutheri tanítás kötelező lett","A református felekezetet is egyenjogúvá tette a katolikussal"],
tamp:"„Akié a föld, azé a vallás.”",
magy:"Az augsburgi vallásbéke a kiváltsággal bíró rendeknek adta meg a választást a lutheri és a katolikus tanítás között. Az alattvalók vallása a földesurukéhoz igazodott.",
fun:"A református felekezetet csak a vesztfáliai békében ismerték el hivatalosan."}),
q("rb08","alap","Lexika","csoport","evangélikus vagy református","Melyik egyházra jellemző?",{csoportok:["Evangélikus (lutheri)","Református (kálvini)"],
elemek:[["az ágostai hitvallás",0],["Skandináviában terjedt el",0],["a lutheri tanok rendszerbe foglalása",0],["az eleve elrendelés tana",1],["a presbiterek szerepe",1],["minden közösség önálló",1]],
tamp:"A predestináció és a presbiterek a kálvini egyházra jellemzők.",
magy:"Az ágostai hitvallás 1530-ban Luther tanítását foglalta rendszerbe. A lutheri tanok Skandináviában is elterjedtek. A református egyházban a közösségek önállóak voltak, a lelkipásztorok mellett presbiterek vezettek.",
fun:"A reformátusok számos nyugat- és közép-európai országban jelentős felekezetté váltak."}),

q("rb09","plusz","Forrás + ismeret","egy","a vesztfáliai béke","Az 1648-as vesztfáliai békeszerződés a más vallásúak helyzetéről is rendelkezett. Mit biztosított számukra?",{forrasSzoveg:"gyakorolhassák otthon a vallásukat",forrasJel:EREDETI("a vesztfáliai békeszerződés, 1648"),
v:["Háborítatlan, de nem nyilvános vallásgyakorlatot otthon","Teljes vallásszabadságot, nyilvános templomépítéssel együtt","Az állam által támogatott egyházak létrehozását","Kötelező áttérést az uralkodó vallására"],
tamp:"A részlet türelmet ír elő, de szó sincs teljes szabadságról.",
magy:"A békeszerződés vallási türelmet írt elő: a kisebbségben lévők otthon háborítatlanul gyakorolhatták vallásukat. A református felekezetet is elismerték.",
fun:"A békeszerződés az augsburgi vallásbékét bővítette a református felekezettel."}),
q("rb10","plusz","Gondolkodtató","egy","a nantes-i ediktum","Mit biztosított Franciaországban az 1598-as nantes-i ediktum?",{
v:["A hugenották (kálvinisták) számára korlátozott, de szabad vallásgyakorlatot", "A katolikusok számára kizárólagos jogot, a protestánsok kiűzése mellett", "Az evangélikus egyház államvallássá nyilvánítását Franciaországban", "A vallási kérdések átadását a franciaországi egyházi zsinatnak"],
tamp:"A francia belháborút Bourbon Henrik zárta le.",
magy:"A kegyetlen francia belháborút a protestánsok vezetője, Bourbon Henrik zárta le, aki katolizált („Párizs megér egy misét”). A hugenották korlátozásokkal szabad vallásgyakorlatot kaptak.",
fun:"A hugenották a francia kálvinisták voltak."}),
q("rb11","plusz","Térkép + ismeret","egy","a harmincéves háború szövetségei","A térkép a harmincéves háború ellentéteit és szövetségeit mutatja. Mit mutat a térkép Franciaország szerepéről?",{kep:"img/harmincaves-haboru.jpg",kepAlt:"Közép-Európa térképe: protestáns (narancs) és katolikus (zöld) hatalmak, szövetségek és hatalmi, vallási ellentétek nyilai Svédország, Dánia, Hollandia, az északnémet és a délnémet fejedelemségek, Franciaország, Spanyolország, a Habsburg Birodalom, a cseh és a magyar rendek között.",kepFelirat:"Ellentétek és szövetségek a harmincéves háborúban (10. évf. tankönyv, 23. o.)",
v:["Katolikusként a protestánsokkal szövetkezett a Habsburgok ellen", "Franciaország a Habsburgokkal szövetségben a protestánsok ellen harcolt", "Franciaország semleges maradt, és a háborúban nem vett részt", "Franciaország a protestáns Svédországgal harcolt a Habsburgok oldalán"],
tamp:"A háború nagyhatalmi harc is volt, nem csak vallási.",
magy:"A katolikus Franciaország a protestáns északnémet fejedelemségekkel szövetkezett a Habsburgok ellen, mert a háború hatalmi összecsapás is volt; a vesztfáliai békék után Franciaország lett Európa legjelentősebb hatalma.",
fun:"A háborút az 1648-as vesztfáliai békék zárták le."}),
q("rb12","plusz","Gondolkodtató","tobb","a vesztfáliai békék következményei","Melyik állítások igazak a vesztfáliai békékre (1648)?",{
jo:["Franciaország lett Európa legjelentősebb hatalma","Svédország megerősödött, Spanyolország meggyengült","A Német-római Császárság lényegében önálló államokra esett szét"],
rossz:["A Német-római Császárság egységes, erős központi hatalommá vált","Megszűnt a vallási megosztottság Európában, mindenki katolikus lett újra"],
tamp:"A háború után a Habsburg-birodalom és Brandenburg emelkedett ki.",
magy:"A békék után Franciaország lett a legjelentősebb hatalom, Spanyolország meggyengült. A Német-római Császárságon belül a Habsburg Birodalom és Brandenburg (a későbbi Poroszország) emelkedett ki.",
fun:"A birodalomban hivatalosan elismerték a református felekezetet is."}),

q("rb13","nehez","Gondolkodtató","egy","a református egyházszervezet","Miben különbözött alapvetően a református egyházszervezet a katolikustól?",{
v:["A közösségek önállóak voltak, és a választott világi presbiterek is vezették őket","A pápa helyett a király volt az egyház feje, mint az anglikán egyházban","A papok kinevezése a püspökök kizárólagos joga volt","A hívők nem is tartottak istentiszteletet, csak magánimát"],
tamp:"Kálvin elvetette a hierarchiát.",
magy:"A református egyházszervezetben lényegében minden közösség önálló volt. A lelkipásztorok mellett komoly szerepet kaptak a választott világi vezetők, a presbiterek. Ez a hierarchiát elvető rendszer hozzájárult az alkotmányos és köztársasági államok kiépüléséhez.",
fun:"Genfben az egyháztanácsnak világi tagjai is voltak."}),
q("rb14","nehez","Gondolkodtató","egy","türelem és szabadság","Mi a különbség a vallási türelem és a vallásszabadság között?",{
v:["A türelem megtűrést jelent, a vallásszabadság mindenkit megillető jog","A türelem csak a katolikusokra vonatkozott, a vallásszabadság a protestánsokra","A kettő szinonima, ugyanazt jelenti","A türelem a vallásgyakorlás kötelezettségét jelenti, a szabadság az áttérést tiltja"],
tamp:"Gondolj arra, hogy a vesztfáliai béke csak nem nyilvános vallásgyakorlatot adott.",
magy:"A vallási türelem megtűrés, amely az uralkodó engedményén múlik. A vallásszabadság jog, amely mindenkit megillet. A 17. századi békék még türelmet biztosítottak.",
fun:"Az uralkodók politikai és vallási megfontolásokból támogatták a saját felekezetüket."}),
q("rb15","nehez","Gondolkodtató","sorrend","a vallási konfliktusok","Állítsd időrendbe!",{
elemek:["Luther fellépése (95 tétel)","VIII. Henrik szakít Rómával (törvény az egyház fejéről)","Az augsburgi vallásbéke","A nantes-i ediktum","A vesztfáliai békék"],
tamp:"Az angol szakítás a német vallásbéke előtt történt, a francia ediktum utána.",
magy:"1517 – 1534 – 1555 – 1598 – 1648.",
fun:"A vallási konfliktusok csaknem egy évszázadon át számos háborúhoz vezettek."})
]});
})();
