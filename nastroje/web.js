/*
 * Sestaví web Seiwill Industries (vybraný návrh B po Patrikových připomínkách) do web/index.html.
 * Spuštění: node nastroje/web.js
 *
 * Texty jsou doslova od Patrika (podklady/texty-od-patrika.md + připomínky z 30. 11. 2026).
 * Vzhled je ve web/styl.css, chování ve web/skript.js.
 */
const fs = require('fs');
const path = require('path');

const OUT = path.resolve(__dirname, '..', 'web');
const foto = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

/* ---------- obsah ---------- */

const HESLO = 'Služby. Správa. Technická řešení.';
const SLOGAN = 'Jedna společnost. Široké možnosti.';
const TEL = '+420 774 651 821';
const ICO = '30326940';
const MAIL = 'info@seiwill.cz';
const telHref = 'tel:' + TEL.replace(/\s/g, '');
const TEL_HTML = TEL.replace(/ /g, '&nbsp;');

const O_NAS = [
  'SEIWILL INDUSTRIES je společnost zaměřená na poskytování širokého spektra služeb pro firmy, podnikatele, vlastníky nemovitostí i soukromé zákazníky.',
  'Naším cílem je nabídnout praktická řešení na jednom místě. Zaměřujeme se na správu nemovitostí, technické a provozní služby, administrativu, služby pro domácnosti, polygrafii a také pohybové aktivity prostřednictvím Pilates studia.'
];

/*
 * kratce = text na dlaždici v přehledu, zbytek = podrobná část, na kterou dlaždice odkazuje.
 * Položky seznamu ve tvaru „Pojem: popis“ se vysázejí jako dvojice pojem + popis.
 */
