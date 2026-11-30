/* 2.3 Építészet; egyházi és lovagi kultúra, egyetemek (9. évf. tankönyv, 91., 96–97., 102., 153. o.; 12. évf. 151. o.) */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const RG=kep("roman-gotikus","Rajz két templomhomlokzat egy-egy feléről egymás mellett. A bal oldali (A): tömör falak, kevés kis, felül félköríves ablak, kerek ablak, egyszerű toronysisak. A jobb oldali (B): magas, tagolt homlokzat, nagy csúcsíves ablakok, sok karcsú torony, oldalt ívek, amelyek a falat támasztják.","Két templomhomlokzat: balra A, jobbra B (9. évf. tankönyv, 91. o.)");
const FIR=kep("firenze-kupola","Fénykép egy itáliai város látképéről: egy nagy templom hatalmas, vörös cseréppel fedett kupolája, mellette karcsú harangtorony.","Itáliai székesegyház (9. évf. tankönyv, 102. o.)");
const VIS=kep("visegrad","Fénykép egy palota belső udvaráról: két szinten íves nyílásokkal tagolt folyosó veszi körül, az emeleten kőkorlát és karcsú oszlopok.","Egy magyarországi királyi palota belső udvara, helyreállított állapot (9. évf. tankönyv, 153. o.)");

