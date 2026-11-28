/*
 * Sestaví čtyři návrhy úvodní stránky do navrhy/a … navrhy/d a přehled navrhy/index.html.
 * Spuštění: node nastroje/navrhy.js
 *
 * Texty jsou jednou tady (doslova od Patrika, viz podklady/texty-od-patrika.md),
 * návrhy se liší úvodem, podáním oblastí činnosti a stylem (navrhy/assets/*.css).
 */
const fs = require('fs');
const path = require('path');

const OUT = path.resolve(__dirname, '..', 'navrhy');
const foto = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

/* ---------- obsah ---------- */

const HESLO = ['Služby.', 'Správa.', 'Technická řešení.'];
const SLOGAN = 'Jedna společnost. Široké možnosti.';
const TEL = '+420 000 000 000';
const MAIL = 'info@seiwill.cz';

const O_NAS = [
  'SEIWILL INDUSTRIES je společnost zaměřená na poskytování širokého spektra služeb pro firmy, podnikatele, vlastníky nemovitostí i soukromé zákazníky.',
  'Naším cílem je nabídnout praktická řešení na jednom místě. Zaměřujeme se na správu nemovitostí, technické a provozní služby, administrativu, služby pro domácnosti, polygrafii a také pohybové aktivity prostřednictvím Pilates studia.'
];

const OBLASTI = [
  {
    id: 'nemovitosti', nazev: 'Nemovitosti a správa objektů', foto: 'photo-1610286986642-057ece0c3656',
    text: 'Zajišťujeme služby spojené s péčí o nemovitosti a jejich každodenním provozem. Pomáháme vlastníkům, správcům budov, SVJ i firmám s organizací údržby, kontrolou objektů a zajištěním souvisejících služeb.'
  },
  {
    id: 'technicke', nazev: 'Technické a provozní služby', foto: 'photo-1645651964715-d200ce0939cc',
    text: 'Nabízíme technickou a provozní podporu podle potřeb zákazníka. Pomáháme s organizací údržby, vybranými technickými činnostmi, drobnými opravami a zajištěním potřebných servisních služeb v rozsahu našich oprávnění.'
  },
  {
    id: 'administrativa', nazev: 'Administrativa a organizace', foto: 'photo-1583521214690-73421a1829a9',
    text: 'Poskytujeme administrativní a organizační podporu podnikatelům, firmám a dalším subjektům. Pomáháme s přípravou dokumentů, organizací činností, koordinací služeb a běžným administrativním zajištěním.'
  },
  {
    id: 'pilates', nazev: 'SEIWILL PILATES', foto: 'photo-1783841193384-4269c68aa050',
    text: 'Součástí SEIWILL INDUSTRIES bude také Pilates studio, které povede naše instruktorka Martina Seidlová.',
    uvodSeznamu: 'Nabídneme lekce Pilates zaměřené na:',
    seznam: [
      'posílení hlubokého stabilizačního systému,', 'zlepšení držení těla,', 'rozvoj flexibility a mobility,',
      'koordinaci pohybu,', 'posílení a celkové zpevnění těla,', 'zdravé pohybové návyky.'
    ],
    dovetek: 'Cílem lekcí je nabídnout příjemné prostředí pro pravidelný pohyb, posílení těla a zlepšení celkové kondice.'
  },
  {
    id: 'domacnosti', nazev: 'Služby pro domácnosti', foto: 'photo-1554995207-c18c203602cb',
    text: 'Pomáháme jednotlivcům a domácnostem s vybranými praktickými potřebami. Nabídku přizpůsobujeme konkrétním požadavkům zákazníků a charakteru požadované služby.'
  },
  {
    id: 'polygrafie', nazev: 'Polygrafie a tisk', foto: 'photo-1693031630146-568e2f72db0e',
    text: 'Zajišťujeme služby v oblasti tisku, kopírování, grafických podkladů, knihařského zpracování a související polygrafické výroby. Pomáháme firmám i jednotlivcům s přípravou a zpracováním tiskovin a dalších materiálů.'
  }
];