const OBLASTI = [
  {
    /* První a hlavní nabídka. Obrázky jsou hotové grafiky s textem, proto se ukazují celé, bez ořezu. */
    id: 'rekonstrukce', nazev: 'Rekonstrukce, energetická řešení a dotace',
    grafika: { prehled: 'assets/rekonstrukce-prehled.jpg', detail: 'assets/rekonstrukce-detail.jpg', sirka: 1672, vyska: 941 },
    alt: 'Rodinný dům před rekonstrukcí a po ní: fotovoltaická elektrárna, zateplení fasády, nová okna a dveře, tepelné čerpadlo',
    kratce: 'Zajišťujeme komplexní služby v oblasti rekonstrukcí, modernizace nemovitostí a energetických úspor. Pomáháme majitelům rodinných domů a bytů realizovat stavební úpravy, zvyšovat energetickou efektivitu a snižovat provozní náklady.',
    titul: 'Rekonstrukce, energetická řešení a dotace',
    uvod: ['Zajišťujeme komplexní služby v oblasti rekonstrukcí, modernizace nemovitostí a energetických úspor. Pomáháme majitelům rodinných domů a bytů realizovat stavební úpravy, zvyšovat energetickou efektivitu a snižovat provozní náklady.'],
    kSeznamu: 'Naše služby zahrnují:',
    seznam: [
      'Rekonstrukce bytů a rodinných domů',
      'Zateplení fasád a střech',
      'Výměnu oken a vstupních dveří',
      'Fotovoltaické elektrárny',
      'Tepelná čerpadla a klimatizace',
      'Vytápění a ohřev vody',
      'Foukané izolace a další úsporná řešení'
    ],
    dalsi: {
      titul: 'Dotační poradenství a podpora',
      text: 'Součástí našich služeb je také pomoc s využitím dostupných dotačních programů na renovace a energeticky úsporná opatření. Pomůžeme vám zorientovat se v možnostech financování, prověřit vhodnost plánovaného projektu a zajistit koordinaci potřebných podkladů prostřednictvím odborných partnerů.'
    }
  },
  {
    id: 'nemovitosti', nazev: 'Nemovitosti a správa objektů', foto: 'photo-1610286986642-057ece0c3656', alt: 'Bytový dům večer',
    kratce: 'Zajišťujeme služby spojené s péčí o nemovitosti a jejich každodenním provozem. Pomáháme vlastníkům, správcům budov, SVJ i firmám s organizací údržby, kontrolou objektů a zajištěním souvisejících služeb.',
    titul: 'Správa nemovitostí a údržba objektů',
    uvod: ['Zajišťujeme praktickou péči o bytové domy, firemní objekty a další nemovitosti. Pomáháme vlastníkům, SVJ, správcům i firmám s běžným provozem a údržbou jejich objektů.'],
    kSeznamu: 'Naše služby mohou zahrnovat například:',
    seznam: [
      'Pravidelné kontroly a prohlídky nemovitostí.',
      'Kontrolu technického stavu společných prostor a objektů.',
      'Zajištění drobných oprav a údržbářských prací.',
      'Organizaci a koordinaci řemeslníků a servisních firem.',
      'Zajištění úklidu společných prostor a okolí budov.',
      'Dohled nad plánovanou údržbou a servisními pracemi.',
      'Komunikaci s dodavateli a řešení běžných provozních požadavků.',
      'Pomoc s péčí o bytové domy, kanceláře a komerční prostory.',
      'Administrativní a organizační zajištění správy SVJ, včetně vedení a koordinace jeho běžné činnosti.'
    ],
    zaver: 'Postaráme se o to, aby vaše nemovitost byla udržovaná, funkční a měla zajištěnou potřebnou péči.'
  },
  {
    id: 'technicke', nazev: 'Technické a provozní služby', foto: 'photo-1645651964715-d200ce0939cc', alt: 'Nářadí v dílně',
    kratce: 'Nabízíme technickou a provozní podporu podle potřeb zákazníka. Pomáháme s organizací údržby, vybranými technickými činnostmi, drobnými opravami a zajištěním potřebných servisních služeb.',
    titul: 'Technické a provozní služby',
    uvod: ['Zajišťujeme praktické technické práce a údržbu pro firmy, bytové domy i soukromé zákazníky. Zaměřujeme se na montáže, demontáže, opravy, úpravy a další činnosti spojené s technickým provozem objektů a zařízení.'],
    kSeznamu: 'Naše služby zahrnují například:',
    seznam: [
      'Montáž a instalaci zařízení, konstrukcí a technických prvků.',
      'Demontáž a odstranění nepotřebných nebo poškozených součástí.',
      'Drobné opravy a údržbu vybavení a technických prvků.',
      'Výměnu a instalaci jednotlivých komponentů.',
      'Úpravy, kompletaci a sestavování konstrukcí a zařízení.',
      'Pomocné technické a provozní práce.'
    ],
    zaver: 'Praktická technická řešení, údržba a opravy na jednom místě.'
  },
  {
    id: 'administrativa', nazev: 'Administrativa a organizace', foto: 'photo-1583521214690-73421a1829a9', alt: 'Šanony s dokumenty',
    kratce: 'Poskytujeme administrativní a organizační podporu podnikatelům, firmám a dalším subjektům. Pomáháme s přípravou dokumentů, organizací činností, koordinací služeb a běžným administrativním zajištěním.',
    titul: 'Administrativa a organizace',
    uvod: ['Poskytujeme administrativní zázemí a organizační podporu podnikatelům, firmám, SVJ a dalším subjektům. Pomáháme se zpracováním písemností, vedením evidence, přípravou podkladů, vyřizováním administrativních záležitostí a organizací běžných kancelářských činností.'],
    kSeznamu: 'Naše služby zahrnují například:',
    seznam: [
      'Přípravu, zpracování a formátování dokumentů.',
      'Vedení a správu administrativní evidence.',
      'Zpracování přehledů, tabulek a seznamů.',
      'Skenování, kopírování a archivaci dokumentů.',
      'Přípravu podkladů pro jednání a rozhodování.',
      'Běžnou obchodní a písemnou komunikaci.',
      'Organizační a kancelářskou podporu.'
    ],
    zaver: 'Vaše administrativa bude vyřízená přehledně, systematicky a bez zbytečných starostí.'
  },
  {
    id: 'pilates', nazev: 'SEIWILL PILATES', foto: 'photo-1783841193384-4269c68aa050', alt: 'Pilates studio s reformery',
    stitek: 'Otevíráme v květnu 2027',
    kratce: 'Součástí SEIWILL INDUSTRIES bude také Pilates studio, které povede naše instruktorka Martina Seidlová.',
    titul: 'SEIWILL PILATES',
    uvod: ['Součástí SEIWILL INDUSTRIES bude také nové Pilates studio, které povede instruktorka Martina Seidlová. Otevření plánujeme na květen 2027.'],
    kSeznamu: 'Nabídka studia:',
    seznam: [
      'Lekce Pilates pro začátečníky i pokročilé.',
      'Posílení a zpevnění celého těla.',
      'Zlepšení flexibility a mobility.',
      'Zaměření na správné držení těla.',
      'Rozvoj stability, koordinace a pohybových návyků.',
      'Příjemné prostředí pro pravidelný pohyb a péči o tělo.'
    ],
    zaver: 'Dopřejte si chvíli jen pro sebe, načerpejte novou energii a objevte radost z pohybu.'
  },
  {
    id: 'rescue', nazev: 'SEIWILL RESCUE', foto: 'photo-1755549746563-a7c0a391af36', alt: 'Nácvik resuscitace na figuríně',
    kratce: 'Pořádáme kurzy laické první pomoci pro veřejnost, firmy i organizace. Ukazujeme, jak rozpoznat situaci, kdy je někdo v ohrožení života, jak přivolat záchrannou službu, provádět resuscitaci, použít AED a pomoci člověku do příjezdu záchranářů. Důraz klademe na jednoduché vysvětlení a praktický nácvik.',
    titul: 'SEIWILL RESCUE',
    uvod: ['Naučíme vás, jak správně reagovat v situacích, kdy jde o zdraví nebo život člověka. Zaměřujeme se na praktické kurzy první pomoci, resuscitaci a zvládání krizových situací. Důraz klademe především na praktický nácvik, abyste věděli, co dělat, když se někdo ocitne v nouzi.'],
    kSeznamu: 'Zaměření kurzů:',
    seznam: [
      'Kardiopulmonální resuscitace (KPR): nácvik oživování dospělých a dětí.',
      'Použití AED: jak správně použít automatizovaný externí defibrilátor.',
      'Základy první pomoci: jak postupovat při úrazech, krvácení, popáleninách nebo bezvědomí.',
      'Náhlé zdravotní příhody: jak reagovat při dušení, epileptickém záchvatu nebo náhlém kolapsu.',
      'Přivolání záchranné služby: jak správně komunikovat s operátorem linky 155 a postupovat do příjezdu pomoci.',
      'Praktické modelové situace: nácvik rozhodování a správných postupů v reálných situacích.'
    ],
    zaver: 'Nikdy nevíte, kdy budete muset někomu zachránit život. Buďte připraveni vědět, co dělat.'
  },
  {
    id: 'domacnosti', nazev: 'Služby pro domácnosti', foto: 'photo-1554995207-c18c203602cb', alt: 'Světlý obývací pokoj',
    kratce: 'Pomáháme jednotlivcům a domácnostem s vybranými praktickými potřebami. Nabídku přizpůsobujeme konkrétním požadavkům zákazníků a charakteru požadované služby.',
    titul: 'Služby pro domácnosti',
    uvod: [
      'Zajišťujeme široké spektrum řemeslných, stavebních a technických služeb pro byty, rodinné domy i další objekty. Spolupracujeme s dlouhodobě prověřenými odbornými partnery, díky kterým dokážeme zajistit jednotlivé práce i rozsáhlejší realizace.',
      'Od prvotní domluvy až po dokončení zakázky pomáháme zákazníkům najít vhodné řešení jejich požadavků.'
    ],
    kSeznamu: 'Naše služby zahrnují například:',
    seznam: [
      'Zednické práce: zdění, omítky, opravy zdiva a stavební úpravy.',
      'Topenářské práce: montáže, opravy a údržba topných systémů.',
      'Kotle a vytápění: dodávky, instalace, výměny a servis kotlů.',
      'Plynařské práce: montáže, opravy a úpravy plynových rozvodů a zařízení.',
      'Rekonstrukce: dílčí úpravy i rozsáhlejší rekonstrukce bytů a rodinných domů.',
      'Další řemeslné práce: zajištění souvisejících odborných činností podle potřeb zákazníka.'
    ],
    zaver: 'Jeden kontakt, široké možnosti a spolehliví odborníci pro váš domov.'
  },
  {
    id: 'polygrafie', nazev: 'Polygrafie a tisk', foto: 'photo-1693031630146-568e2f72db0e', alt: 'Velkoformátový tisk',
    kratce: 'Zajišťujeme služby v oblasti tisku, kopírování, grafických podkladů, knihařského zpracování a související polygrafické výroby. Pomáháme firmám i jednotlivcům s přípravou a zpracováním tiskovin a dalších materiálů.',
    titul: 'Polygrafie a tisk',
    uvod: ['Zajišťujeme komplexní služby v oblasti polygrafie, tisku a zpracování tiskových materiálů. Pomáháme firmám, podnikatelům i jednotlivcům s přípravou grafických podkladů, výrobou tiskovin a jejich následným zpracováním. Nabízíme řešení pro běžné tiskové potřeby i firemní prezentaci.'],
    kSeznamu: 'Naše služby mohou zahrnovat například:',
    seznam: [
      'Tisk a kopírování: tisk a kopírování dokumentů, podkladů a různých tiskových materiálů.',
      'Grafická příprava: tvorba a úprava grafických návrhů, sazba a příprava podkladů pro tisk.',
      'Firemní tiskoviny: vizitky, letáky, plakáty, brožury, katalogy a další prezentační materiály.',
      'Knihařské zpracování: kompletace, vazba, laminace, ořez a dokončovací práce.',
      'Polygrafická výroba: zpracování různých tiskovin a materiálů podle požadavků zákazníka.',
      'Individuální zakázky: příprava a realizace tiskových řešení podle konkrétního zadání.'
    ],
    zaver: 'Od prvního grafického návrhu až po hotový tiskový materiál. Pomůžeme vašim nápadům získat konkrétní podobu.'
  }
];