MODULOK.push({id:"epiteszet",tema:"2.3-epiteszet",cim:"Román, gótikus, reneszánsz",forras:"9. évf. tankönyv, 91., 102., 153. o.; 12. évf. tankönyv, 151. o.",kerdesek:[
q("st01","alap","Lexika","sorrend","A három stílus időrendje","Rakd időrendbe a stílusokat megjelenésük szerint!",{
 elemek:["román stílus","gótikus stílus","reneszánsz"],
 tamp:"Az egyik a középkor vége felé, Itáliából indult.",magy:"A román stílus a 10–12. században uralkodott, a gótika a 12. század közepétől terjedt el, a reneszánsz a 14. században jelent meg Itáliában.",fun:"A stílusok sokáig egymás mellett is éltek: egy-egy épületen akár több is megfigyelhető."}),
q("st02","alap","Kép + ismeret","egy","Stílusfelismerés","Melyik megállapítás helyes a két homlokzatról?",{
 ...RG,
 v:["az A román, a B gótikus stílusjegyeket mutat","az A gótikus, a B román stílusjegyeket mutat","az A reneszánsz, a B román stílusjegyeket mutat","mindkettő gótikus, csak a B díszesebb"],
 tamp:"Hasonlítsd össze az ablakok méretét és ívét!",magy:"A tömör falak, kis, félköríves nyílások románra, a csúcsívek, nagy ablakok, támívek gótikára vallanak.",fun:"A gótikus templomok kerek, díszes ablakát rózsaablaknak nevezik; kerek ablak korábbi épületeken is előfordul."}),
q("st03","alap","Lexika","csoport","Román és gótikus jegyek","Válogasd szét a jellemzőket!",{
 csoportok:["román","gótikus"],
 elemek:[["vastag falak, lőrésszerű ablakok",0],["félköríves boltozat",0],["csúcsíves boltozat",1],["támpillérek és nagy üvegablakok",1]],
 tamp:"A félkör és a csúcsív a kulcs.",magy:"A román templomok zömökek, olykor erődként is szolgáltak. A gótika a súlyt a boltozat és a támrendszer segítségével vezeti el, így a falak vékonyabbak és magasabbak lehetnek.",fun:"A „román” elnevezés a 19. században született, és az ókori római építészet hatására utal."}),
q("st04","alap","Lexika","egy","A reneszánsz jelentése","Minek az „újjászületését” jelenti a reneszánsz?",{
 v:["az antikvitás eszményeinek és művészetének","a román kori templomépítés szabályainak","az első keresztények egyszerű életmódjának","a germán törzsek díszítőművészetének"],
 tamp:"Gondolj az ókorra!",magy:"A 14. századtól Itália gazdag városaiból induló reneszánsz az ókori görög–római művészetet és eszményeket tekintette mintának.",fun:"Az elterjedést Gutenberg találmánya, a könyvnyomtatás is segítette."}),
q("st05","alap","Kép + ismeret","egy","Reneszánsz építészeti elem: kupola","Melyik, a reneszánszra jellemző építészeti elem uralja a képen látható templomot?",{
 ...FIR,
 v:["a kupola","a támív","a timpanon","a loggia"],
 tamp:"A hatalmas, íves tetőre figyelj!",magy:"A képen a firenzei dóm látható; hatalmas kupolája a reneszánsz egyik jelképe. Maga a templom építése még a gótika idején kezdődött.",fun:"A kupolát Filippo Brunelleschi tervei szerint építették a 15. században."}),
q("st06","alap","Lexika","par","Magyar példák","Párosítsd az emléket azzal a stílussal, amelyet a tankönyv szerint képvisel!",{
 parok:[["gyulafehérvári székesegyház (nagyobb részben)","román"],["kassai Szent Erzsébet-templom","gótikus"],["esztergomi Bakócz-kápolna","reneszánsz"]],
 tamp:"A Bakócz-kápolna a késő középkor legvégén épült.",magy:"Gyulafehérvár székesegyháza nagyrészt román (szentélye már gótikus hatást mutat), a kassai templom gótikus, a Bakócz-kápolna a reneszánsz egyházi építészet kiemelkedő példája.",fun:"Gótikus példa még a kolozsvári Szent Mihály-templom és a soproni Kecske-templom is."}),
q("st07","alap","Lexika","egy","A reneszánsz Magyarországon","Melyik uralkodó építkezéseihez kötődik a reneszánsz virágzása hazánkban, például Visegrádon és Budán?",{
 v:["Hunyadi Mátyás","I. (Anjou) Károly","III. Béla","IV. Béla"],
 tamp:"Felesége a nápolyi királyi házból származott.",magy:"Mátyás Itáliából hívott mestereket, reneszánsz épületekkel bővítette a budai várat, és Visegrádon teraszos nyári palotát építtetett.",fun:"A reneszánsz itthon nagyrészt a királyi udvarra és néhány főúri-főpapi központra korlátozódott."}),
q("st08","alap","Lexika","egy","Az egyház mint mecénás","Miért szolgáltak a középkor legnagyobb szabású épületei többnyire vallási célt?",{
 v:["az egyház volt a művészetek fő megrendelője","a királyoknak tilos volt palotát építtetniük","a városokban csak templomot lehetett kőből emelni","az építőmesterek kizárólag szerzetesek lehettek"],
 tamp:"Ki a „mecénás”?",magy:"Az egyház a középkor legfőbb mecénása volt, és az épületek a kor vallási eszményeit tükrözték.",fun:"Egy-egy katedrális építése és díszítése akár évszázadokig is eltartott."}),
q("st09","plusz","Gondolkodtató","egy","A gótika szerkezeti újítása","Miért lehettek a gótikus templomokon sokkal nagyobbak az ablakok, mint a románokon?",{
 v:["a csúcsív és a támrendszer tehermentesítette a falakat","a gótikus falakat jóval vastagabbra építették, így több nyílást elbírtak","a gótikus templomokat alacsonyabbra tervezték, ezért kisebb volt a súly","az üveg olyan erőssé vált, hogy maga tartotta a boltozat teljes súlyát"],
 tamp:"Mi viseli a boltozat súlyát?",magy:"A csúcsíves boltozatnak és a támpilléreknek, támíveknek köszönhetően a falakra kisebb teher jutott, ezért meg lehetett nyitni őket nagy ablakokkal.",fun:"A színes üvegablakok a bibliai történetek „képeskönyvei” is voltak."}),
q("st10","plusz","Lexika","csoport","Reneszánsz és gótikus elemek","Melyik stílushoz kapcsolod?",{
 csoportok:["gótikus","reneszánsz"],
 elemek:[["támív",0],["csúcsív",0],["timpanon és antik mintájú oszlopsor",1],["a vízszintes irányok és a szimmetria hangsúlyozása",1]],
 tamp:"Az egyik stílus az ég felé tör, a másik az antik mintát követi.",magy:"A reneszánsz jellemzői: szimmetria, vízszintes tagolás, párkány, loggia, timpanon, oszlopsor, kupola.",fun:"A „gótika” elnevezést a reneszánsz idején gúnyosan, a barbárságra utalva adták."}),
q("st11","plusz","Kép + ismeret","tobb","A visegrádi udvar elemzése","A kép egy magyarországi királyi nyári palota belső udvarát mutatja. Mely állítások helytállók? Több jó válasz is van!",{
 ...VIS,
 jo:["az emeleti, oszlopos nyitott folyosó a reneszánsz udvarok kedvelt eleme","a palota Mátyás visegrádi építkezéseihez kapcsolódik","az épület nem templom, hanem a világi építészet példája"],
 rossz:["a fő hangsúly az égbe törő tornyokon és támíveken van","az udvart lőrésszerű ablakos, erődszerű falak zárják körül"],
 tamp:"Csak azt fogadd el, ami a képen látszik, vagy a képaláírásból és a tanultakból következik. Három jó válasz van.",magy:"A visegrádi palota a magyarországi reneszánsz emléke. A mai udvar helyreállítás eredménye; alsó szintjén a csúcsíves nyílások gótikus formát is mutatnak: a stílusok keveredhettek.",fun:"Egy 16. századi leírás szerint egy török követ a látványtól elfelejtette, miért is jött."}),
q("st12","plusz","Lexika","par","Alkotók és városok","Párosítsd!",{
 e:true,parok:[["Michelangelo","szobrász, festő és építész egy személyben"],["Mediciek","a reneszánsz Firenzét uraló család"],["Gutenberg","a könyvnyomtatás feltalálója"],["Janus Pannonius","magyarországi humanista költő"]],
 tamp:"Az egyik nem személy, hanem család.",magy:"A reneszánsz mesterei a sokoldalú műveltség eszményét követték; a gazdag megrendelők, mint a Mediciek, támogatták őket.",fun:"Michelangelo híres szobra, a Dávid, Firenzében készült."}),
q("st13","nehez","Forrás + ismeret","egy","Reneszánsz udvar leírása","Mi a legerősebb érv amellett, hogy a leírt budai építkezések a reneszánsz jegyében folytak?",{
 forrasSzoveg:"„arra törekedett, hogy Pannónia második Itália legyen”",forrasJel:EREDETI("Antonio Bonfini krónikája Mátyás királyról; a szövegrész szerint Itáliából hívtak mestereket a budai udvarba."),
 v:["a mintát Itália, a reneszánsz szülőföldje adta","a király a francia katedrálisokat másoltatta le","a cél az ókeresztény egyszerűség visszaállítása volt","a király a román kori várakat őrizte meg változatlanul"],
 tamp:"Honnan indult a reneszánsz?",magy:"Bonfini szerint itáliai festők, szobrászok, építészek érkeztek, és a király az itáliai reneszánsz mintáit akarta meghonosítani. Bonfini a király udvari történetírója volt, ezért dicsérő hangját kritikusan kell olvasni.",fun:"Bonfini a budai könyvtár gazdag latin és görög állományát is megemlíti."}),
q("st14","nehez","Gondolkodtató","egy","Stílusok és világkép","Melyik összevetés fejezi ki legjobban a gótikus katedrális és a reneszánsz palota eltérő szemléletét?",{
 v:["az egyik a túlvilágra irányítja a figyelmet, a másik a földi élet szépségét hangsúlyozza","az egyik az antik mintát követi, a másik tudatosan elfordul minden ókori hagyománytól","az egyiket mindig világi urak, a másikat kizárólag szerzetesrendek építtették maguknak","az egyik védelmi célra készült vastag falakkal, a másik csak imádkozásra szolgálhatott"],
 tamp:"Mit akart kifejezni a két kor?",magy:"A tankönyv szerint a reneszánsz épületek a gótikától eltérően nem a túlvilág fontosságát, hanem a földi élet szépségét fejezik ki: tükrözik a polgárság gazdagságát és emberközpontú világképét.",fun:"A reneszánsz nem tagadta Isten létét; a középkori intézmények tekintélyét kérdőjelezte meg."}),
q("st15","nehez","Gondolkodtató","egy","Magyarországi emlékek","Miért nehéz sok középkori magyarországi épület eredeti stílusát ma tanulmányozni?",{
 v:["a későbbi pusztítások miatt kevés maradt, és azokat is többször átépítették","a középkori Magyarországon kizárólag fából építettek templomokat és palotákat","a román és a gótikus stílus sohasem jutott el a Magyar Királyság területére","a középkori törvények előírták a templomok rendszeres lebontását és újraépítését"],
 tamp:"Gondolj a későbbi évszázadok háborúira!",magy:"Kevés emlék maradt, és azok is általában átépítve. Pannonhalmán például a tankönyv szerint az altemplom román, a kerengő gótikus.",fun:"Ugyanazon épület különböző részei ezért más-más korról tanúskodhatnak."})
]});