const PRISTUP = [
  'Věříme, že kvalitní služby začínají spolehlivostí, komunikací a individuálním přístupem.',
  'Každou poptávku posuzujeme podle konkrétních potřeb zákazníka. Hledáme vhodné řešení, dbáme na dohodnuté podmínky a usilujeme o dlouhodobou spolupráci.',
  'Nechceme se omezovat pouze na jednu oblast podnikání. SEIWILL INDUSTRIES postupně rozvíjí své činnosti, rozšiřuje nabídku a buduje spolupráci s odborníky a obchodními partnery.'
];

const KONTAKT = [
  'Ať už hledáte pomoc se správou nemovitosti, technické služby, administrativní podporu, tiskové služby nebo chcete začít s Pilates, neváhejte nás kontaktovat.',
  'Rádi s vámi probereme vaše požadavky a možnosti spolupráce.'
];

/* Města kolem Nového Jičína: [název, šířka, délka, strana popisku]. */
const STRED = [49.5944, 18.0103];
const MESTA = [
  ['Kopřivnice', 49.5995, 18.1448, 'r'], ['Příbor', 49.6409, 18.1450, 'r'], ['Frenštát p. R.', 49.5483, 18.2108, 'r'],
  ['Valašské Meziříčí', 49.4718, 17.9711, 'l'], ['Rožnov p. R.', 49.4585, 18.1430, 'r'], ['Hranice', 49.5480, 17.7347, 'r'],
  ['Odry', 49.6625, 17.8308, 'l'], ['Fulnek', 49.7124, 17.9032, 'l'], ['Bílovec', 49.7564, 18.0158, 'l'],
  ['Studénka', 49.7234, 18.0786, 'r'], ['Frýdek-Místek', 49.6853, 18.3484, 'l'], ['Ostrava', 49.8209, 18.2625, 'r']
];

/* ---------- návrhy ---------- */

const NAVRHY = [
  {
    id: 'a', nazev: 'Rám',
    popis: 'Bez fotek. Stojí na širokém písmu, jaké má logo, a na jeho rohovém rámu s oranžovým pruhem.',
    pismo: 'Archivo – v nadpisech rozšířený řez',
    ukazka: "font-family:'Archivo',sans-serif;font-stretch:125%;font-weight:700;text-transform:uppercase",
    fonty: 'family=Archivo:wdth,wght@62..125,400..800',
    paleta: [['Grafit', '#17191C'], ['Břidlice', '#202328'], ['Linka', '#363A41'], ['Papír', '#F1EFEA'], ['Kouř', '#A3A8AF'], ['Oranžová z loga', '#ED6F13']],
    logo: 'logo-svetle.png', pas: true
  },
  {
    id: 'b', nazev: 'Směna',
    popis: 'Fotka přes celou obrazovku, střídání snímků a běžící pás. Nejblíž k rmlstav.cz, jen potmě.',
    pismo: 'Barlow Condensed v nadpisech, Barlow v textu',
    ukazka: "font-family:'Barlow Condensed',sans-serif;font-weight:600;text-transform:uppercase;font-size:1.25em",
    fonty: 'family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600;700',
    paleta: [['Půlnoc', '#0C1216'], ['Ocel', '#131C22'], ['Linka', '#25323B'], ['Mlha', '#E9EEF1'], ['Modrošedá', '#8FA3B1'], ['Oranžová z loga', '#ED6F13']],
    logo: 'logo-svetle.png', pas: true
  },
  {
    id: 'c', nazev: 'Den',
    popis: 'Tmavý úvod s fotkou, zbytek stránky světlý a vzdušný. Působí nejpřístupněji.',
    pismo: 'Figtree',
    ukazka: "font-family:'Figtree',sans-serif;font-weight:800",
    fonty: 'family=Figtree:wght@400;500;600;700;800',
    paleta: [['Inkoust', '#14171A'], ['Bílá', '#FFFFFF'], ['Světle šedá', '#F1F3F5'], ['Linka', '#D9DEE3'], ['Šedý text', '#5C6670'], ['Oranžová z loga', '#ED6F13']],
    logo: 'logo-svetle.png', pas: false
  },
  {
    id: 'd', nazev: 'Klid',
    popis: 'Nejtišší varianta: tenké písmo, hodně místa, teplá čerň. Rozcestník oblastí je hned v úvodu.',
    pismo: 'Hanken Grotesk – tenký řez v nadpisech',
    ukazka: "font-family:'Hanken Grotesk',sans-serif;font-weight:300;font-size:1.15em",
    fonty: 'family=Hanken+Grotesk:wght@300;400;500;600',
    paleta: [['Antracit', '#151413'], ['Uhel', '#1D1B19'], ['Linka', '#34302B'], ['Písek', '#E6DFD3'], ['Kámen', '#958D82'], ['Oranžová z loga', '#ED6F13']],
    logo: 'logo-svetle.png', pas: false
  }
];