const PRISTUP = [
  'Našich zákazníků si vážíme a jejich důvěru považujeme za závazek.',
  'Jednáme férově, otevřeně a s maximální loajalitou vůči jejich zájmům. Respektujeme individuální potřeby, chráníme svěřené informace a vždy hledáme řešení, které je pro zákazníka skutečným přínosem.',
  'Věříme, že dlouhodobá spolupráce stojí na vzájemné důvěře, spolehlivosti a dodržování dohod.'
];

const KONTAKT = [
  'Každá spolupráce začíná potřebou, nápadem nebo konkrétním požadavkem. Ať už řešíte jednorázovou zakázku, hledáte dlouhodobého partnera nebo potřebujete pomoci s něčím novým, my jsme připraveni!',
  'Řekněte nám, co potřebujete. Společně najdeme cestu, jak toho dosáhnout.'
];

/* ---------- mapa ---------- */

/* Obrys ČR: Natural Earth 1:10m (volné dílo), zjednodušeno; x = východ, y = jih, šířka 1000. */
const OBRYS = 'M404.4 41.6L412.9 40.2L429.8 41.5L429.7 30.0L432.1 25.2L431.9 18.5L426.7 10.9L431.9 7.4L433.0 4.4L435.8 7.0L443.3 8.6L448.4 13.5L450.1 13.2L453.8 6.5L455.5 7.4L457.6 14.2L466.0 14.3L470.0 16.3L472.3 20.0L470.3 32.1L475.0 42.4L482.9 47.7L485.1 60.6L487.2 61.3L491.6 55.5L497.8 54.9L527.4 65.1L533.7 70.7L549.6 68.1L557.9 83.6L562.9 83.8L571.7 80.6L576.1 82.8L580.1 92.7L577.7 100.0L584.0 98.9L593.1 90.1L599.4 90.7L606.3 95.3L608.8 94.7L612.7 87.3L614.7 86.9L624.9 88.2L629.4 90.7L642.0 103.9L643.3 108.3L638.7 110.1L638.2 118.7L632.5 125.4L622.9 125.4L619.5 130.2L611.6 134.9L612.6 138.1L609.6 137.5L608.5 141.1L609.9 145.2L614.7 146.1L619.2 154.8L623.0 153.1L631.2 153.5L632.6 161.9L635.2 165.4L645.1 170.0L659.5 190.7L664.2 205.7L671.8 213.8L678.0 217.0L684.1 216.6L701.3 195.5L710.6 194.4L716.3 188.6L721.6 189.4L722.4 185.2L725.4 185.8L727.7 189.5L729.5 190.2L730.4 188.2L726.4 173.0L717.4 165.2L713.1 151.6L708.4 144.7L708.4 141.5L712.4 139.1L722.1 143.3L740.8 147.1L747.7 152.0L756.0 151.6L759.4 161.2L764.6 164.5L778.2 166.6L775.4 167.7L777.7 170.6L778.8 178.8L780.8 180.3L782.4 176.1L785.6 175.8L791.0 183.2L793.3 182.7L797.7 177.5L821.4 178.3L829.5 166.7L833.0 167.0L836.9 172.0L834.6 180.4L838.8 188.5L837.4 191.9L828.1 198.3L815.4 200.9L814.6 204.9L821.8 213.9L824.1 215.0L828.5 213.6L836.5 216.6L834.7 219.8L841.1 232.5L852.4 244.3L857.8 245.5L863.1 243.9L867.5 240.0L880.9 237.7L881.4 234.4L880.4 232.8L877.2 232.8L876.5 227.6L889.7 234.4L888.7 238.6L890.7 240.8L900.1 242.6L914.0 250.7L916.5 257.0L919.4 259.4L925.7 255.4L924.7 254.6L930.7 253.9L947.4 262.0L950.8 262.0L956.7 258.3L958.9 259.6L960.0 270.1L964.0 272.2L959.9 276.9L960.0 283.0L968.4 305.6L977.1 308.0L983.8 314.2L990.5 312.6L993.4 316.0L999.6 342.0L999.4 350.5L990.6 351.8L984.5 357.4L980.3 357.6L970.2 353.6L964.9 356.1L958.4 355.1L955.4 357.1L953.5 365.2L947.4 369.1L941.1 376.9L937.8 379.1L933.5 378.1L933.1 389.0L924.2 396.1L904.2 404.0L899.9 408.2L893.6 421.0L891.7 428.5L891.4 446.3L887.3 456.6L878.0 463.1L870.1 462.4L863.4 465.0L858.2 482.7L855.5 485.4L845.9 485.6L835.8 498.9L807.4 510.3L802.0 509.4L795.3 503.5L783.6 508.8L766.7 500.0L759.6 498.1L753.0 499.6L745.1 505.5L742.8 512.0L735.6 519.2L732.0 525.6L724.5 547.7L720.5 553.8L720.1 558.2L715.0 552.1L713.0 536.9L709.5 531.8L698.5 534.1L688.2 528.6L680.2 528.4L678.2 527.0L675.5 518.3L672.6 517.1L657.2 512.0L647.4 512.8L644.8 514.5L637.3 527.7L633.3 529.9L630.6 528.0L606.6 525.5L593.0 526.4L585.1 522.9L570.3 511.8L570.0 509.1L566.7 508.8L565.5 505.3L562.0 505.7L563.5 503.6L555.7 501.4L553.5 496.7L547.7 497.0L539.9 500.7L533.2 499.9L509.5 488.4L499.0 480.1L485.4 474.1L475.1 473.1L473.0 470.5L467.7 478.7L453.4 481.8L454.5 475.4L452.8 469.0L429.8 465.6L427.2 473.9L427.7 493.8L423.3 512.6L425.2 517.8L423.5 521.8L412.9 518.9L402.9 518.7L399.2 530.7L388.6 542.4L387.4 561.5L384.5 564.6L382.0 564.4L378.4 558.6L374.0 559.0L372.4 554.2L363.5 557.1L355.8 553.5L352.3 549.2L344.5 562.2L332.7 568.6L316.6 563.4L295.6 561.0L290.6 558.8L285.5 550.1L289.4 546.5L289.3 543.7L283.2 536.2L266.0 524.2L257.3 521.0L243.8 497.9L236.2 495.8L230.9 491.9L226.7 479.8L224.0 480.1L212.9 474.3L210.9 475.2L208.0 481.7L199.8 476.6L193.5 469.0L191.7 458.6L180.9 446.0L176.2 443.2L167.2 442.8L163.0 440.3L158.7 432.0L138.3 406.1L136.6 399.9L127.7 392.6L119.6 389.6L117.5 390.3L118.2 393.2L115.4 393.6L103.8 391.3L96.6 377.8L83.9 369.0L81.5 362.0L80.9 350.6L74.9 347.7L69.6 331.0L63.0 325.4L62.2 313.9L50.8 307.0L45.5 297.2L47.2 293.8L55.7 288.8L57.1 277.0L60.1 277.9L66.2 260.1L57.2 254.1L58.0 245.1L55.5 242.8L50.0 242.2L25.3 228.0L23.1 219.9L16.5 214.7L15.2 211.3L16.2 202.6L14.6 196.5L0.5 182.7L4.9 177.9L5.2 174.9L4.6 171.7L0.0 166.1L10.8 166.9L13.7 168.9L15.1 176.7L24.2 179.5L22.7 184.5L26.4 188.5L29.2 198.8L30.6 201.1L33.2 201.5L35.2 200.0L34.4 188.6L38.5 179.1L47.6 166.1L57.8 160.0L59.0 153.7L64.2 149.2L81.2 146.7L91.1 147.9L97.9 139.4L109.6 136.8L124.6 145.4L129.6 145.7L136.1 138.9L138.1 125.4L160.3 124.4L166.1 117.9L171.0 104.9L178.7 107.9L181.8 106.4L184.2 100.3L191.2 94.3L196.8 100.5L202.9 101.4L210.3 94.1L209.6 90.9L214.0 86.6L212.9 80.0L219.0 76.4L239.0 75.2L250.6 72.3L260.1 72.5L267.1 68.1L266.7 63.4L268.6 59.5L273.2 59.6L278.6 54.5L289.7 54.4L312.8 44.0L318.9 36.8L335.8 36.6L340.1 33.0L341.0 27.3L331.6 23.5L327.8 19.8L329.5 16.1L319.8 13.2L323.5 4.3L327.1 0.7L331.8 0.0L337.3 1.8L340.1 5.3L343.4 6.2L347.5 4.4L352.9 4.7L355.8 0.6L358.9 7.2L364.7 9.5L369.5 14.8L369.7 20.5L365.9 29.3L367.6 30.6L377.6 27.3L378.4 29.9L375.0 38.7L375.2 44.6L380.4 46.0L388.1 51.3L396.8 52.7L400.7 50.4Z';
const MAPA = { zapad: 12.076141, sever: 51.040012, naStupen: 229.140821, vyska: 568.8, okraj: 8 };
const SIDLO = ['Kopřivnice', 49.5995, 18.1448];
/* [název, šířka, délka, kam dát popisek: l = vlevo, t = nahoru, tl = nahoru a doleva] */
const MESTA = [
  ['Ostrava', 49.8209, 18.2625, 'tl'], ['Olomouc', 49.5938, 17.2509, 'l'], ['Brno', 49.1951, 16.6068, 'l'],
  ['Znojmo', 48.8555, 16.0488, 'l'], ['Plzeň', 49.7384, 13.3736, 'l'], ['Praha', 50.0755, 14.4378, 'l'],
  ['Hradec Králové', 50.2092, 15.8328, 't']
];

