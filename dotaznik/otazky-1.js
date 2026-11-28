/*
 * Seiwill – dotazník k zadání webu, kolo 1.
 * Jen data: engine.js z nich vykreslí průvodce. Pro další kolo stačí nový soubor
 * se stejnou strukturou a jiným `id`.
 *
 * Typy otázek:
 *   jedna  – jedna volba (moznosti)             → "id"
 *   vice   – více voleb (moznosti, max, vlastni) → ["id", "vlastní text", …]
 *   libi   – líbí / jedno / nelíbí (polozky)     → { idPolozky: "ano" | "jedno" | "ne" }
 *   barvy  – výběr barev                         → ["#rrggbb", …]
 *   text   – krátký text, dlouhy – delší text    → "…"
 * `kdyz(a)` – otázka se zobrazí jen když vrátí true (a = dosavadní odpovědi).
 * `kratce`  – popisek otázky ve shrnutí a v exportu.
 * `nevim: false` vypne volbu „Nevím / nechám na vás“.
 */
window.DOTAZNIK = {
  id: 'seiwill-kolo-1',
  verze: 1,
  nazev: 'Seiwill – podklady pro web',
  soubor: 'seiwill-web-odpovedi.txt',

  uvod: {
    nadpis: 'Web pro Seiwill: jak má vypadat a co má umět',
    text: 'Než začneme cokoli kreslit, potřebujeme vědět, co od webu čekáš. Většinu otázek jen odklikáš.',
    body: [
      'Zabere to asi 10 minut a jde to i na mobilu.',
      'Nic není povinné. Kde si nejsi jistý, zvol „Nevím / nechám na vás“ – i to je pro nás užitečná odpověď.',
      'Odpovědi se průběžně ukládají v tomhle zařízení, takže můžeš přestat a vrátit se později.',
      'Samo se nikam nic neodesílá. Na konci odpovědi pošleš jedním tlačítkem přes WhatsApp, Messenger nebo e-mail.'
    ]
  },

  zaver: {
    nadpis: 'Hotovo, zbývá odpovědi poslat',
    text: 'Zkontroluj si shrnutí a pošli ho zpátky. Cokoli můžeš ještě upravit.',
    pripominka: 'K odpovědím prosím přilož logo – ve všech podobách, které máš.'
  },

  obrazovky: [
    {
      id: 'firma',
      nazev: 'Firma a záběr webu',
      popis: 'Co má web nabízet teď a s čím má počítat do budoucna.',
      otazky: [
        {
          id: 'sluzby', typ: 'vice', kratce: 'Služby na webu od začátku',
          text: 'Které služby má web nabízet hned od začátku?',
          napoveda: 'Zaškrtni všechno, co platí. Co chybí, připiš dole.',
          vlastni: 'Jiná služba…',
          moznosti: [
            { id: 'udrzba', text: 'Pravidelná údržba domů', popis: 'SVJ, bytové a činžovní domy' },
            { id: 'opravy', text: 'Drobné opravy', popis: 'hodinový manžel' },
            { id: 'uklid', text: 'Úklid společných prostor' },
            { id: 'zelen', text: 'Údržba zeleně a okolí domu' },
            { id: 'zima', text: 'Zimní údržba', popis: 'sníh, posyp' },
            { id: 'malovani', text: 'Malování a nátěry' },
            { id: 'instalace', text: 'Drobné elektro a instalatérské práce' },
            { id: 'dvere', text: 'Dveře, okna, zámky', popis: 'seřízení a opravy' },
            { id: 'havarie', text: 'Havarijní výjezdy' },
            { id: 'vyklizeni', text: 'Vyklízení a odvoz' },
            { id: 'revize', text: 'Zajištění revizí a kontrol' },
            { id: 'rekonstrukce', text: 'Menší rekonstrukce', popis: 'byty, společné prostory' }
          ]
        },
        {
          id: 'dalsi_cinnosti', typ: 'jedna', kratce: 'Další činnosti firmy',
          text: 'Firma má mít časem i další činnosti (pilates, polygrafie…). Co s nimi na webu?',
          moznosti: [
            { id: 'jen_udrzba', text: 'Web bude jen o údržbě', popis: 'ostatní činnosti na něm nebudou' },
            { id: 'pozdeji', text: 'Teď jen údržba, další části přibudou později', popis: 'web s tím má počítat' },
            { id: 'rozcestnik', text: 'Hned udělat rozcestník', popis: 'Seiwill jako značka, pod ní jednotlivé činnosti' },
            { id: 'samostatne', text: 'Ostatní činnosti dostanou vlastní weby' }
          ]
        },
        {
          id: 'dalsi_cinnosti_jake', typ: 'text', kratce: 'Které další činnosti',
          text: 'Které další činnosti to budou?',
          zastupny: 'např. kurzy pilates, polygrafie',
          kdyz: function (a) { return !!a.dalsi_cinnosti && a.dalsi_cinnosti !== 'jen_udrzba'; }
        },
        {
          id: 'lokalita', typ: 'text', kratce: 'Kde působí',
          text: 'Kde budeš působit?',
          zastupny: 'např. Brno a okolí do 30 km'
        },
        {
          id: 'tym', typ: 'jedna', kratce: 'Kdo práci dělá',
          text: 'Kdo bude práci dělat?',
          moznosti: [
            { id: 'sam', text: 'Já sám' },
            { id: 'par', text: 'Já a pár lidí', popis: '2 až 5' },
            { id: 'tym', text: 'Větší tým' },
            { id: 'subdodavatele', text: 'Já řídím, práci dělají subdodavatelé' }
          ]
        },
        {
          id: 'praxe', typ: 'jedna', kratce: 'Praxe v oboru',
          text: 'Máš v oboru praxi, o kterou se web může opřít?',
          nevim: false,
          moznosti: [
            { id: 'roky', text: 'Ano, dělám to roky', popis: 'kolik a kde, napiš do poznámky dole' },
            { id: 'neco', text: 'Něco za sebou mám' },
            { id: 'zacinam', text: 'Začínám od nuly' }
          ]
        }
      ]
    },

    {
      id: 'zakaznici',
      nazev: 'Zákazníci a cíl webu',
      popis: 'Pro koho web je a co má návštěvník udělat.',
      otazky: [
        {
          id: 'kdo', typ: 'vice', kratce: 'Pro koho web je',
          text: 'Kdo má na webu najít, co hledá?',
          vlastni: 'Někdo jiný…',
          moznosti: [
            { id: 'svj', text: 'Výbory SVJ a bytová družstva' },
            { id: 'spravci', text: 'Správcovské firmy' },
            { id: 'pronajimatele', text: 'Majitelé činžovních domů, pronajímatelé' },
            { id: 'domy', text: 'Majitelé rodinných domů' },
            { id: 'byty', text: 'Majitelé a nájemníci bytů' },
            { id: 'firmy', text: 'Firmy a kanceláře' },
            { id: 'obce', text: 'Obce a instituce' }
          ]
        },
        {
          id: 'cil', typ: 'jedna', kratce: 'Hlavní úkol webu',
          text: 'Co je hlavní úkol webu?',
          moznosti: [
            { id: 'vizitka', text: 'Vizitka', popis: 'aby mě šlo dohledat a ověřit si, že existuju' },
            { id: 'poptavky', text: 'Přivádět nové poptávky', popis: 'lidi mě najdou na Googlu a ozvou se' },
            { id: 'duvera', text: 'Obstát při porovnání', popis: 'když SVJ nebo firma vybírá mezi několika dodavateli' },
            { id: 'vse', text: 'Všechno dohromady' }
          ]
        },
        {
          id: 'akce', typ: 'vice', kratce: 'Co má návštěvník udělat',
          text: 'Co má návštěvník udělat, když ho web zaujme?',
          moznosti: [
            { id: 'zavolat', text: 'Zavolat' },
            { id: 'formular', text: 'Vyplnit formulář' },
            { id: 'whatsapp', text: 'Napsat na WhatsApp' },
            { id: 'email', text: 'Poslat e-mail' },
            { id: 'zpetne', text: 'Nechat číslo, ozvu se sám' }
          ]
        },
        {
          id: 'odkud', typ: 'vice', kratce: 'Odkud se o firmě dozvědí',
          text: 'Odkud se o tobě lidé budou dozvídat?',
          vlastni: 'Jinde…',
          moznosti: [
            { id: 'doporuceni', text: 'Doporučení od známých a zákazníků' },
            { id: 'google', text: 'Hledání na Googlu' },
            { id: 'mapy', text: 'Google Mapy, Mapy.cz' },
            { id: 'site', text: 'Facebook, Instagram' },
            { id: 'tisk', text: 'Vizitky, letáky, polep auta' },
            { id: 'inzerce', text: 'Inzertní weby' }
          ]
        }
      ]
    },

    {
      id: 'inspirace',
      nazev: 'Inspirace',
      popis: 'Poslal jsi rmlstav.cz. Otevři si ho vedle a řekni, co přesně se ti na něm líbí.',
      odkaz: { text: 'Otevřít rmlstav.cz v novém okně', url: 'https://rmlstav.cz' },
      otazky: [
        {
          id: 'rml', typ: 'libi', kratce: 'Prvky z rmlstav.cz',
          text: 'Co z toho chceš i na svém webu?',
          polozky: [
            { id: 'foto', text: 'Velká fotka přes celou obrazovku hned na úvodu', kratce: 'velká úvodní fotka' },
            { id: 'slider', text: 'Střídání několika fotek a hesel na úvodu', kratce: 'střídání fotek na úvodu' },
            { id: 'nadpisy', text: 'Velké výrazné nadpisy', kratce: 'velké nadpisy' },
            { id: 'vzdusny', text: 'Čistý, vzdušný vzhled s málo barvami', kratce: 'čistý vzdušný vzhled' },
            { id: 'kroky', text: 'Postup spolupráce v krocích (konzultace, návrh, realizace, předání)', kratce: 'kroky spolupráce' },
            { id: 'pas', text: 'Běžící pás s hesly', kratce: 'běžící pás s hesly' },
            { id: 'sluzby', text: 'Služby jako seznam s krátkým popisem', kratce: 'služby jako seznam' },
            { id: 'osa', text: 'Časová osa firmy na stránce O nás', kratce: 'časová osa' },
            { id: 'formular', text: 'Poptávkový formulář s upřesňujícími otázkami', kratce: 'poptávkový formulář' },
            { id: 'menu', text: 'Krátké menu o čtyřech položkách', kratce: 'krátké menu' }
          ]
        },
        {
          id: 'weby_libi', typ: 'dlouhy', kratce: 'Další weby, které se líbí',
          text: 'Další weby, které se ti líbí',
          napoveda: 'Klidně z úplně jiného oboru. Stačí adresa a pár slov, čím tě zaujal.',
          zastupny: 'adresa webu – co se mi na něm líbí'
        },
        {
          id: 'weby_nelibi', typ: 'dlouhy', kratce: 'Weby konkurence a čemu se vyhnout',
          text: 'Weby konkurence ve tvém okolí, nebo weby, kterým se máme vyhnout',
          zastupny: 'adresa webu – proč'
        }
      ]
    },

    {
      id: 'vzhled',
      nazev: 'Vzhled',
      popis: 'Vybírej podle oka, náhledy jsou jen orientační.',
      otazky: [
        {
          id: 'styl', typ: 'jedna', kratce: 'Celkový styl',
          text: 'Který styl je ti nejbližší?',
          moznosti: [
            { id: 'svetly', nahled: 'svetly', text: 'Světlý a vzdušný', popis: 'hodně bílé, málo barev – jako rmlstav.cz' },
            { id: 'tmavy', nahled: 'tmavy', text: 'Tmavý a elegantní', popis: 'tmavé pozadí, světlé písmo' },
            { id: 'barevny', nahled: 'barevny', text: 'Výrazný a barevný', popis: 'barvy loga ve velkých plochách' },
            { id: 'remeslny', nahled: 'remeslny', text: 'Technický a řemeslný', popis: 'pevné linky, silný kontrast, působí pracovitě' }
          ]
        },
        {
          id: 'logo_barvy', typ: 'barvy', kratce: 'Barvy loga',
          text: 'Jaké barvy má logo?',
          napoveda: 'Stačí přibližně, přesné odstíny si vezmeme z loga. Můžeš přeskočit.'
        },
        {
          id: 'barvy_web', typ: 'jedna', kratce: 'Barvy webu podle loga',
          text: 'Mají barvy webu vycházet z loga?',
          moznosti: [
            { id: 'presne', text: 'Ano, držet se barev loga' },
            { id: 'doplnit', text: 'Ano, ale klidně k nim něco přidat' },
            { id: 'volne', text: 'Ne, barvy vyberte podle sebe' }
          ]
        },
        {
          id: 'pismo', typ: 'jedna', kratce: 'Charakter písma',
          text: 'Jaké písmo se k firmě hodí?',
          moznosti: [
            { id: 'lehke', text: 'Moderní a lehké', ukazka: { text: 'Seiwill', styl: "font-family:'Century Gothic','Avenir Next',Futura,'Trebuchet MS',sans-serif;font-weight:300;letter-spacing:.04em" } },
            { id: 'neutralni', text: 'Čisté a neutrální', ukazka: { text: 'Seiwill', styl: "font-family:'Segoe UI',system-ui,-apple-system,Roboto,sans-serif;font-weight:600" } },
            { id: 'patkove', text: 'Klasické s patkami', ukazka: { text: 'Seiwill', styl: "font-family:Georgia,'Times New Roman','Noto Serif',serif;font-weight:400" } },
            { id: 'tucne', text: 'Tučné a úderné', ukazka: { text: 'Seiwill', styl: "font-family:'Arial Black','Segoe UI Black','Helvetica Neue',Roboto,sans-serif;font-weight:900;letter-spacing:-.03em" } }
          ]
        },
        {
          id: 'animace', typ: 'jedna', kratce: 'Animace',
          text: 'Kolik pohybu má na webu být?',
          moznosti: [
            { id: 'zadne', text: 'Žádný', popis: 'hlavně ať je web rychlý' },
            { id: 'jemne', text: 'Jemný', popis: 'plynulé přechody, nic rušivého' },
            { id: 'vyrazne', text: 'Výrazný', popis: 'efekty při posouvání, pohyblivé prvky' }
          ]
        },
        {
          id: 'dojem', typ: 'vice', max: 3, kratce: 'Jak má firma působit',
          text: 'Jak má firma na webu působit? Vyber nejvýš tři.',
          nevim: false,
          moznosti: [
            { id: 'spolehlive', text: 'Spolehlivě' },
            { id: 'profesionalne', text: 'Profesionálně' },
            { id: 'lidsky', text: 'Přátelsky a lidsky' },
            { id: 'moderne', text: 'Moderně' },
            { id: 'poctive', text: 'Poctivě, postaru' },
            { id: 'pohotove', text: 'Rychle a pohotově' },
            { id: 'precizne', text: 'Precizně' },
            { id: 'dostupne', text: 'Cenově dostupně' },
            { id: 'premiove', text: 'Prémiově' },
            { id: 'lokalne', text: 'Místně, „soused odvedle“' }
          ]
        }
      ]
    },

    {
      id: 'obsah',
      nazev: 'Stránky a obsah',
      popis: 'Jak velký web má být a z čeho ho naplníme.',
      otazky: [
        {
          id: 'rozsah', typ: 'jedna', kratce: 'Rozsah webu',
          text: 'Jak velký web chceš?',
          moznosti: [
            { id: 'jedna', text: 'Jedna dlouhá stránka', popis: 'vše pod sebou, nejrychleji hotové' },
            { id: 'nekolik', text: 'Několik stránek', popis: 'Domů, Služby, O nás, Kontakt – jako rmlstav.cz' },
            { id: 'vetsi', text: 'Větší web', popis: 'každá služba má vlastní stránku, lépe se hledá na Googlu' }
          ]
        },
        {
          id: 'sekce', typ: 'vice', kratce: 'Části webu',
          text: 'Co všechno na webu má být?',
          vlastni: 'Něco dalšího…',
          moznosti: [
            { id: 'sluzby', text: 'Přehled služeb' },
            { id: 'onas', text: 'O firmě a o tobě' },
            { id: 'svj', text: 'Samostatná část pro SVJ' },
            { id: 'postup', text: 'Jak spolupráce probíhá' },
            { id: 'reference', text: 'Reference a hodnocení' },
            { id: 'galerie', text: 'Fotky odvedené práce' },
            { id: 'cenik', text: 'Ceník' },
            { id: 'faq', text: 'Časté dotazy' },
            { id: 'oblast', text: 'Mapa oblasti, kde působíš' },
            { id: 'novinky', text: 'Novinky nebo blog' },
            { id: 'kontakt', text: 'Kontakt' }
          ]
        },
        {
          id: 'ceny', typ: 'jedna', kratce: 'Ceny na webu',
          text: 'Mají být na webu ceny?',
          moznosti: [
            { id: 'cenik', text: 'Ano, konkrétní ceník' },
            { id: 'orientacne', text: 'Orientačně', popis: 'hodinová sazba, „od … Kč“' },
            { id: 'ne', text: 'Ne, cena vždy na dotaz' }
          ]
        },
        {
          id: 'texty', typ: 'jedna', kratce: 'Kdo napíše texty',
          text: 'Kdo napíše texty?',
          nevim: false,
          moznosti: [
            { id: 'sam', text: 'Napíšu si je sám' },
            { id: 'navrh', text: 'Navrhněte je, já je opravím' },
            { id: 'body', text: 'Řeknu hesla a body, vy z nich uděláte texty' }
          ]
        },
        {
          id: 'fotky', typ: 'vice', kratce: 'Fotky',
          text: 'Jaké fotky budou k dispozici?',
          nevim: false,
          moznosti: [
            { id: 'vlastni', text: 'Mám vlastní fotky z práce' },
            { id: 'nafotim', text: 'Nafotím je' },
            { id: 'portret', text: 'Mám fotku sebe nebo týmu' },
            { id: 'fotobanka', text: 'Použijte fotky z fotobanky' },
            { id: 'nic', text: 'Zatím nemám nic' }
          ]
        },
        {
          id: 'reference', typ: 'jedna', kratce: 'Reference',
          text: 'Máš zákazníky, kteří by ti dali referenci?',
          nevim: false,
          moznosti: [
            { id: 'ano', text: 'Ano, mám' },
            { id: 'sezenu', text: 'Pár jich seženu' },
            { id: 'ne', text: 'Zatím ne', popis: 'reference přidáme později' }
          ]
        },
        {
          id: 'jazyky', typ: 'vice', kratce: 'Jazyky',
          text: 'V jakých jazycích má web být?',
          nevim: false,
          vlastni: 'Jiný jazyk…',
          moznosti: [
            { id: 'cs', text: 'Česky' },
            { id: 'en', text: 'Anglicky' },
            { id: 'de', text: 'Německy' },
            { id: 'uk', text: 'Ukrajinsky' }
          ]
        }
      ]
    },

    {
      id: 'funkce',
      nazev: 'Funkce',
      popis: 'Co má web umět kromě toho, že se dá číst.',
      otazky: [
        {
          id: 'formular', typ: 'jedna', kratce: 'Formulář',
          text: 'Jaký formulář na webu chceš?',
          moznosti: [
            { id: 'zadny', text: 'Žádný', popis: 'stačí telefon a e-mail' },
            { id: 'jednoduchy', text: 'Jednoduchý', popis: 'jméno, kontakt, zpráva' },
            { id: 'poptavka', text: 'Poptávkový', popis: 'zeptá se, o jakou práci jde, kde a kdy' }
          ]
        },
        {
          id: 'formular_pole', typ: 'vice', kratce: 'Na co se formulář ptá',
          text: 'Na co se má poptávkový formulář ptát?',
          vlastni: 'Ještě něco…',
          kdyz: function (a) { return a.formular === 'poptavka'; },
          moznosti: [
            { id: 'prace', text: 'O jakou práci jde' },
            { id: 'misto', text: 'Adresa nebo lokalita' },
            { id: 'objekt', text: 'Typ objektu', popis: 'byt, dům, SVJ, firma' },
            { id: 'termin', text: 'Jak moc to spěchá' },
            { id: 'pravidelnost', text: 'Jednorázově, nebo pravidelně' },
            { id: 'fotka', text: 'Možnost přiložit fotku' }
          ]
        },
        {
          id: 'zavady', typ: 'jedna', kratce: 'Hlášení závad',
          text: 'Chceš na webu hlášení závad pro domy, o které se staráš?',
          napoveda: 'Obyvatel domu napíše, co nefunguje, a tobě přijde zpráva.',
          moznosti: [
            { id: 'hned', text: 'Ano, hned' },
            { id: 'pozdeji', text: 'Zní to dobře, ale až později' },
            { id: 'ne', text: 'Ne' }
          ]
        },
        {
          id: 'profily', typ: 'vice', kratce: 'Profily firmy jinde',
          text: 'Kde firma je, nebo bude, kromě webu?',
          vlastni: 'Jinde…',
          moznosti: [
            { id: 'google', text: 'Firemní profil na Googlu (Mapy)' },
            { id: 'firmy', text: 'Firmy.cz' },
            { id: 'facebook', text: 'Facebook' },
            { id: 'instagram', text: 'Instagram' },
            { id: 'linkedin', text: 'LinkedIn' }
          ]
        },
        {
          id: 'uprava', typ: 'jedna', kratce: 'Úpravy obsahu',
          text: 'Budeš chtít obsah webu sám měnit?',
          moznosti: [
            { id: 'ne', text: 'Ne, o změny si řeknu' },
            { id: 'obcas', text: 'Občas', popis: 'ceník, fotky, reference' },
            { id: 'pravidelne', text: 'Pravidelně', popis: 'novinky, galerie – chci na to administraci' }
          ]
        }
      ]
    },

    {
      id: 'prakticke',
      nazev: 'Praktické věci',
      popis: 'Logo, doména, termín a provoz.',
      otazky: [
        {
          id: 'logo_formaty', typ: 'vice', kratce: 'Formáty loga',
          text: 'V čem máš logo?',
          nevimText: 'Nevím, pošlu, co mám',
          moznosti: [
            { id: 'vektor', text: 'Ve vektoru', popis: 'soubor SVG, AI, EPS nebo PDF od grafika' },
            { id: 'png', text: 'PNG s průhledným pozadím' },
            { id: 'jpg', text: 'JPG nebo obrázek s pozadím' },
            { id: 'papir', text: 'Jen na papíře nebo na fotce' }
          ]
        },
        {
          id: 'domena', typ: 'jedna', kratce: 'Registrace domény',
          text: 'Doména seiwill.cz je volná. Kdo ji zaregistruje?',
          napoveda: 'Stojí řádově pár set korun ročně. Doporučujeme, aby byla napsaná na tebe nebo na firmu.',
          moznosti: [
            { id: 'sam', text: 'Zaregistruju si ji sám' },
            { id: 'pomoc', text: 'Pomozte mi s tím', popis: 'bude napsaná na mě, jen mě provedete' },
            { id: 'mam', text: 'Už ji mám' }
          ]
        },
        {
          id: 'email', typ: 'jedna', kratce: 'E-mail na doméně',
          text: 'Chceš e-mail na vlastní doméně, třeba info@seiwill.cz?',
          moznosti: [
            { id: 'ano', text: 'Ano' },
            { id: 'ne', text: 'Ne, stačí mi ten, co mám' }
          ]
        },
        {
          id: 'termin', typ: 'jedna', kratce: 'Termín spuštění',
          text: 'Kdy má být web venku?',
          nevim: false,
          moznosti: [
            { id: 'hned', text: 'Co nejdřív', popis: 'do dvou až tří týdnů' },
            { id: 'mesic', text: 'Do měsíce až dvou' },
            { id: 'firma', text: 'Až bude založená firma' },
            { id: 'nespecha', text: 'Nespěchá to' }
          ]
        },
        {
          id: 'provoz', typ: 'jedna', kratce: 'Náklady na provoz',
          text: 'Kolik jsi ochotný platit za provoz webu?',
          moznosti: [
            { id: 'minimum', text: 'Co nejmíň', popis: 'ideálně jen doménu' },
            { id: 'stovky', text: 'Pár stovek ročně navíc', popis: 'hosting, e-mail' },
            { id: 'vic', text: 'Klidně víc, když to bude k něčemu' }
          ]
        },
        {
          id: 'udaje', typ: 'jedna', kratce: 'Firemní údaje',
          text: 'S.r.o. ještě není založené. Jak naložíme s firemními údaji na webu?',
          napoveda: 'Na webu podnikatele má být IČO a sídlo.',
          moznosti: [
            { id: 'pockat', text: 'Web spustíme až po založení firmy' },
            { id: 'doplnit', text: 'Spustit dřív, údaje doplníme potom' },
            { id: 'osvc', text: 'Zatím použít moje údaje jako OSVČ' }
          ]
        }
      ]
    },

    {
      id: 'zaver',
      nazev: 'Na závěr',
      popis: 'Dvě volné otázky. Obě můžeš přeskočit.',
      otazky: [
        {
          id: 'nechci', typ: 'dlouhy', kratce: 'Co na webu být nesmí',
          text: 'Je něco, co na webu rozhodně nechceš?'
        },
        {
          id: 'dalsi', typ: 'dlouhy', kratce: 'Další poznámky',
          text: 'Cokoli dalšího, co bychom měli vědět'
        }
      ]
    }
  ]
};