/* ---------- společné kusy ---------- */

const telHref = 'tel:' + TEL.replace(/\s/g, '');
const pilatesDetail = (o) => o.seznam
  ? `<p>${o.uvodSeznamu}</p><ul>${o.seznam.map((s) => `<li>${s}</li>`).join('')}</ul><p>${o.dovetek}</p>` : '';

function hlava(v) {
  return `<header class="hlava"><div class="obal hlava__in">
  <a class="logo" href="#top"><img src="../assets/${v.logo}" alt="SEIWILL INDUSTRIES" width="1200" height="400"></a>
  <nav class="menu" aria-label="Hlavní"><a href="#sluzby">Služby</a><a href="#svj">Pro SVJ</a><a href="#oblast">Kde působíme</a><a href="#kontakt">Kontakt</a></nav>
  <a class="hlava__tel" href="${telHref}">${TEL}</a>
</div></header>`;
}

function pas() {
  const skupina = `<span class="pas__skupina">${OBLASTI.map((o) => `<span>${o.nazev}</span>`).join('')}</span>`;
  return `<div class="pas" aria-hidden="true"><div class="pas__beh">${skupina}${skupina}</div></div>`;
}

function mapa() {
  const KM = 5; // px na kilometr, 30 km = 150 px
  const body = MESTA.map(([jmeno, lat, lon, strana]) => {
    const x = Math.round(200 + (lon - STRED[1]) * 72.1 * KM);
    const y = Math.round(200 - (lat - STRED[0]) * 111.2 * KM);
    const tx = strana === 'r' ? x + 8 : x - 8;
    return `<circle class="mapa__mesto" cx="${x}" cy="${y}" r="3"/><text x="${tx}" y="${y + 4}"${strana === 'l' ? ' text-anchor="end"' : ''}>${jmeno}</text>`;
  }).join('');
  return `<svg viewBox="0 0 400 400" role="img" aria-label="Schéma oblasti: Nový Jičín a okolí do 30 kilometrů">
  <circle class="mapa__kruh" cx="200" cy="200" r="150"/><circle class="mapa__kruh mapa__kruh--pul" cx="200" cy="200" r="75"/>
  ${body}
  <circle class="mapa__stred" cx="200" cy="200" r="6"/><text class="mapa__hlavni" x="200" y="224" text-anchor="middle">Nový Jičín</text>
  <text class="mapa__mira" x="200" y="46" text-anchor="middle">30 km</text><text class="mapa__mira" x="200" y="289" text-anchor="middle">15 km</text>
</svg>`;
}

function spolecne() {
  return `
<section class="sekce o-nas" id="o-nas"><div class="obal dvoj">
  <h2>${SLOGAN}</h2>
  <div class="text">${O_NAS.map((p) => `<p>${p}</p>`).join('')}</div>
</div></section>`;
}