function bod(lat, lon) {
  return [
    (lon - MAPA.zapad) * Math.cos(49.8 * Math.PI / 180) * MAPA.naStupen,
    (MAPA.sever - lat) * MAPA.naStupen
  ];
}

function mapa() {
  const W = 1000 + 2 * MAPA.okraj, H = MAPA.vyska + 2 * MAPA.okraj;
  const proc = ([x, y]) => `left:${(((x + MAPA.okraj) / W) * 100).toFixed(2)}%;top:${(((y + MAPA.okraj) / H) * 100).toFixed(2)}%`;
  const s = bod(SIDLO[1], SIDLO[2]);
  /* Spojnice ze sídla: mírný oblouk, na sever se prohýbá nahoru, na jih dolů, ať se nekříží. */
  const spoje = MESTA.map(([, lat, lon]) => {
    const m = bod(lat, lon), dx = m[0] - s[0], dy = m[1] - s[1], d = Math.hypot(dx, dy);
    let nx = -dy / d, ny = dx / d;
    if ((dy <= 0 && ny > 0) || (dy > 0 && ny < 0)) { nx = -nx; ny = -ny; }
    const cx = (s[0] + m[0]) / 2 + nx * d * 0.16, cy = (s[1] + m[1]) / 2 + ny * d * 0.16;
    return `<path class="mapa__spoj" pathLength="1" d="M${s[0].toFixed(1)} ${s[1].toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}"/>`;
  }).join('');
  const mesta = MESTA.map(([jmeno, lat, lon, strana]) =>
    `<li class="mapa__bod mapa__bod--${strana}" style="${proc(bod(lat, lon))}"><span>${jmeno}</span></li>`).join('');
  return `<div class="mapa">
    <svg viewBox="${-MAPA.okraj} ${-MAPA.okraj} ${W} ${H.toFixed(1)}" aria-hidden="true" focusable="false">
      <path class="mapa__obrys" d="${OBRYS}"/>
      ${spoje}
    </svg>
    <ul class="mapa__body" aria-label="Města na mapě">
      ${mesta}
      <li class="mapa__bod mapa__bod--sidlo" style="${proc(s)}"><span><strong>${SIDLO[0]}</strong> sídlo společnosti</span></li>
    </ul>
  </div>`;
}