MODULOK.push({id:"kultura-a",tema:"2.3-kultura",cim:"Lovagok, keresztesek, egyetemek",forras:"9. évf. tankönyv, 91., 96–97. o.; 12. évf. tankönyv, 151–152. o.",kerdesek:[
q("lk01","alap","Lexika","sorrend","Lovaggá válás","Rakd sorba a lovaggá válás állomásait!",{
 elemek:["apródként szolgál","fegyverhordozóként szolgál","ünnepélyesen lovaggá ütik"],
 tamp:"A legfiatalabb korban kezdődik az első.",magy:"A lovaggá válás hosszú tanulás eredménye volt: apród, fegyverhordozó, majd lovaggá ütés.",fun:"Csak az lehetett lovag, akinek a birtoka fedezte a drága fegyverzet és a ló költségeit."}),
q("lk02","alap","Forrás + ismeret","tobb","Lovagi eszmények","Mely lovagi eszmények következnek az itt felsorolt kötelességekből? Több jó válasz is van!",{
 forrasSzoveg:"A lovag kötelessége többek között az egyház védelme, a gyöngék oltalmazása, az, hogy ne hátráljon meg az ellenség elől, és hogy megtartsa adott szavát.",forrasJel:OSSZ("„A lovag tíz kötelessége” (Ramon Llull nyomán, 13. század)"),
 jo:["bátorság","a hit és az egyház védelme","az adott szó megtartása"],rossz:["a vagyon gyarapítása kereskedéssel","a szegénységi fogadalom"],
 tamp:"Csak azt jelöld, aminek van nyoma a szövegben! Három jó válasz van.",magy:"A lovagi kultúra eszményei: hősiesség, bátorság, a hit és az egyház védelme, az adott szó megtartása, törekvés a tökéletességre.",fun:"A listán az egyház tanainak megtartása az első helyen áll."}),
q("lk03","alap","Lexika","egy","A lovagi költészet nyelve","Miben tért el jellemzően a lovagi költészet nyelve az egyházi műveltségétől?",{
 v:["többnyire a népnyelven szólt, nem latinul","kizárólag görög nyelven írták","csak héber nyelven terjesztették","mindig latinul, a miséhez igazodva"],
 tamp:"Az egyház nyelve nyugaton a latin volt.",magy:"A lovagi költészet többnyire már nem latinul, hanem népnyelven terjedt.",fun:"A lovagi költők gyakran a szerelmet és a hősi tetteket énekelték meg."}),
q("lk04","alap","Lexika","egy","A keresztes hadjáratok meghirdetése","Ki és hol hirdette meg 1095-ben a Szentföld visszafoglalását?",{
 v:["II. Orbán pápa Clermont-ban","VII. Gergely pápa Canossában","III. Ince pápa Rómában","a bizánci császár Konstantinápolyban"],
 tamp:"Franciaországban hangzott el a felhívás.",magy:"II. Orbán 1095-ben Clermont-ban hirdette meg a hadjáratot, miután a bizánci császár segítséget kért a szeldzsuk törökök ellen.",fun:"Az 1096-ban indult első hadjárat elfoglalta Jeruzsálemet."}),
q("lk05","alap","Forrás + ismeret","egy","A keresztesek indítékai","Mit ígér a felhívás, és mire utal ez a szegényebb résztvevők esetében?",{
 forrasSzoveg:"„ha pedig pénzben szűkölködnék is, elegendő lesz neki az Úr irgalma”",forrasJel:EREDETI("krónika az első keresztes hadjáratról, 1100 körül; II. Orbán beszédéből"),
 v:["az üdvösség reménye a pénztelenek előtt is nyitva áll","a pápa minden jelentkezőnek aranyban fizet zsoldot","csak a gazdag nemesek vehetnek részt a hadjáratban","a szegényeknek előbb meg kell fizetniük adósságaikat"],
 tamp:"Mi pótolhatja a pénzt a beszéd szerint?",magy:"A vallási indíték, a bűnbocsánat és az üdvösség ígérete nagyon erős volt. Emellett sok lovag birtokot remélt, mert az elsőszülött öröklése miatt neki nem jutott.",fun:"A hadba indulók ruhájukra keresztet varrtak, innen a „keresztes” elnevezés."}),
q("lk06","alap","Lexika","tobb","A keresztes hadjáratok következményei","Mi terjedt el vagy erősödött Európában a két kultúra találkozásának hatására? Több jó válasz is van!",{
 jo:["arab közvetítéssel az arab számok és a papír","a távolsági kereskedelem és a pénzgazdálkodás","ókori görög filozófusok, például Arisztotelész művei"],
 rossz:["a Szentföld tartós, végleges keresztény uralma","a keleti és a nyugati egyház újraegyesülése"],
 tamp:"Katonailag kudarcot vallottak, de... Három jó válasz van.",magy:"A 13. század végére a muszlimok kiszorították a kereszteseket a Szentföldről, de gazdasági és kulturális téren fellendülés következett.",fun:"Az iránytű és a szélmalom is arab közvetítéssel vált ismertté."}),
q("lk07","alap","Lexika","egy","A középkori egyetem","Mit jelentett a középkorban a latin universitas, vagyis az egyetem?",{
 v:["a tanárok és diákok önkormányzó közösségét","a püspök által egyedül irányított papneveldét","egy város összes iskolájának közös épületét","a király hivatalnokait képző katonai testületet"],
 tamp:"Gondolj a céhekhez hasonló testületre!",magy:"Az egyetem a tanárok és diákok önkormányzata volt, élén a rektorral; autonómiáját többnyire a pápaság is garantálta. Tagjai egyházi személynek számítottak.",fun:"A „rektor” szó ma is az egyetemek vezetőjét jelöli."}),
q("lk08","alap","Forrás + ismeret","egy","Aquinói Szent Tamás: hit és értelem","Melyik következtetés adódik Szent Tamás tételéből?",{
 forrasSzoveg:"„A hitnek és az értelemnek tehát Istenben van a forrása”",forrasJel:EREDETI("Aquinói Szent Tamás, 13. század. A folytatás szerint ezért soha nem kerülhetnek ellentétbe."),
 v:["a hit és a józan ész összhangban állhat","a tudomány felesleges, elég a hit","az értelem fontosabb a hitnél","a hívő ember ne vizsgálja a világot"],
 tamp:"Ha közös a forrásuk, milyen lehet a viszonyuk?",magy:"Tamás a hit elsőbbségét fenntartva az értelem és a hit összhangját hirdette. Ez lehetővé tette a teremtett világot vizsgáló tudományok fejlődését.",fun:"Tamás domonkos szerzetes volt, gondolkodására erősen hatott Arisztotelész."}),
q("lk09","plusz","Lexika","csoport","A hét szabad művészet","Válogasd szét: trivium vagy quadrivium?",{
 csoportok:["trivium","quadrivium"],
 elemek:[["nyelvtan",0],["retorika (szónoklattan)",0],["dialektika (logika)",0],["számtan",1],["mértan",1],["csillagászat",1],["zene",1]],
 tamp:"Három nyelvi-gondolkodási és négy „számokra” épülő tárgy.",magy:"A trivium az alap (nyelvtan, retorika, dialektika), erre épült a quadrivium (számtan, mértan, csillagászat, zene).",fun:"A hét szabad művészetet a középkorban gyakran jelképes alakokként ábrázolták."}),
q("lk10","plusz","Lexika","par","Egyetemi városok","Párosítsd a várost a jellemzőjével!",{
 e:true,parok:[["Bologna","a legrégebbi egyetem"],["Párizs","a legtekintélyesebb egyetem"],["Oxford","a párizsi szabályzat mintájára is szerveződő angol egyetem"],["Pécs","I. (Nagy) Lajos egyetemalapítása, 1367"]],
 tamp:"A legrégebbi itáliai.",magy:"Magyar diákok kezdetben Bolognába és Párizsba, később Padovába, Krakkóba és Bécsbe jártak.",fun:"A pécsi egyetem valószínűleg csak bölcsészeti és jogi karral működött."}),
q("lk11","plusz","Forrás + ismeret","egy","Párizsi egyetemi szabályzat","Mit árul el a szabályzat a tudományok rangsoráról?",{
 forrasSzoveg:"Aki tanítani akar Párizsban, legyen legalább 21 éves, és legalább 6 évig tanulta a tudományát. A teológia előadója legalább 30 éves legyen, és legalább 8 évig hallgatta tárgyát.",forrasJel:OSSZ("a párizsi egyetem szabályzata, kiadta Robert de Courçon pápai követ, 1215"),
 v:["a teológiát tekintették a legmagasabb rangúnak","a jogtudomány előadóitól kívántak a legtöbbet","minden tárgy tanárától ugyanazt követelték meg","a hét szabad művészet állt a rangsor csúcsán"],
 tamp:"Hol szigorúbb a feltétel?",magy:"A teológusoktól idősebb kort és hosszabb tanulást követeltek: a műveltség csúcsának a teológiát tartották.",fun:"A szabályzatot pápai követ adta ki: ez az egyház szerepét is mutatja az egyetem életében."}),
q("lk12","plusz","Lexika","egy","A skolasztika","Hogyan nevezzük a középkori, antik filozófiát is felhasználó teológiát és filozófiát?",{
 e:true,v:["skolasztika","humanizmus","simónia","dogmatika"],
 tamp:"A szó töve az „iskola” latin nevével rokon.",magy:"A skolasztika az iskolákban, egyetemeken művelt teológia és filozófia; legnagyobb alakja talán Aquinói Szent Tamás.",fun:"A skolasztikus oktatás fontos eleme volt a szabályok szerint folytatott vita."}),
q("lk13","nehez","Gondolkodtató","egy","A lovagrendek kettős eszménye","Miért számítottak a keresztes korban alakult lovagrendek különleges szervezetnek?",{
 v:["a szerzetesi és a lovagi életeszményt egyszerre követték","a koldulás szegénységét a kereskedők gazdagságával ötvözték","a világi egyetemek tanárait és diákjait fogták fegyverbe","a bizánci császár seregében a pápa ellen is harcoltak"],
 tamp:"Mi a két „szakma”, amely látszólag nehezen fér össze?",magy:"A lovagrendek a kor két nagy eszményét ötvözték: fogadalmat tett szerzetesek is voltak, és fegyverrel is harcoltak. A templomosok és a johanniták Magyarországon is megjelentek.",fun:"A johannitákat ispotályos lovagoknak is hívták, mert betegeket is ápoltak."}),
q("lk14","nehez","Gondolkodtató","egy","Eszmény és valóság","Melyik tény mutatja leginkább, hogy a keresztes eszmény és a gyakorlat élesen elválhatott?",{
 v:["a negyedik hadjárat résztvevői keresztény várost, Konstantinápolyt dúlták fel","a lovagok a hadjárat előtt keresztet varrtak a ruhájukra, hogy felismerjék egymást","a pápa a résztvevőknek bűnbocsánatot ígért, és a családjukat is védelme alá vette","a hadjáratok során a Közel-Keleten több, hűbériségre épülő keresztes állam jött létre"],
 tamp:"A cél a pogányok elleni harc volt. Kik ellen fordult a fegyver?",magy:"A negyedik keresztes hadjárat során elfoglalták és kifosztották Konstantinápolyt, a keleti kereszténység központját. Az első hadjárat idején is lemészárolták Jeruzsálem muszlim és zsidó lakóit.",fun:"Konstantinápoly kifosztása tovább mélyítette a keleti és a nyugati keresztények ellentétét."}),
q("lk15","nehez","Gondolkodtató","egy","Egyetem és autonómia","Egy középkori városban a diákot nem a városi bíróság, hanem egyetemi vagy egyházi fórum ítélte meg. Mi magyarázza ezt legjobban?",{
 forrasSzoveg:"Egy diák összetűzésbe keveredik egy kocsmárossal. A városi bíró eljárna ellene, de a rektor tiltakozik.",forrasJel:KITALALT,
 v:["az egyetem önkormányzat volt, tagjai egyháziaknak számítottak","a diákok mind nemesek voltak, ezért senki sem ítélhetett felettük","a középkori városoknak sehol sem volt saját bírói joguk","a kocsmárosok a céhszabályok szerint nem tehettek panaszt"],
 tamp:"Mi volt a diák jogállása?",magy:"Az egyetem a tanárok és diákok önkormányzata, tagjai a klerikusok közé számítottak, ezért külön jogállásuk volt.",fun:"A diákok és a városlakók viszálya több egyetemi városban is komoly zavargásokhoz vezetett."})
]});
})();