function zbytek(v) {
  return `
<section class="sekce svj" id="svj"><div class="obal dvoj">
  <div class="text">
    <h2>Pro SVJ a správce domů</h2>
    <p>Pomáháme vlastníkům, správcům budov, SVJ i firmám s organizací údržby, kontrolou objektů a zajištěním souvisejících služeb.</p>
  </div>
  <form class="formular" novalidate>
    <h3>Hlášení závad</h3>
    <p>Bydlíte v domě, o který se staráme? Napište, co nefunguje.</p>
    <label>Adresa domu<input type="text" name="adresa"></label>
    <label>Co je potřeba opravit<textarea name="zavada" rows="3"></textarea></label>
    <label>Telefon nebo e-mail<input type="text" name="kontakt"></label>
    <button class="tl tl--hlavni" type="submit">Odeslat hlášení</button>
    <p class="formular__stav" role="status"></p>
  </form>
</div></section>

<section class="sekce pristup" id="pristup"><div class="obal dvoj">
  <h2>Náš přístup</h2>
  <div class="text"><p class="vyrazne">${PRISTUP[0]}</p><p>${PRISTUP[1]}</p><p>${PRISTUP[2]}</p></div>
</div></section>

<section class="sekce oblast" id="oblast"><div class="obal dvoj">
  <div class="text">
    <h2>Kde působíme</h2>
    <p>Působíme především v Moravskoslezském kraji a podle charakteru zakázky také v dalších částech České republiky.</p>
    <p class="oblast__pozn">Nejčastěji nás potkáte v Novém Jičíně a do 30 km okolo.</p>
  </div>
  <div class="mapa">${mapa()}</div>
</div></section>

<section class="sekce kontakt" id="kontakt"><div class="obal dvoj">
  <div class="text">
    <h2>Máte zájem o spolupráci?</h2>
    ${KONTAKT.map((p) => `<p>${p}</p>`).join('')}
    <ul class="kontakty">
      <li><span>Telefon</span><a href="${telHref}">${TEL}</a></li>
      <li><span>WhatsApp</span><a href="#kontakt">${TEL}</a></li>
      <li><span>E-mail</span><a href="mailto:${MAIL}">${MAIL}</a></li>
    </ul>
  </div>
  <form class="formular" novalidate>
    <h3>Napište nám</h3>
    <label>Jméno<input type="text" name="jmeno" autocomplete="name"></label>
    <label>Telefon nebo e-mail<input type="text" name="kontakt"></label>
    <label>Zpráva<textarea name="zprava" rows="4"></textarea></label>
    <button class="tl tl--hlavni" type="submit">Odeslat zprávu</button>
    <p class="formular__stav" role="status"></p>
  </form>
</div></section>

<footer class="pata"><div class="obal pata__in">
  <img src="../assets/${v.logo}" alt="" width="1200" height="400">
  <p><strong>SEIWILL INDUSTRIES s.r.o.</strong><br>${SLOGAN}</p>
  <p>IČO a sídlo doplníme po založení společnosti.</p>
  <p class="pata__profily"><a href="#top">Google Mapy</a><a href="#top">Firmy.cz</a><a href="#top">Instagram</a></p>
</div></footer>`;
}

/* ---------- úvody a oblasti, každý návrh po svém ---------- */