/* ---------- části stránky ---------- */

const lom = '<i class="lom" aria-hidden="true"></i>';

function hlava() {
  return `<a class="preskocit" href="#obsah">Přeskočit na obsah</a>
<header class="hlava"><div class="obal hlava__in">
  <a class="logo" href="#top"><img src="assets/logo-svetle.png" alt="SEIWILL INDUSTRIES" width="1200" height="400"></a>
  <nav class="menu" aria-label="Hlavní"><a href="#sluzby">Služby</a><a href="#svj">Pro SVJ</a><a href="#oblast">Kde působíme</a><a href="#kontakt">Kontakt</a></nav>
  <a class="hlava__tel" href="${telHref}">${TEL_HTML}</a>
</div></header>`;
}

function uvod() {
  const o = (id) => OBLASTI.find((x) => x.id === id);
  const snimky = [
    [o('nemovitosti').foto, o('nemovitosti').alt, HESLO],
    [o('technicke').foto, o('technicke').alt, SLOGAN],
    [o('polygrafie').foto, o('polygrafie').alt, 'Praktická řešení na jednom místě.']
  ];
  return `<section class="kino" aria-roledescription="carousel" aria-label="Úvod">
  <div class="kino__pas">${snimky.map(([id, alt, text], i) => `
    <div class="kino__snimek" role="group" aria-label="Snímek ${i + 1} ze ${snimky.length}">
      <img src="${foto(id, 1800)}" alt="${alt}" width="1800" height="1200" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      <div class="obal">${i ? `<p class="kino__text">${text}</p>` : `<h1 class="kino__text">${text}</h1>`}</div>
    </div>`).join('')}
  </div>
  <div class="obal kino__ovladani">
    <p class="kino__akce"><a class="tl tl--hlavni" href="#kontakt">Napište nám</a><a class="tl" href="#sluzby">Naše služby</a></p>
    <div class="kino__stav" aria-hidden="true">${snimky.map((_, i) => `<i${i ? '' : ' class="je-tu"'}></i>`).join('')}</div>
    <div class="kino__tlacitka">
      <button type="button" data-posun="-1" aria-label="Předchozí snímek">←</button>
      <button type="button" data-posun="1" aria-label="Další snímek">→</button>
    </div>
  </div>
</section>`;
}

