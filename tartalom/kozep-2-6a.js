(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});
const JOV=kep("karoly-jovedelmek","Ábra I. Károly uralkodói jövedelmeiről: királyi birtokok jövedelme, egyéb regálék, kapuadó, harmincadvám (az áru értékének 3,33%-a), urbura (a nemesfém 10%-a, ebből 2/3 a királyé, 1/3 a földbirtokosé), aranyforint verése","I. Károly uralkodói jövedelmei – 2026. októberi középszintű feladatsor");

MODULOK.push({id:"karoly-a",tema:"2.6-karoly",cim:"I. Károly: a királyi hatalom helyreállítása",forras:"9. évf. tankönyv, 138. és 140. o.; 12. évf. tankönyv, érettségi összefoglaló",kerdesek:[
q("ka01","alap","Térkép + ismeret","egy","a tartományúri hatalom",
"A térképen az 1310 körüli „kiskirályok” neve olvasható. Mit jelentett a tartományúri hatalom?",{...kep("tartomanyurak","Térkép a tartományurak (például Csák Máté, Aba Amádé, Kán László, a Kőszegi család) és a későbbi zászlósurak területeiről","A tartományurak és a zászlósurak területei az Anjou-korban – 9. évfolyamos tankönyv"),
v:["Egyes bárók nagy területeken királyi jogokat gyakoroltak: bíráskodtak, adót szedtek, sereget tartottak","A király által kinevezett tisztviselők rövid időre, ellenőrzés mellett igazgattak egy-egy vármegyét","A szabad királyi városok szövetsége közösen választotta meg a vármegyék ispánjait és bíráit","A püspökök egyházmegyéikben a király helyett vezették a hadsereget, de más jogot nem kaptak"],
tamp:"A „kiskirály” szó arra utal, hogy valaki úgy viselkedik, mint egy uralkodó.",
magy:"Az Árpád-ház végén egyes bárók függetlenedtek: pénzt verettek, adót és vámot szedtek, bíráskodtak, hadsereget tartottak, sőt önálló külpolitikát folytattak.",
fun:"A leghíresebb kiskirály, Csák Máté a Felvidék nyugati részén uralkodott."}),
q("ka02","alap","Lexika","egy","I. Károly származása és trónigénye","Milyen alapon tarthatott igényt I. (Anjou) Károly a magyar trónra az Árpád-ház 1301-es kihalása után?",{
v:["Női ágon az Árpádok leszármazottja volt: IV. Béla ükunokája","III. András fia volt, és apja halála után örökölte a koronát","A magyar nemesek választott nádora volt, ezért őt illette a trón","A német-római császár hűbéresként nevezte ki magyar királynak"],
tamp:"A kapcsolat családi, de nem apáról fiúra szálló.",
magy:"A francia Anjou-ház nápolyi ágából származó Károly IV. Béla ükunokája volt. Maga is hangsúlyozta rokonságát az Árpádokkal.",
fun:"Károlyt a történetírás Károly Róbert néven is emlegeti."}),
q("ka03","alap","Gondolkodtató","egy","a háromszori koronázás","Károlyt 1301-ben, 1309-ben és 1310-ben is megkoronázták. Miért kellett háromszor?",{
v:["Csak 1310-ben teljesültek a törvényesnek tartott feltételek, például a Szent Korona használata","Minden koronázás után lemondott, majd a pápa kérésére ismét elfogadta a királyi címet","Három külön országot kapott, és mindegyik koronázása más-más ország trónjára vonatkozott","A szokás szerint minden magyar királyt tízévenként újra meg kellett koronázni Fehérváron"],
tamp:"Gondolj arra, mi tette érvényessé a koronázást a kortársak szemében.",
magy:"1301-ben nem a Szent Koronával koronázták meg, 1309-ben másodszor, 1310-ben pedig – már a Szent Koronával – harmadszor. Addigra az 1308-as pesti országgyűlés is királlyá választotta.",
fun:"A trónharc idején egy cseh és egy bajor herceget is magyar királlyá koronáztak."}),
q("ka04","alap","Lexika","egy","a tartományurak legyőzése","Hogyan törte le I. Károly a tartományurak hatalmát?",{
v:["Egyenként szállt szembe velük, és támaszkodott a városokra és a köznemességre is","Egyetlen nagy csatában, egyszerre győzte le valamennyiüket a nápolyi sereg segítségével","Békét kötött velük, és törvényben örökre elismerte a tartományaikat és jogaikat","A pápát kérte meg, hogy kiátkozással mondasson le velük minden birtokukról"],
tamp:"Egyszerre minden ellenféllel harcolni kockázatos. Kik voltak a király szövetségesei?",
magy:"Károly ügyes taktikával egyenként győzte le ellenfeleit; minél több győzelmet aratott, annál többen pártoltak át hozzá. 1312-ben Rozgonynál a kassai polgárokkal együtt győzte le a Csák Máté által megsegített Abákat.",
fun:"A végleges rendteremtés sok évet vett igénybe: a harcok az 1320-as évekig elhúzódtak."}),
q("ka05","alap","Lexika","beir","a visegrádi királytalálkozó évszáma","Melyik évben rendezték meg a visegrádi királytalálkozót?",{
valasz:["1335"],minta:"1335",szam:true,
tamp:"A 14. század első felében, a király uralmának utolsó évtizedében volt.",
magy:"1335-ben a közép-európai királyságok vezetői tárgyaltak Visegrádon, amelyet Károly királyi székhellyé tett.",
fun:"A mai visegrádi együttműködés (V4) neve is erre a találkozóra utal."}),
q("ka06","alap","Forrás + ismeret","egy","a visegrádi találkozó gazdasági célja","Mi volt a célja annak, hogy a királyok meghatározott útvonalra terelték a kereskedőket?",{forrasSzoveg:"vagyonuk és személyük biztonságában a vámok lefizetése után szabadon jöjjenek",forrasJel:EREDETI("I. Károly oklevele (1335) a Brünn felé vezető út kereskedőiről"),
v:["Bécs árumegállító jogának megkerülése egy Buda–Nagyszombat–Brünn útvonallal","A kereskedők kitiltása Magyarországról, hogy a hazai iparosok verseny nélkül dolgozzanak","A vámok teljes eltörlése, hogy a külföldi árukat ingyen lehessen behozni az országba","A kereskedelem Velence felé terelése a dalmát tengerparton és a hajóutakon keresztül"],
tamp:"Nyugat felé melyik város akarta, hogy az átutazó kereskedők nála rakják ki áruikat?",
magy:"Az árumegállító jog szerint az átutazó kereskedőknek Bécsben kellett árulniuk. Az új útvonal ezt kerülte meg, a Hanza-városok felé. A király a biztonságért vámot kért.",
fun:"A találkozón a magyar király közvetítésével a lengyel–cseh viszályt is elsimították."}),
q("ka07","alap","Lexika","egy","az új bárói réteg","Miért bizonyultak hűségesnek I. Károly új bárói?",{
v:["Felemelkedésüket és jövedelmüket a királynak köszönhették","A korábbi tartományurak fiai voltak, és örökölték apáik jogait","Mindnyájan a király vér szerinti rokonai voltak Nápolyból","Birtokaikat a pápától kapták, aki Károlyt támogatta"],
tamp:"Aki valakinek köszönheti a rangját, annak mit érdemes tennie?",
magy:"A király a legyőzött tartományurak méltóságait, birtokait és várait saját híveinek osztotta. Az új családok helyzete a királytól függött.",
fun:"Az Anjou-kor nagy családjai közé tartozott például a Lackfi és a Garai család."}),
q("ka08","alap","Lexika","egy","a külpolitika kudarcai","Melyik állítás igaz I. Károly külpolitikájára?",{
v:["Jó viszonyt ápolt a lengyel és a cseh királlyal, de Havasalföldön súlyos vereséget szenvedett","Tartósan elfoglalta a Nápolyi Királyságot, és Velencét is kiszorította a dalmát partokról","Elszigetelte az országot, a szomszédos uralkodókkal sem szövetséget, sem házasságot nem kötött","A törökök ellen keresztes hadjáratot vezetett, és Nikápolynál győzelmet aratott felettük"],
tamp:"Volt diplomáciai sikere és katonai kudarca is.",
magy:"Károly a lengyel és cseh uralkodókkal együttműködött (felesége lengyel hercegnő volt), a dalmát partért Velencével szemben alulmaradt, és Havasalföldön katasztrofális vereséget szenvedett.",
fun:"Károly felesége, Piast Erzsébet lengyel királylány volt, a későbbi I. Lajos édesanyja."}),
q("ka09","plusz","Ábra + ismeret","egy","a honorbirtok",
"Az ábra a főméltóságokkal együtt járó várakat és birtokokat mutatja. Mi jellemezte ezt a birtokfajtát?",{e:true,...kep("honorbirtok","Ábra a honorbirtok rendszeréről: a nádor, a bán, a vajda és a tárnokmester a tisztséggel járó királyi várakat és birtokokat kapja, a magánbirtok ettől külön áll","A honorbirtok rendszere – 9. évfolyamos tankönyv"),
v:["Csak a tisztség viselése alatt volt a báróé, és nem lehetett örökíteni","Örök tulajdonba került, és a báró fiai automatikusan megörökölték","A báró saját pénzén vásárolta, és szabadon eladhatta bárkinek","Az egyház tulajdona volt, a báró csak a tizedet szedhette utána"],
tamp:"A „honor” szó méltóságot, tisztséget is jelent.",
magy:"A bárók az udvari tisztség mellé nem örökíthető királyi birtokokat (honorbirtokokat) kaptak. Ha elveszítették a tisztséget, a birtokot is elveszítették – ez erősítette a hűséget.",
fun:"Az ábrán látható négy tisztség közül a tárnokmester a királyi pénzügyekért felelt."}),
q("ka10","plusz","Lexika","par","I. Károly korának emelt szintű adatai","Párosítsd!",{e:true,
parok:[["1308–1342","I. Károly uralkodása"],["honorbirtok","tisztséghez kötött, nem örökölhető királyi birtok"],["familiaritás","kisebb birtokos nemes szolgálata egy nagyobb úrnál"],["bán","egyes déli tartományok (pl. Szlavónia) kormányzója"]],
tamp:"Kezdd az évszámmal; a „familia” családot, háznépet jelent.",
magy:"I. Károly 1308-tól (a pesti választástól) 1342-ig uralkodott. A familiaritásban a köznemes (familiáris) egy báró szolgálatába állt, védelemért és juttatásokért.",
fun:"A familiáris urát a háznépéhez tartozóként szolgálta, de nemesi jogállását megtartotta."}),
q("ka11","plusz","Lexika","egy","a mezőváros és a szabad királyi város különbsége","Miben különbözött a mezőváros a szabad királyi várostól?",{
v:["A mezőváros földesúri hatalom alatt állt, de volt piaca és egy összegben adózhatott","A mezőváros közvetlenül a királynak adózott, és minden városi kiváltsággal rendelkezett","A mezővárosban csak nemesek laktak, akik semmiféle adót nem fizettek senkinek","A mezővárost kőfal vette körül, a szabad királyi városnak pedig tilos volt falat építenie"],
tamp:"Nézd meg, ki a város „ura”: a király vagy egy földesúr?",
magy:"A legtöbb kiváltsága a szabad királyi városoknak (és bányavárosoknak) volt. A mezőváros földesúri joghatóság alá tartozott, de piactartási és egyösszegű adózási kiváltságot kaphatott.",
fun:"Sok alföldi település mezővárosként vált jelentős állatkereskedő központtá."}),
q("ka12","plusz","Lexika","sorrend","I. Károly uralmának eseményei","Tedd időrendbe!",{
elemek:["Meghal III. András, az Árpád-ház utolsó királya","A pesti országgyűlés királlyá választja Károlyt","Károlyt a Szent Koronával koronázzák meg","A rozgonyi csata","A visegrádi királytalálkozó"],
tamp:"A kerettanterv évszámai: 1301, 1308, 1335. A rozgonyi csata a harmadik koronázás után történt.",
magy:"1301: az Árpád-ház kihalása; 1308: királyválasztás; 1310: koronázás a Szent Koronával; 1312: Rozgony; 1335: Visegrád.",
fun:"Rozgony ma Szlovákiában, Kassa közelében található."}),
q("ka13","nehez","Forrás + ismeret","egy","a Képes krónika mint forrás","A 14. századi Képes krónika az Anjou-udvarban készült. Mit kell figyelembe venni, ha I. Károly ábrázolását forrásként használjuk?",{forrasSzoveg:"A Képes krónika díszes kézirata I. Lajos udvarában, 1358 után készült; képein a magyar királyok sorát az uralkodó Anjouk előzményeként mutatja be.",forrasJel:OSSZ("a kódexre vonatkozó ismeretek alapján"),
v:["Az uralkodó család udvarában készült, ezért a dinasztia jogosságát is hangsúlyozhatja","A tatárjárás előtt készült, ezért I. Károlyról nem tartalmazhat semmilyen adatot","Az Anjouk ellenfelei készítették, ezért minden képe gúnyrajzként értelmezendő","Modern történészek rajzolták, ezért a középkorról semmit sem árulhat el nekünk"],
tamp:"Ki fizette és ki számára készült a mű?",
magy:"A Képes krónika értékes forrás (és a kor művészetének emléke), de udvari megrendelésre készült: a dinasztia legitimitását, az Árpádokkal való folytonosságot is szolgálta.",
fun:"A kódex miniatúrái a középkori magyar könyvfestészet leghíresebb alkotásai közé tartoznak."}),
q("ka14","nehez","Gondolkodtató","egy","a hatalom helyreállításának feltételei","Melyik magyarázat mutatja meg legjobban, miért lehetett I. Károly reformjainak előfeltétele a tartományurak legyőzése?",{
v:["Amíg a bárók szedték a vámot, vertek pénzt és bíráskodtak, a király nem érvényesíthette bevételi jogait","A tartományurak a bányákat mind bezáratták, ezért legyőzésükig sehol nem lehetett nemesfémet kitermelni","A reformokhoz a tartományurak írásos engedélye kellett, amit csak a legyőzésük után adhattak meg","A tartományurak legyőzése nélkül a pápa nem engedte volna meg, hogy a király pénzt veressen"],
tamp:"A reformok a királyi jogon szedett jövedelmekre épültek. Ki gyakorolta ezeket a jogokat korábban?",
magy:"A regálék a király jogai, a tartományurak azonban ezeket bitorolták. Csak az egységes királyi hatalom helyreállítása után lehetett egységes pénz-, vám- és adórendszert bevezetni.",
fun:"Károly célként a tartományúri hatalom előtti „jó állapot” helyreállítását hirdette meg."}),
q("ka15","nehez","Gondolkodtató","egy","az I. Károly-féle hatalom jellege","Miért nem kellett I. Károlynak gyakran országgyűlést összehívnia uralma megszilárdulása után?",{
v:["Saját hívei töltötték be a tisztségeket, és a regálékból elegendő, a rendektől független bevétele volt","Törvény tiltotta az országgyűlés összehívását mindaddig, amíg a király az Anjou-házból származott","A nemesség a hatalmat önként átadta a városoknak, amelyek helyette döntöttek a törvényekről","Az ország ekkor a Nápolyi Királyság tartománya volt, és a törvényeket Nápolyban hozták"],
tamp:"Mire szokott az uralkodónak szüksége lenni a rendektől?",
magy:"Erős, hozzá hű bárói kör és jelentős saját bevételek mellett a király nem szorult rá a rendek támogatására vagy adómegajánlására.",
fun:"Az 1351. évi törvényeket már fia, I. Lajos adta ki."})
]});

