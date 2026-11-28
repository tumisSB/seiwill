/*
 * Průvodce dotazníkem. Čte window.DOTAZNIK (viz otazky-1.js), odpovědi drží
 * v localStorage a na konci je vydá jako text se strojově čitelným blokem.
 * Nic neodesílá na žádný server.
 */
(function () {
  'use strict';

  const D = window.DOTAZNIK;
  const app = document.getElementById('app');
  const KLIC = 'dotaznik:' + D.id + ':v' + D.verze;
  const NEVIM = 'nevim';
  const NEVIM_TEXT = 'Nevím / nechám na vás';
  const POCET = D.obrazovky.length;
  const SHRNUTI = POCET + 1;
  const LIBI = [['ano', 'Líbí'], ['jedno', 'Je mi to jedno'], ['ne', 'Nelíbí']];

  const stav = nacti();

  /* ---------- úložiště ---------- */

  function nacti() {
    try {
      const s = JSON.parse(localStorage.getItem(KLIC));
      if (s && s.a && typeof s.a === 'object') {
        return { a: s.a, krok: Math.min(Math.max(Number(s.krok) || 0, 0), SHRNUTI) };
      }
    } catch (e) { /* poškozená nebo nedostupná data – začneme načisto */ }
    return { a: {}, krok: 0 };
  }

  function uloz() {
    try { localStorage.setItem(KLIC, JSON.stringify(stav)); } catch (e) { /* např. anonymní režim */ }
  }

  function nastav(id, hodnota) {
    const prazdne = hodnota == null ||
      (typeof hodnota === 'string' && !hodnota.trim()) ||
      (Array.isArray(hodnota) && !hodnota.length) ||
      (typeof hodnota === 'object' && !Array.isArray(hodnota) && !Object.keys(hodnota).length);
    if (prazdne) delete stav.a[id]; else stav.a[id] = hodnota;
    uloz();
  }

  /* ---------- pomůcky ---------- */

  function h(tag, attrs, deti) {
    const el = document.createElement(tag);
    for (const k in (attrs || {})) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    (deti || []).forEach(function (d) {
      if (d != null) el.appendChild(typeof d === 'string' ? document.createTextNode(d) : d);
    });
    return el;
  }

  function viditelna(q) { return !q.kdyz || !!q.kdyz(stav.a); }

  function popisek(q, id) {
    if (id === NEVIM) return q.nevimText || NEVIM_TEXT;
    const m = (q.moznosti || []).find(function (x) { return x.id === id; });
    return m ? m.text : id;
  }

  /* Odpověď na otázku jako čitelný text, nebo null když chybí. */
  function hodnotaText(q) {
    const v = stav.a[q.id];
    if (v == null) return null;
    if (q.typ === 'jedna') return popisek(q, v);
    if (q.typ === 'vice') return v.length ? v.map(function (x) { return popisek(q, x); }).join('; ') : null;
    if (q.typ === 'barvy') return v.length ? v.join(', ') : null;
    if (q.typ === 'libi') {
      const casti = [];
      LIBI.forEach(function (par) {
        const jmena = q.polozky
          .filter(function (p) { return v[p.id] === par[0]; })
          .map(function (p) { return p.kratce || p.text; });
        if (jmena.length) casti.push(par[1].toLowerCase() + ': ' + jmena.join(', '));
      });
      return casti.length ? casti.join(' | ') : null;
    }
    return String(v).trim() || null;
  }

  /* ---------- navigace ---------- */

  function jdi(k) {
    stav.krok = Math.min(Math.max(k, 0), SHRNUTI);
    uloz();
    history.pushState({ k: stav.krok }, '');
    vykresli();
  }

  window.addEventListener('popstate', function (e) {
    if (e.state && typeof e.state.k === 'number') {
      stav.krok = e.state.k;
      uloz();
      vykresli();
    }
  });

  function vykresli() {
    const k = stav.krok;
    app.textContent = '';
    if (k === 0) uvod();
    else if (k === SHRNUTI) shrnuti();
    else obrazovka(D.obrazovky[k - 1], k);
    window.scrollTo(0, 0);
    const nadpis = app.querySelector('h1');
    if (nadpis) nadpis.focus({ preventScroll: true });
  }

  /* ---------- metr (ukazatel postupu) ---------- */

  function metr(k) {
    const dily = D.obrazovky.map(function (o, i) {
      const c = i + 1;
      return h('li', { class: 'metr__dil' + (c < k ? ' je-hotovo' : '') + (c === k ? ' je-ted' : '') }, [
        h('button', {
          type: 'button', text: String(c),
          'aria-label': 'Část ' + c + ': ' + o.nazev,
          'aria-current': c === k ? 'step' : null,
          onclick: function () { jdi(c); }
        })
      ]);
    });
    dily.push(h('li', { class: 'metr__dil metr__dil--konec' + (k === SHRNUTI ? ' je-ted' : '') }, [
      h('button', {
        type: 'button', text: 'Shrnutí',
        'aria-current': k === SHRNUTI ? 'step' : null,
        onclick: function () { jdi(SHRNUTI); }
      })
    ]));
    return h('header', { class: 'hlava' }, [
      h('nav', { class: 'metr', 'aria-label': 'Postup dotazníkem' }, [h('ol', { class: 'metr__pas' }, dily)])
    ]);
  }

  /* ---------- úvod ---------- */

  function uvod() {
    const rozpracovano = Object.keys(stav.a).length > 0;
    app.appendChild(metr(0));
    app.appendChild(h('main', { class: 'list list--uvod' }, [
      h('h1', { tabindex: '-1', text: D.uvod.nadpis }),
      h('p', { class: 'perex', text: D.uvod.text }),
      h('ul', { class: 'body' }, D.uvod.body.map(function (b) { return h('li', { text: b }); })),
      h('div', { class: 'uvod__akce' }, [
        h('button', {
          type: 'button', class: 'tl tl--hlavni tl--velke',
          text: rozpracovano ? 'Pokračovat ve vyplňování' : 'Začít',
          onclick: function () { jdi(1); }
        })
      ])
    ]));
  }

  /* ---------- obrazovka s otázkami ---------- */

  function obrazovka(o, k) {
    const bloky = o.otazky.map(function (q) { return { q: q, el: otazka(q, obnov) }; });

    function obnov() {
      bloky.forEach(function (b) { b.el.hidden = !viditelna(b.q); });
    }

    const main = h('main', { class: 'list' }, [
      h('p', { class: 'list__cast', text: 'Část ' + k + ' z ' + POCET }),
      h('h1', { tabindex: '-1', text: o.nazev }),
      o.popis ? h('p', { class: 'perex', text: o.popis }) : null,
      o.odkaz ? h('p', { class: 'list__odkaz' }, [
        h('a', { href: o.odkaz.url, target: '_blank', rel: 'noopener', text: o.odkaz.text })
      ]) : null
    ]);
    bloky.forEach(function (b) { main.appendChild(b.el); });
    main.appendChild(poznamka(o));
    obnov();

    app.appendChild(metr(k));
    app.appendChild(main);
    app.appendChild(h('footer', { class: 'kroky' }, [
      h('div', { class: 'kroky__uvnitr' }, [
        h('button', { type: 'button', class: 'tl tl--tichy', text: 'Zpět', onclick: function () { jdi(k - 1); } }),
        h('span', { class: 'kroky__stav', text: 'Ukládá se samo' }),
        h('button', {
          type: 'button', class: 'tl tl--hlavni',
          text: k === POCET ? 'Zobrazit shrnutí' : 'Dál',
          onclick: function () { jdi(k + 1); }
        })
      ])
    ]));
  }

  function poznamka(o) {
    const id = 'pozn__' + o.id;
    const pole = h('textarea', {
      rows: '3', 'aria-label': 'Poznámka k části ' + o.nazev,
      oninput: function () { nastav(id, pole.value); }
    });
    pole.value = stav.a[id] || '';
    return h('details', { class: 'poznamka', open: !!stav.a[id] }, [
      h('summary', { text: 'Chci k téhle části něco dopsat' }),
      pole
    ]);
  }

  function otazka(q, poZmene) {
    const idNadpisu = 'q-' + q.id;
    const box = h('section', { class: 'otazka otazka--' + q.typ, role: 'group', 'aria-labelledby': idNadpisu }, [
      h('h2', { id: idNadpisu, text: q.text }),
      q.napoveda ? h('p', { class: 'otazka__napoveda', text: q.napoveda }) : null
    ]);
    TYPY[q.typ](q, box, poZmene);
    return box;
  }

  /* ---------- typy otázek ---------- */

  function volba(q, druh, m, vybrano, zmena) {
    const input = h('input', { type: druh, name: 'o-' + q.id, value: m.id });
    input.checked = !!vybrano;
    input.addEventListener('change', zmena);
    return h('label', {
      class: 'volba' + (m.id === NEVIM ? ' volba--nevim' : '') +
        (m.nahled || m.ukazka ? ' volba--obrazek' : '') + (vybrano ? ' je-vybrano' : '')
    }, [
      m.nahled ? nahled(m.nahled) : null,
      m.ukazka ? h('span', { class: 'ukazka', style: m.ukazka.styl, text: m.ukazka.text, 'aria-hidden': 'true' }) : null,
      h('span', { class: 'volba__radek' }, [
        input,
        h('span', { class: 'volba__znak volba__znak--' + druh, 'aria-hidden': 'true' }),
        h('span', { class: 'volba__text' }, [
          h('span', { class: 'volba__nazev', text: m.text }),
          m.popis ? h('span', { class: 'volba__popis', text: m.popis }) : null
        ])
      ])
    ]);
  }

  /* Zmenšenina úvodní stránky v daném stylu; tvary kreslí CSS. */
  function nahled(jmeno) {
    return h('span', { class: 'nahled nahled--' + jmeno, 'aria-hidden': 'true' }, [
      h('span', { class: 'nahled__menu' }),
      h('span', { class: 'nahled__nadpis' }),
      h('span', { class: 'nahled__nadpis nahled__nadpis--kratsi' }),
      h('span', { class: 'nahled__tlacitko' })
    ]);
  }

  function oznac(box) {
    box.querySelectorAll('.volba').forEach(function (l) {
      l.classList.toggle('je-vybrano', l.querySelector('input').checked);
    });
  }

  const TYPY = {
    jedna: function (q, box, poZmene) {
      const moznosti = q.moznosti.slice();
      if (q.nevim !== false) moznosti.push({ id: NEVIM, text: q.nevimText || NEVIM_TEXT });
      function zmena() {
        const vybrany = box.querySelector('input:checked');
        nastav(q.id, vybrany ? vybrany.value : null);
        oznac(box);
        poZmene();
      }
      box.appendChild(h('div', { class: 'volby' + (moznosti.some(function (m) { return m.nahled || m.ukazka; }) ? ' volby--obrazky' : '') },
        moznosti.map(function (m) { return volba(q, 'radio', m, stav.a[q.id] === m.id, zmena); })));
    },

    vice: function (q, box, poZmene) {
      const ulozene = Array.isArray(stav.a[q.id]) ? stav.a[q.id] : [];
      const zname = q.moznosti.map(function (m) { return m.id; });
      const vlastni = ulozene.filter(function (x) { return x !== NEVIM && zname.indexOf(x) < 0; });
      const hlaska = h('p', { class: 'otazka__hlaska', role: 'status' });

      function zmena(e) {
        const cil = e && e.target;
        const vsechny = Array.prototype.slice.call(box.querySelectorAll('input[type=checkbox]'));
        if (cil && cil.checked) {
          // „Nevím“ a konkrétní volby se navzájem vylučují.
          vsechny.forEach(function (i) {
            if (i !== cil && (cil.value === NEVIM || i.value === NEVIM)) i.checked = false;
          });
          const pocet = vsechny.filter(function (i) { return i.checked; }).length;
          if (q.max && pocet > q.max) {
            cil.checked = false;
            hlaska.textContent = 'Nejvýš ' + q.max + '. Nejdřív některou odškrtni.';
          } else {
            hlaska.textContent = '';
          }
        } else {
          hlaska.textContent = '';
        }
        nastav(q.id, vsechny.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }));
        oznac(box);
        poZmene();
      }

      const seznam = h('div', { class: 'volby' },
        q.moznosti.concat(vlastni.map(function (t) { return { id: t, text: t }; }))
          .map(function (m) { return volba(q, 'checkbox', m, ulozene.indexOf(m.id) >= 0, zmena); }));
      box.appendChild(seznam);

      if (q.vlastni) {
        const pole = h('input', {
          type: 'text', class: 'pridat__pole', maxlength: '80',
          placeholder: q.vlastni, 'aria-label': 'Přidat vlastní možnost'
        });
        const pridej = function () {
          const t = pole.value.trim();
          if (!t) return;
          const uzJe = Array.prototype.some.call(seznam.querySelectorAll('input'), function (i) {
            return i.value.toLowerCase() === t.toLowerCase();
          });
          pole.value = '';
          if (uzJe || t.toLowerCase() === NEVIM) return;
          const nova = volba(q, 'checkbox', { id: t, text: t }, true, zmena);
          seznam.appendChild(nova);
          zmena({ target: nova.querySelector('input') });
        };
        pole.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); pridej(); }
        });
        box.appendChild(h('div', { class: 'pridat' }, [
          pole,
          h('button', { type: 'button', class: 'tl tl--maly', text: 'Přidat', onclick: pridej })
        ]));
      }

      if (q.nevim !== false) {
        box.appendChild(h('div', { class: 'volby volby--nevim' }, [
          volba(q, 'checkbox', { id: NEVIM, text: q.nevimText || NEVIM_TEXT }, ulozene.indexOf(NEVIM) >= 0, zmena)
        ]));
      }
      box.appendChild(hlaska);
    },

    libi: function (q, box) {
      const hodnoty = Object.assign({}, stav.a[q.id]);
      box.appendChild(h('div', { class: 'libi' }, q.polozky.map(function (p) {
        const idTextu = 'l-' + q.id + '-' + p.id;
        return h('div', { class: 'libi__radek', role: 'radiogroup', 'aria-labelledby': idTextu }, [
          h('span', { class: 'libi__text', id: idTextu, text: p.text }),
          h('span', { class: 'prepinac' }, LIBI.map(function (par) {
            const input = h('input', { type: 'radio', name: 'l-' + q.id + '-' + p.id, value: par[0] });
            input.checked = hodnoty[p.id] === par[0];
            input.addEventListener('change', function () {
              hodnoty[p.id] = par[0];
              nastav(q.id, Object.assign({}, hodnoty));
            });
            return h('label', { class: 'prepinac__volba prepinac__volba--' + par[0] }, [
              input, h('span', { text: par[1] })
            ]);
          }))
        ]);
      })));
    },

    barvy: function (q, box) {
      let barvy = Array.isArray(stav.a[q.id]) ? stav.a[q.id].slice() : [];
      const MAX = 4;
      const seznam = h('div', { class: 'barvy' });
      const pridat = h('button', {
        type: 'button', class: 'tl tl--maly', text: 'Přidat barvu',
        onclick: function () {
          barvy.push('#808080');
          nastav(q.id, barvy.slice());
          kresli();
          const posledni = seznam.querySelectorAll('input[type=color]');
          posledni[posledni.length - 1].focus();
        }
      });
      function kresli() {
        seznam.textContent = '';
        barvy.forEach(function (b, i) {
          const kod = h('span', { class: 'barva__kod', text: b });
          const input = h('input', { type: 'color', value: b, 'aria-label': 'Barva ' + (i + 1) });
          input.addEventListener('input', function () {
            barvy[i] = input.value;
            kod.textContent = input.value;
            nastav(q.id, barvy.slice());
          });
          seznam.appendChild(h('span', { class: 'barva' }, [
            input, kod,
            h('button', {
              type: 'button', class: 'barva__pryc', text: '×', 'aria-label': 'Odebrat barvu ' + (i + 1),
              onclick: function () { barvy.splice(i, 1); nastav(q.id, barvy.slice()); kresli(); }
            })
          ]));
        });
        pridat.hidden = barvy.length >= MAX;
      }
      kresli();
      box.appendChild(seznam);
      box.appendChild(pridat);
    },

    text: function (q, box) {
      const pole = h('input', {
        type: 'text', class: 'pole', placeholder: q.zastupny || null, 'aria-labelledby': 'q-' + q.id,
        oninput: function () { nastav(q.id, pole.value); }
      });
      pole.value = stav.a[q.id] || '';
      box.appendChild(pole);
    },

    dlouhy: function (q, box) {
      const pole = h('textarea', {
        class: 'pole', rows: '4', placeholder: q.zastupny || null, 'aria-labelledby': 'q-' + q.id,
        oninput: function () { nastav(q.id, pole.value); }
      });
      pole.value = stav.a[q.id] || '';
      box.appendChild(pole);
    }
  };

  /* ---------- export ---------- */

  function sestavExport() {
    const radky = [D.nazev.toUpperCase(), 'Vyplněno ' + new Date().toLocaleDateString('cs-CZ'), ''];
    const data = {};
    let bezOdpovedi = 0;

    D.obrazovky.forEach(function (o, i) {
      radky.push((i + 1) + ') ' + o.nazev.toUpperCase());
      o.otazky.filter(viditelna).forEach(function (q) {
        const t = hodnotaText(q);
        if (t == null) { bezOdpovedi++; return; }
        data[q.id] = stav.a[q.id];
        radky.push('- ' + (q.kratce || q.text) + ': ' + t);
      });
      const pozn = stav.a['pozn__' + o.id];
      if (pozn) {
        data['pozn__' + o.id] = pozn;
        radky.push('- Poznámka: ' + pozn.trim());
      }
      radky.push('');
    });

    radky.push('--- data pro načtení, prosím nemazat ---');
    radky.push(JSON.stringify({ d: D.id, v: D.verze, a: data }));
    return { text: radky.join('\n'), bezOdpovedi: bezOdpovedi };
  }

  async function zkopiruj(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = h('textarea', { class: 'mimo', readonly: true });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e2) { /* ok zůstane false */ }
      ta.remove();
      return ok;
    }
  }

  /* ---------- shrnutí ---------- */

  function shrnuti() {
    const ex = sestavExport();
    const hlaska = h('p', { class: 'odeslani__hlaska', role: 'status' });
    const rucne = h('textarea', { class: 'pole', rows: '10', readonly: true, 'aria-label': 'Text odpovědí' });
    rucne.value = ex.text;
    const rucneObal = h('details', { class: 'poznamka' }, [h('summary', { text: 'Zobrazit odpovědi jako text' }), rucne]);

    function nezkopirovano() {
      rucneObal.open = true;
      rucne.focus();
      rucne.select();
      hlaska.textContent = 'Zkopírovat se nepodařilo. Text je označený níže – zkopíruj ho ručně.';
    }

    const akce = [];
    if (navigator.share) {
      akce.push(h('button', {
        type: 'button', class: 'tl tl--hlavni tl--velke', text: 'Sdílet odpovědi',
        onclick: async function () {
          try {
            await navigator.share({ title: D.nazev, text: ex.text });
            hlaska.textContent = 'Sdíleno. Nezapomeň přiložit logo.';
          } catch (e) {
            if (e.name !== 'AbortError') hlaska.textContent = 'Sdílení se nepodařilo. Zkus Zkopírovat odpovědi.';
          }
        }
      }));
    }
    akce.push(h('button', {
      type: 'button', class: 'tl tl--velke ' + (navigator.share ? 'tl--druhy' : 'tl--hlavni'), text: 'Zkopírovat odpovědi',
      onclick: async function () {
        if (await zkopiruj(ex.text)) hlaska.textContent = 'Zkopírováno. Vlož text do zprávy a pošli ho.';
        else nezkopirovano();
      }
    }));
    akce.push(h('button', {
      type: 'button', class: 'tl tl--druhy tl--velke', text: 'Poslat e-mailem',
      onclick: async function () {
        // Dlouhý text se do odkazu mailto nevejde spolehlivě, proto ho dáváme i do schránky.
        const ok = await zkopiruj(ex.text);
        const telo = encodeURIComponent(ex.text);
        const kratke = telo.length <= 1800;
        if (!kratke && !ok) { nezkopirovano(); return; }
        hlaska.textContent = kratke
          ? 'Otevírám e-mail s odpověďmi.'
          : 'Otevírám e-mail. Odpovědi jsou zkopírované – vlož je do zprávy.';
        location.href = 'mailto:?subject=' + encodeURIComponent(D.nazev) + '&body=' +
          (kratke ? telo : encodeURIComponent('(sem vlož zkopírované odpovědi)'));
      }
    }));
    akce.push(h('button', {
      type: 'button', class: 'tl tl--druhy tl--velke', text: 'Stáhnout jako soubor',
      onclick: function () {
        const url = URL.createObjectURL(new Blob([ex.text], { type: 'text/plain;charset=utf-8' }));
        const a = h('a', { href: url, download: D.soubor });
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        hlaska.textContent = 'Soubor ' + D.soubor + ' je stažený. Pošli ho jako přílohu.';
      }
    }));

    const prehled = h('div', { class: 'prehled' }, D.obrazovky.map(function (o, i) {
      const radky = [];
      o.otazky.filter(viditelna).forEach(function (q) {
        const t = hodnotaText(q);
        radky.push(h('div', { class: 'prehled__radek' + (t == null ? ' je-prazdny' : '') }, [
          h('dt', { text: q.kratce || q.text }),
          h('dd', { text: t == null ? 'bez odpovědi' : t })
        ]));
      });
      const pozn = stav.a['pozn__' + o.id];
      if (pozn) radky.push(h('div', { class: 'prehled__radek' }, [h('dt', { text: 'Poznámka' }), h('dd', { text: pozn })]));
      return h('section', { class: 'prehled__cast' }, [
        h('div', { class: 'prehled__hlava' }, [
          h('h2', { text: o.nazev }),
          h('button', {
            type: 'button', class: 'tl tl--maly', text: 'Upravit',
            'aria-label': 'Upravit část ' + o.nazev,
            onclick: function () { jdi(i + 1); }
          })
        ]),
        h('dl', null, radky)
      ]);
    }));

    app.appendChild(metr(SHRNUTI));
    app.appendChild(h('main', { class: 'list' }, [
      h('h1', { tabindex: '-1', text: D.zaver.nadpis }),
      h('p', { class: 'perex', text: D.zaver.text }),
      ex.bezOdpovedi ? h('p', {
        class: 'list__info',
        text: 'Bez odpovědi: ' + ex.bezOdpovedi + '. Nevadí, na zbytek se doptáme.'
      }) : null,
      h('section', { class: 'odeslani', 'aria-label': 'Odeslání odpovědí' }, [
        h('div', { class: 'odeslani__akce' }, akce),
        hlaska,
        h('p', { class: 'odeslani__logo', text: D.zaver.pripominka })
      ]),
      prehled,
      rucneObal,
      h('p', { class: 'list__znovu' }, [
        h('button', {
          type: 'button', class: 'tl tl--odkaz', text: 'Smazat odpovědi a začít znovu',
          onclick: function () {
            if (!confirm('Opravdu smazat všechny odpovědi v tomto zařízení?')) return;
            stav.a = {};
            try { localStorage.removeItem(KLIC); } catch (e) { /* nic k mazání */ }
            jdi(0);
          }
        })
      ])
    ]));
  }

  /* ---------- start ---------- */

  document.title = D.nazev;
  history.replaceState({ k: stav.krok }, '');
  vykresli();
})();