function pas() {
  const skupina = `<span class="pas__skupina">${OBLASTI.map((o) => `<span>${o.nazev}</span>`).join('')}</span>`;
  return `<div class="pas" aria-hidden="true"><div class="pas__beh">${skupina}${skupina}</div></div>`;
}

function dlazdice() {
  return `<ul class="dlazdice">${OBLASTI.map((o) => `
    <li${o.grafika ? ' class="dlazdice__hlavni"' : ''}><a href="#${o.id}">
      ${o.grafika
        ? `<img src="${o.grafika.prehled}" alt="${o.alt}" width="${o.grafika.sirka}" height="${o.grafika.vyska}">`
        : `<img src="${foto(o.foto, 1100)}" alt="" width="1100" height="733" loading="lazy">`}
      ${o.stitek ? `<span class="dlazdice__stitek">${o.stitek}</span>` : ''}
      <span class="dlazdice__telo">
        <span class="dlazdice__nazev">${o.nazev}</span>
        <span class="dlazdice__text">${o.kratce}</span>
        <span class="dlazdice__vic">Co všechno to obnáší <b aria-hidden="true">↓</b></span>
      </span>
    </a></li>`).join('')}
  </ul>`;
}

function seznam(polozky) {
  const pojmy = polozky.every((p) => p.includes(': '));
  if (!pojmy) return `<ul class="vycet">${polozky.map((p) => `<li>${p}</li>`).join('')}</ul>`;
  return `<dl class="pojmy">${polozky.map((p) => {
    const i = p.indexOf(': ');
    return `<div><dt>${p.slice(0, i)}</dt><dd>${p.slice(i + 2)}</dd></div>`;
  }).join('')}</dl>`;
}

