/* 2.3 Magyar középkori kultúra; az egyházszakadás (9. évf. tankönyv, 88., 156–159. o.; 12. évf. 149., 152. o.) */
(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const KITALALT="Gyakorlásra írt élethelyzet (nem történeti forrás)";
const kep=(f,alt,fel)=>({kep:"img/"+f+".jpg",kepAlt:alt,kepFelirat:fel});
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

MODULOK.push({id:"kultura-b",tema:"2.3-kultura",cim:"Írásbeliség és iskolák Magyarországon",forras:"9. évf. tankönyv, 153., 156–159. o.; 12. évf. tankönyv, 152. o.",kerdesek:[
q("mk01","alap","Lexika","egy","A kultúra hordozója","Kik voltak az Árpád-kor írástudói szinte kizárólag?",{
 v:["papok és szerzetesek","városi kereskedők","a nemesség tagjai","vándor énekmondók"],
 tamp:"Ki működtette az iskolákat?",magy:"Az államalapítástól a katolikus egyház lett a kultúra fő hordozója; az írásos emlékek többsége latin nyelvű.",fun:"A klerikus (egyházi személy) szó a magyar „klerikális” szóban is él."}),
q("mk02","alap","Lexika","egy","Az oklevél","Mi volt a középkori oklevél rendeltetése?",{
 v:["valamilyen jog vagy ügy írásos igazolása","egy szent életének és csodáinak bemutatása","a magyarság történetének elbeszélése","a szerzetesek napirendjének szabályozása"],
 tamp:"Gondolj egy birtokadományra!",magy:"Az oklevél meghatározott formai jegyekkel (például pecséttel) rendelkező irat, amelyet jog vagy tény igazolására adtak ki, például végrendelet vagy birtokadomány.",fun:"Az első ismert magyarországi oklevél a pannonhalmi apátság kiváltságlevele, de csak másolatban maradt fenn."}),
q("mk03","alap","Forrás + ismeret","egy","Halotti beszéd","Mi teszi különösen jelentőssé a 12. század végi szöveget, amelyből ez a részlet származik?",{
 forrasSzoveg:"„ysa pur es chomov uogmuc”",forrasJel:EREDETI("12. század végi egyházi szöveg, betűhív átírás. Mai olvasata: íme, por és hamu vagyunk."),
 v:["magyar nyelvű, összefüggő szöveg a latin írásbeliség korából","ez a legrégebbi, magyar szórványokat tartalmazó oklevél","ez az első Magyarországon nyomtatott könyv részlete","ez a hun–magyar rokonságról szóló legrégebbi krónika"],
 tamp:"Milyen nyelven szól a részlet?",magy:"Ez a Halotti beszéd és könyörgés. A kor írásbelisége alapvetően latin volt, ezért a magyar nyelvű, összefüggő szöveg különleges emlék.",fun:"A szöveget temetési szertartáshoz kapcsolódóan jegyezték le."}),
q("mk04","alap","Forrás + ismeret","egy","A tihanyi alapítólevél","Miért tartjuk nyelvemléknek ezt a latin nyelvű oklevelet?",{
 forrasSzoveg:"„FEHERUUARU REA MENEH HODU UTU REA”",forrasJel:EREDETI("a tihanyi bencés apátság alapítólevele, 1055; egy birtok határának leírásából"),
 v:["a latin szövegben magyar szavak, kifejezések is vannak","a teljes oklevelet magyar nyelven fogalmazták meg","ez az első magyar nyelvű verses alkotás","a király saját kezűleg, rovásírással írta"],
 tamp:"Olvasd ki hangosan a részletet!",magy:"Az I. András által alapított tihanyi apátság 1055-ös alapítólevele a legrégebbi, eredetiben fennmaradt magyarországi oklevél; latin szövegében magyar szórványok állnak. A részlet jelentése: a Fehérvárra menő hadi útra.",fun:"A birtokhatárokat azért jelölték magyarul, hogy a helyszínen egyértelműek legyenek."}),
q("mk05","alap","Lexika","egy","Gesta és krónika","Mi különbözteti meg a geszták és krónikák műfaját a legendákétól?",{
 v:["a világi történetírás műfajai","mindig magyar nyelven íródtak","kizárólag szentek csodáiról szólnak","jogi ügyeket igazoló iratok"],
 tamp:"Mi a témájuk?",magy:"A geszták és krónikák elsősorban az uralkodók és a magyarság tetteit mondják el; a legendák a szentek életét.",fun:"A magyar krónikák egy 11–12. századi, azóta elveszett ősgeszta elemeit is felhasználták."}),
q("mk06","alap","Forrás + ismeret","egy","A Képes krónika","Milyen történetírói eljárásról számol be a bevezető?",{
 forrasSzoveg:"„kiírtam onnan, ami igaz, és mindenképpen megcáfoltam, ami hamisság”",forrasJel:EREDETI("a Képes krónika bevezetője (1358). Előtte a szerző azt írja, hogy több régi krónikából szedte össze művét."),
 v:["korábbi műveket gyűjtött össze és válogatott közülük","kizárólag a saját szemével látott eseményeket írta le","egy görög nyelvű művet fordított le szóról szóra","a királyi oklevelek szövegét másolta le változtatás nélkül"],
 tamp:"Honnan „írta ki”, ami igaz?",magy:"A szerző (feltehetően Kálti Márk) korábbi krónikákat gyűrt egybe, és ítélt arról, mi igaz bennük. Hogy mit tartott igaznak, az a saját korának szemléletét is tükrözi.",fun:"A díszes kódexben 147 miniatúra és díszes kezdőbetű van; ma az Országos Széchényi Könyvtár őrzi."}),
q("mk07","alap","Lexika","egy","Iskolák az Árpád-korban","Hol tanulhatott egy magyar diák egyetemi szinten az Árpád-korban?",{
 v:["külföldön, például Bolognában vagy Párizsban","itthon, a veszprémi egyetem frissen alapított teológiai karán","itthon, a pannonhalmi bencés egyetem híres jogi karán","itthon, Nagy Lajos király Pécsett alapított egyetemén"],
 tamp:"Volt-e ekkor hazai egyetem?",magy:"Az Árpád-korban nem volt magyarországi egyetem. A legjelentősebb hazai intézmény a veszprémi káptalani iskola volt; az egyetemre külföldre mentek. A pécsi egyetem (1367) már későbbi.",fun:"Az első magyar iskolának a 996-ban alapított pannonhalmi kolostor iskolája tekinthető."}),
q("mk08","alap","Lexika","sorrend","Egyetemalapítások","Rakd időrendbe az alapításokat!",{
 elemek:["Pécs – I. (Nagy) Lajos","Óbuda – Luxemburgi Zsigmond","Pozsony – Mátyás"],
 e:true,tamp:"Az uralkodók sorrendje segít.",magy:"1367 Pécs, 1395 Óbuda, 1467 Pozsony. Egyik sem bizonyult tartósnak.",fun:"A magyar diákok a középiskolai szintet itthon, a káptalani iskolákban végezhették el, egyetemre inkább külföldre jártak."}),
q("mk09","plusz","Lexika","egy","A legenda műfaja","Mit kell figyelembe vennie annak, aki egy legendát történeti forrásként használ?",{
 e:true,v:["elsősorban erkölcsi példát akart adni","minden adata hivatalos oklevélen alapul","mindig a szent saját kezű naplója","kizárólag szórakoztató meseként készült"],
 tamp:"Mi volt a szerző célja?",magy:"A legenda a szentek életéről és csodáiról szól; fontos forrás, de elsősorban erkölcsi útmutatást akart adni, ezért kritikusan kell olvasni.",fun:"A latin legenda szó jelentése: olvasandó."}),
q("mk10","plusz","Lexika","par","Történetírók és műveik","Párosítsd a szerzőt a jellemzővel!",{
 e:true,parok:[["Anonymus","Gesta Hungarorum a 13. század elején: vérszerződés, hét vezér"],["Kézai Simon","1280-as évek: hun–magyar rokonság"],["Thuróczy János","1488-as krónikájához sok oklevelet is felhasznált"],["Antonio Bonfini","humanista szemléletű munka Mátyás udvarában"]],
 tamp:"A névtelen jegyző a legkorábbi.",magy:"Anonymus a saját korának viszonyait vetítette vissza a honfoglalás korára, ezért erre figyelni kell, amikor forrásként használjuk.",fun:"Anonymus szobra a budapesti Városligetben csuklya mögé rejti az arcát."}),
q("mk11","plusz","Forrás + ismeret","egy","Szent Imre legendája: műveltség","Mit árul el a legenda részlete arról, mivel kezdődött egy előkelő ifjú tanítása?",{
 forrasSzoveg:"„a grammatika egész tudománya itatta át”",forrasJel:EREDETI("Szent Imre legendája, 1100 körül. Az előzmény szerint a herceget gyermekkorában gondosan nevelték, és először erre tanították."),
 v:["a latin nyelvtannal, a hét szabad művészet első tárgyával","a csillagászattal, a quadrivium betetőző tárgyával","a teológiával, a műveltség akkori csúcsával","a jogtudománnyal, a királyi hivatal alapjával"],
 tamp:"Melyik tárgy áll a trivium elején?",magy:"A grammatika (latin nyelvtan) a trivium első tárgya: erre épült minden további tanulmány.",fun:"A legenda szerint Szent István erkölcstanító könyvet is készíttetett fia számára: ezek az Intelmek."}),
q("mk12","plusz","Forrás + ismeret","egy","Szent Gellért legendája: iskola","Milyen intézmény születését írja le a részlet?",{
 forrasSzoveg:"Harminc frissen megkeresztelt férfi kéri a püspököt, hogy vegye maga mellé fiaikat, tanítsa őket írni-olvasni, és tegye őket klerikussá. A püspök Valter mesterre bízza őket, házat ad nekik, ahol nyelvtant és zenét tanulnak.",forrasJel:OSSZ("Szent Gellért Nagy legendája, 14. század"),
 v:["a püspöki központban működő egyházi iskoláét","a tanárok és diákok önkormányzó egyeteméét","egy lovagi apródképző udvari intézményét","egy céh inasokat oktató mesterműhelyét"],
 tamp:"Ki szervezi, és mivé akarják tenni a fiúkat?",magy:"Gellért csanádi püspökként papi utánpótlást képző iskolát hozott létre. Az egyházszervezéssel párhuzamosan kolostori és székesegyházi iskolák jöttek létre.",fun:"Az ilyen iskoláknak köszönhetően a külföldi papokat fokozatosan hazai születésűek válthatták fel."}),
q("mk13","nehez","Forrás + ismeret","egy","A legenda keletkezése és célja","A legenda azt állítja, hogy a trónörökös a lelki fogadalmát az utódnemzés elé helyezte. Melyik a legmegalapozottabb forráskritikai megjegyzés?",{
 forrasSzoveg:"Imrének királyi családból származó feleséget szántak, hogy utódok szülessenek, ő azonban a szüzesség fogadalmát többre tartotta ennél.",forrasJel:OSSZ("Szent Imre legendája, 1100 körül, évtizedekkel a herceg halála után"),
 e:true,v:["a szöveg a kor szenteszményéhez igazodó példát is rajzol, ezért az állítás nem biztos","mivel a szöveg latinul íródott, minden állítása hivatalos oklevél erejével bizonyított tény","a szerző a herceg kortársaként, saját naplója alapján rögzítette, ezért nem vitatható","a legenda világi történetírás, ezért a csodákat és az erényeket szándékosan kerüli"],
 tamp:"Mikor írták, és milyen céllal?",magy:"A legenda jóval Imre halála (1031) után készült, és erkölcsi példát akart állítani. Ezért az ilyen állítást nem lehet önmagában tényként kezelni.",fun:"Imrét és apját is 1083-ban, I. László idején avatták szentté."}),
q("mk14","nehez","Gondolkodtató","egy","Az oklevélkiadás növekedése","Az évente kiadott, ma ismert oklevelek száma a 13. században ugrásszerűen megnőtt az előző évszázadokhoz képest. Melyik magyarázat illik ehhez legjobban?",{
 v:["a III. Béla alatt kiépülő kancellária és a hiteleshelyek terjedése","a könyvnyomtatás meghonosodása a királyi udvar műhelyeiben","a pécsi egyetemen végzett jogászok tömeges hazatérése","a latin helyett bevezetett magyar nyelvű hivatali írásbeliség"],
 tamp:"Figyelj az időrendre: mi nem létezhetett még a 13. században?",magy:"III. Béla királyi kancelláriájától kezdve nőtt gyorsan az oklevelek száma; őrzésükben és kiadásukban a káptalanok és egyes kolostorok hiteleshelyei is nagy szerepet kaptak. A nyomtatás és a pécsi egyetem későbbi.",fun:"A hiteleshely a középkorban a mai közjegyzőhöz hasonló feladatot is ellátott."}),
q("mk15","nehez","Gondolkodtató","egy","A humanizmus Magyarországon","Miért mondhatjuk, hogy a 15. századi magyarországi reneszánsz-humanista műveltség szűk körű maradt?",{
 v:["néhány kivételtől eltekintve a királyi udvaron kívül nem vált általánossá","a király törvényben tiltotta meg, hogy a nemesek Itáliában tanuljanak","a humanisták kizárólag a népnyelvet használták, amit az udvar nem értett","Magyarországon ebben a században még egyetlen könyvet sem lehetett olvasni"],
 tamp:"Hol volt a központja, és ki fizette?",magy:"A nagy költségű reneszánsz udvar főként Mátyás uralkodói céljait szolgálta. Előzménye volt Vitéz János váradi könyvtára és körének itáliai tanulmányútjai.",fun:"A Corvina könyvtár nagyjából kétezer kötetes lehetett; az első hazai nyomda Hess András budai műhelye volt."})
]});

MODULOK.push({id:"szakadas",tema:"2.3-szakadas",cim:"1054: az egyházszakadás",forras:"9. évf. tankönyv, 88. o.; 12. évf. tankönyv, 149. o.",kerdesek:[
q("sk01","alap","Lexika","beir","Az egyházszakadás éve","Melyik évben közösítette ki kölcsönösen egymást a római és a konstantinápolyi egyházi fél?",{
 valasz:["1054"],szam:true,minta:"1054",
 tamp:"A 11. század közepe.",magy:"1054-ben a kereszténység a Róma vezette katolikus és a Konstantinápoly elsőségét elismerő ortodox (görögkeleti) egyházra szakadt.",fun:"A kölcsönös kiközösítést a két egyház vezetői 1965-ben ünnepélyesen visszavonták."}),
q("sk02","alap","Lexika","egy","A pápai primátus","Melyik volt a keleti és a nyugati kereszténység legfontosabb ellentéte?",{
 v:["a pápa elsőségének kérdése","a Szentírás elfogadásának kérdése","a szentek tiszteletének eltörlése","a szentségek teljes elvetése"],
 tamp:"Ki irányíthatja az összes keresztényt?",magy:"A pápa Szent Péter utódaként minden keresztény vezetésére igényt tartott; keleten csak tekintélybeli elsőbbségét fogadták el, kormányzati hatalmát nem.",fun:"A latin primatus szó elsőséget jelent."}),
q("sk03","alap","Lexika","csoport","Katolikus és ortodox jellemzők","Válogasd szét a jellemzőket az egyházszakadás korára vonatkozóan!",{
 csoportok:["katolikus","ortodox"],
 elemek:[["latin az egyházi nyelv",0],["egyetlen, központosított egyház",0],["kovászos kenyér az áldozásban",1],["önálló „nemzeti” egyházak",1]],
 tamp:"Gondolj Róma központi szerepére!",magy:"A katolikus egyház központosított, latin nyelvű és kovásztalan ostyát használ; az ortodox egyházban görög (majd más nyelvek is), kovászos kenyér és önálló egyházak jellemzőek.",fun:"Az ortodox szó jelentése: igazhitű."}),
q("sk04","alap","Lexika","tobb","Ami közös maradt","Mi volt közös a két egyházban? Több jó válasz is van!",{
 jo:["hit az egy Istenben, aki három személy","Mária és a szentek tisztelete","ugyanazoknak a szentségeknek az elfogadása"],
 rossz:["a pápa egyházkormányzati hatalmának elfogadása","a kötelező nőtlenség minden pap számára"],
 tamp:"A hit alapjai nagyrészt egyeztek. Három jó válasz van.",magy:"A hitvallás alapja, a szentek tisztelete és a szentségek közösek. A különbségek a pápa hatalmában, a Szentlélek származásának tanában és a szertartásokban mutatkoztak.",fun:"A két egyházat ma testvéregyházaknak is nevezik."}),
q("sk05","alap","Lexika","egy","A cölibátus a két egyházban","Miben különbözött a nőtlenség előírása?",{
 v:["keleten a papokra nem, a püspökökre és szerzetesekre vonatkozott","keleten még a szerzeteseknek is kötelező volt megházasodniuk","nyugaton csak a pápára vonatkozott, a többi papra nem","keleten minden hívőnek kötelező volt, nyugaton senkinek"],
 tamp:"Nyugaton a papokra is kiterjedt.",magy:"A katolikus egyházban a szerzetesek, püspökök és papok, az ortodoxban a szerzetesek és püspökök kötelesek nőtlenségben élni.",fun:"Nyugaton a papi nőtlenség betartatása a gregorián reform egyik fő célja volt."}),
q("sk06","alap","Lexika","par","Az ellentétek forrásai","Párosítsd a vitás területet a magyarázattal!",{
 parok:[["nyelv","keleten görög, nyugaton latin"],["világi hatalom","keleten a császár erős befolyása maradt"],["területek","például Dél-Itália és a Balkán feletti irányítás"],["hittan","vita a Szentlélek származásáról"]],
 tamp:"Négy különböző típusú ok.",magy:"Teológiai, szertartásbeli, politikai és területi viták is feszítették a viszonyt a 9. századtól különösen.",fun:"A vitatott területek közé a Kárpát-medence is tartozott."}),
q("sk07","alap","Térkép + ismeret","egy","A két kereszténység térben","A térkép és tanulmányaid alapján melyik város volt a keleti kereszténység legtekintélyesebb központja?",{
 ...kep("egyhaz-terkep","Térkép Európa vallásairól: külön árnyalat jelöli a nyugati és a keleti kereszténység területét, aláhúzással kiemelve két fontos várost, az egyik mellett az 1054-es évszámmal.","Vallások a 8. és a 11. századi Európában (9. évf. tankönyv, 92. o.)"),
 v:["Konstantinápoly","Esztergom","Córdoba","Canterbury"],
 tamp:"Keresd az 1054 évszámot!",magy:"A konstantinápolyi egyetemes pátriárka a keleti egyházak közül tekintélyével emelkedett ki.",fun:"A térképen a város régi neve, Bizánc is szerepel."}),
q("sk08","alap","Forrás + ismeret","egy","A kereszténység megosztottsága","II. János Pál pápa 2001-ben egy ortodox egyházfőnél tett látogatásán a keresztesek 1204-es konstantinápolyi fosztogatására emlékezett. Mit mutat a részlet a két egyház viszonyáról?",{
 forrasSzoveg:"Tragikus, hogy a fosztogatók azok voltak, akik azért indultak el",forrasJel:EREDETI("II. János Pál pápa beszéde az ortodox érseknél, 2001. május 4."),
 v:["A katolikus egyház később is felelősséget érzett a keleti egyházzal szemben", "A pápa a szakadásért kizárólag a keleti egyházat tette felelőssé, és semmit sem sajnált", "A keresztesek valójában a keleti keresztények kérésére foglalták el a várost", "A szakadás után a két egyház között soha többé nem alakult ki semmilyen párbeszéd"],
 tamp:"A pápa a latin keresztényekről mondja, hogy hittestvéreikkel fordultak szembe.",magy:"A keresztes hadjáratok során a keresztesek 1204-ben kifosztották Konstantinápolyt. A katolikus egyház a 2001-es beszédben sajnálkozását fejezte ki a keleti egyház felé.",fun:"A 2001-es látogatás óta a két egyház vezetői többször is találkoztak."}),
q("sk09","plusz","Lexika","beir","A pátriárka","Hogyan nevezik az önálló keleti egyházak legfőbb vezetőjét?",{
 e:true,valasz:["pátriárka","patriarka","pátriárcha"],minta:"pátriárka",
 tamp:"Konstantinápolyban is ilyen címet viseltek.",magy:"A keleti keresztény országok önálló patriarkátussal rendelkeztek; élükön a pátriárka állt. A konstantinápolyi egyetemes pátriárka csak tekintélyben emelkedett ki közülük.",fun:"A szó görög eredetű, jelentése: ősatya, családfő."}),
q("sk10","plusz","Gondolkodtató","egy","A konstantinápolyi pátriárka és a pápa","Melyik állítás írja le helyesen a pápa és a konstantinápolyi pátriárka helyzetének különbségét?",{
 e:true,v:["a pápa irányította a nyugati egyházat, a pátriárka a többi keleti egyházat nem","a pátriárka irányította az összes keleti egyházat, a pápa csak tiszteletbeli vezető volt","mindketten egy-egy teljesen központosított, a világ minden keresztényét vezető egyház élén álltak","a pápa a bizánci császár alattvalója volt, a pátriárka pedig saját államot irányított"],
 tamp:"Melyik egyház volt központosított?",magy:"A katolikus egyház központosított volt, a pápa vezette. A konstantinápolyi pátriárka tiszteletbeli elsőséggel bírt, a nemzeti egyházakat (például a bolgárt, oroszt) nem irányíthatta.",fun:"A pápa egyben világi uralkodó is volt az Egyházi Államban."}),
q("sk11","plusz","Lexika","csoport","Hittani vagy szertartásbeli?","Válogasd szét a különbségeket!",{
 csoportok:["hittani (teológiai)","szertartásbeli vagy fegyelmi"],
 elemek:[["a Szentlélek az Atyától és a Fiútól, vagy csak az Atyától származik",0],["kovásztalan ostya vagy kovászos kenyér",1],["latin vagy görög liturgikus nyelv",1],["a papokra is vonatkozik-e a nőtlenség",1]],
 tamp:"Csak egy elem szól magáról a hittételről.",magy:"A tankönyv szerint a két egyház eltérései főleg szertartásbeliek; a hitvallásban a Szentlélek származása a fontos különbség.",fun:"A latin filioque szó („és a Fiútól”) a vita jelképe lett."}),
q("sk12","plusz","Forrás + ismeret","egy","Római elsőség és a keleti álláspont","Miért volt elfogadhatatlan keleten a pápai irat e felfogása?",{
 forrasSzoveg:"Az irat szerint egyedül a római pápát lehet jogosan egyetemesnek nevezni, és nem tekinthető katolikusnak, aki a római egyházzal nincs egységben.",forrasJel:OSSZ("Dictatus Papae, VII. Gergely irata, 1075 – két pontja"),
 v:["keleten a pápának csak tiszteletbeli elsőséget ismertek el","keleten nem ismerték el, hogy Rómában egyáltalán püspök működik","keleten a hívek a szentek tiszteletét is elutasították","keleten a császár maga viselte az egyetemes pápa címet"],
 tamp:"Mit fogadtak el a pápa elsőségéből keleten?",magy:"Keleten a pápa elsőségét tekintélyinek tartották, de egyházkormányzati hatalmát nem fogadták el. A Dictatus Papae a szakadás után két évtizeddel, még élesebben fogalmazta meg a római igényt.",fun:"Az irat 1075-ös: a szakadás tehát ekkor már megtörtént."}),
q("sk13","nehez","Gondolkodtató","egy","A szakadás folyamata","Melyik értékelés a legpontosabb 1054 jelentőségéről?",{
 v:["évszázadok óta mélyülő ellentétek nyílt töréssé váltak","egyetlen vita váratlanul szakította szét az addig mindenben egységes egyházat","a két fél ekkor kezdett először eltérő nyelvet és szertartást használni","a szakadást a keresztes hadjáratok után kitört területi háború okozta"],
 tamp:"Mikortól voltak különbségek?",magy:"A különbségek már a 4. század végétől gyűltek, a 9. századtól kiéleződtek, 1054-ben pedig a kölcsönös kiközösítéssel törés következett. A keresztes hadjáratok későbbiek.",fun:"Az 1204-es konstantinápolyi fosztogatás után a megbékélés még nehezebb lett."}),
q("sk14","nehez","Gondolkodtató","egy","Nagy Károly császársága és a feszültség","Miért növelhette Róma és Konstantinápoly feszültségét Nyugaton a császárság feltámasztása Nagy Károly idején?",{
 v:["Bizánc a római császárság egyedüli örökösének tekintette magát","Nagy Károly a görög nyelvet tette a nyugati egyház hivatalos nyelvévé","a frank uralkodó a konstantinápolyi pátriárkát nevezte ki pápának","az új nyugati császár azonnal felszámolta az Egyházi Államot"],
 tamp:"Hány „római császár” lehet egyszerre?",magy:"800-ban a pápa koronázta császárrá Nagy Károlyt, holott Konstantinápolyban is római császár uralkodott. Ez a pápaság és a Bizánci Birodalom viszonyát is megterhelte.",fun:"A koronázás karácsony napján történt Rómában."}),
q("sk15","nehez","Gondolkodtató","egy","Térítés és a Kárpát-medence","A Kárpát-medence a két egyházi központ vetélkedésének egyik területe volt. Melyik tény mutatja, hogy a magyar állam végül Róma felé fordult?",{
 v:["a magyar egyházszervezet a latin kereszténység része lett","a magyar egyház élére a konstantinápolyi pátriárka került","a magyar liturgia nyelve évszázadokra a görög lett","a magyar papokra nem vonatkozott a római egyház rendje"],
 tamp:"Melyik kultúrkörhöz csatlakozott az országunk az államalapításkor?",magy:"Az államalapítással Magyarország a nyugati keresztény kultúrkörhöz csatlakozott, nyugati mintájú egyházszervezettel és latin írásbeliséggel. Ugyanakkor az országban keleti keresztények is éltek.",fun:"Géza és István korában a görög rítusú térítés is jelen volt."})
]});
})();
