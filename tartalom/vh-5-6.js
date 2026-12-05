(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

MODULOK.push({id:"bethlen-a",tema:"5.5-20as",cim:"A király nélküli királyság és a bethleni konszolidáció",forras:"11. évf. tankönyv, 112–115. o.",kerdesek:[
q("bp01","alap","Lexika","par","a Horthy-rendszer fogalmai","Párosítsd a fogalmakat a jelentésükkel!",{
parok:[["kormányzó","a király nélküli királyság államfője"],["Egységes Párt","Bethlen nemzeti-konzervatív, leválthatatlan kormánypártja"],["numerus clausus","az egyetemi felvételt „népfajok” arányához kötő 1920-as törvény"],["felsőház","a törvényhozás második kamarája, intézmények delegáltjaival"]],
tamp:"A kormányzó a király helyett töltötte be az államfői szerepet.",
magy:"A Horthy-korszak az 1920-tól 1944-ig tartó időszak, amelynek államfője a kormányzó volt. A kormánypárt, amelyet nem hivatalosan Egységes Pártnak hívtak, Bethlen alatt vált leválthatatlanná.",
fun:"Az Egységes Párt hivatalos neve ennél jóval hosszabb volt, ezért nevezték röviden így."}),
q("bp02","alap","Lexika","egy","a király nélküli királyság","Mit jelent, hogy Magyarország „király nélküli királyság” volt?",{
v:["Az államforma királyság maradt, de a trónt senki sem töltötte be, az államfő a kormányzó volt","Az országban köztársaságot hirdettek ki, a király szerepét az elnök vette át","A király külföldön élt, de a kormányzó nevében évente hazatért és törvényt hirdetett","A trónt a Habsburg-ház egyik tagja töltötte be, de hatalma csak jelképes volt"],
tamp:"Mi lett az államformával 1920 után?",
magy:"Az ellenforradalom győzelme után helyreállították az alkotmányos monarchia intézményrendszerét, de a trónt nem töltötték be, az államfő Horthy Miklós kormányzó lett.",
fun:"A Habsburg-ház trónfosztására 1921-ben került sor."}),
q("bp03","alap","Lexika","beir","Bethlen miniszterelnöksége","Hány évig irányította Bethlen István az országot miniszterelnökként?",{
valasz:["10","tíz","tíz év","10 év"],minta:"10",
tamp:"A kerettanterv szerint 1921–31 között volt miniszterelnök.",
magy:"Bethlen István miniszterelnöksége 1921-től 1931-ig, tíz évig tartott, a konszolidáció vezetője volt.",
fun:"Bethlen a világválság miatt mondott le."}),
q("bp04","alap","Lexika","egy","a választójog szűkítése","Hogyan szűkítette Bethlen a választók körét?",{
v:["Műveltségi cenzussal, a választói életkor emelésével és hosszú egy helyben lakáshoz kötéssel","A nők kizárásával és a vagyoni cenzus visszaállításával, de a falusiak szavaztak","Csak a nemesek és a földbirtokosok szavazhattak, a polgárok nem","A titkos szavazás bevezetésével, amelynek feltétele a pártnak való hűség volt"],
tamp:"Három feltétel szűkítette a szavazók számát.",
magy:"Bethlen úgy vélte, hogy a magyar társadalom nem érett meg a tömegdemokráciára, ezért rendeleti úton szűkítette a választójogot.",
fun:"A szavazati jog a nőkre is kiterjedt, de szigorúbb feltételekkel, mint a férfiakra."}),
q("bp05","alap","Forrás + ismeret","egy","a nyílt szavazás","Mit mutat a részlet a szavazás módjáról?",{forrasSzoveg:"a szavazás titkos, egyebütt a szavazás nyilvános",forrasJel:EREDETI("Az 1925-ös választójogi törvény 13. §-a"),
v:["Csak a listás szavazású nagyvárosokban volt titkos a szavazás, máshol nyílt","A szavazás az egész országban titkos volt, a nyilvánosság csak a számlálásra vonatkozott","A szavazás mindenhol nyílt volt, a titkos szavazás tilos volt","Csak a vidéki körzetekben volt titkos, a nagyvárosokban nyílt"],
tamp:"Hol volt listás szavazás, és hol egyéni körzet?",
magy:"Európában egyedülálló módon visszaállították a nyílt szavazást vidéken, titkos szavazás csak a nagyvárosokban volt. A közigazgatás így befolyásolhatta a vidéki szavazást, a kormánypárt leválthatatlan lett.",
fun:"A titkos szavazást a háború előtt vezették be ismét."}),
q("bp06","alap","Forrás + ismeret","egy","a kormányzó jogköre","Az 1920. évi I. törvény a kormányzóról szólt. Mit mutat a részlet a kormányzó hatalmának korlátairól?",{forrasSzoveg:"kizárólag a nemzetgyűlésnek felelős minisztérium által gyakorolja",forrasJel:EREDETI("Az 1920. évi I. törvény"),
v:["A végrehajtó hatalmat csak a felelős kormányon keresztül gyakorolhatta","A kormányzó korlátlanul, minisztérium nélkül rendelkezhetett","A kormányzót a király nevezte ki, és csak neki felelt","A kormányzó a törvényhozást is irányíthatta, a nemzetgyűlés nélkül"],
tamp:"A kormányzó rendelkezései az illetékes miniszter ellenjegyzésével voltak érvényesek.",
magy:"A törvény a király nélküli királyságban a kormányzóra bízta a királyi jogok alkotmányos gyakorlását korlátozásokkal. A végrehajtó hatalmat a nemzetgyűlésnek felelős minisztérium gyakorolta, a kormányzó rendelkezéseihez miniszteri ellenjegyzés kellett.",
fun:"A kormányzót titkos szavazással választották a nemzetgyűlésben."}),
q("bp07","alap","Lexika","egy","tekintélyelvű, de nem totális","Miért nem nevezhető a Horthy-rendszer totális diktatúrának?",{
v:["Korlátozott parlamentarizmus és szabadságjogok léteztek, tömegszervezet és kötelező ideológia nem", "Szabad, többpárti és titkos választások döntöttek a kormányról az egész országban", "Az államfő nem avatkozhatott a politikába, a hatalmat teljes mértékben a bíróságok gyakorolták", "A kormánypárt az egyetlen megengedett párt volt, mégis szabad ellenzék működhetett mellette"],
tamp:"A tankönyv a „tekintélyelvű” jelzőt használja.",
magy:"A rendszer tekintélyelvű volt, de a korlátozott parlamentarizmus, a szabadságjogok megléte, valamint a tömegszervezetek és a kötelező ideológia hiánya miatt nem alakult ki totális állam.",
fun:"A baloldali ellenzék (MSZDP) korlátozottan működhetett."}),
q("bp08","alap","Lexika","egy","a királypuccsok","Mi lett IV. Károly 1921-es visszatérési kísérleteinek a sorsa?",{
v:["Horthy katonai erővel véget vetett nekik, majd trónfosztás következett","Horthy átadta a hatalmat, és Károly királyként visszatért a trónra","A kisantant katonai beavatkozással győzte le Károlyt a magyar határon","A nemzetgyűlés elfogadta Károlyt, de a kormány lemondott a javára"],
tamp:"Az antant és a kisantant ellenezte a Monarchia helyreállítását.",
magy:"IV. Károly kétszer is megpróbált visszatérni. Horthy katonai erővel vetett véget a királypuccsoknak, 1921-ben pedig megtörtént a Habsburg-ház trónfosztása.",
fun:"Károly 1922-ben, Madeira szigetén meghalt."}),

q("bp09","plusz","Forrás + ismeret","egy","a titkos választójog elleni érvek","Klebelsberg Kunó 1928-ban a titkos választójog ellen érvelt. Mivel indokolta?",{forrasSzoveg:"Bárki olyan cédulát nyomhat ezeknek az analfabétáknak a kezébe",forrasJel:EREDETI("Klebelsberg Kunó, 1928"),
v:["Az írástudatlan választók könnyen manipulálhatók lennének","A titkos szavazás drágább lenne a nyílt szavazásnál","A szavazólapok nyomtatására nem volt papír","Az analfabéták mind az ellenzékre szavaznának"],
tamp:"Egymillió körüli analfabéta választó szerepel a forrásban.",
magy:"Klebelsberg szerint az írástudatlan választók könnyen félrevezethetők lennének a cédulákkal. Bethlen valójában a választójog szűkítésével és a nyílt szavazással biztosította a kormánypárt győzelmét.",
fun:"A korszakban a választók jelentős része csak nyíltan, a vidéki kerületekben szavazhatott."}),
q("bp10","plusz","Forrás + ismeret","egy","az 1925-ös választójogi törvény","Mit mutat a részlet a női választójog feltételeiről?",{forrasSzoveg:"az elemi népiskola hatodik osztályát",forrasJel:EREDETI("Az 1925-ös választójogi törvény a női választók feltételeiről"),
v:["A nőktől magasabb iskolai végzettséget kértek, mint a férfiaktól", "A nők nem szavazhattak, csak a férfiak, mert csak ők végezték el az iskolát", "A nőknek és a férfiaknak ugyanazok a feltételek vonatkoztak a választójogra", "A nők kötelesek voltak a hatodik osztály után tovább tanulni a választójoghoz"],
tamp:"A férfiaknál a törvény csak négy elemit kért.",
magy:"A férfiaktól a 24. életévüket és az elemi népiskola négy osztályát, a nőktől 30 éves kort és hat osztályt kértek.",
fun:"A férfi és női feltételek közti különbség a nők visszafogott bevonását mutatja."}),
q("bp11","plusz","Gondolkodtató","egy","a leválthatatlan kormányzat","Mi következett abból, hogy a kormánypárt leválthatatlan volt?",{
v:["A miniszterelnök személyét a kormánypárti erőviszonyok és a kormányzó döntötték el", "A miniszterelnököt a választások eredménye döntötte el, és gyakran váltották", "Az ellenzék gyakran átvehette a hatalmat, ha a kormányzó hozzájárult", "A kormányzót a kormánypárt választotta, és szabadon elmozdíthatta"],
tamp:"A választás eredménye nem döntött a kormány sorsáról.",
magy:"A dualizmus korára jellemző helyzet állt helyre. A választások nem döntöttek, ezért a kormányzó szerepe megnőtt.",
fun:"A miniszterelnök a közigazgatás révén is tudta a választást befolyásolni."}),
q("bp12","plusz","Lexika","egy","a Vitézi Rend","Mi volt a Vitézi Rend?",{e:true,
v:["Horthy által alapított rend, tagjai vitéz előnevet és vitézi telket kaptak","A kormánypárt ifjúsági szervezete, a rohamcsapatok mintájára","Az ellenforradalmi tisztek titkos társasága, amelyet betiltottak","A kormányzó testőrsége, amely a királyi udvar mellett működött"],
tamp:"A kormányzó nem adhatott nemesi címet.",
magy:"A Vitézi Rend részben pótolta a nemesi cím adományozását: az első világháborús kitüntetettek vitéz előnevet és földbirtokot (vitézi telek) kaptak.",
fun:"A vitézi címet és telket az elsőszülött fiú örökölhette."}),

q("bp13","nehez","Forrás + ismeret","egy","a keresztény-nemzeti ideológia","Bangha Béla jezsuita szerzetes 1920-ban a hivatalos eszmerendszerről írt. Mit mutat a részlet a korszak ideológiájáról?",{forrasSzoveg:"irányító elvéül a keresztény világnézetet és erkölcsöt kell elfogadnunk",forrasJel:EREDETI("Bangha Béla szerzetes, író, újságíró, 1920"),
v:["A keresztény-nemzeti ideológiát, a liberalizmus és a szocializmus ellen", "A liberális eszmék támogatását és a vallás szerepének teljes visszaszorítását az államban", "A szocialista társadalomépítés vallásos alapokra helyezését a gyakorlatban és a jogban", "A vallások egyenjogúságát és az állam teljes világnézeti semlegességét a törvényekben"],
tamp:"A szerző a liberalizmust és az osztálygyűlöletet is elutasítja.",
magy:"Bangha szerint a nemzet erkölcsi alapja a keresztény világnézet kell legyen. Elutasította a liberalizmust és az osztálygyűlöletre épülő „álszocializmust”. A keresztény-nemzeti ideológia a Tanácsköztársaság utáni ellenforradalmi rendszer jelszava lett.",
fun:"A szerző szerint a keresztény és nemzeti reformmunkának erős szociálpolitikában kell megnyilatkoznia."}),
q("bp14","nehez","Gondolkodtató","egy","a trónfosztás indoka","Miért kellett Horthynak katonai erővel fellépnie IV. Károly ellen?",{
v:["Az antant és a kisantant a Monarchia visszaállításától tartott", "Mert Károly Horthy hatalmát megdöntötte volna, és a kisantant segítette volna", "Mert a nemzetgyűlés Károlyt nem fogadta el, és népszavazás döntött ellene", "Mert Károly követelte a trianoni békeszerződés azonnali felmondását"],
tamp:"Mit tett volna Románia és Csehszlovákia Károly visszatérésekor?",
magy:"A győztes antant és a kisantant a Monarchia esetleges helyreállításától tartva ellenezte Károly visszatérését, ezért Horthy erővel fellépett ellene.",
fun:"A legitimizmus hívei később is léteztek, de a trónfosztás 1921-ben megtörtént."}),
q("bp15","nehez","Gondolkodtató","sorrend","a konszolidáció lépései","Állítsd időrendbe!",{
elemek:["A numerus clausus törvény","A Habsburg-ház trónfosztása","Az Egységes Párt megalakulása","A felsőház helyreállítása","Bethlen lemondása"],
tamp:"Bethlen a világválság miatt mondott le.",
magy:"1920 – 1921 – 1922 – 1927 – 1931.",
fun:"A felsőházat modernizálták, tagjait már nem csak a főnemesség adta."})
]});

MODULOK.push({id:"bethlen-b",tema:"5.5-20as",cim:"Pártok, ellenzék, antiszemitizmus és revízió",forras:"11. évf. tankönyv, 113–118. o.",kerdesek:[
q("bq01","alap","Lexika","par","a pártok és mozgalmak","Párosítsd a pártot vagy mozgalmat a jellemzőjével!",{
parok:[["MSZDP","a szociáldemokraták pártja, hosszú távon köztulajdont követeltek"],["kisgazdák","a parasztságot képviselték, nagyszabású földreformot követeltek"],["Nyilaskeresztes Párt","Szálasi vezette, a nácikra emlékeztető szélsőjobboldali párt"],["népi mozgalom","paraszti származású írók, értelmiségiek laza csoportosulása"]],
tamp:"A „népi” szó itt a parasztságra utal.",
magy:"A baloldali ellenzék közös követelése a politikai rendszer demokratizálása volt. A világválság után a szélsőjobboldal is megerősödött.",
fun:"A kommunista párt az egész korszakban illegális volt."}),
q("bq02","alap","Lexika","egy","a Bethlen–Peyer-paktum","Mi volt Bethlen és a szociáldemokraták megegyezésének lényege?",{
v:["A kormány engedélyezte az MSZDP-t, a szociáldemokraták lemondtak az állami alkalmazottak szervezéséről", "A szociáldemokraták belépést kaptak az Egységes Pártba és a kormányba is miniszteri tárcákkal", "Az MSZDP betiltása végleges maradt, de a vezetők elhagyhatták az országot és külföldön működhettek", "A kormány minden szakszervezetet betiltott, és az MSZDP is bevonult a kormányba a kormánypárttal együtt"],
tamp:"Mi lett az MSZDP-vel: tiltás vagy legalitás?",
magy:"Bethlen kiegyezett a szociáldemokratákkal: biztosította a működésüket, cserébe le kellett mondaniuk az állami alkalmazottak (pl. postások) szervezéséről.",
fun:"A paktumot a szociáldemokrata vezető, Peyer Károly és Bethlen kötötte."}),
q("bq03","alap","Lexika","egy","a kommunisták","Milyen volt a kommunista párt helyzete a Horthy-korszakban?",{
v:["Az egész korszakban illegális volt, a rendtörvény alapján üldözték","A kormány engedélyezte, de csak a nagyvárosokban működhetett","Rövid ideig legális volt, majd 1930-ban betiltották","Az Egységes Pártba olvadt be, és a kormányt is támogatta"],
tamp:"Gondolj a rendtörvényre.",
magy:"A kommunista párt az egész korszakban illegális volt, a rendtörvény alapján folyamatosan üldözték őket.",
fun:"A rendtörvény az állam és társadalom rendjének erőszakos megdöntését büntette."}),
q("bq04","alap","Forrás + ismeret","egy","a numerus clausus","Mit mutat a törvényrészlet az egyetemi felvétel elveiről?",{forrasSzoveg:"lehetőleg elérje az illető népfaj vagy nemzetiség országos arányszámát",forrasJel:EREDETI("Az 1920-as numerus clausus törvény részlete"),
v:["A hallgatók arányát a „népfajok” országos arányához kötötte","A felvételnél kizárólag a tanulmányi eredmény számított, származás nem","A hallgatók számát a kormány kvótái szerint, népfajtól függetlenül szabta meg","A nőket és a nemzetiségeket teljesen kizárta az egyetemekről"],
tamp:"A „népfaj” szó a származást jelentette.",
magy:"A törvény az egyetemi hallgatók számát a „népfajok” országos arányához kötötte, ezért a zsidóságot is külön „népfajnak” minősítette.",
fun:"A törvény két felvételi feltétele, a hűség és a származás szerinti arány, ellentmondott egymásnak."}),
q("bq05","alap","Lexika","egy","a numerus clausus sajátossága","Mi volt a numerus clausus törvény sajátossága?",{
v:["A zsidókat külön „népfajnak” minősítette, így az egyetemeken hátrányba kerültek","A nőket zárta ki az egyetemekről, mert szerinte a nők nem tanulhattak","A határon túli magyarokat tiltotta ki a magyar egyetemekről","A parasztok gyerekeit zárta ki az egyetemekről, csak nemesek tanulhattak"],
tamp:"Az értelmiségi szakmákban sok zsidó dolgozott.",
magy:"A törvény a zsidóságot külön „népfajnak” minősítette, ezzel a közéleti antiszemitizmus első intézményes megnyilvánulása lett. A korlátozást később visszavonták.",
fun:"A hivatalos indok a menekültek miatti diplomás túlkínálat volt."}),
q("bq06","alap","Lexika","csoport","a revízió fajtái","Melyik revíziós célhoz tartozik?",{csoportok:["Etnikai revízió","Teljes revízió"],
elemek:[["békés rendezés, népszavazással",0],["a magyarlakta határmenti területek visszaszerzése",0],["a külföld felé hivatalosan hirdetett cél",0],["az „ezeréves” határok helyreállítása",1],["a saját szavazótáboruknak ígért cél",1]],
tamp:"A kormány kettős nyelvet használt.",
magy:"Hivatalosan a kormány és a baloldali ellenzék az etnikai revíziót képviselte, a saját szavazótábor felé viszont a kormány a teljes revíziót ígérte.",
fun:"A trianoni békeszerződés revíziója volt a külpolitika kérdésen felül álló alapelve."}),
q("bq07","alap","Lexika","beir","a Népszövetség","Melyik évben lett Magyarország a Népszövetség tagja?",{
valasz:["1922"],minta:"1922",szam:true,
tamp:"A trianoni béke végrehajtása után lett tag.",
magy:"Magyarország 1922-ben csatlakozott a Népszövetséghez.",
fun:"A Népszövetség később a népszövetségi kölcsön felügyeletét is ellátta."}),
q("bq08","alap","Forrás + ismeret","egy","Bethlen a határokról","Mit mutat Bethlen mondata a trianoni határok megítéléséről?",{forrasSzoveg:"Ezekre a határokra végleges békét építeni nem lehet",forrasJel:EREDETI("Bethlen István beszéde, 1928"),
v:["A határokat tartósan elfogadhatatlannak tartotta, ezért a revíziót követelte","A határokat igazságosnak tartotta, és a békés elfogadásukat sürgette","A határok rendezését a Szovjetunióval együtt tervezte megoldani","A határokról nem kívánt nyilatkozni, a gazdasággal akart foglalkozni"],
tamp:"A „végleges béke” itt tagadás.",
magy:"Minden politikai erő egyetértett a trianoni béke revíziójában. Bethlen szerint a határokra nem lehet végleges békét építeni.",
fun:"Bethlen ugyanebben a beszédében a „börtön” képét is használta."}),
q("bq09","plusz","Gondolkodtató","egy","Rothermere cikke","Mit állított Lord Rothermere 1927-es cikke?",{
v:["Hogy tartós béke csak a határmenti magyarlakta területek visszacsatolásával teremthető","Hogy Magyarországnak lemondania kellene a revízióról a közép-európai békéért","Hogy Magyarországnak a Habsburg-monarchiát kellene visszaállítania","Hogy Magyarországnak csatlakoznia kellene a kisantanthoz a béke érdekében"],
tamp:"Rothermere angol lapkiadó volt, nagy népszerűségre tett szert nálunk.",
magy:"Rothermere cikke Magyarországon rendkívül népszerű lett, szobrot is állítottak neki, de a terv nem valósult meg.",
fun:"Felmerült, hogy fiának felajánlják a magyar trónt."}),
q("bq10","plusz","Gondolkodtató","egy","a legitimisták szerepe","Miért támogatták a legitimisták a Habsburg-királyság helyreállítását?",{
v:["Remélték a revíziót a kis államok egyesítésétől, és a szélsőjobb ellenszerét látták benne", "Mert a Habsburgok szerződést kötöttek Hitlerrel a magyar területek visszaadására", "Mert a király visszatérése a kisantant országok azonnali elismerését hozta volna", "Mert Horthy akarta, hogy a király legyen a hatalom egyetlen forrása"],
tamp:"A király a szélsőjobb elleni orvosság lehetett.",
magy:"A legitimisták a királyságtól a revíziót remélték, és a szélsőjobboldali demagógia ellenszerét látták benne.",
fun:"A legitimista pártok hol koalíciós partnerek, hol mérsékelt ellenzékiek voltak."}),
q("bq11","plusz","Gondolkodtató","egy","kettős revíziós beszéd","Miben különbözött a kormány külföldnek és hazai szavazótáborának mondott revíziós célja?",{
v:["Külföldnek az etnikai, a hazai szavazóknak a teljes „ezeréves” revíziót hirdette", "Külföldnek a teljes revíziót, a hazai szavazóknak a békés, etnikai rendezést", "Külföldnek a revízióról való lemondást, a hazai szavazóknak az ellenkezőjét", "Nem volt különbség, mindenhol a teljes revíziót hirdették nyíltan"],
tamp:"A külföld a revízió ellen volt.",
magy:"A kormány a külföld felé hivatalosan az etnikai revíziót képviselte, a saját szavazótábora felé viszont a teljes revíziót.",
fun:"A baloldali ellenzék az etnikai revíziót támogatta."}),
q("bq12","plusz","Lexika","egy","a legitimizmus","Mit jelent a legitimizmus?",{e:true,
v:["A Habsburg-dinasztia jogos trónigényének elismerését","A kormányzó korlátlan hatalmának támogatását","A király nélküli királyság véglegesítését","A köztársasági államforma védelmét"],
tamp:"A „legitim” jogosat jelent.",
magy:"A legitimizmus az az elképzelés, hogy a magyar trón jogos örököse továbbra is a Habsburg-dinasztia tagja.",
fun:"A legitimisták miatt a kortársak sokáig ideiglenesnek tekintették Horthy kormányzóságát."}),

q("bq13","nehez","Forrás + ismeret","egy","a szegedi zsidó hallgatók beadványa","Mit bizonyít a beadvány az antiszemitizmusról a numerus clausus enyhítése után?",{forrasSzoveg:"a keresztény vallású egyetemi hallgatók mögött foglaljunk helyet",forrasJel:EREDETI("A szegedi zsidó hallgatók beadványa az egyetem rektorához, 1930"),
v:["Az egyetemi ifjúság egy része további elkülönítést követelt, az antiszemitizmus megmaradt", "A zsidó hallgatók önként választották a külön padsorokat az előadásokon, a békesség kedvéért", "Az egyetem vezetése a zsidók teljes kizárását írta elő minden karról és szakról", "A numerus clausust ekkor már minden egyetemen eltörölték, az antiszemitizmus megszűnt"],
tamp:"A beadvány a zsidó hallgatók védelmében született.",
magy:"A numerus clausust később enyhítették, de a közéleti antiszemitizmus jóval elfogadottabb maradt, mint a dualizmus korában. A Turul szövetség elkülönítést követelt.",
fun:"A Turul Bajtársi Szövetség az egyik legjelentősebb egyetemi ifjúsági szervezet volt."}),
q("bq14","nehez","Gondolkodtató","egy","a keresztény-nemzeti jelző","Mit jelentett a „keresztény-nemzeti” jelző a korszakban?",{
v:["Egyszerre jelentette a hagyományokhoz való visszatérést és a liberalizmustól való elhatárolódást", "Kizárólag a katolikus egyház politikai pártját jelölte, más felekezetek nélkül, a hit alapján", "A zsidók teljes jogfosztását és a kitelepítésüket írta elő a korabeli törvények szerint", "A parlament helyett az egyház irányította az országot, a kormányzó csak jelképes volt"],
tamp:"A nemzeti és a vallási jelző politikai programot is hordozott.",
magy:"A keresztény-nemzeti ideológia a forradalmakért az őszirózsás forradalmat és a Tanácsköztársaságot okolta, és elhatárolódott a dualizmus liberalizmusától is.",
fun:"A kormánypárt a konzervatív mellett keresztényszocialista csoportokat is magába foglalta."}),
q("bq15","nehez","Gondolkodtató","sorrend","a Horthy-korszak első évei","Állítsd időrendbe!",{
elemek:["A trianoni békeszerződés aláírása","A numerus clausus törvény","A Habsburg-ház trónfosztása","Magyarország belép a Népszövetségbe","Rothermere cikke a revízióról"],
tamp:"A numerus clausus még a békeszerződés évében született.",
magy:"1920. június – 1920. szeptember – 1921 – 1922 – 1927.",
fun:"A Népszövetségbe lépés a konszolidáció egyik lépése volt."})
]});

MODULOK.push({id:"bethlen-c",tema:"5.5-20as",cim:"A gazdasági konszolidáció az 1920-as években",forras:"11. évf. tankönyv, 116–121. o.",kerdesek:[
q("bg01","alap","Lexika","par","a gazdasági konszolidáció fogalmai","Párosítsd a fogalmakat a jelentésükkel!",{
parok:[["pengő","az 1927-ben bevezetett új magyar pénz"],["Magyar Nemzeti Bank","a jegybank, a pénzkibocsátás intézménye"],["népszövetségi kölcsön","külföldi hitel a stabilizációhoz, főbiztos felügyeletével"],["stabilizáció","a pénz értékének és az állami egyensúlynak helyreállítása"]],
tamp:"A kölcsönt a Népszövetség szervezte.",
magy:"Az 1920-as évek közepére a népszövetségi kölcsön, a jegybank létrehozása és a pengő bevezetése stabilizálta a gazdaságot.",
fun:"A pengő előtti pénz a korona volt, ezek bankjegyei a háború után rengeteget vesztettek értékükből."}),
q("bg02","alap","Lexika","beir","a pengő","Melyik évben vezették be a pengőt?",{
valasz:["1927"],minta:"1927",szam:true,
tamp:"A népszövetségi kölcsön után néhány évvel.",
magy:"A pengőt 1927-ben vezették be, ez zárta le a stabilizációt.",
fun:"A tankönyv képe összehasonlítja az 1920-as ezerkoronást és az 1930-as százpengőst."}),
q("bg03","alap","Lexika","egy","a népszövetségi kölcsön feltételei","Mi volt a népszövetségi kölcsön egyik feltétele?",{
v:["A Népszövetség főbiztost nevezett ki a pénzügyek ellenőrzésére","A magyar állam lemondott a trianoni területekről a hitelezők javára","A kölcsönt a magyar kormány kamatmentesen kapta a győzteseknél","A kölcsönt kizárólag hadsereg-fejlesztésre lehetett költeni"],
tamp:"A hitelezők biztosítékot kértek.",
magy:"A jegyzőkönyv szerint a kölcsön fedezetéül például a vámbevételek, a dohány- és sójövedék szolgált, és a Népszövetség főbiztost nevezett ki.",
fun:"A főbiztos felügyelte a költségvetés egyensúlyának megteremtését."}),
q("bg04","alap","Lexika","egy","a kölcsön eredménye","Mi volt a népszövetségi kölcsön egyik hatása?",{
v:["Megszűnt a fedezetlen pénzkibocsátás, és infrastrukturális fejlesztésekre is jutott pénz","A magyar korona értéke gyorsan emelkedett, és az infláció tovább nőtt","A kölcsön miatt Magyarország elveszítette a függetlenségét, és gyarmat lett","Az ország kizárólag a hadiipart fejlesztette, a lakosság életszínvonala csökkent"],
tamp:"A kölcsön megállította a pénzromlást.",
magy:"A kölcsönnek köszönhetően megszűnt a fedezetlen pénzkibocsátás, infrastruktúra és kedvező hitelek fejlesztették az ágazatokat.",
fun:"A kölcsön egy részét szociálpolitikára is fordították."}),
q("bg05","alap","Ábra + ismeret","egy","az ipar szerkezete","A táblázat az ipari termelés értékének megoszlását mutatja a trianoni Magyarországon. Melyik ágazat részesedése esett vissza a legnagyobb mértékben 1913 és 1929 között?",{tabla:[["Ágazat","1913 (%)","1929 (%)","1938 (%)"],["Élelmiszeripar","42,4","35,7","30,4"],["Textilipar","6,3","16,4","17,7"],["Vas- és fémipar","15,5","11,3","14,2"],["Gépgyártás","13,8","10,2","9,7"],["Villamosenergia-termelés","1,5","4,2","4,4"],["Vegyipar","7,8","7,4","9,7"]],
v:["Az élelmiszeripar","A textilipar","A gépgyártás","A villamosenergia-termelés"],
tamp:"Vond ki a 1929-es értéket az 1913-asból.",
magy:"Az élelmiszeripar részesedése 42,4%-ról 35,7%-ra esett. A trianoni határok miatt a túlméretezett ágazatok (élelmiszeripar, nehézipar) válságba kerültek, a könnyűipar, különösen a textilipar növekedett.",
fun:"A védővámok a könnyűipar, különösen a textilipar növekedését segítették."}),
q("bg06","alap","Lexika","csoport","az ipari ágazatok","Melyik típusú ágazathoz tartozik?",{csoportok:["Modern, világszínvonalú ágazat","Alacsony bért fizető, védővámok mögött bővülő ágazat"],
elemek:[["elektronika",0],["vegyipar",0],["könnyűipar",1],["kisebb szakértelmet kívánó ipar",1]],
tamp:"A védővámok a könnyűipart védték.",
magy:"Gyorsan fejlődtek a legmodernebb ágazatok (elektronika, vegyipar), a védővámok miatt viszont a könnyűipar is bővült.",
fun:"A magyar ipar fejlődése kétarcú volt."}),
q("bg07","alap","Lexika","egy","Weiss Manfréd","Ki volt Weiss Manfréd?",{
v:["Iparvállalkozó, a csepeli nagyipar megteremtője","A népszövetségi kölcsön magyar tárgyalója","A pengő bevezetésének pénzügyminisztere","A Magyar Nemzeti Bank első elnöke"],
tamp:"A kerettanterv személyei között szerepel.",
magy:"Weiss Manfréd a Csepel-szigeti Weiss Manfréd Acél- és Fémművek alapítója, a magyar nagyipar egyik jelentős alakja.",
fun:"A Weiss Manfréd-művek a hadiipar és a gépipar jelentős központja volt."}),
q("bg08","alap","Lexika","egy","a jegybank","Melyik intézmény felelt a pénzkibocsátásért a stabilizáció idején?",{
v:["A Magyar Nemzeti Bank","Az Osztrák–Magyar Bank","A Népszövetség főbiztosi hivatala","A Pénzügyminisztérium"],
tamp:"A jegybank az 1920-as évek közepén jött létre.",
magy:"A Magyar Nemzeti Bank a jegybanki szerepet töltötte be, ezzel megszűnt az állami fedezetlen pénzkibocsátás.",
fun:"A korona helyébe lépő pengőt a Nemzeti Bank bocsátotta ki."}),

q("bg09","plusz","Forrás + ismeret","egy","a kölcsön fedezete","Miért szerepelnek a jegyzőkönyvben ezek a bevételek?",{forrasSzoveg:"a dohányjövedék nyers bevételét, valamint a sójövedék tiszta bevételét",forrasJel:EREDETI("A népszövetségi kölcsönről szóló jegyzőkönyv részlete"),
v:["Biztosítékul szolgáltak a kölcsön visszafizetéséhez","Ezekből fizették a Népszövetség főbiztosának fizetését","Ezekből építették a vagonlakók lakásait","Ezekből fedezték a trianoni jóvátételt"],
tamp:"A hitelező biztos visszafizetést akart.",
magy:"A kölcsön fedezetéül az állami monopóliumok bevételei szolgáltak, így a hitelezők biztosak lehettek a visszafizetésben.",
fun:"A kölcsön visszafizetése a válságban komoly teherré vált."}),
q("bg10","plusz","Gondolkodtató","egy","a vagonlakók","Mire fordítottak a kölcsön és az állami bevételek egy részéből szociálpolitikában?",{
v:["Lakásokba helyezték a vasúti kocsikban nyomorgó, menekült magyarokat", "Az összes munkanélkülit az államnál alkalmazták közmunkán, külön fizetéssel", "A földnélküli parasztoknak földet osztottak a nagybirtokokból", "Ingyenes egyetemi oktatást vezettek be minden diák számára"],
tamp:"A menekültek az első világháború után a határon túlról érkeztek.",
magy:"Az állam lakásokat épített a vagonlakók számára, akik a határon túlról menekültek.",
fun:"A vagonlakók a trianoni menekültek nyomorúságos sorsának jelképei voltak."}),
q("bg11","plusz","Gondolkodtató","egy","a mezőgazdaság","Miért maradt alacsony a mezőgazdaság termelékenysége?",{
v:["A birtokviszonyok és a földnélküliek olcsó munkaereje miatt nem volt ösztönző a korszerűsítés", "Mert a mezőgazdaság teljes egészében állami tulajdonba került, és nem fejlődött", "Mert a pengő bevezetése miatt a gabona ára az egekbe szökött és nem volt kereslet", "Mert az ország területén nem volt termőföld, csak az ipar fejlődött"],
tamp:"A nagybirtok és a törpebirtok szerkezetére gondolj.",
magy:"A nagy földnélküli tömegek olcsó munkaereje és a birtokviszonyok miatt a mezőgazdaság termelékenysége alacsony maradt.",
fun:"A földkérdés a kiegyezés óta az egyik legsúlyosabb társadalmi feszültségforrás volt."}),
q("bg12","plusz","Lexika","egy","a protekcionizmus","Mi a protekcionizmus?",{e:true,
v:["A hazai termelés védelme vámokkal a külföldi versennyel szemben","Az állam teljes kivonulása a gazdaságból, szabad kereskedelemmel","A külföldi tőke védelme a hazai vállalatokkal szemben","A termelők állami támogatása hitelek kamatmentessé tételével"],
tamp:"A „protekció” védelmet jelent.",
magy:"A protekcionizmus a hazai ipar és mezőgazdaság védelme vámokkal. A védővámok bővítették a magyar könnyűipart, de a világválságban súlyosbították a kereskedelem összeomlását.",
fun:"A világválság idején az USA vámemelése tovább mélyítette a válságot."}),

q("bg13","nehez","Gondolkodtató","egy","a kétarcú ipar","Miért nevezi a tankönyv az ipari fejlődést kétarcúnak?",{
v:["Gyorsan fejlődtek a modern ágazatok, a védővámok mögött bővült az alacsony bérű könnyűipar", "Az ipar kétféle tulajdonosi formában működött: állami és magán, egyenlő arányban", "Az ipar Budapesten fejlődött, vidéken pedig teljesen leállt a termelés", "A nehézipar fejlődött, de a könnyűipar teljesen eltűnt az országból"],
tamp:"Két ellentétes irányú folyamat zajlott egyszerre.",
magy:"Gyorsan fejlődtek a világszínvonalon termelő legmodernebb ágazatok, másrészt a védővámok miatt bővült a könnyűipar, amely alacsonyabb szakértelmet és bért igényelt.",
fun:"A magyar ipar a stabilizáció után a dualizmus kori szintet is meghaladta."}),
q("bg14","nehez","Gondolkodtató","egy","a merev társadalom","Miért mondható, hogy a gazdasági modernizáció nem járt együtt a társadalom jelentős átalakulásával?",{
v:["A nagybirtokos és nagytőkés elit zárt maradt, a mobilitás főként az alsó 90 százalékban volt", "Mert a modernizáció csak a mezőgazdaságot érintette, a városok társadalma változatlan maradt", "Mert az iskolák bezártak, és a társadalmi mobilitás megszűnt mindenki számára", "Mert a gazdaság átalakulása teljes mértékben a nemesség kezében zajlott, tőkések nélkül"],
tamp:"Az elit aránya a lakosság egy százalékát sem tette ki.",
magy:"Az elit zárt körébe gyakorlatilag lehetetlen volt bejutni. A középosztály a lakosság szűk tizede volt, a mobilitás az alsó 90 százalékban volt jelentős.",
fun:"A középosztályba a belépést az érettségi jelentette."}),
q("bg15","nehez","Gondolkodtató","sorrend","a gazdaság szakaszai","Állítsd időrendbe!",{
elemek:["A népszövetségi kölcsön megállapodása","A pengő bevezetése","A világválság kitörése","Bethlen lemondása","Gömbös Gyula miniszterelnöksége kezdődik"],
tamp:"A pengő bevezetése és a válság kitörése között két év telt el.",
magy:"1924 – 1927 – 1929 – 1931 – 1932.",
fun:"Gömböst a válság miatt lemondó Bethlen után nem sokkal nevezte ki Horthy."})
]});
})();
