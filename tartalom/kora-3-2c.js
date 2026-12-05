(()=>{
const OSSZ=s=>"Összefoglalás, nem szó szerinti idézet – "+s;
const EREDETI=s=>"Eredeti részlet – "+s;
const q=(id,szint,fajta,tipus,tudas,k,x)=>({id,szint,fajta,tipus,tudas,k,...x,...(x.forrasSzoveg&&fajta.startsWith("Forrás")?{forrasKell:true}:{})});

MODULOK.push({id:"ellenref",tema:"3.2-ellenref",cim:"A katolikus megújulás, az ellenreformáció és a barokk",forras:"10. évf. tankönyv, 22–25. o. és 36–37. o.",kerdesek:[
q("ef01","alap","Lexika","par","a katolikus megújulás fogalmai","Párosítsd a fogalmat a jelentésével!",{
parok:[["tridenti zsinat","a katolikus megújulás meghatározó eseménye 1545–1563 között"],["jezsuiták","a Loyolai Szent Ignác által alapított, hitterjesztő szerzetesrend"],["Index","a pápaság által összeállított tiltott könyvek jegyzéke"],["barokk","a katolikus megújulás lenyűgözni akaró művészeti stílusa"]],
tamp:"A jezsuita rendet a pápa 1540-ben hagyta jóvá.",
magy:"A trienti (tridenti) zsinat adta a katolikus megújulás alapját. A jezsuiták az ellenreformáció élharcosai lettek. Az Index a protestáns tanok terjedését akarta megakadályozni.",
fun:"A barokk építészet első épületének a jezsuiták római temploma (Il Gesù, 1584) tekinthető."}),
q("ef02","alap","Lexika","beir","a tridenti zsinat kezdete","Melyik évben nyitották meg a tridenti zsinatot?",{
valasz:["1545"],minta:"1545",szam:true,
tamp:"A zsinat 1563-ig tartott.",
magy:"A tridenti zsinat 1545-ben kezdődött, és 1563-ig tartott. A katolikus megújulás meghatározó eseménye volt.",
fun:"A zsinat politikai okokból csak jelentős késéssel hívták össze."}),
q("ef03","alap","Lexika","egy","a zsinat döntései","Mit erősített meg a tridenti zsinat?",{
v:["A hét szentséget, a szentek tiszteletét és az egyházi hierarchiát","A búcsúcédulák árusításának szabadságát","A Biblia egyéni értelmezésének jogát minden hívő számára","A papi nőtlenség (cölibátus) eltörlését"],
tamp:"A zsinat megerősítette azt, amit a protestánsok elvetettek.",
magy:"A zsinat megerősítette a hagyományos tanítást: a szent hagyományok jelentőségét, a hét szentséget, a szentek tiszteletét és az egyházi hierarchiát. A búcsúcédulák árusítását viszont eltörölte.",
fun:"A zsinat egyik ülésén protestáns követek is megjelentek, de az egység nem állt helyre."}),
q("ef04","alap","Lexika","csoport","a katolikus válasz","Reformintézkedés vagy a protestantizmus elleni fellépés volt?",{csoportok:["Belső reformintézkedés","Fellépés a protestantizmus ellen"],
elemek:[["a méltósághalmozás tilalma",0],["a papi szemináriumok felállítása",0],["egyházmegyei zsinatok tartása",0],["a tiltott könyvek jegyzéke (Index)",1],["az inkvizíció újraszervezése",1],["a jezsuiták térítő munkája",1]],
tamp:"A reformintézkedések a papság erkölcsét és műveltségét emelték.",
magy:"A reformintézkedések a papság fegyelmét, erkölcsiségét és műveltségét kívánták emelni. A pápaság az Indexszel és az inkvizícióval a protestáns tanok terjedését akarta megakadályozni.",
fun:"Az inkvizíció tudósok ellen is vizsgálatot indított."}),
q("ef05","alap","Forrás + ismeret","egy","a jezsuita rend célja","A jezsuita rend 1540-es szabályzata szerint a tag Isten harcosa akar lenni. Mi volt a rend fő célja?",{forrasSzoveg:"Isten harcosa kíván lenni",forrasJel:EREDETI("a jezsuita rend szabályzatából, 1540"),
v:["A hit terjesztése és a lelkek gondozása, a hívők megerősítése", "A katonai hódítás és a protestáns uralkodók elűzése az európai országokból", "A tudományos kutatás a pápai levéltárakban és az egyetemeken Rómában", "A kereskedelem és a pénzváltás irányítása a nagy itáliai kikötővárosokban"],
tamp:"A szabályzat prédikációkat, lelki gyakorlatokat, gyermekek tanítását és gyóntatást is említ.",
magy:"A szabályzat szerint a rend célja a lelkek keresztény tanok szerinti gondozása, a hit terjesztése prédikációk, tanítás és gyóntatás útján, valamint a hívők megerősítése. Szüzességi fogadalmat is tettek.",
fun:"A jezsuiták fogadalmat tettek arra is, hogy odamennek, ahova az egyházfő küldi őket."}),
q("ef06","alap","Lexika","egy","az ellenreformáció élharcosai","Miért nevezzük a jezsuitákat az ellenreformáció élharcosainak?",{
v:["Hitterjesztésre esküdtek fel, és a protestánssá vált területeket akarták visszaszerezni", "Katonai seregként visszafoglalták a protestánssá vált városokat és tartományokat", "Ők alapították a protestáns egyházakat, majd átadták őket a pápának", "Ők hívták össze a tridenti zsinatot, és ők írták meg a határozatait"],
tamp:"Az ellenreformáció a protestánssá vált területek visszaszerzését jelenti.",
magy:"A jezsuiták fogadalmat tettek, hogy odamennek, ahova a pápa küldi őket. Fő céljuk a hitterjesztés volt Európában és a tengereken túl is, így ők lettek a protestánssá vált területek visszaszerzésének élharcosai.",
fun:"Loyolai Szent Ignác a rend alapítója."}),
q("ef07","alap","Forrás + ismeret","egy","a zsinat és a sola fide","A tridenti zsinat az egyik határozatában a hit és a tettek viszonyáról írt. Melyik protestáns elvet utasította el ezzel?",{forrasSzoveg:"tettek nélkül a hit halott",forrasJel:EREDETI("a tridenti zsinat határozata"),
v:["Az egyedül a hit általi üdvözülést (sola fide)","Az egyedül az Írás elvét (sola Scriptura)","A pápai tekintély elvetését","A hét szentség tanítását"],
tamp:"A zsinat szerint a hit tettek nélkül nem elég.",
magy:"A zsinat szerint a hit önmagában nem egyesít tökéletesen Krisztussal, hozzá kell járulnia a reménynek és a szeretetnek is. Ez az egyedül a hit általi üdvözülés tanával állt szemben.",
fun:"Luther szerint az üdvösséget semmilyen cselekedet vagy érdem nem szerezheti meg."}),
q("ef08","alap","Lexika","sorrend","a katolikus megújulás","Állítsd időrendbe!",{
elemek:["A jezsuita rend pápai jóváhagyása","A tridenti zsinat megnyitása","Az augsburgi vallásbéke","Az Il Gesù-templom (az első barokk építmény)","A harmincéves háború kezdete"],
tamp:"A zsinat 1545-ben kezdődött.",
magy:"1540 – 1545 – 1555 – 1584 – 1618.",
fun:"A jezsuita rendet 1540-ben hagyta jóvá a pápa."}),

q("ef09","plusz","Gondolkodtató","egy","a barokk","Mi volt a barokk stílus célja?",{
v:["A lenyűgözés, az Isten és az egyház hatalmának hangsúlyozása", "A puritán egyszerűség, a díszítés teljes elhagyása a templomokban és kastélyokban", "A reneszánsz arányok szigorú, geometrikus ismétlése a homlokzatokon", "Az emberi értelem és a természettudomány dicsőítése minden művészeti ágban"],
tamp:"A protestáns templomok puritán egyszerűségével áll szemben.",
magy:"A barokk célja a lenyűgözés volt. Jellemzői a monumentalitás, a festőiség, a mozgalmasság, a szabálytalan formák és a teatralitás.",
fun:"A barokk meghatározó szerepet gyakorolt a magyarországi templom- és kastélyépítészetre."}),
q("ef10","plusz","Gondolkodtató","egy","a protestáns templomok","Hogyan viszonyult a reformáció, különösen a kálvini irányzat a templomok díszeihez?",{
v:["Szorgalmazta a templomok megtisztítását, ami a képek és szobrok pusztításával járt","A reformáció a templomok díszeit megőrizte, és új szobrokat is állított","A reformáció elrendelte a templomok barokk átépítését","A reformáció megtiltotta a templomépítést, és az istentiszteletet szabadtéren tartották"],
tamp:"A reformáció elvetette az egyházi fényűzést.",
magy:"A reformáció elvetette az egyházi fényűzést, a kálvini irányzat szorgalmazta a templomok megtisztítását. Ez a korábbi évszázadok képeinek és szobrainak megsemmisítésével járt.",
fun:"A puritán templomokkal szemben a barokk templomok lenyűgözni akartak."}),
q("ef11","plusz","Gondolkodtató","egy","az inkvizíció és a tudomány","Mi volt az egyházi inkvizíció tevékenységének egyik káros következménye?",{
v:["Sokat ártott a katolikus egyház és a tudomány viszonyának","Megszüntette a protestáns egyházak működését Európában","Felgyorsította a természettudományos felfedezéseket","Az inkvizíció tevékenysége kizárólag a hitújítókat érintette"],
tamp:"Az inkvizíció nem csak a hitújítókat vizsgálta.",
magy:"Az egyházi inkvizíció nemcsak a hitújítók, hanem a tudósok ellen is vizsgálatot indított, ami sokat ártott az egyház és a tudomány viszonyának.",
fun:"Az inkvizíciót a katolikus megújulás során szervezték újjá."}),
q("ef12","plusz","Gondolkodtató","tobb","a tridenti reformok","Melyek voltak a tridenti zsinat reformintézkedései?",{
jo:["A papok erkölcsének, fegyelmének és műveltségének emelése","A szertartásrend egységesítése","A búcsúcédulák árusításának eltörlése"],
rossz:["A pápai tekintély eltörlése, a zsinat a pápa fölé helyezése","A hét szentségből ötnek az eltörlése"],
tamp:"A zsinat a hagyományos tanítást megerősítette.",
magy:"A zsinat a papság erkölcsiségét, fegyelmét és műveltségét kívánta emelni, egységesítette a szertartásrendet, eltörölte a búcsúcédulák árusítását. A hét szentséget megerősítette.",
fun:"Az addig sokszínű szertartásrendet egységesítették."}),

q("ef13","nehez","Gondolkodtató","egy","a katolikus megújulás okai","Mi indította el a katolikus megújulást?",{
v:["A reformáció hatására, bár az igény korábban is felmerült az egyház megreformálására", "Mert korábban a pápák nem ismerték az egyház hibáit és visszaéléseit", "Mert a katolikus egyház a reformációig nem rendelkezett zsinati intézménnyel sem", "Mert a megújulást a protestánsok kezdeményezték, és a pápák ezt elfogadták"],
tamp:"A reformáció hatására indult el.",
magy:"Az egyház reformjának igénye a reformáció előtt is felmerült, de a katolikus megújulás Luther fellépésének hatására indult el.",
fun:"A zsinatot elsősorban politikai okokból csak jelentős késéssel hívták össze."}),
q("ef14","nehez","Forrás + ismeret","egy","a zsinat és Luther szentségtana","A tridenti zsinat egyik határozata kiközösítéssel fenyeget annak, aki szerint nem hét szentség van. Melyik lutheri álláspontra reagál?",{forrasSzoveg:"legyen kiközösítve",forrasJel:EREDETI("a tridenti zsinat határozata a szentségekről"),
v:["Arra, hogy Luther a hét szentségből csak hármat, később kettőt fogadott el","Arra, hogy Luther minden szentséget elvetett, és a Bibliát is elutasította","Arra, hogy Luther szerint nyolc szentség létezik","Arra, hogy Luther szerint a pápa csak szentségeket oszthat"],
tamp:"Luther 1520-ban még három, 1530-ban már két szentséget említett.",
magy:"A zsinat határozata szerint egyértelműen hét szentség van, akik ezt tagadják, kiközösítendők. Luther nem fogadta el mind a hetet: 1520-ban hármat, később kettőt tartott meg.",
fun:"A zsinat a hét szentséget név szerint is felsorolta: keresztség, bérmálás, Oltáriszentség, bűnbánat, utolsó kenet, egyházi rend, házasság."}),
q("ef15","nehez","Térkép + ismeret","egy","a vallási megosztottság","A térkép a reformáció elterjedését mutatja Európában a 16. század végén. Melyik következtetés vonható le a térképről?",{kep:"img/reformacio-terkep.jpg",kepAlt:"Európa vallási térképe a 16. század végén római katolikusok, evangélikusok, reformátusok, anglikánok, ortodoxok és muszlimok jelölésével; a Német-római Birodalom határával és a Magyar Királyság területével.",kepFelirat:"A reformáció elterjedése Európában a 16. század végén (10. évf. tankönyv, 22. o.)",
v:["Európa vallásilag megosztottá vált, a határok sokszor országon belül futottak", "Egész Európa egységesen protestánssá vált, katolikus terület nem maradt", "A Német-római Birodalom egységesen katolikus maradt, protestánsok nélkül", "Minden ország egyetlen vallású volt, a vallási és államhatárok egybeestek"],
tamp:"Nézd meg a Német-római Birodalom és a Magyar Királyság területét.",
magy:"A reformáció vallásilag megosztotta Nyugat- és Közép-Európát; az uralkodók az országuk vallását gyakran államvallássá tették, és a vallási ellentétek háborúkhoz vezettek.",
fun:"Az augsburgi vallásbéke (1555) szerint: „Akié a föld, azé a vallás”."}),
]});
})();