function detaily() {
  const akce = '<p class="detail__akce"><a class="tl tl--hlavni" href="#kontakt">Napište nám</a><a class="zpet" href="#sluzby">Zpět na přehled služeb <b aria-hidden="true">↑</b></a></p>';
  return OBLASTI.map((o) => o.grafika ? `
  <article class="detail detail--siroky" id="${o.id}" aria-labelledby="${o.id}-h">
    <h3 id="${o.id}-h">${o.titul}</h3>
    <figure class="detail__grafika"><img src="${o.grafika.detail}" alt="${o.alt}" width="${o.grafika.sirka}" height="${o.grafika.vyska}" loading="lazy"></figure>
    <div class="detail__text">
      ${o.uvod.map((p) => `<p>${p}</p>`).join('')}
      <p class="detail__k-seznamu">${o.kSeznamu}</p>
      ${seznam(o.seznam)}
    </div>
    <div class="detail__text detail__dalsi">
      <h4>${o.dalsi.titul}</h4>
      <p>${o.dalsi.text}</p>
      ${akce}
    </div>
  </article>` : `
  <article class="detail" id="${o.id}" aria-labelledby="${o.id}-h">
    <figure class="detail__foto"><img src="${foto(o.foto, 1100)}" alt="${o.alt}" width="1100" height="733" loading="lazy"></figure>
    <div class="detail__text">
      <h3 id="${o.id}-h">${o.titul}</h3>
      ${o.uvod.map((p) => `<p>${p}</p>`).join('')}
      <p class="detail__k-seznamu">${o.kSeznamu}</p>
      ${seznam(o.seznam)}
      <p class="detail__zaver">${o.zaver}</p>
      <p class="detail__akce"><a class="tl tl--hlavni" href="#kontakt">Napište nám</a><a class="zpet" href="#sluzby">Zpět na přehled služeb <b aria-hidden="true">↑</b></a></p>
    </div>
  </article>`).join('');
}