MODULOK.push({id:"karoly-b",tema:"2.6-karoly",cim:"I. Károly gazdasági reformjai",forras:"9. évf. tankönyv, 138–139. o.; 2026. októberi középszintű feladatsor",kerdesek:[
q("kg01","alap","Lexika","beir","a regálé","Hogyan nevezzük a király felségjogán szedett jövedelmeket, amelyekre I. Károly gazdaságpolitikája épült?",{
valasz:["regálé","regale","regálék","regáléjövedelem","regáléjövedelmek"],minta:"regálé",
tamp:"III. Béla koránál is találkozhattál vele.",
magy:"Regálé a királyi jogon szerzett bevétel: pénzverés, bányászat, vám, adó. Károlynak viszonylag kevés birtoka volt, ezért ezekre támaszkodott.",
fun:"A reformok kidolgozásában Nekcsei Demeter tárnokmester segítette a királyt."}),
q("kg02","alap","Ábra + ismeret","egy","az értékálló aranypénz",
"Az ábra alapján: melyik intézkedés hozott kiszámíthatóságot a pénzügyekbe, és segítette a kereskedelmet?",{...JOV,
v:["az értékálló aranyforint veretése","a harmincadvám eltörlése","az urbura teljes átengedése a bányászoknak","a kapuadó megszüntetése"],
tamp:"Melyik tétel pénz maga az ábrán?",
magy:"Károly firenzei mintára értékálló aranyforintot veretett, és megszűnt a kötelező pénzbeváltás. A 2026. októberi középszintű feladatban is ez volt a helyes válasz.",
fun:"A „forint” szó a firenzei aranypénz, a virágjeles fiorino nevéből származik."}),
q("kg03","alap","Ábra + ismeret","egy","a kapuadó","Az ábrán szereplő adók közül melyik szabályozta, mit fizetnek a jobbágyok az államnak?",{...JOV,
v:["a kapuadó","az urbura","a harmincadvám","a domaniális jövedelem"],
tamp:"A neve egy épületrészre utal.",
magy:"A kapuadó a jobbágyok első rendszeres állami adója volt; a kötelező pénzcsere megszűnése után a kieső kamarahasznát pótolta.",
fun:"Hivatalosan továbbra is „kamara haszna” néven emlegették."}),
q("kg04","alap","Forrás + ismeret","egy","a kapuadó kivetésének alapja","Mit tekintettek adóalapnak e rendelet szerint?",{forrasSzoveg:"amelyen szénával vagy gabonával megrakott szekér képes befordulni",forrasJel:EREDETI("I. Károly rendelete (1342) a kapuról, amely után adót kellett fizetni"),
v:["a megrakott szekér számára elég széles kapuval bíró telket","minden egyes megrakott szekeret, amely átlép a határon","a gabona mennyiségét, amelyet a jobbágy a piacon eladott","minden egyes személyt, aki a faluban élt, életkorától függetlenül"],
tamp:"Mi utal arra, hogy egy gazdaság elég nagy? A szekér csak a mérőeszköz.",
magy:"Az adó a jobbágyportához kötődött: a rendelet a kapu alapján határozta meg az adózó egységet. A rendelet a kiváltságosokat (egyházak, városok stb.) kivette.",
fun:"A rendelet szerint kivetés után 15 napon belül 18 dénárt kellett fizetni."}),
q("kg05","alap","Ábra + ismeret","egy","az urbura megosztásának célja",
"Az ábra szerint az urbura (bányabér) egyharmada a földbirtokosé lett. Mi volt ezzel a király célja?",{...JOV,
v:["Hogy a birtokosok érdekeltek legyenek a birtokukon lévő bányák feltárásában","Hogy a király a bányászat teljes jövedelméről lemondjon a nemesek javára","Hogy a bányászok adómentességet kapjanak, és külföldre vihessék az aranyat","Hogy a földbirtokosok a bányákat bezárják, és helyettük szőlőt telepítsenek"],
tamp:"Korábban a bánya feltárása a földesúrnak veszteséget jelentett. Miért?",
magy:"Korábban a király kisajátította a bányát és elcserélte a földet, ezért a birtokosok nem keresték a lelőhelyeket. Károly megszüntette a kötelező cserét, és átengedte az urbura harmadát.",
fun:"Az urbura az arany egytizede, az ezüst egynyolcada volt."}),
q("kg06","alap","Forrás + ismeret","egy","a harmincadvám","Melyik jövedelemfajtával függ össze a király oltalomlevele?",{forrasSzoveg:["egész országunkban szabadon és biztonságban jöhettek-mehettek","A kereskedők a régi szokás szerint köteles vámot és a harmincadot fizessék meg."],forrasJel:[EREDETI("I. Károly oltalomlevele (1316) kereskedőknek"),OSSZ("ugyanannak a levélnek a feltétele")],
v:["a külkereskedelmet terhelő harmincadvámmal","a jobbágytelkek után szedett kapuadóval","a sóbányászatból származó jövedelemmel","a pénzcsere utáni kamarahaszonnal"],
tamp:"A kulcsszó a forrásban a szám nevével kezdődik.",
magy:"A harmincad a behozott és kivitt áruk értékéből szedett vám (az ábra szerint 3,33%). A király cserébe oltalmat ígért a kereskedőknek.",
fun:"Az 1/30 rész éppen 3,33%."}),
q("kg07","alap","Lexika","egy","a bányavárosok","Melyik felsorolásban vannak csak a 14. századi Magyarország jelentős bányavárosai?",{
v:["Körmöcbánya, Selmecbánya, Nagybánya","Visegrád, Esztergom, Székesfehérvár","Debrecen, Cegléd, Kecskemét","Sopron, Pozsony, Győr"],
tamp:"Egy szó több név végén is visszatér.",
magy:"Károly német bányászokat is telepített be; ők alapították Körmöcbányát, az aranybányászat központját. A bányavárosok közvetlenül a királynak adóztak.",
fun:"Körmöcbányán a középkortól kezdve pénzverde is működött."}),
q("kg08","alap","Gondolkodtató","egy","a pénzrontás és az értékálló pénz","Miért volt előnyös a kereskedelem számára, hogy megszűnt az évenkénti kötelező pénzcsere?",{
v:["A pénz értéke kiszámíthatóbbá vált, nem kellett rendszeresen veszteséggel beváltani","A kereskedők ezután semmilyen vámot és adót nem fizettek a királyi kincstárnak","Mindenki saját pénzt verhetett, és a legolcsóbb érmét használhatta a vásárokon","A pénz helyett mindenki cserekereskedést folytatott, ami egyszerűbbé tette az üzletet"],
tamp:"Ha a pénzedet évente rosszabb árfolyamon kell becserélni, mennyire tervezhető a jövőd?",
magy:"Az új pénz beváltása illetékkel (kamarahaszna) és gyakran pénzrontással járt. Az állandó értékű pénz megbízhatóbb elszámolást tett lehetővé.",
fun:"A magyar aranyforint külföldön is elfogadott, nagy tisztaságú pénz volt."}),
q("kg09","plusz","Ábra + ismeret","egy","a nemesfém útja az ábrán",
"Az ábra alapján mi történt a bányászok által kitermelt nemesfémmel?",{...JOV,
v:["Be kellett szolgáltatni a királynak, aki vert pénzzel fizetett érte, és bányabért is kapott","A bányászok szabadon eladhatták bárkinek, a királynak ebből nem származott jövedelme","Az egész mennyiség a földbirtokosé lett, aki belőle tetszése szerint pénzt verethetett","A nemesfémet harmincadvámként azonnal külföldre vitték a kereskedők"],
tamp:"Kövesd a „beszolgáltatás” és a „királyi pénz” feliratú nyilakat!",
magy:"A király a nemesércek forgalmazását monopóliummá tette: a kamarák felvásárolták a hozamot, és vert pénzzel fizettek. A bevétel egy része a váltás hasznából is származott.",
fun:"A 14. században Magyarország Európa aranytermelésének jelentős részét adta."}),
q("kg10","plusz","Lexika","tobb","I. Károly bevételei","Mely bevételek gyarapították I. Károly kincstárát? (Három helyes!)",{
jo:["A szabad királyi városok adója","A rendkívüli adó","A harmincadvám"],
rossz:["Az egyházi tized teljes összege","A bárók évi tagdíja a rendi gyűlésben","A török szultán évi adója"],
tamp:"A tized az egyház jövedelme volt.",
magy:"A regálék mellett a szászok, jászok, kunok, zsidók és a szabad királyi városok adója, a felségjogon kivetett rendkívüli adó és a harmincad is bevételt jelentett.",
fun:"A rendkívüli adót a király a magán- és egyházi birtokosok népeire is kivethette."}),
q("kg11","plusz","Lexika","egy","kereskedelmi cikkek","Mi volt jellemző a 14. századi magyar külkereskedelemre?",{
v:["Nemesfémet, élő állatot és bort vittek ki, főleg iparcikket, például textíliát hoztak be","Gépeket és fegyvereket vittek ki, a nemesfémet pedig teljes egészében külföldről hozták be","Csak gabonát vittek ki hajókon az Északi-tengerre, és cserébe élő állatot hoztak be","Az ország önellátó volt, ezért sem behozatal, sem kivitel nem folyt a határokon át"],
tamp:"A korabeli Magyarország nyersanyagokban gazdag volt, iparában viszont elmaradt a nyugati országoktól.",
magy:"Magyarország főként nyersanyagokat (nemesfém, réz, marha, bőr, bor) exportált, és iparcikkeket, különösen textíliát importált.",
fun:"A levantei (keleti) áruk a déli és keleti kereskedelmi utakon érkeztek."}),
q("kg12","plusz","Gondolkodtató","egy","a reformok hosszú távú korlátja","A reformok bőséges bevételt hoztak. Miért függött ez erősen a bányáktól?",{
v:["A nemesfémtermelés adta az aranyforint alapját és a bevételek jelentős részét, kimerülése gondot okozhatott","A király törvény szerint más jövedelemhez nem juthatott, kizárólag a bányabérhez és a sóhoz","A bányavárosok adták a királyi hadsereg összes katonáját, ezért a bányászat nélkül nem volt védelem","A bányák a pápa tulajdonában voltak, és csak addig fizettek, amíg ő jóváhagyta"],
tamp:"Gondolj Mátyás korára: miért csökkent akkor a regálék aránya?",
magy:"A pénzügyi rendszer a nemesfémbányászatra épült. A 15. században a bányák kimerülése miatt a bányajövedelmek aránya csökkent, és Mátyásnak az egyenes adókat kellett növelnie.",
fun:"Történelmi tanulság: egyetlen erőforrásra épülő bevétel sérülékeny."}),
q("kg13","nehez","Ábra + ismeret","egy","az ábra számítása","Ha egy bánya 300 egységnyi nemesfémet termel ki, az ábra arányai szerint mennyi bányabér jut a királynak, ha a föld egy magánbirtokosé?",{...JOV,
v:["20 egység: az urbura kétharmada","30 egység: a teljes tíz százalék, az urbura","10 egység: a bányabér egyharmad része","200 egység: a termelés kétharmad része"],
tamp:"Először számold ki a termelés 10%-át, utána oszd meg az ábra szerint.",
magy:"Az urbura a termelés 10%-a (30 egység); ebből 2/3 (20) a királyé, 1/3 (10) a földbirtokosé. Az ábra ezt aranyra egyszerűsítve mutatja; az ezüstnél a bányabér aránya a tankönyv szerint egynyolcad volt.",
fun:"A maradék nemesfémet is be kellett szolgáltatni, de azért pénzben fizettek."}),
q("kg14","nehez","Gondolkodtató","egy","a gazdaságpolitika és a hatalom kapcsolata","Egy tanuló szerint I. Károly azért lett erős király, mert minden nemest megadóztatott. Mi a hiba az érvelésben?",{
v:["Jövedelmei főként regálékból és a jobbágyi, városi adókból eredtek; a nemesség adómentes maradt","Nincs benne hiba: a nemesek rendszeres földadót fizettek, ez volt a legnagyobb bevétel","A hiba az, hogy a király egyáltalán nem szedett adót senkitől, csak a birtokaiból élt","A hiba az, hogy a nemesek csak a bányabért fizették, minden más adó alól mentesek voltak"],
tamp:"Gondolj az Aranybulla óta a nemesi jogokra!",
magy:"A nemesség adómentessége megmaradt. A bevételek a bányászatból, pénzverésből, vámokból, a jobbágyok (kapuadó) és a városok, népcsoportok adóiból jöttek. A 2026. októberi feladat is a városi polgárság gazdasági erősödését emelte ki.",
fun:"A nemesek legfontosabb kötelezettsége a katonáskodás volt."}),
q("kg15","nehez","Gondolkodtató","egy","az intézkedések ok-okozati rendje","Melyik láncolat írja le helyesen I. Károly egyik reformjának hatását?",{
v:["A pénzcsere megszűnt → kiesett a kamarahaszna → pótlására bevezették a kapuadót","A kapuadó bevezetése → kiürültek a bányák → emiatt kellett pénzcserét bevezetni","Az aranyforint verése → megszűntek a vámok → a kereskedők nem fizettek harmincadot","Az urbura megosztása → a birtokosok bezárták a bányákat → csökkent az aranytermelés"],
tamp:"Mindig azt keresd: mi esett ki, és mivel pótolták.",
magy:"Az állandó pénz bevezetésével a kincstár elveszítette a pénzbeváltás hasznát, ezt a jobbágyportákra kivetett kapuadó pótolta.",
fun:"Ez a fajta ok-okozati gondolkodás az érettségi esszéiben is sokat ér."})
]});
})();