const UVOD = {
  a: () => `<section class="uvod uvod--ram"><div class="obal"><div class="ram">
  <h1>${HESLO.map((s) => `<span>${s}</span>`).join(' ')}</h1>
  <p class="uvod__slogan">${SLOGAN}</p>
  <p class="uvod__akce"><a class="tl tl--hlavni" href="#kontakt">Napište nám</a><a class="tl" href="${telHref}">Zavolat ${TEL}</a></p>
</div></div></section>`,

  b: () => {
    const snimky = [
      [OBLASTI[0].foto, 'Bytový dům', HESLO.join(' ')],
      [OBLASTI[1].foto, 'Nářadí v dílně', SLOGAN],
      [OBLASTI[5].foto, 'Velkoformátový tisk', 'Praktická řešení na jednom místě.']
    ];
    return `<section class="kino" aria-roledescription="carousel" aria-label="Úvod">
  <div class="kino__pas">${snimky.map(([id, alt, text], i) => `
    <div class="kino__snimek" role="group" aria-label="Snímek ${i + 1} ze ${snimky.length}">
      <img src="${foto(id, 1800)}" alt="${alt}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      <div class="obal">${i ? `<p class="kino__text">${text}</p>` : `<h1 class="kino__text">${text}</h1>`}</div>
    </div>`).join('')}
  </div>
  <div class="obal kino__ovladani">
    <p class="kino__akce"><a class="tl tl--hlavni" href="#kontakt">Napište nám</a></p>
    <div class="kino__tlacitka">
      <button type="button" data-posun="-1" aria-label="Předchozí snímek">←</button>
      <button type="button" data-posun="1" aria-label="Další snímek">→</button>
    </div>
  </div>
</section>`;
  },

  c: () => `<section class="uvod uvod--deleny">
  <div class="uvod__text"><div>
    <h1>${HESLO.join(' ')}</h1>
    <p class="uvod__slogan">${SLOGAN}</p>
    <p class="uvod__akce"><a class="tl tl--hlavni" href="#kontakt">Napište nám</a><a class="tl" href="${telHref}">Zavolat</a></p>
  </div></div>
  <div class="uvod__foto"><img src="${foto(OBLASTI[0].foto, 1400)}" alt="Bytový dům" fetchpriority="high"></div>
</section>`,

  d: () => `<section class="uvod uvod--klid"><div class="obal">
  <h1>${HESLO.map((s) => `<span>${s}</span>`).join(' ')}</h1>
  <p class="uvod__slogan">${SLOGAN}</p>
  <nav class="rozcestnik" aria-label="Oblasti činnosti">
    ${OBLASTI.map((o) => `<a href="#${o.id}">${o.nazev}</a>`).join('')}
  </nav>
</div></section>`
};

const OBLASTI_HTML = {
  a: () => `<ul class="radky">${OBLASTI.map((o) => `
  <li id="${o.id}"><h3>${o.nazev}</h3><div class="text"><p>${o.text}</p>${pilatesDetail(o)}</div></li>`).join('')}</ul>`,

  b: () => `<ul class="dlazdice">${OBLASTI.map((o) => `
  <li id="${o.id}"><img src="${foto(o.foto, 900)}" alt="" loading="lazy"><div><h3>${o.nazev}</h3><p>${o.text}</p></div></li>`).join('')}</ul>`,

  c: () => `<ul class="mrizka">${OBLASTI.map((o) => `
  <li id="${o.id}"><h3>${o.nazev}</h3><p>${o.text}</p></li>`).join('')}</ul>`,

  d: () => `<div class="rozbal">${OBLASTI.map((o, i) => `
  <details id="${o.id}" name="oblasti"${i ? '' : ' open'}><summary><h3>${o.nazev}</h3></summary><div class="text"><p>${o.text}</p>${pilatesDetail(o)}</div></details>`).join('')}</div>`
};

/* ---------- skládání stránek ---------- */

const SKRIPT = `<script>
document.querySelectorAll('.formular').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    f.querySelector('.formular__stav').textContent = 'Tohle je návrh, zprávy se zatím neodesílají.';
  });
});
(function () {
  var pas = document.querySelector('.kino__pas');
  if (!pas) return;
  var klid = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function posun(o) {
    var n = pas.children.length, i = Math.round(pas.scrollLeft / pas.clientWidth);
    pas.scrollTo({ left: ((i + o + n) % n) * pas.clientWidth, behavior: klid ? 'auto' : 'smooth' });
  }
  var casovac = klid ? null : setInterval(function () { posun(1); }, 7000);
  document.querySelectorAll('[data-posun]').forEach(function (b) {
    b.addEventListener('click', function () { clearInterval(casovac); posun(Number(b.dataset.posun)); });
  });
  pas.addEventListener('pointerdown', function () { clearInterval(casovac); });
})();
</script>`;