function stranka() {
  return `<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0C1216">
<title>SEIWILL INDUSTRIES – služby, správa, technická řešení</title>
<meta name="description" content="${SLOGAN} Správa nemovitostí, technické a provozní služby, administrativa, služby pro domácnosti, polygrafie, Pilates studio a kurzy první pomoci.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600;700&display=swap">
<link rel="stylesheet" href="styl.css">
</head>
<body id="top">
${hlava()}
<main id="obsah">
${uvod()}
${pas()}

<section class="sekce o-nas" id="o-nas"><div class="obal dvoj">
  <h2>${SLOGAN}</h2>
  <div class="text">${O_NAS.map((p) => `<p>${p}</p>`).join('')}</div>
</div></section>

<section class="sekce sluzby" id="sluzby"><div class="obal">
  <h2>Naše oblasti činnosti</h2>
  ${dlazdice()}
</div></section>

<section class="detaily" aria-label="Služby podrobně"><div class="obal">
  ${detaily()}
</div></section>

<section class="sekce svj" id="svj"><div class="obal dvoj">
  <div class="text">
    <h2>Pro SVJ a správce domů</h2>
    <p>Pomáháme vlastníkům, správcům budov, SVJ i firmám s organizací údržby, kontrolou objektů a zajištěním souvisejících služeb.</p>
    <p><a class="odkaz" href="#nemovitosti">Co všechno pro domy zajišťujeme</a></p>
  </div>
  <form class="formular" novalidate>
    <h3>Hlášení závad</h3>
    <p>Bydlíte v domě, o který se staráme? Napište, co nefunguje.</p>
    <label>Adresa domu<input type="text" name="adresa" autocomplete="street-address"></label>
    <label>Co je potřeba opravit<textarea name="zavada" rows="3"></textarea></label>
    <label>Telefon nebo e-mail<input type="text" name="kontakt" autocomplete="off" spellcheck="false"></label>
    <button class="tl tl--hlavni" type="submit">Odeslat hlášení</button>
    <p class="formular__stav" role="status"></p>
  </form>
</div></section>

<section class="sekce pristup" id="pristup"><div class="obal dvoj">
  <h2>Náš přístup</h2>
  <div class="text"><p class="vyrazne">${PRISTUP[0]}</p><p>${PRISTUP[1]}</p><p>${PRISTUP[2]}</p></div>
</div></section>

<section class="sekce oblast" id="oblast"><div class="obal">
  <div class="oblast__hlava">
    <h2>Kde působíme</h2>
    <div class="text">
      <p>Působíme především v Moravskoslezském kraji a podle charakteru zakázky také v dalších částech České republiky.</p>
      <p class="oblast__legenda"><span class="oblast__sidlo">Sídlíme v Kopřivnici</span><span class="oblast__mesto">Jezdíme po celé republice</span></p>
    </div>
  </div>
  ${mapa()}
</div></section>

<section class="sekce kontakt" id="kontakt"><div class="obal dvoj">
  <div class="text">
    <h2>Máte zájem o spolupráci?</h2>
    ${KONTAKT.map((p) => `<p>${p}</p>`).join('')}
    <ul class="kontakty">
      <li><span>Telefon</span><a href="${telHref}">${TEL_HTML}</a></li>
      <li><span>WhatsApp</span><a href="https://wa.me/${TEL.replace(/\D/g, '')}">${TEL_HTML}</a></li>
      <li><span>E-mail</span><a href="mailto:${MAIL}">${MAIL}</a></li>
    </ul>
  </div>
  <form class="formular" novalidate>
    <h3>Napište nám</h3>
    <label>Jméno<input type="text" name="jmeno" autocomplete="name"></label>
    <label>Telefon nebo e-mail<input type="text" name="kontakt" autocomplete="off" spellcheck="false"></label>
    <label>Zpráva<textarea name="zprava" rows="4"></textarea></label>
    <button class="tl tl--hlavni" type="submit">Odeslat zprávu</button>
    <p class="formular__stav" role="status"></p>
  </form>
</div></section>
</main>

<footer class="pata"><div class="obal pata__in">
  <img src="assets/logo-svetle.png" alt="" width="1200" height="400">
  <p><strong>SEIWILL INDUSTRIES s.r.o.</strong><br>${SLOGAN}</p>
  <p>Sídlo: Kopřivnice<br>IČO: ${ICO}<br>Tel.: <a href="${telHref}">${TEL_HTML}</a></p>
  <p class="pata__profily"><a href="#top">Google Mapy</a><a href="#top">Firmy.cz</a><a href="#top">Instagram</a></p>
</div></footer>
<script src="skript.js"></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.copyFileSync(path.resolve(__dirname, '..', 'navrhy', 'assets', 'logo-svetle.png'), path.join(OUT, 'assets', 'logo-svetle.png'));
/* Jednopísmenné předložky a spojky (a, i, k, o, s, u, v, z) se vážou na další slovo pevnou mezerou. */
function pevneMezery(html) {
  const vzor = /(^|[\s>(„]|&nbsp;)([aikosuvzAIKOSUVZ]) (?=\S)/g;
  return html.replace(vzor, '$1$2&nbsp;').replace(vzor, '$1$2&nbsp;')
    .replace(/(květnu|květen) 2027/g, '$1&nbsp;2027').replace(/linky 155/g, 'linky&nbsp;155');
}

/* Slovo „dotace“ v jakémkoli tvaru (dotace, dotační, dotačních…) se v textu stránky zvýrazní reflexní zelenou. */
function zvyrazniDotace(html) {
  return html.replace(/>([^<]+)</g, (cele, text) =>
    '>' + text.replace(/dota[cč][a-zěščřžýáíéúůňťď]*/giu, '<mark class="dotace">$&</mark>') + '<');
}

fs.writeFileSync(path.join(OUT, 'index.html'), zvyrazniDotace(pevneMezery(stranka())));
console.log('Hotovo: web/index.html');
