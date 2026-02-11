
const points = [
    {
        text: "Państwo Wielkomorawskie było pierwszym silnym organizmem państwowym Słowian zachodnich. Pod koniec IX wieku zaczęło tracić stabilność na skutek walk wewnętrznych o władzę oraz najazdów Madziarów. Upadek tego państwa doprowadził do rozpadu dotychczasowej organizacji politycznej w Europie Środkowej i stworzył warunki do powstania nowych państw, w tym Czech."
    },
    {
        text: "Po rozpadzie Wielkich Moraw ziemie czeskie były politycznie podzielone. W Kotlinie Czeskiej ukształtowały się dwa główne ośrodki władzy: Praga, kontrolowana przez dynastię Przemyślidów – ambitnych możnowładców, którzy starali się podporządkować sobie pozostałe plemiona i miasta w Kotlinie. Libice, rządzone przez ród Sławnikowiców – silny ród lokalny, którego władza opierała się na tradycji, posiadaniu grodów i wpływach religijnych"
    },
    {
        text: "Praga, dzięki położeniu nad Wełtawą i ważnym szlakom handlowym, szybko stała się centrum politycznym. Dynastia Przemyślidów umiejętnie wykorzystywała handel, sojusze i siłę militarną, aby stopniowo podporządkowywać sobie okoliczne plemiona. Ich władza była centralna, w przeciwieństwie do lokalnych rodów, które opierały się na tradycji i samodzielnych grodach.Dzięki Przemyślidom powstała podstawa państwa czeskiego."
    },
    {
        text: "Libice były silnym grodem, kontrolowanym przez ród Sławnikowiców. Ród ten posiadał własne zaplecze polityczne i religijne, jednak nie był w stanie dorównać Przemyślidom pod względem militarnym i organizacyjnym, co doprowadziło do ich marginalizacji. Marginalizacja - to proces, w którym jednostki lub grupy społeczne są odsuwane na margines życia społecznego, gospodarczego lub politycznego, co sprawia, że mają ograniczony dostęp do zasobów, władzy, edukacji czy wpływu na decyzje społeczne."
    },
    {
        text:"Na początku X wieku Przemyślidzi rozpoczęli proces jednoczenia plemion czeskich, co doprowadziło do powstania pierwszego skonsolidowanego państwa. Proces ten przebiegał stopniowo, opierając się zarówno na bezwzględnych podbojach militarnych, jak i na umiejętnym podporządkowywaniu politycznym lokalnych liderów. Dzięki stworzeniu jednolitej struktury władzy i centralizacji administracji, Przemyślidzi zyskali narzędzia do sprawnego zarządzania krajem oraz skutecznej obrony terytorium. Zjednoczenie pozwoliło na stabilizację granic i dynamiczny rozwój handlu, co stało się fundamentem pod przyszłą politykę zagraniczną wobec Niemiec oraz ekspansję w stronę Moraw."
    },
    {
        text:"Choć współczesne Czechy należą do najmniej religijnych państw Europy, w przeszłości chrześcijaństwo odgrywało tam kluczową rolę. Przyjęcie nowej wiary, propagowanej przez dynastię Przemyślidów dzięki kontaktom z Kościołem niemieckim, stało się fundamentem budowy państwa. Chrześcijaństwo wzmacniało pozycję władcy, legitymizowało jego rządy oraz umożliwiło integrację Czech z kręgiem kultury zachodnioeuropejskiej, stając się motorem rozwoju administracji i piśmiennictwa."
    },
    {
        text:" Bezpośrednie sąsiedztwo z rosnącym w siłę Królestwem Niemieckim wymuszało na czeskich władcach nieustanne balansowanie między suwerennością a polityczną podległością. Wyrazem tej trudnej sytuacji był rok 929, kiedy książę Wacław I został zmuszony do płacenia trybutu Henrykowi I. Choć decyzja ta zapewniała krajowi pokój zewnętrzny, wywołała głęboki opór części możnowładców, prowadząc do krwawych napięć wewnętrznych i ostatecznie do tragicznej śmierci księcia."
    },
    {
        text:"Wacław I, panujący w latach 921 – 935, był władcą stawiającym na pokojowe współistnienie z Niemcami. Choć został zmuszony do płacenia trybutu Henrykowi I, wykorzystał ten czas na wewnętrzne umacnianie Czech, wspieranie Kościoła i jednoczenie plemion pod wspólną wiarą. Jego rządy cechowały się dążeniem do stabilizacji i rozwoju kultury chrześcijańskiej, co po jego męczeńskiej śmierci zapewniło mu status świętego oraz wiecznego patrona narodu czeskiego."
    },
    {
        text:" Decyzja o płaceniu trybutu Niemcom była postrzegana przez część elit jako oznaka słabości, co doprowadziło do zawiązania opozycji i męczeńskiej śmierci Wacława I. To tragiczne wydarzenie wyniosło do władzy Bolesława I, który początkowo dążył do pełnej niezależności. Jednak po latach walk musiał on powrócić do polityki balansowania między suwerennością a uznaniem potęgi zachodniego sąsiada. Systematyczne opłacanie trybutu stało się trwałym symbolem politycznej zależności Czech, kształtując relacje z Niemcami na kolejne dziesięciolecia."
    },
    {
        text:"Przejęcie władzy przez Bolesława I po śmierci Wacława oznaczało radykalny zwrot w polityce państwa. Nowy władca postawił na budowę potęgi militarnej i uniezależnienie się od wpływów niemieckich, co zamanifestował wieloletnim oporem wobec cesarstwa. Skupienie się na ekspansji terytorialnej pozwoliło mu przyłączyć Morawy oraz Śląsk, a wewnętrzna stabilizacja struktur państwowych stworzyła fundament pod czeską dominację w Europie Środkowej."
    },
    {
        text:" Panowanie Bolesława I to okres bezprecedensowej ekspansji, która uczyniła z Czech regionalne mocarstwo. Włączając w granice państwa Morawy, zachodnią Słowację oraz znaczne połacie Śląska i Małopolski z Krakowem, władca zapewnił krajowi dostęp do cennych zasobów i kluczowych węzłów handlowych. Choć zasięg jego wpływów na dalekim wschodzie, sięgający dorzecza Sanu i Bugu, jest przedmiotem debat, nie ulega wątpliwości, że za jego rządów Czechy stały się najważniejszym graczem politycznym w Europie Środkowej, budując fundament pod trwały wzrost znaczenia dynastii Przemyślidów."
    },
    {
        text:"Uznanie zwierzchnictwa Ottona I przez Bolesława I w 950 roku było wysoce pragmatycznym posunięciem, które uchroniło Czechy przed niszczycielskim konfliktem z potężnym sąsiadem. Choć formalnie państwo stało się częścią strefy wpływów niemieckich, Bolesław zdołał zachować pełną suwerenność w sprawach wewnętrznych. Taki układ zapewnił Czechom niezbędną stabilność oraz bezpieczeństwo, pozwalając na swobodną budowę potęgi militarnej i gospodarczej w Europie Środkowej."
    },
    {
        text:"W X wieku, pod rządami dynastii Przemyślidów, Czechy wyrosły na regionalną potęgę o dużym znaczeniu politycznym. Dzięki ekspansji terytorialnej państwo przejęło kontrolę nad strategicznymi szlakami handlowymi łączącymi Wschód z Zachodem Europy. Fundamentem tej potęgi stała się stabilna administracja grodowa, nowoczesna organizacja militarna oraz bliskie relacje z Kościołem, co pozwoliło Czechom trwale wpisać się w krąg cywilizacji łacińskiej i stać się kluczowym partnerem Cesarstwa."
    },
    {
        text:"Współczesna Republika Czeska, powstała 1 stycznia 1993 roku po pokojowym rozpadzie Czechosłowacji, jest dziś stabilnym państwem demokratycznym i ważnym członkiem NATO oraz Unii Europejskiej. Jej silna gospodarka rynkowa oraz centralne położenie umacniają pozycję kraju w Europie Środkowej. Praga, którą dynastia Przemyślidów wybrała na swoją siedzibę ponad tysiąc lat temu ze względu na strategiczne szlaki handlowe, do dziś pozostaje kluczową europejską metropolią oraz tętniącym życiem centrum politycznym, kulturalnym i turystycznym."
    },
    {
        text:" Jako aktywny członek NATO, Czechy biorą udział w licznych misjach stabilizacyjnych, w tym wieloletnich operacjach w Afganistanie (ISAF), realnie wpływając na bezpieczeństwo międzynarodowe. Przynależność do Sojuszu zapewnia krajowi nie tylko gwarancje ochrony, ale i głos w kluczowych decyzjach strategicznych Europy. Obecnie Czechy intensywnie modernizują swoje siły zbrojne według standardów NATO, regularnie uczestniczą w wielonarodowych ćwiczeniach i są filarem współpracy wojskowej w regionie Europy Środkowej."
    },
    {
        text:"Czechy i Polska ściśle współpracują w ramach Grupy Wyszehradzkiej (V4), Unii Europejskiej oraz NATO, realizując strategiczne projekty w obszarze transportu, energetyki i bezpieczeństwa. Oba państwa aktywnie uczestniczą w sojuszniczych ćwiczeniach wojskowych oraz misjach międzynarodowych, co realnie wzmacnia stabilność Europy Środkowej. Dynamicznie rozwijana wymiana handlowa, kulturalna i edukacyjna buduje trwałe więzi między narodami, czyniąc z obu krajów kluczowych partnerów w regionie."
    },
    {
        text:"Po upadku Wielkich Moraw rozproszone plemiona czeskie zostały zjednoczone przez dynastię Przemyślidów, która stworzyła fundamenty trwałej państwowości. Kluczową rolę odegrał św. Wacław, zapewniając krajowi chrześcijańską legitymizację i stabilność, oraz Bolesław I, który poprzez ekspansję terytorialną uczynił z Czech regionalną potęgę. Dziś Republika Czeska to nowoczesne, demokratyczne państwo, które jako członek UE i NATO aktywnie współkształtuje bezpieczeństwo Europy. Dzięki bliskiej współpracy z Polską w ramach Grupy Wyszehradzkiej, Czechy pozostają kluczowym filarem stabilności w Europie Środkowej. Dziękuję za uwagę!"
    }
];

const box = document.getElementById("infoBox");
const title = document.getElementById("infoTitle");
const text = document.getElementById("infoText");

function showPoint(index) {
    title.textContent = points[index].title;
    text.textContent = points[index].text;

    box.classList.remove("show");
    void box.offsetWidth; 
    box.classList.add("show");
}