function lista(aktivni) {
  return `<nav class="navrhy-lista" aria-label="Přepínání návrhů"><a href="../">Přehled</a>${NAVRHY.map((n) =>
    `<a href="../${n.id}/"${n.id === aktivni ? ' aria-current="page"' : ''}>${n.id.toUpperCase()}</a>`).join('')}</nav>`;
}

function stranka(v) {
  return `<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Seiwill Industries – návrh ${v.id.toUpperCase()} (${v.nazev})</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${v.fonty}&display=swap">
<link rel="stylesheet" href="../assets/zaklad.css">
<link rel="stylesheet" href="../assets/${v.id}.css">
</head>
<body class="navrh-${v.id}" id="top">
${hlava(v)}
<main>
${UVOD[v.id]()}
${v.pas ? pas() : ''}
${spolecne()}
<section class="sekce sluzby" id="sluzby"><div class="obal">
  <h2>Naše oblasti činnosti</h2>
  ${OBLASTI_HTML[v.id]()}
</div></section>
${zbytek(v)}
</main>
${lista(v.id)}
${SKRIPT}
</body>
</html>
`;
}

function prehled() {
  return `<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Seiwill Industries – čtyři návrhy webu</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${NAVRHY.map((n) => n.fonty).join('&')}&display=swap">
<link rel="stylesheet" href="assets/prehled.css">
</head>
<body>
<main>
  <img class="logo" src="assets/logo-tmave.png" alt="SEIWILL INDUSTRIES" width="1200" height="400">
  <h1>Čtyři směry, kterými se web může vydat</h1>
  <p class="perex">Všechny čtyři mají stejné texty a stejné části stránky. Liší se barvami, písmem a tím, jak vypadá úvod a přehled oblastí. Otevři si je na mobilu i na počítači a řekni, který je ti nejbližší – klidně i „úvod z B, zbytek z D“.</p>
  <ol class="navrhy">${NAVRHY.map((n) => `
    <li>
      <a class="navrh" href="${n.id}/">
        <span class="navrh__pismeno">${n.id.toUpperCase()}</span>
        <span class="navrh__telo">
          <span class="navrh__nazev">${n.nazev}</span>
          <span class="navrh__popis">${n.popis}</span>
          <span class="navrh__ukazka" style="background:${n.paleta[0][1]};color:${n.paleta[3][1] === '#D9DEE3' ? '#FFFFFF' : n.paleta[3][1]}"><span style="${n.ukazka}">Služby. Správa. Technická řešení.</span></span>
          <span class="navrh__pismo">Písmo: ${n.pismo}</span>
          <span class="navrh__paleta">${n.paleta.map(([jmeno, hex]) => `<span><i style="background:${hex}"></i>${jmeno}<br><code>${hex}</code></span>`).join('')}</span>
        </span>
      </a>
    </li>`).join('')}
  </ol>
  <h2>Co je v návrzích jen dočasně</h2>
  <ul class="pozn">
    <li>Fotky v návrzích B a C jsou z fotobanky. Na hotový web patří vlastní.</li>
    <li>Telefon a e-mail jsou vymyšlené, formuláře nic neodesílají.</li>
    <li>Krátké texty u části pro SVJ, hlášení závad a mapy jsou pracovní – přepiš si je po svém.</li>
    <li>Mapa je schéma podle skutečných vzdáleností, ne výřez z map.</li>
  </ul>
</main>
</body>
</html>
`;
}

for (const v of NAVRHY) {
  const dir = path.join(OUT, v.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), stranka(v));
}
fs.writeFileSync(path.join(OUT, 'index.html'), prehled());
console.log('Hotovo: ' + NAVRHY.map((v) => 'navrhy/' + v.id + '/').join(', ') + ', navrhy/index.html');
