/* ZUSAMMENGELEGT beim Bauen - nicht von Hand aendern.
   1. themen/meilenstein_4/etappen_m4.js
   2. themen/meilenstein_4/anbauten.js */

/* ───────── Meilenstein 4 · Rechnen in zwei Formen ─────────

   NEU (Rike, 2026-12-06). Spezifikation: themen/meilenstein_4/thema.md.

     Etappe 1  Rechnen: Tabelle wie Rikes Whiteboard - Form, in der man
               rechnet, Ergebniskarte, Form des Ergebnisses, weitere
               Loesungen ja/nein, «Was ist zu tun?»; Pruefen je Zelle,
               Tipp je Zeile. Schritt 2 «Was fällt auf?»: die
               Vierfeldertafel aus den eigenen Antworten, Reflexion und
               Aufloesung (Rike, 2026-12-07).
     Anleitung: allein beim ersten Betreten jedes Schritts ein Pop-up,
               sonst ueber «Anleitung» (Rike, 2026-12-07).
     Etappe 2  e^z und Log: EINE Ebene, z und w darin (Rike,
               2026-12-06: «so wie wir es immer hatten»). Zuschauen e^z:
               z antippen, x wird zu e^x, y wird auf den Einheitskreis
               gewickelt, w liegt auf dem Strahl; die Rechnung daneben.
               Zuschauen Log: derselbe Weg rueckwaerts. Schaetzen e^z und
               Log: Punkt setzen, Ergebnis schaetzen, einzeichnen lassen.
     «Wo liegt w?» ist gestrichen (Rike, 2026-12-06 spaet).

   GRUPPE (Rike, 2026-12-06: «wir brauchen auch noch die gefuehrte
   Version», «wie Meilenstein 3»): gemeinsames Brett, «Weiter» nimmt
   alle mit, Leitungsseite; dazu «Ich uebe allein». OHNE Aufnahme
   («es reicht ohne Aufnahme») - aufnahme.html wird beim Bau entfernt.
   Jede Etappe traegt sich trotzdem mit Pruefen und Tipps selbst.

   UEBERNOMMEN aus meilenstein_3/etappen_m3.js und anbauten.js
   (kopiert, nicht verlinkt - Meilenstein 3 ist draussen). */
const M4 = D.m4 || {};
/* «Ich uebe allein» (wie Meilenstein 3): ein eigener Speicherplatz, damit
   Allein-Ueben und Gruppe sich nicht gegenseitig den Tisch umlegen. */
const M3_ALLEIN_HIER = !new URLSearchParams(location.search).get('raum')
  && new URLSearchParams(location.search).get('allein') === '1';
try {
  ['getItem', 'setItem', 'removeItem'].forEach(k => {
    if (Object.prototype.hasOwnProperty.call(localStorage, k)) Storage.prototype.removeItem.call(localStorage, k);
  });
} catch(_) {}
if (M3_ALLEIN_HIER){
  try {
    const umleiten = k => k === _SPEICHER ? k + ':allein' : k;
    const P = Storage.prototype;
    const g = P.getItem, st = P.setItem, rm = P.removeItem;
    P.getItem = function(k){ return g.call(this, umleiten(k)); };
    P.setItem = function(k, v){ return st.call(this, umleiten(k), v); };
    P.removeItem = function(k){ return rm.call(this, umleiten(k)); };
  } catch(_) {}
}
const M4_SEITE = 0.845;              // Hoehe : Breite der Karten
const M4_KW = 104;                   // Kartenbreite in den Plaetzen

const STIL = `
.buehne.m4{align-items:stretch}
.buehne.m4 > .haelfte{flex:1 1 0;display:flex;flex-direction:column;overflow:hidden}
.buehne.m4 > .haelfte > .marke{position:static;flex:0 0 auto}
.buehne.m4 > .haelfte > .blatt{flex:1 1 auto;min-height:0;min-width:0;overflow:hidden}
.buehne.m4 > .haelfte.rechts{flex:1.9 1 0}
.buehne.m4.bau > .haelfte.rechts{flex:0.75 1 0}
.buehne.m4 > .haelfte:first-child > .blatt.tisch{background:#8a6a45 url(eiche.jpg) center/cover;
  border-radius:0;box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)}
.buehne.m4 #feld{position:static;display:block;box-sizing:border-box;padding:2px 6px 8px;overflow:auto}
.buehne.m4 .paar > .k{width:var(--m4karte)}
.buehne.m4 .k{border-radius:0;background:transparent;box-shadow:none}
.buehne.m4 .k img{border-radius:0;
  filter:drop-shadow(0 1px 1.5px rgba(60,40,10,.22)) drop-shadow(0 4px 9px rgba(60,40,10,.22))}
.buehne.m4 .blatt[data-ort^="tisch"] > .k{width:var(--m4vorrat, var(--kb))}
.buehne.m4 .paar{position:relative;left:auto;top:auto;background:rgba(255,255,255,.55);
  border-radius:0;border:1px dashed rgba(0,0,0,.18);box-sizing:border-box}
.buehne.m4 .paar.ok{border:2px solid #3B8A4E;background:#E3F1E5}
.buehne.m4 .paar.nein{border:2px solid #B5452F;background:#F8E1DA}

.m4start{font-size:13.5px;color:var(--tinte);background:#F1EAF5;padding:5px 10px;margin:0 0 6px;
  border-left:4px solid var(--aktion)}
.m4tab{border-collapse:collapse;width:100%;font-size:13px}
.m4tab th{font-weight:600;font-size:12px;color:var(--matt);text-align:left;padding:3px 5px;
  border-bottom:1px solid rgba(0,0,0,.14);position:sticky;top:0;background:var(--karte,#fffefb);z-index:3}
.m4tab td{padding:4px 5px;border-bottom:1px solid rgba(0,0,0,.07);vertical-align:middle}
.m4tab td.rech img{width:92px;display:block;
  filter:drop-shadow(0 1px 1.5px rgba(60,40,10,.18))}
.m4ja{display:flex;gap:3px}
.m4ja button, .m4wahl button{font:inherit;font-size:12.5px;padding:3px 9px;border-radius:2px;cursor:pointer;
  border:1.4px solid var(--linie);background:#fff;color:var(--tinte)}
.m4ja button.an, .m4wahl button.an{border-color:var(--aktion);color:#fff;background:var(--aktion)}
.m4tab select{font:inherit;font-size:12px;max-width:220px;display:block;margin:2px 0;padding:2px;
  border:1px solid rgba(0,0,0,.25);border-radius:0;background:#fff}
.m4zeichen{display:inline-block;min-width:16px;font-weight:700;margin-left:3px}
.m4zeichen.ok{color:#3B8A4E}.m4zeichen.nein{color:#B5452F}
.m4tipp{font-size:12px;color:var(--tinte);background:#FFF8EC;border:1px solid rgba(0,0,0,.08);
  padding:3px 6px;margin-top:3px;max-width:260px}
.m4knopf{font:inherit;font-size:12.5px;padding:3px 12px;border-radius:2px;cursor:pointer;
  border:1.4px solid var(--aktion);background:#fff;color:var(--aktion)}
.m4knopf.voll{background:var(--aktion);color:#fff}
.m4knopf.leise{border-color:transparent;text-decoration:underline;color:var(--matt);padding:3px 4px}
.m4fuss{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0 4px}
.m4meldung{font-size:13.5px;color:var(--tinte)}
.m4meldung.ok{color:#2F6E3E;font-weight:600}

.m4tab .m4ja.form button{padding:3px 6px;font-size:12px}
.m4tab .m4formzelle{white-space:nowrap}
.m4tab tr.m4block td{font-size:12.5px;font-weight:700;color:var(--aktion);background:#F1EAF5;
  padding:5px 8px;border-bottom:none;letter-spacing:.01em}
.m4tab tr.m4block.frei td{color:#8A4B12;background:#FBF0E2}
.m4tab .m4fest{display:inline-block;font-size:12px;font-weight:600;color:var(--aktion);border:1px solid var(--aktion);
  padding:2px 7px;border-radius:2px;background:#fff}
.m4tab .m4formwahl{display:grid;grid-template-columns:auto auto auto;gap:3px 5px;align-items:center;font-size:11.5px;color:var(--matt)}
.m4tab td.m4was label{display:flex;align-items:center;gap:5px;margin:2px 0}
.m4tab td.m4was label span{font-size:12px;color:var(--matt);min-width:76px}
.m4tab td.m4was select{margin:0}
.m4tab .paar.m4zu{background:repeating-linear-gradient(135deg,rgba(0,0,0,.035) 0 6px,transparent 6px 12px);
  border:1px dashed rgba(0,0,0,.18)}
.m4tab .paar.m4zu::after{content:'erst entscheiden';display:flex;height:100%;align-items:center;justify-content:center;
  font-size:11.5px;color:var(--matt)}
.m4tafel .m4zone img{width:var(--m4karte,96px);display:block;filter:drop-shadow(0 1px 1.5px rgba(60,40,10,.18))}
.m4tafel .m4zone .m4bild{display:inline-block;margin:2px;border:2px solid transparent}
.m4tafel .m4zone .m4bild.ok{border-color:#3B8A4E}.m4tafel .m4zone .m4bild.nein{border-color:#B5452F}
.m4tafel .m4zone{display:flex;flex-wrap:wrap;align-content:flex-start}
.m4refl{padding:8px 12px;font-size:14px;line-height:1.55;color:var(--tinte);display:flex;flex-direction:column;gap:8px}
.m4refl textarea{width:100%;min-height:110px;font:inherit;font-size:14px;padding:6px;box-sizing:border-box;
  border:1px solid rgba(0,0,0,.25);border-radius:0}
.m4offen{font-size:13px;color:var(--matt);margin-top:6px}
.m4hilfeknopf{font:inherit;font-size:12.5px;padding:3px 10px;border-radius:2px;cursor:pointer;
  border:1.4px solid var(--matt);background:#fff;color:var(--matt);margin-left:auto}
.m4pop{position:fixed;inset:0;background:rgba(43,38,34,.45);z-index:50;display:flex;align-items:center;justify-content:center}
.m4pop > div{background:#fffefb;max-width:520px;width:calc(100% - 40px);padding:18px 22px 16px;
  box-shadow:0 10px 40px rgba(0,0,0,.3);border-top:5px solid var(--aktion);font-size:14.5px;line-height:1.55;color:var(--tinte)}
.m4pop h3{margin:0 0 2px;font-size:13px;font-weight:600;color:var(--matt);letter-spacing:.02em}
.m4pop h4{margin:0 0 10px;font-size:18px}
.m4pop ol{margin:0 0 14px;padding-left:22px}.m4pop li{margin:4px 0}
.m4pop .m4knopf{font-size:14px;padding:5px 16px}
.m4tafel{display:grid;grid-template-columns:auto 1fr 1fr;gap:6px}
.m4tafel .kopf{font-size:13px;font-weight:600;color:var(--matt);padding:4px;align-self:end;text-align:center}
.m4tafel .zeile{font-size:13px;font-weight:600;color:var(--matt);writing-mode:vertical-rl;transform:rotate(180deg);
  text-align:center;padding:4px 2px}
.m4zone{background:#F1EAF5;border:1px solid rgba(0,0,0,.07);padding:6px;min-height:120px}
.m4zone.diag{background:#EAE2F1}
.m4gitter{display:grid;gap:4px;justify-content:start}
.m4gitter.feld{position:static;padding:0;border:none;background:none;height:auto;min-height:0}

.m4bau{display:flex;flex-direction:column;gap:6px;padding:4px 6px}
.m4zoom{display:flex;gap:4px;align-items:center;font-size:12.5px;color:var(--matt)}
.m4zoom button{font:inherit;font-size:16px;font-weight:600;width:30px;height:28px;padding:0;cursor:pointer;
  border:1.4px solid var(--linie);background:#fff;color:var(--tinte);border-radius:2px}
.m4zoom span{margin-left:6px}
.m4bau svg{background:#fff;border:1px solid rgba(0,0,0,.08);width:100%;height:auto;touch-action:none}
.m4regler{display:grid;grid-template-columns:auto 1fr 4.2em;gap:4px 10px;align-items:center;font-size:13px}
.m4regler input[type=range]{width:100%}
.m4regler .w{font-variant-numeric:tabular-nums;text-align:right}
.m4ablesen{font-size:13px;color:var(--tinte);line-height:1.6;font-variant-numeric:tabular-nums}
.m4schritte{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px}
.m4schritte button{font:inherit;font-size:12.5px;padding:3px 10px;border-radius:2px;cursor:pointer;
  border:1.4px solid var(--linie);background:#fff;color:var(--tinte)}
.m4schritte button.an{border-color:var(--aktion);color:var(--aktion);font-weight:600}
.m4schritte button.fertig::after{content:' ✓';color:#3B8A4E}
.m4frage{font-size:14px;line-height:1.55;color:var(--tinte)}
.m4frage h4{margin:0 0 4px;font-size:15px}
.m4wahl{display:flex;flex-direction:column;gap:4px;margin:8px 0;align-items:flex-start}
.m4wahl button{text-align:left}
.m4rechnung{background:#fff;border:1px solid rgba(0,0,0,.1);padding:8px 12px;font-size:15px;line-height:1.9;margin:8px 0}
.m4rz.leise{opacity:.28}
.m4still{font-size:12.5px;color:var(--matt)}
.m4uzeile{padding:7px 0;border-bottom:1px solid rgba(0,0,0,.08)}
.m4uauf{margin-bottom:4px}
.m4uein{line-height:2.1}
.m4ueb input{font:inherit;font-size:13px;width:4.5em;padding:2px 4px;border:1px solid rgba(0,0,0,.25);border-radius:0}
.m4teile button{font-size:13.5px}
.m4e1{margin:6px 0 0;flex-basis:100%}
.m4zus{max-width:760px;margin:0 auto;padding:10px 16px;font-size:14.5px;line-height:1.6;color:var(--tinte)}
.m4zus textarea{width:100%;min-height:90px;font:inherit;font-size:14px;padding:6px;box-sizing:border-box;
  border:1px solid rgba(0,0,0,.25);border-radius:0}
.m4auf{background:#F1EAF5;border-left:4px solid var(--aktion);padding:8px 12px;margin-top:10px}
.m4auf table{border-collapse:collapse;margin:6px 0;font-size:13.5px}
.m4auf td, .m4auf th{border:1px solid rgba(0,0,0,.15);padding:4px 8px;text-align:left}

.m3leitstreifen{flex-basis:100%;display:flex;gap:10px;align-items:center;flex-wrap:wrap;
  background:#2b2622;color:#fff;font-size:12.5px;padding:5px 10px;margin-top:4px}
.m3leitstreifen .leitmarke{font-weight:700;letter-spacing:.03em}
.m3privatband{flex-basis:100%;display:flex;gap:10px;align-items:center;flex-wrap:wrap;
  margin-top:6px;padding:6px 10px;border-radius:0;background:#FFF1C9;
  border:1px solid #E0B44A;font-size:13.5px;color:var(--tinte)}
.m3privatband .knopf{font-size:12.5px;padding:3px 12px}
body.m3privat .auftrag .knopf.weiter{display:none}
.m3zeile{flex-basis:100%;display:flex;gap:8px;flex-wrap:wrap;align-items:stretch}
.m3zeile:empty{display:none}
.m3zeile > *{margin:0 !important;flex:0 1 auto !important}
.m3wie{display:inline-block;padding:1px 9px;font-size:12px;font-weight:600;
  border:1.4px solid var(--matt);color:var(--matt);white-space:nowrap}
.m3wie.alleinarbeit{border-color:#2b2622;color:#fff;background:#2b2622}
.auftrag{flex-wrap:wrap;align-items:center;row-gap:6px}
.auftrag .titel{flex:0 0 auto}
.auftrag .text{flex:1 1 320px}
.auftrag .knopf.weiter{font-size:12.5px;padding:3px 12px;white-space:nowrap;flex:0 0 auto;margin-left:10px}
.start .pate{display:flex;align-items:center;gap:14px;margin-bottom:18px}
.start .gruppengitter{display:grid;grid-template-columns:repeat(5,1fr);
  gap:8px;max-width:340px;margin:16px 0 6px}
.start .gruppengitter button{font:inherit;font-size:16px;padding:10px 0;
  border:1px solid var(--linie);background:var(--karte);border-radius:10px;
  cursor:pointer;color:var(--tinte)}
.start .gruppengitter button:hover{border-color:var(--akzent);color:var(--akzent)}
.start .andere{font:inherit;font-size:13.5px;background:none;border:none;
  color:var(--matt);text-decoration:underline;cursor:pointer;padding:0}
.start .anderefeld{display:flex;gap:8px;align-items:center;margin-top:10px}
.start .anderefeld[hidden]{display:none}
.start .anderefeld input{font:inherit;font-size:15px;width:5.5em;padding:7px 9px;
  border:1px solid var(--linie);border-radius:8px;background:var(--karte)}
`;

function stilSetzen(){
  if (document.getElementById('m4stil')) return;
  const t = document.createElement('style');
  t.id = 'm4stil'; t.textContent = STIL;
  document.head.appendChild(t);
}
stilSetzen();

/* Die Startzahl, einmal fuer alle Etappen. */
const M4_START_HTML = `Startzahl: <i>z</i> = √2 + √2&#8239;<i>i</i> = 2·cis(45°) = 2<i>e</i><sup><i>i</i>π/4</sup>`;

function m4Auftrag(i){
  const a = D.etappen[i];
  return {rang: a.rang, titel: a.name, text: a.auftrag};
}

/* Buehne mit zwei Haelften - wie Meilenstein 3. `tisch`: linke Haelfte
   ist ein Kartentisch (Eiche) oder ein gewoehnliches Blatt. */
function m4Buehne(auftrag, links, rechtsName, leiste){
  const b = document.getElementById('buehne');
  window._nachAblegen = null;
  b.innerHTML = `
    <div class="auftrag"><span class="rang">${auftrag.rang}</span>
      <span class="titel">${auftrag.titel}</span>
      <span class="text">${auftrag.text}</span></div>
    <div class="buehne m4">
      <div class="haelfte" id="hal${links.id}">
        <div class="marke">${links.name}</div>
        <div class="blatt ${links.tisch ? 'tisch' : ''}" id="feld${links.id}" ${links.tisch ? `data-ort="tisch${links.id}"` : ''}></div>
      </div>
      <div class="haelfte rechts">
        <div class="marke">${rechtsName}</div>
        <div class="blatt" id="feld"></div>
      </div>
    </div>
    <div class="leiste">${leiste || ''}</div>`;
  _griffeSetzen(b, _teilungSchluessel(auftrag));
  _leisteChrome(b);
}

function m4Platz(ort, breite, hoehe){
  const p = document.createElement('div');
  p.className = 'paar';
  p.dataset.ort = ort;
  p.dataset.fasst = '1';
  p.style.width = breite + 'px';
  p.style.height = hoehe + 'px';
  return p;
}

function m4zufall(saat){
  let x = (saat * 7919) % 233280;
  return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
}

/* Der Tisch links: feste Plaetze ohne Ueberlappen (wie Meilenstein 3). */
function m4Tisch(tisch, ids, saat){
  const HEIM = {};
  const z = m4zufall(saat);
  ids.slice().sort().map(id => [z(), id]).sort((a, b) => a[0] - b[0])
    .forEach(([, id], i) => { HEIM[id] = i; });
  let SP = 3, W = 80;
  function breite(){
    const luft = 6, B = tisch.clientWidth - 16, H = tisch.clientHeight - 12;
    let beste = 0;
    for (let c = 1; c <= 6; c++){
      const r = Math.ceil(ids.length / c);
      const w = Math.min((B - (c - 1) * luft) / c, (H / r - luft) / M4_SEITE);
      if (w > beste){ beste = w; SP = c; }
    }
    W = Math.max(60, Math.floor(Math.min(150, beste)));
    tisch.style.setProperty('--m4vorrat', W + 'px');
    return W;
  }
  function ordnen(){
    const luft = 6, h = W * M4_SEITE;
    const da = [...tisch.querySelectorAll(':scope > .k')]
      .sort((a, b) => (HEIM[a.dataset.id] || 0) - (HEIM[b.dataset.id] || 0));
    da.forEach((el, i) => {
      el._rot = 0;
      el._x = 8 + (i % SP) * (W + luft);
      el._y = 6 + Math.floor(i / SP) * (h + luft);
      pos(el);
      const s = stand.karten[el.dataset.id];
      if (s && s.ort === tisch.dataset.ort){ s.x = el._x; s.y = el._y; s.rot = 0; }
    });
  }
  return {breite, ordnen};
}

/* Karten auf ihre Orte; was keinen Ort findet, liegt auf dem Tisch. */
function m4Verteilen(els, tisch){
  Object.values(els).forEach(el => {
    const s = stand.karten[el.dataset.id];
    const ziel = s && s.ort && !s.ort.startsWith('tisch')
      && document.querySelector(`.buehne [data-ort="${CSS.escape(s.ort)}"]`);
    if (ziel){ ziel.prepend(el); el._x = 4; el._y = 4; el._rot = 0; pos(el); }
    else {
      tisch.appendChild(el);
      stand.karten[el.dataset.id] = {ort: tisch.dataset.ort, x: 0, y: 0, rot: 0};
    }
  });
}

function m4Bald(fn){
  let erledigt = false;
  const los1 = () => { if (!erledigt){ erledigt = true; fn(); } };
  requestAnimationFrame(los1);
  setTimeout(los1, 60);
}

/* Wo liegt Karte `id` gerade? Den Ort aus dem Stand. */
function m4Ort(id){ const s = stand.karten[id]; return s && s.ort || ''; }
const _m4uhr = {};
function m4T(k, w){
  if (w === undefined) return stand.texte[k] || '';
  const v = String(w);
  if ((stand.texte[k] || '') === v) return;           // nichts Neues: nichts melden
  stand.texte[k] = v; sichern();
  /* Gruppe: aufs Brett, wie m3Wert in Meilenstein 3. Geschickt wird der
     Wert vom Aufruf, nicht stand.texte beim Ablauf der Uhr. */
  clearTimeout(_m4uhr[k]);
  _m4uhr[k] = setTimeout(() => {
    if (window.GEMEINSAM && GEMEINSAM.wert) GEMEINSAM.wert(k, v);
  }, 250);
}
/* Ein Wert kommt vom Brett: die Etappe zeichnet ihren beweglichen Teil neu. */
window._m3wert = name => { if (window._m4auffrischen) window._m4auffrischen(name); };
window.KASPER_GEMEINSAM_NORM = s => s.ort && s.ort.startsWith('tisch') ? {ort: s.ort, x: 0, y: 0, rot: 0} : s;

/* NEU (Rike, 2026-12-07): «noch mehr mit Pop-ups ... Anleitungen am
   Anfang von jeder Etappe und jedem Schritt, was zu tun ist beim
   Alleinarbeiten.» Allein erscheint die Anleitung beim ersten Betreten
   eines Schritts von selbst; «Anleitung» in der Schrittleiste holt sie
   immer wieder (auch in der Gruppe). Texte: thema.py, `hilfe`. */
function m4Hilfe(i, s, leiste){
  const e = D.etappen[i], h = (e.hilfe || [])[s - 1];
  if (!h) return;
  const zeigen = () => {
    if (document.querySelector('.m4pop')) return;
    const pop = document.createElement('div');
    pop.className = 'm4pop';
    pop.innerHTML = `<div role="dialog" aria-modal="true"><h3>${e.rang} · ${e.name}</h3>
      <h4>${h.titel}</h4><ol>${h.punkte.map(p => `<li>${p}</li>`).join('')}</ol>
      <button class="m4knopf voll">Los geht's</button></div>`;
    const zu = () => { pop.remove(); stand.texte['m4hilfe:' + i + ':' + s] = '1'; sichern(); };
    pop.querySelector('button').onclick = zu;
    pop.onclick = ev => { if (ev.target === pop) zu(); };
    document.body.appendChild(pop);
  };
  const k = document.createElement('button');
  k.className = 'm4hilfeknopf'; k.textContent = 'Anleitung';
  k.onclick = zeigen;
  leiste.appendChild(k);
  /* nur lokal gemerkt - nicht aufs Brett, jede und jeder sieht sie einmal */
  if (M3_ALLEIN_HIER && !stand.texte['m4hilfe:' + i + ':' + s]) zeigen();
}

/* ══════════════════ Etappe 1 · zwei Schritte ══════════════════
   NEU (Rike, 2026-12-06 spaet): Rechnen und Sortieren in EINER Etappe -
   «nicht als Spalte ... innerhalb der Etappe 1 einen zweiten Schritt».
   Schritt 1 die Tabelle, Schritt 2 die Vierfeldertafel. Der Schritt
   geht als Wert `m4e1s` aufs Brett: Die Gruppe sieht denselben. */
function etappeEins(i){
  const s = m4T('m4e1s') === '2' ? 2 : 1;
  const a = m4Auftrag(i);
  const auf = s === 1 ? a : Object.assign({}, a, {text: D.etappen[i].auftrag2 || a.text});
  if (s === 1) etappeRechnen(i, auf); else etappeReflexion(i, auf);
  const leiste = document.createElement('div');
  leiste.className = 'm4schritte m4e1';
  leiste.innerHTML = [[1, 'Schritt 1 · Rechnen'], [2, 'Schritt 2 · Was fällt auf?']]
    .map(([k, n]) => `<button data-e1="${k}" class="${k === s ? 'an' : ''}">${n}</button>`).join('');
  document.querySelector('#buehne .auftrag').appendChild(leiste);
  m4Hilfe(i, s, leiste);
  leiste.querySelectorAll('[data-e1]').forEach(b => b.onclick = () => {
    if (Number(b.dataset.e1) === s) return;
    m4T('m4e1s', b.dataset.e1); los();
  });
  const innen = window._m4auffrischen;
  window._m4auffrischen = name => {
    if (name === 'm4e1s'){ if ((m4T('m4e1s') === '2' ? 2 : 1) !== s) los(); return; }
    if (innen) innen(name);
  };
}

/* ══════════════════ Etappe 1 · Rechnen ══════════════════
   GEAENDERT (Rike, 2026-12-14): «Die Form bleibt vorgegeben:
   Verdoppeln und Verdreifachen in der Normalform, Wurzeln und Potenzen
   in der Polarform ... Normal- oder Polarform waehlen die Studierenden
   erst bei e hoch und beim Log. Bei jeder Operation entscheiden sie,
   was herauskommt.» Die Tabelle steht in drei Bloecken (Normalform,
   Polarform, Form selbst waehlen). Je Rechnung sagt man fuer beide
   Teile voraus, was passiert - jede Auswahl hat dieselbe Liste, sie
   laeuft nicht parallel zu den Rechnungen («die Dinge im Drop-Down
   stehen einfach untereinander»). Erst dann nimmt «Ergebnis» eine Karte. */
function m4Form(r){ return r.vorgabe || m4T('m4fs:' + r.id); }
/* GEAENDERT (Rike, 2026-12-14): «Es soll die Frage sein, was kommt raus
   ... dass, wenn ich in Normalform rechne, wirklich immer die Normalform
   rauskommt. Und das ist das, was beim letzten anders ist.» Die Form von
   w waehlt man darum bei JEDER Rechnung selbst, auch wo die Rechenform
   vorgegeben ist. */
function m4FormW(r){ return m4T('m4fz:' + r.id); }
const M4_FORMNAME = {n: 'Normalform', p: 'Polarform'};

function etappeRechnen(i, auf){
  m4Buehne(auf || m4Auftrag(i), {id: 'E', name: 'Ergebniskarten', tisch: true},
           'Rechnung · Form · Was passiert? · weitere Lösungen? · Ergebnis');
  const feld = document.getElementById('feld');
  const tisch = document.getElementById('feldE');
  const R = M4.rechnungen, RI = Object.fromEntries(R.map(r => [r.id, r]));
  window._zustaendig = id => M4.ergebnisse.includes(id);

  const els = {};
  M4.ergebnisse.forEach(id => { els[id] = karte(id); });
  const T = m4Tisch(tisch, M4.ergebnisse, 4);

  const optionen = M4.was.map(w => `<option value="${w.id}">${w.text}</option>`).join('');

  function zeichnen(){
    const kw = M4_KW, kh = Math.round(kw * M4_SEITE);
    Object.values(els).forEach(el => { if (el.parentElement) el.remove(); });
    feld.style.setProperty('--m4karte', kw + 'px');
    feld.innerHTML = `<p class="m4start">${M4_START_HTML}</p>
      <table class="m4tab"><thead><tr><th>Rechnung</th><th>Form</th><th>Was passiert?</th>
      <th>Weitere Lösungen?</th><th>Ergebnis</th><th></th></tr></thead></table>
      <div class="m4fuss"><button class="m4knopf voll" id="m4pruefen1">Prüfen</button>
      <span class="m4meldung" id="m4meldung1"></span></div>`;
    const tab = feld.querySelector('table');
    const formen = g => `<div class="m4ja form" data-g="${g}"><button data-v="n">Normal</button><button data-v="p">Polar</button></div>`;
    M4.bloecke.forEach(b => {
      const tb = document.createElement('tbody');
      tb.innerHTML = `<tr class="m4block${b.form ? '' : ' frei'}"><td colspan="6">${b.titel}</td></tr>`;
      b.ids.forEach(id => {
        const r = RI[id];
        const tr = document.createElement('tr');
        tr.dataset.r = r.id;
        const form = `<div class="m4formwahl"><span>Ich rechne mit <i>z</i> in</span>${r.vorgabe
            ? `<span class="m4fest">${M4_FORMNAME[r.vorgabe]}</span><span></span>`
            : `${formen('fs')}<span class="m4zeichen" data-z="s"></span>`}
             <span><i>w</i> kommt heraus in</span>${formen('fz')}<span class="m4zeichen" data-z="z"></span></div>`;
        tr.innerHTML = `<td class="rech"><img src="karten/${r.id}.svg" alt="${r.name}"></td>
          <td class="m4formzelle">${form}</td>
          <td class="m4was"><label><span data-teil="0"></span><select data-t="0"><option value="">— wählen —</option>${optionen}</select></label>
              <label><span data-teil="1"></span><select data-t="1"><option value="">— wählen —</option>${optionen}</select></label>
              <span class="m4zeichen" data-z="t"></span></td>
          <td><div class="m4ja" data-g="w"><button data-v="ja">ja</button><button data-v="nein">nein</button></div>
            <span class="m4zeichen" data-z="w"></span></td>
          <td class="erg"></td>
          <td><button class="m4knopf leise" data-tipp>Tipp</button><div class="m4tippbox"></div></td>`;
        const p = m4Platz('e1-' + r.id, kw + 6, kh + 6);
        const zelle = tr.querySelector('.erg');
        zelle.appendChild(p);
        const z = document.createElement('span');
        z.className = 'm4zeichen'; z.dataset.z = 'e';
        zelle.appendChild(z);
        tr.querySelectorAll('.m4ja button').forEach(bt => {
          const g = bt.parentElement.dataset.g;
          bt.onclick = () => { m4T('m4' + g + ':' + r.id, bt.dataset.v); m4T('m4p1', ''); zeilen(); };
        });
        tr.querySelectorAll('select').forEach(s => {
          s.value = m4T('m4v:' + r.id + ':' + s.dataset.t);
          s.onchange = () => { m4T('m4v:' + r.id + ':' + s.dataset.t, s.value); m4T('m4p1', ''); zeilen(); };
        });
        tr.querySelector('[data-tipp]').onclick = () => {
          const n = Math.min(2, Number(m4T('m4tipp:' + r.id) || 0) + 1);
          m4T('m4tipp:' + r.id, String(n)); zeilen();
        };
        tb.appendChild(tr);
      });
      tab.appendChild(tb);
    });
    feld.querySelector('#m4pruefen1').onclick = () => { m4T('m4p1', '1'); zeilen(); };
    T.breite();
    m4Verteilen(els, tisch);
    T.ordnen();
    zeilen();
  }

  function urteil(r){
    const k = [...Object.keys(stand.karten)].find(id => m4Ort(id) === 'e1-' + r.id);
    const e = k ? M4.richtig[k] === r.id : null;
    const wv = m4T('m4w:' + r.id);
    const w = wv ? (wv === 'ja') === r.weitere : null;
    const fs = m4Form(r), fz = m4FormW(r);
    const sOk = r.vorgabe ? true : fs ? r.feld.some(f => f[0] === fs) : null;
    const zOk = fz ? r.feld.some(f => f[1] === fz) : null;
    /* Die Vorhersage gilt nur in der richtigen Form: Wer e^z in
       Polarform rechnen will, hat bei «Was passiert?» ein ✗. */
    const a = m4T('m4v:' + r.id + ':0'), b = m4T('m4v:' + r.id + ':1');
    const t = (a && b) ? (sOk === true && a === r.was[0] && b === r.was[1]) : null;
    return {e, w, t, s: sOk, z: zOk};
  }

  /* Vor der Ergebniskarte: Rechenform (nur e^z und Log), Form von w,
     beide Teile vorhergesagt, weitere Loesungen. */
  function m4Bereit(r){
    return !!(m4Form(r) && m4FormW(r) && m4T('m4w:' + r.id)
              && m4T('m4v:' + r.id + ':0') && m4T('m4v:' + r.id + ':1'));
  }

  function zeilen(){
    const geprueft = m4T('m4p1') === '1';
    let alle = true, offen = 0;
    R.forEach(r => {
      const tr = feld.querySelector(`tr[data-r="${r.id}"]`);
      if (!tr) return;
      tr.querySelectorAll('.m4ja button').forEach(bt =>
        bt.classList.toggle('an', bt.dataset.v === m4T('m4' + bt.parentElement.dataset.g + ':' + r.id)));
      /* Die Teile heissen nach der Form: Realteil/Imaginaerteil oder
         Betrag/Argument. Bei e^z und Log erst, wenn die Form gewaehlt ist. */
      const fs = m4Form(r), teile = fs ? M4.teile[fs] : null;
      [0, 1].forEach(j => {
        tr.querySelector(`[data-teil="${j}"]`).textContent = teile ? teile[j] : (j ? '' : 'erst Form wählen');
        const s = tr.querySelector(`select[data-t="${j}"]`);
        s.disabled = !teile;
        s.style.display = teile ? '' : 'none';
      });
      const u = urteil(r);
      [['s', u.s], ['e', u.e], ['z', u.z], ['w', u.w], ['t', u.t]].forEach(([n, v]) => {
        const z = tr.querySelector(`[data-z="${n}"]`);
        if (!z) return;
        z.className = 'm4zeichen' + (geprueft && v !== null ? (v ? ' ok' : ' nein') : '');
        z.textContent = geprueft && v !== null ? (v ? '✓' : '✗') : '';
      });
      [u.s, u.e, u.z, u.w, u.t].forEach(v => { if (v !== true) alle = false; if (v === null) offen++; });
      const p = tr.querySelector('.paar');
      const bereit = m4Bereit(r);
      const liegt = !!p.querySelector('.k');
      p.dataset.fasst = bereit || liegt ? '1' : '0';
      p.classList.toggle('m4zu', !bereit && !liegt);
      p.title = bereit || liegt ? '' : 'Erst entscheiden, was herauskommt';
      p.classList.toggle('ok', geprueft && u.e === true);
      p.classList.toggle('nein', geprueft && u.e === false);
      const n = Number(m4T('m4tipp:' + r.id) || 0);
      tr.querySelector('.m4tippbox').innerHTML = r.tipp.slice(0, n)
        .map((t, j) => `<div class="m4tipp">${j ? '<b>Rechenweg:</b> ' : ''}${t}</div>`).join('');
      tr.querySelector('[data-tipp]').textContent = n === 0 ? 'Tipp' : n === 1 ? 'Rechenweg' : '';
    });
    const m = feld.querySelector('#m4meldung1');
    m.className = 'm4meldung' + (geprueft && alle ? ' ok' : '');
    m.textContent = !geprueft ? '' : alle
      ? 'Alles richtig. Die beiden übrigen Karten passen zu keiner Rechnung — welcher Fehler steckt jeweils darin? Dann weiter zu Schritt 2.'
      : offen ? `Noch ${offen} Felder leer. ✗ heisst: noch einmal überlegen.`
              : '✗ heisst: noch einmal überlegen. Ein Tipp hilft weiter.';
  }

  window._nachAblegen = () => { T.ordnen(); m4T('m4p1', ''); zeilen(); };
  window._m3neu = () => { m4Verteilen(els, tisch); T.ordnen(); zeilen(); };
  window._m4auffrischen = () => {
    feld.querySelectorAll('tr[data-r] select').forEach(s => {
      if (document.activeElement !== s) s.value = m4T('m4v:' + s.closest('tr').dataset.r + ':' + s.dataset.t);
    });
    zeilen();
  };
  m4Bald(zeichnen);
  const neu = () => { T.breite(); T.ordnen(); };
  window.addEventListener('resize', neu);
  window._m4weg = () => window.removeEventListener('resize', neu);
}

/* ══════════════════ Etappe 1, Schritt 2 · Was fällt auf? ══════════════════
   GEAENDERT (Rike, 2026-12-07): Die Form wird in Schritt 1 entschieden;
   Schritt 2 ist die Reflexion. Die Vierfeldertafel fuellt sich aus den
   eigenen Antworten («Ich rechne mit z in» / «w kommt heraus in»), dann
   «Was fällt auf?» und die Auflösung: Nur e^z wechselt von Normal- nach
   Polarform, nur Log von Polar- nach Normalform. */
function etappeReflexion(i, auf){
  m4Buehne(auf || m4Auftrag(i), {id: 'R', name: 'Was fällt auf?', tisch: false},
           'Ihre Rechnungen in der Vierfeldertafel');
  const feld = document.getElementById('feld');
  const links = document.getElementById('feldR');
  const R = M4.rechnungen;
  window._zustaendig = () => false;

  links.innerHTML = `<div class="m4refl">
    <div>Die Tafel rechts zeigt, wie Sie in Schritt 1 entschieden haben. Schauen Sie auf die vier Felder.</div>
    <b>Was fällt auf?</b>
    <textarea id="m4notiz" placeholder="Ihre Beobachtung …"></textarea>
    <div><button class="m4knopf voll" id="m4aufloesen">Auflösung zeigen</button></div>
    <div id="m4aufl"></div></div>`;
  const notiz = links.querySelector('#m4notiz');
  notiz.value = m4T('m4notiz');
  notiz.oninput = () => m4T('m4notiz', notiz.value);
  links.querySelector('#m4aufloesen').onclick = () => { m4T('m4aufl', '1'); marken(); };

  function zeichnen(){
    const B = feld.clientWidth - 40;
    const kw = Math.max(56, Math.min(92, Math.floor(B / 2 / 4 - 10)));
    feld.style.setProperty('--m4karte', kw + 'px');
    const zone = id => `<div class="m4zone ${id === 'nn' || id === 'pp' ? 'diag' : ''}" data-f="${id}"></div>`;
    feld.innerHTML = `<p class="m4start">${M4_START_HTML}</p>
      <div class="m4tafel">
        <div></div><div class="kopf"><i>w</i> in Normalform</div><div class="kopf"><i>w</i> in Polarform</div>
        <div class="zeile"><i>z</i> in Normalform</div>${zone('nn')}${zone('np')}
        <div class="zeile"><i>z</i> in Polarform</div>${zone('pn')}${zone('pp')}
      </div><div class="m4offen" id="m4offen"></div>`;
    marken();
  }

  function marken(){
    const auf = m4T('m4aufl') === '1';
    feld.querySelectorAll('.m4zone').forEach(z => { z.innerHTML = ''; });
    const offen = [];
    R.forEach(r => {
      const f = (m4Form(r) || '') + (m4FormW(r) || '');
      const z = f.length === 2 && feld.querySelector(`.m4zone[data-f="${f}"]`);
      if (!z){ offen.push(r.name); return; }
      const d = document.createElement('span');
      d.className = 'm4bild' + (auf ? (r.feld.includes(f) ? ' ok' : ' nein') : '');
      d.innerHTML = `<img src="karten/${r.id}.svg" alt="${r.name}">`;
      z.appendChild(d);
    });
    const o = feld.querySelector('#m4offen');
    if (o) o.textContent = offen.length
      ? `Noch ohne Entscheidung in Schritt 1: ${offen.join(', ')}.` : '';
    const al = links.querySelector('#m4aufl');
    al.innerHTML = !auf ? '' : `<div class="m4auf">
      Nur zwei Rechnungen wechseln die Form: <i>e<sup>z</sup></i> braucht <i>z</i> in Normalform
      und liefert <i>w</i> in Polarform — Log braucht <i>z</i> in Polarform und liefert <i>w</i>
      in Normalform. Alle anderen bleiben in ihrer Form: Wer in Normalform rechnet, bekommt
      <i>w</i> in Normalform, wer in Polarform rechnet, <i>w</i> in Polarform.
      ${feld.querySelector('.m4bild.nein') ? '<br><br>Rot umrandet: Diese Rechnung gehört in ein anderes Feld.' : ''}</div>`;
    const n = links.querySelector('#m4notiz');
    if (document.activeElement !== n) n.value = m4T('m4notiz');
  }

  window._m4auffrischen = () => marken();
  m4Bald(zeichnen);
  const neu = () => zeichnen();
  window.addEventListener('resize', neu);
  window._m4weg = () => window.removeEventListener('resize', neu);
}

/* ══════════════════ Eine Ebene fuer Etappe 2 ══════════════════
   GEAENDERT (Rike, 2026-12-06): «dass wir die z- und w-Ebene
   übereinander legen, so wie wir es immer hatten. Also nicht zwei
   verschiedene Ebenen.» Eine Gaussche Ebene, z und w darin. */
const M4NS = 'http://www.w3.org/2000/svg';
const M4F = {teal: '#1D7F62', rot: '#C2562F', lila: '#7A5AA6', tinte: '#2d2924', matt: '#6c6357'};
const m4f = (n, d = 2) => (Math.abs(n) < 0.5 * Math.pow(10, -d) ? 0 : n).toFixed(d).replace('.', ',').replace('-', '−');
const m4kz = (a, b) => `${m4f(a)} ${b < 0 ? '−' : '+'} ${m4f(Math.abs(b))}<i>i</i>`;
const m4grad = y => ((y * 180 / Math.PI) % 360 + 360) % 360;
function m4Zahl(t){ const v = parseFloat(String(t).replace(',', '.').replace('−', '-')); return isFinite(v) ? v : null; }

function m4Ebene(svg, G){
  /* G = Fenster (Einheiten bis zum Rand). Liefert Zeichenhelfer. */
  /* GEAENDERT (Rike, 2026-12-07): «rein und rauszoomen», weil e^2 schnell
     gross wird - das Fenster G laesst sich ueber fenster(g) aendern. */
  const N = 520, o = N / 2;
  let s = 1;
  const fenster = g => { G = g; s = (N / 2 - 14) / G; };
  fenster(G);
  svg.setAttribute('viewBox', `0 0 ${N} ${N}`);
  const P = (x, y) => [o + x * s, o - y * s];
  const el = (t, a, p) => { const e = document.createElementNS(M4NS, t); for (const k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; };
  const txt = (x, y, t, a) => { const e = el('text', Object.assign({x, y, 'font-size': 14, fill: M4F.matt}, a || {})); e.textContent = t; return e; };
  function grund(){
    svg.innerHTML = '';
    const linie = G > 15 ? 2 : 1, marke = G > 15 ? 5 : G > 9 ? 4 : G > 6 ? 2 : 1;
    for (let k = -Math.floor(G); k <= G; k++){
      if (!k || k % linie) continue;
      el('line', {x1: P(k, 0)[0], y1: 0, x2: P(k, 0)[0], y2: N, stroke: '#eee6da'});
      el('line', {x1: 0, y1: P(0, k)[1], x2: N, y2: P(0, k)[1], stroke: '#eee6da'});
      if (k % marke === 0){
        txt(P(k, 0)[0], o + 16, String(k).replace('-', '−'), {'text-anchor': 'middle', 'font-size': 12});
        txt(o - 6, P(0, k)[1] + 4, String(k).replace('-', '−') + 'i', {'text-anchor': 'end', 'font-size': 12});
      }
    }
    el('line', {x1: 0, y1: o, x2: N, y2: o, stroke: '#9c948a'});
    el('line', {x1: o, y1: 0, x2: o, y2: N, stroke: '#9c948a'});
    el('circle', {cx: o, cy: o, r: s, fill: 'none', stroke: '#9c948a', 'stroke-dasharray': '4 4'});
  }
  function punkt(x, y, farbe, r, name){
    const [a, b] = P(x, y);
    el('circle', {cx: a, cy: b, r: r || 5, fill: farbe});
    if (name) txt(a + 8, b - 8, name, {fill: farbe, 'font-weight': 600});
  }
  function strecke(x1, y1, x2, y2, farbe, breite, strich){
    const [a, b] = P(x1, y1), [c, d] = P(x2, y2);
    el('line', {x1: a, y1: b, x2: c, y2: d, stroke: farbe, 'stroke-width': breite || 2, 'stroke-linecap': 'round',
                'stroke-dasharray': strich || ''});
  }
  function kreis(r, farbe, strich){ el('circle', {cx: o, cy: o, r: r * s, fill: 'none', stroke: farbe, 'stroke-width': 2, 'stroke-dasharray': strich || ''}); }
  function zug(pts, farbe, breite){
    el('polyline', {points: pts.map(([x, y]) => P(x, y).map(v => v.toFixed(1)).join(',')).join(' '),
                    fill: 'none', stroke: farbe, 'stroke-width': breite || 3, 'stroke-linecap': 'round'});
  }
  function wo(e){
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(svg.getScreenCTM().inverse());
    return [(q.x - o) / s, (o - q.y) / s];
  }
  return {grund, punkt, strecke, kreis, zug, txt, P, wo, el, fenster, G: () => G};
}

/* ══════════════════ Etappe 2 · e^z und Log ══════════════════
   Rike, 2026-12-06: «einen beliebigen Punkt einzeichnen ... der Punkt z,
   die x- und der y-Wert markiert, und nebendran die Rechnung. Man rechnet
   e hoch x, das ist die Länge, und e hoch iy, das ist der Winkel, cis y.
   ... ich will wirklich sehen, wie das x zu e hoch x wird und wie das y
   genommen und auf dem Einheitskreis abgelegt wird.»
   GEAENDERT (Rike, 2026-12-06 spaet): «für den Logarithmus umgekehrt
   auch nochmal»; statt Uebungssets mit z1, z2, ... «einfach einen Punkt
   einzeichnen ... ungefähr schätzen, wo er liegt und dann ihn sich
   einzeichnen lassen» - auch in der gefuehrten Fassung sinnvoll: Die
   Gruppe sieht denselben Punkt und dieselbe Schaetzung.

   Vier Teile, oben umschaltbar: Zuschauen e^z · Zuschauen Log ·
   Schätzen e^z · Schätzen Log. Alle Werte gehen ueber m4T aufs Brett. */
const M4_BILD = {
  exp: ['z einzeichnen', 'x wird zu eˣ', 'y auf den Einheitskreis', 'w = eˣ · cis(y)'],
  log: ['w einzeichnen', 'Länge wird zu ln|w|', 'Winkel wird zu y', 'z = Log(w)', 'Eine Runde mehr: y ± 2π'],
};
/* GEAENDERT (Rike, 2026-12-06 spaet): wie Etappe 1 zwei Schritte oben -
   «Schritt 1 Idee und Schritt 2 Schätzen» - und in jedem die Wahl
   e^z oder Log. Die Teile heissen weiter zexp, zlog, sexp, slog. */
const M4_TEILE = [['zexp'], ['zlog'], ['sexp'], ['slog']];

/* Ein Bild der Konstruktion. art 'exp': (a, b) ist z; art 'log': (a, b)
   ist w. schritt 0..3, t in [0,1] ist der Fortschritt im Schritt. */
function m4Szene(E, art, a, b, schritt, t, runde){
  const rot = (y, wickel, xs) => {
    /* Die Strecke der Laenge y: senkrecht bei x = xs (wickel 0) oder,
       an der Tangente x = 1, zum Teil auf den Einheitskreis gewickelt -
       die Bogenlaenge IST der Winkel. */
    if (wickel <= 0){ E.strecke(xs, 0, xs, y, M4F.rot, 4); return; }
    const bo = y * wickel, n = Math.max(12, Math.ceil(Math.abs(bo) * 20)), pts = [];
    for (let k = 0; k <= n; k++){ const q = bo * k / n; pts.push([Math.cos(q), Math.sin(q)]); }
    E.zug(pts, M4F.rot, 4);
    const rest = y - bo, c = Math.cos(bo), s = Math.sin(bo);
    E.strecke(c, s, c - rest * s, s + rest * c, M4F.rot, 4);
  };
  const kreisBis = (r, v) => {
    const n = 60, pts = [];
    for (let k = 0; k <= n; k++){ const q = 2 * Math.PI * v * k / n; pts.push([r * Math.cos(q), r * Math.sin(q)]); }
    E.zug(pts, M4F.teal, 2);
  };
  E.grund();
  if (art === 'exp'){
    const x = a, y = b, r = Math.exp(x);
    E.strecke(0, 0, x, 0, M4F.teal, 4);
    E.strecke(x, 0, x, y, M4F.rot, schritt < 2 ? 4 : 1.5, schritt < 2 ? '' : '4 4');
    E.punkt(x, y, M4F.tinte, 5, 'z');
    if (schritt >= 1){
      const u = schritt === 1 ? Math.min(1, t * 1.6) : 1, p = x + (r - x) * u;
      E.strecke(x, 0, p, 0, M4F.teal, 1.5, '3 3');
      E.punkt(p, 0, M4F.teal, 6, u >= 1 ? 'eˣ' : '');
      if (schritt > 1 || t > 0.62) kreisBis(r, schritt === 1 ? Math.min(1, (t - 0.62) / 0.38) : 1);
    }
    if (schritt >= 2){
      const u = schritt === 2 ? t : 1;
      if (u < 0.3) rot(y, 0, u / 0.3); else rot(y, (u - 0.3) / 0.7, 1);
      if (u >= 1) E.punkt(Math.cos(y), Math.sin(y), M4F.rot, 6, 'cis(y)');
    }
    if (schritt >= 3){
      const v = schritt === 3 ? Math.min(1, t) : 1, c = Math.cos(y), s = Math.sin(y);
      E.strecke(0, 0, 5.4 * c, 5.4 * s, '#9c948a', 1, '5 4');
      E.strecke(0, 0, r * c * v, r * s * v, M4F.lila, 3);
      if (v >= 1) E.punkt(r * c, r * s, M4F.lila, 7, 'w = eᶻ');
    }
    return [r * Math.cos(y), r * Math.sin(y)];
  }
  // Log: derselbe Weg rueckwaerts
  const r = Math.hypot(a, b), phi = Math.atan2(b, a), x = Math.log(r);
  const c = Math.cos(phi), s = Math.sin(phi);
  E.strecke(0, 0, 5.4 * c, 5.4 * s, '#9c948a', 1, '5 4');
  E.strecke(0, 0, a, b, M4F.lila, 3);
  E.punkt(a, b, M4F.lila, 7, 'w');
  if (schritt === 0) kreisBis(r, 1);
  if (schritt >= 1){
    // der Kreis durch w trifft die reelle Achse in |w|; |w| gleitet zu ln|w|
    kreisBis(r, 1);
    const u = schritt === 1 ? Math.min(1, t * 1.4) : 1, p = r + (x - r) * u;
    E.punkt(r, 0, M4F.teal, 5, schritt === 1 && u < 1 ? '|w|' : '');
    E.strecke(p, 0, r, 0, M4F.teal, 1.5, '3 3');
    E.strecke(0, 0, p, 0, M4F.teal, 4);
    if (u >= 1) E.punkt(x, 0, M4F.teal, 6, 'ln|w|');
  }
  if (schritt >= 2){
    // der Bogen von 1 bis zur Richtung von w wickelt sich ab und rueckt nach x = ln|w|
    const u = schritt === 2 ? t : 1;
    if (u < 0.7) rot(phi, 1 - u / 0.7, 1);
    else rot(phi, 0, 1 + (x - 1) * (u - 0.7) / 0.3);
  } else {
    const n = 30, pts = [];
    for (let k = 0; k <= n; k++){ const q = phi * k / n; pts.push([Math.cos(q), Math.sin(q)]); }
    E.zug(pts, M4F.rot, 4);
  }
  if (schritt >= 3){
    E.punkt(x, phi, M4F.tinte, 7, 'z = Log(w)');
    for (let k = -2; k <= 2; k++){
      const yk = phi + 2 * Math.PI * k;
      if (k && Math.abs(yk) < 5.4) E.punkt(x, yk, M4F.matt, 4, `${k > 0 ? '+' : '−'}${Math.abs(k) > 1 ? Math.abs(k) : ''}2π`);
    }
  }
  if (schritt >= 4){
    /* NEU (Rike, 2026-12-06 spaet): «zeigen, warum bei 2π höher das
       gleiche Ergebnis rauskommt». Die Strecke y + 2πk rueckt an die
       Tangente und wickelt sich auf - als Spirale, damit die ganze Runde
       mehr sichtbar ist - und endet in derselben Richtung wie y. */
    const k = runde || 1, Y = phi + 2 * Math.PI * k, u = schritt === 4 ? t : 1;
    const zk = s => 1 + 0.09 * Math.abs(s) / (2 * Math.PI);           // Spiralradius
    E.strecke(x, phi, x, Y, M4F.rot, 1.5, '4 4');
    E.punkt(x, Math.max(-5.45, Math.min(5.45, Y)), '#B8862B', 7, Math.abs(Y) < 5.4 ? `z ${k > 0 ? '+' : '−'} 2π${k * k > 1 ? '·' + Math.abs(k) : ''}i` : '');
    if (u < 0.25){ const xs = x + (1 - x) * u / 0.25; E.strecke(xs, 0, xs, Y, '#B8862B', 4); }
    else {
      const w = (u - 0.25) / 0.75, bo = Y * w, n = Math.max(24, Math.ceil(Math.abs(bo) * 24)), pts = [];
      for (let j = 0; j <= n; j++){ const q = bo * j / n, rr = zk(q); pts.push([rr * Math.cos(q), rr * Math.sin(q)]); }
      E.zug(pts, '#B8862B', 4);
      const rest = Y - bo, c = Math.cos(bo), sn = Math.sin(bo), rr = zk(bo);
      if (Math.abs(rest) > 1e-6) E.strecke(rr * c, rr * sn, rr * c - rest * sn, rr * sn + rest * c, '#B8862B', 4);
      if (w >= 1){
        E.strecke(0, 0, 5.4 * Math.cos(phi), 5.4 * Math.sin(phi), M4F.lila, 2);
        E.punkt(Math.cos(phi), Math.sin(phi), M4F.rot, 6, 'dieselbe Richtung');
      }
    }
  }
  return [x, phi];
}

function m4Rechnung(art, a, b, schritt){
  const z = (k, html) => `<div class="m4rz ${schritt >= k ? '' : 'leise'}">${html}</div>`;
  const T = s => `<span style="color:${M4F.teal}">${s}</span>`, Rr = s => `<span style="color:${M4F.rot}">${s}</span>`,
        L = s => `<span style="color:${M4F.lila}">${s}</span>`;
  if (art === 'exp'){
    const x = a, y = b, r = Math.exp(x), g = m4grad(y);
    return `<div class="m4rechnung">
      ${z(0, `<i>z</i> = ${m4kz(x, y)}, also ${T(`<i>x</i> = ${m4f(x)}`)}, ${Rr(`<i>y</i> = ${m4f(y)}`)}`)}
      ${z(0, `<i>e<sup>z</sup></i> = <i>e</i><sup><i>x</i> + <i>iy</i></sup> = ${T('<i>e<sup>x</sup></i>')} · ${Rr('<i>e<sup>iy</sup></i>')}`)}
      ${z(1, T(`<b>Länge:</b> <i>e<sup>x</sup></i> = <i>e</i><sup>${m4f(x)}</sup> = ${m4f(r)}`))}
      ${z(2, Rr(`<b>Winkel:</b> <i>e<sup>iy</sup></i> = cis(${m4f(y)}) — ein Bogen der Länge ${m4f(y)} auf dem Einheitskreis, das sind ${m4f(g, 0)}°`))}
      ${z(3, L(`<b><i>w</i> = ${m4f(r)} · cis(${m4f(g, 0)}°) ≈ ${m4kz(r * Math.cos(y), r * Math.sin(y))}</b>`))}
    </div>`;
  }
  const r = Math.hypot(a, b), phi = Math.atan2(b, a), x = Math.log(r);
  return `<div class="m4rechnung">
    ${z(0, L(`<i>w</i> = ${m4kz(a, b)} = ${m4f(r)} · cis(${m4f(m4grad(phi), 0)}°)`))}
    ${z(0, `Gesucht <i>z</i> = ${T('<i>x</i>')} + ${Rr('<i>iy</i>')} mit <i>e<sup>z</sup></i> = ${T('<i>e<sup>x</sup></i>')} · ${Rr('cis(<i>y</i>)')} = <i>w</i>`)}
    ${z(1, T(`<b>Länge:</b> <i>e<sup>x</sup></i> = ${m4f(r)}, also <i>x</i> = ln ${m4f(r)} = ${m4f(x)}`))}
    ${z(2, Rr(`<b>Winkel:</b> ${m4f(phi * 180 / Math.PI, 0)}° als Bogen auf dem Einheitskreis hat die Länge <i>y</i> = ${m4f(phi)}`))}
    ${z(3, `<b>Log(<i>w</i>) = ${m4kz(x, phi)}</b>`)}
    ${z(3, `<span class="m4still">Auch <i>y</i> + 2π<i>k</i> passt (grau) — warum, zeigt Schritt 5.</span>`)}
    ${z(4, `<b>Eine Runde mehr:</b> <i>e</i><sup><i>z</i> + 2π<i>i</i></sup> = <i>e<sup>x</sup></i> · cis(<i>y</i> + 2π) = <i>e<sup>x</sup></i> · cis(<i>y</i>) = <i>w</i>.
        Der Bogen der Länge <i>y</i> + 2π geht einmal ganz um den Einheitskreis und endet am selben Punkt.
        Darum hat Log unendlich viele Lösungen; Log(<i>w</i>) ist die mit −π &lt; <i>y</i> ≤ π.`)}
  </div>`;
}

const M4_ZOOM = [2.5, 4, 5.5, 8, 12, 20];
let m4zi = 2;
function etappeKonstruieren(i){
  const t0 = (t => M4_TEILE.some(([k]) => k === t) ? t : 'zexp')(m4T('m4teil'));
  const a0 = m4Auftrag(i);
  m4Buehne(t0[0] === 's' ? Object.assign({}, a0, {text: D.etappen[i].auftrag2 || a0.text}) : a0, {id: 'K', name: 'Gausssche Ebene', tisch: false}, '');
  document.querySelector('.buehne.m4').classList.add('bau');
  const links = document.getElementById('feldK');
  const feld = document.getElementById('feld');
  window._zustaendig = () => false;
  links.style.overflow = 'auto';
  links.innerHTML = `<div class="m4bau"><div class="m4zoom">
      <button data-zoom="-1" title="Hineinzoomen">+</button><button data-zoom="1" title="Herauszoomen">−</button>
      <span id="m4fenster"></span></div><svg id="m4svg"></svg></div>`;
  const svg = links.querySelector('#m4svg');
  const E = m4Ebene(svg, M4_ZOOM[m4zi]);
  /* Zoom: jede und jeder fuer sich (nicht aufs Brett). Reicht das Fenster
     fuer Punkt, Schaetzung oder Ergebnis nicht, wird es von selbst groesser. */
  const fensterZeigen = () => { links.querySelector('#m4fenster').textContent = `Ausschnitt ±${m4f(M4_ZOOM[m4zi], 1).replace(',0', '')}`; };
  const zoomSetzen = k => { m4zi = Math.max(0, Math.min(M4_ZOOM.length - 1, k)); E.fenster(M4_ZOOM[m4zi]); fensterZeigen(); };
  const passend = pts => {
    const n = Math.max(0, ...pts.filter(Boolean).map(([x, y]) => Math.max(Math.abs(x), Math.abs(y)) * 1.08));
    let k = m4zi; while (k < M4_ZOOM.length - 1 && M4_ZOOM[k] < n) k++;
    if (k !== m4zi) zoomSetzen(k);
  };
  fensterZeigen();
  links.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => {
    zoomSetzen(m4zi + Number(b.dataset.zoom));
    if (schaetzen()) schaetzenZeigen(); else zuschauen();
  });
  let anim = null;
  const halt = () => { if (anim){ cancelAnimationFrame(anim); anim = null; } };

  /* FEHLERBEHOBEN: ein Wert aus der Vorfassung ('zu', 'exp', 'log') ist
     kein Teil mehr - dann Zuschauen e^z. */
  const teil = () => { const t = m4T('m4teil'); return M4_TEILE.some(([k]) => k === t) ? t : 'zexp'; };
  const art = () => teil().slice(1);              // 'exp' oder 'log'
  const schaetzen = () => teil()[0] === 's';
  const K = () => teil();                         // Schluessel je Teil
  const VOR = {exp: [1.41, 1.41], log: [-2, 2]};
  const punkt = () => {
    const x = m4T(K() + ':x'), y = m4T(K() + ':y');
    if (x === '' && schaetzen()) return null;
    return x === '' ? VOR[art()] : [Number(x), Number(y)];
  };
  const schritt = () => Math.max(0, Math.min(M4_BILD[art()].length - 1, Number(m4T(K() + ':s')) || 0));
  const runde = () => Number(m4T(K() + ':k')) || 1;
  const tipp = () => { const g = m4T(K() + ':g'); return g ? g.split(',').map(Number) : null; };
  const aufgeloest = () => m4T(K() + ':auf') === '1';

  /* Eine Bewegung: Schritte von..bis nacheinander, danach fertig(). */
  function spielen(von, bis, ueber){
    halt();
    const p = punkt(); if (!p) return;
    const dauer = k => (k === 2 ? 2600 : 1600);
    let k = von, t0 = performance.now();
    const lauf = now => {
      const t = Math.min(1, (now - t0) / dauer(k));
      m4Szene(E, art(), p[0], p[1], k, t, runde());
      if (ueber) ueber();
      if (t < 1){ anim = requestAnimationFrame(lauf); return; }
      if (k < bis){ k++; t0 = now; anim = requestAnimationFrame(lauf); return; }
      anim = null;
    };
    anim = requestAnimationFrame(lauf);
  }
  function still(k){
    halt();
    const p = punkt();
    if (!p){ E.grund(); return null; }
    const ziel = m4Szene(E, art(), p[0], p[1], k, 1, runde());
    return ziel;
  }

  /* ---------- Zuschauen ---------- */
  function zuschauen(beweg){
    const s = schritt(), a = art(), p = punkt();
    passend([p]);
    feld.querySelector('#m4teilinhalt').innerHTML = `
      <p class="m4frage">${a === 'exp'
        ? 'Tippen Sie in die Ebene: Dort liegt <i>z</i>. Dann gehen Sie Schritt für Schritt und sehen, wie aus <i>z</i> der Punkt <i>w</i> = <i>e<sup>z</sup></i> wird.'
        : 'Jetzt umgekehrt: Tippen Sie in die Ebene: Dort liegt <i>w</i>. Schritt für Schritt sehen Sie, wo <i>z</i> = Log(<i>w</i>) liegt — derselbe Weg rückwärts.'}</p>
      <div class="m4schritte">${M4_BILD[a].map((n, k) => `<button data-s="${k}" class="${k === s ? 'an' : ''}">${k + 1} · ${n}</button>`).join('')}</div>
      ${m4Rechnung(a, p[0], p[1], s)}
      ${a === 'log' && s === 4 ? `<div class="m4schritte">${[[-1, 'y − 2π'], [1, 'y + 2π'], [2, 'y + 4π']].map(([k, n]) =>
          `<button data-k="${k}" class="${runde() === k ? 'an' : ''}">${n}</button>`).join('')}</div>` : ''}
      <div class="m4fuss">${s < M4_BILD[a].length - 1 ? `<button class="m4knopf voll" id="m4weiterbild">Nächster Schritt ▶</button>` : ''}
        <button class="m4knopf" id="m4nochmal">Nochmal ansehen</button></div>
      <p class="m4still">${a === 'exp' ? 'Wählen Sie auch ein <i>z</i> mit negativem <i>x</i> oder negativem <i>y</i>.' : 'Wählen Sie auch ein <i>w</i> innerhalb des Einheitskreises oder unterhalb der reellen Achse.'}</p>`;
    feld.querySelectorAll('[data-s]').forEach(b => b.onclick = () => setzeSchritt(Number(b.dataset.s)));
    const w = feld.querySelector('#m4weiterbild'); if (w) w.onclick = () => setzeSchritt(s + 1);
    feld.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { m4T(K() + ':k', b.dataset.k); zuschauen(true); });
    feld.querySelector('#m4nochmal').onclick = () => { const e = M4_BILD[a].length - 1; m4T(K() + ':s', String(e)); zuschauen(); spielen(1, e); };
    if (beweg && s > 0) spielen(s, s); else still(s);
  }
  function setzeSchritt(k){ m4T(K() + ':s', String(k)); zuschauen(true); }

  /* ---------- Schaetzen ---------- */
  function schaetzenZeigen(beweg){
    const a = art(), p = punkt(), g = tipp(), auf = aufgeloest();
    const wer = a === 'exp' ? ['<i>z</i>', '<i>w</i> = <i>e<sup>z</sup></i>'] : ['<i>w</i>', '<i>z</i> = Log(<i>w</i>)'];
    const loesung = p && (a === 'exp' ? [Math.exp(p[0]) * Math.cos(p[1]), Math.exp(p[0]) * Math.sin(p[1])]
                                      : [Math.log(Math.hypot(p[0], p[1])), Math.atan2(p[1], p[0])]);
    passend([p, g, auf && loesung]);
    let text, knopf = '';
    if (!p) text = `<b>1.</b> Tippen Sie einen Punkt ${wer[0]} in die Ebene.`;
    else if (!auf){
      text = `<b>2.</b> Schätzen Sie: Wo liegt ${wer[1]}? Tippen Sie Ihre Schätzung in die Ebene${g ? ' (nochmal tippen verschiebt sie)' : ''}.`;
      if (g) knopf = `<button class="m4knopf voll" id="m4auf">Einzeichnen lassen</button>`;
    } else {
      const ziel = loesung;
      let d = Math.hypot(ziel[0] - g[0], ziel[1] - g[1]);
      if (a === 'log') for (let k = -2; k <= 2; k++) d = Math.min(d, Math.hypot(ziel[0] - g[0], ziel[1] + 2 * Math.PI * k - g[1]));
      text = `<b>3.</b> ${wer[1]} ≈ ${m4kz(ziel[0], ziel[1])}. Ihre Schätzung liegt ${m4f(d, 1)} daneben.
        ${d < 0.4 ? 'Sehr gut getroffen.' : 'Woran lag es — an der Länge oder am Winkel?'}`;
    }
    feld.querySelector('#m4teilinhalt').innerHTML = `
      <p class="m4frage">${text}</p>
      <div class="m4fuss">${knopf}${p ? `<button class="m4knopf" id="m4neu">Neuer Punkt</button>` : ''}</div>
      ${auf ? m4Rechnung(a, p[0], p[1], 3) : ''}`;
    const au = feld.querySelector('#m4auf');
    if (au) au.onclick = () => { m4T(K() + ':auf', '1'); schaetzenZeigen(true); };
    const ne = feld.querySelector('#m4neu');
    if (ne) ne.onclick = () => { ['x', 'y', 'g', 'auf'].forEach(n => m4T(K() + ':' + n, '')); schaetzenZeigen(); };
    const tippZeichnen = () => {
      const q = tipp(); if (!q) return;
      E.punkt(q[0], q[1], '#B8862B', 6, 'Schätzung');
    };
    if (!p){ halt(); E.grund(); return; }
    if (!auf){
      halt(); E.grund();
      if (a === 'exp') E.punkt(p[0], p[1], M4F.tinte, 6, 'z'); else E.punkt(p[0], p[1], M4F.lila, 7, 'w');
      tippZeichnen(); return;
    }
    if (beweg) spielen(1, 3, tippZeichnen); else { still(3); tippZeichnen(); }
  }

  function teilZeigen(beweg){
    halt();
    const t = teil();
    feld.innerHTML = `<p class="m4start">${M4_START_HTML}</p>
      <div class="m4schritte m4teile">
        <button data-teil="${t[0]}exp" class="${art() === 'exp' ? 'an' : ''}"><i>e<sup>z</sup></i></button>
        <button data-teil="${t[0]}log" class="${art() === 'log' ? 'an' : ''}">Log(<i>z</i>)</button></div>
      <div id="m4teilinhalt"></div>`;
    feld.querySelectorAll('[data-teil]').forEach(b => b.onclick = () => { m4T('m4teil', b.dataset.teil); teilZeigen(); });
    if (schaetzen()) schaetzenZeigen(beweg); else zuschauen(beweg);
  }

  svg.addEventListener('pointerdown', e => {
    let [x, y] = E.wo(e);
    if (!schaetzen() || !punkt() || aufgeloest()){
      // einen neuen Punkt setzen (z bei e^z, w bei Log) - so, dass alles im Bild bleibt
      const R = 0.98 * E.G();
      if (art() === 'exp'){ x = Math.max(-Math.min(2, R), Math.min(Math.log(R), x)); y = Math.max(-R, Math.min(R, y)); }
      else { const r = Math.hypot(x, y); if (r < 0.15){ x = 0.15; y = 0; } else if (r > R){ x *= R / r; y *= R / r; } }
      m4T(K() + ':x', x.toFixed(2)); m4T(K() + ':y', y.toFixed(2));
      if (schaetzen()){ m4T(K() + ':g', ''); m4T(K() + ':auf', ''); schaetzenZeigen(); }
      else { m4T(K() + ':s', '0'); zuschauen(); }
      return;
    }
    m4T(K() + ':g', x.toFixed(2) + ',' + y.toFixed(2));
    schaetzenZeigen();
  });

  window._m4auffrischen = name => {
    if (name === 'm4teil'){ if (teil()[0] !== t0[0]) los(); else teilZeigen(); return; }
    if (!name || !name.startsWith(K() + ':')) return;
    const n = name.slice(K().length + 1);
    if (schaetzen()) schaetzenZeigen(n === 'auf' && aufgeloest());
    else zuschauen(n === 's' || n === 'k');
  };
  const leiste = document.createElement('div');
  leiste.className = 'm4schritte m4e1';
  leiste.innerHTML = [['z', 'Schritt 1 · Idee'], ['s', 'Schritt 2 · Schätzen']]
    .map(([k, n]) => `<button data-e2="${k}" class="${t0[0] === k ? 'an' : ''}">${n}</button>`).join('');
  document.querySelector('#buehne .auftrag').appendChild(leiste);
  m4Hilfe(i, t0[0] === 's' ? 2 : 1, leiste);
  leiste.querySelectorAll('[data-e2]').forEach(b => b.onclick = () => {
    if (b.dataset.e2 === teil()[0]) return;
    m4T('m4teil', b.dataset.e2 + art()); los();
  });
  window._m3neu = null;
  window._m4weg = halt;
  teilZeigen();
}

/* GEAENDERT (Rike, 2026-12-06: «geführte Version wie Meilenstein 3»):
   «Weiter» und «kein Zwischensichern» kommen jetzt aus anbauten.js (von
   Meilenstein 3 kopiert), zusammen mit dem Startfeld fuer Gruppe und
   «Ich uebe allein». */

/* ══════════════════ Gruppe: der Spielstand ══════════════════

   KOPIERT 2026-12-06 aus meilenstein_3/etappen_m3.js (Abschnitt
   «Synchronisation: der Spielstand der Gruppe»), ohne die geteilte
   Simulation und ohne die Unterteile. Rike, 2026-12-06: «geführte Version
   wie Meilenstein 3». Regeln von dort, unveraendert:

     1  Ein Spielstand je Gruppe auf dem Brett (Etappe, Fassung).
     2  «Weiter» bewegt alle.
     3  Die Navigation oben ist Zurueckschauen: privat. Ein Band sagt, wo
        die Gruppe ist; «Zurück zur Gruppe» / «Alle hierher holen».
     4  Mit dem Leitungswort (`?leitung=WORT`, dasselbe wie Meilenstein 3,
        Frage F) nimmt jeder Schritt der Leitung die Gruppe mit.

   Ohne Brett (allein) tut dieser Teil nichts. */
let M3SPIEL = null;
let M3_LEITUNG = false;
(async function(){
  const wort = new URLSearchParams(location.search).get('leitung');
  if (!wort || !D.leitung || !(window.crypto && crypto.subtle)) return;
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(wort.trim().toLowerCase()));
  const hex = [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
  if (hex === D.leitung){ M3_LEITUNG = true; document.body.classList.add('m3leitung'); m3Streifen(); }
})();
let m3privat = false;
function m3Verbunden(){
  return !!(window.GEMEINSAM && GEMEINSAM.gestartet && GEMEINSAM.gestartet()
            && GEMEINSAM.bereit && GEMEINSAM.bereit());
}
function m3Hier(){ return {e: stand.etappe || 0, t: 0}; }
function m3Gleich(a, b){ return !!(a && b && a.e === b.e); }
function m3Ortname(p){ return p.e >= ETAPPEN.length ? 'Mitnehmen' : D.etappen[p.e].rang + ' · ' + D.etappen[p.e].name; }
function m3Zeile(kopf){
  let z = kopf.querySelector(':scope > .m3zeile');
  if (!z){ z = document.createElement('div'); z.className = 'm3zeile'; kopf.appendChild(z); }
  return z;
}
function m3GruppeSetzen(p){
  M3SPIEL = {e: p.e, t: p.t, n: (M3SPIEL ? M3SPIEL.n : 0) + 1};
  GEMEINSAM.spiel('e' + p.e + '-t' + p.t, M3SPIEL.n);
}
function m3Folgen(){
  if (!M3SPIEL || stand.aufnahme === null) return;
  m3privat = false;
  if (m3Gleich(m3Hier(), M3SPIEL)) { m3Band(); return; }
  stand.etappe = M3SPIEL.e;
  window._m3folgt = true;
  try { los(); } finally { window._m3folgt = false; }
}
function m3Band(){
  document.body.classList.toggle('m3privat', m3privat);
  const alt = document.querySelector('.m3privatband');
  if (alt) alt.remove();
  if (!m3privat || !M3SPIEL) return;
  const kopf = document.querySelector('.auftrag') || document.querySelector('.start');
  if (!kopf) return;
  const b = document.createElement('div');
  b.className = 'm3privatband';
  b.innerHTML = `<span>Sie sehen <b>${m3Ortname(m3Hier())}</b> für sich.
      Ihre Gruppe ist bei <b>${m3Ortname(M3SPIEL)}</b>.</span>
    <button class="knopf" id="m3zurgruppe">Zurück zur Gruppe</button>
    <button class="knopf leer" id="m3holen">Alle hierher holen</button>`;
  m3Zeile(kopf).appendChild(b);
  b.querySelector('#m3zurgruppe').onclick = m3Folgen;
  b.querySelector('#m3holen').onclick = () => {
    if (!confirm('Alle in Ihrer Gruppe kommen hierher, zu ' + m3Ortname(m3Hier()) + '. Einverstanden?')) return;
    m3privat = false;
    m3GruppeSetzen(m3Hier());
    m3Band();
  };
}
document.addEventListener('click', e => {
  if (!(e.target.closest && e.target.closest('.auftrag .knopf.weiter'))) return;
  window._m3gruppe = true;
}, true);
(function(){
  const _los = window.los;
  window.los = function(){
    const r = _los.apply(this, arguments);
    const gruppe = window._m3gruppe; window._m3gruppe = false;
    if (!m3Verbunden() || stand.aufnahme === null) return r;
    if (window._m3folgt){ m3privat = false; m3Band(); return r; }
    if (gruppe || !M3SPIEL || M3_LEITUNG){
      m3privat = false;
      m3GruppeSetzen(m3Hier());
    } else {
      m3privat = !m3Gleich(m3Hier(), M3SPIEL);
    }
    m3Band();
    return r;
  };
})();
function m3Streifen(){
  const alt = document.querySelector('.m3leitstreifen');
  if (alt) alt.remove();
  /* Allein: ein Zeichen im Kopf, wie Meilenstein 3. */
  const kopf = document.querySelector('.auftrag');
  if (!kopf) return;
  if (M3_ALLEIN_HIER && !kopf.querySelector('.m3wie'))
    m3Zeile(kopf).prepend(Object.assign(document.createElement('span'),
      {className: 'm3wie alleinarbeit', textContent: 'Sie arbeiten allein'}));
  if (!M3_LEITUNG) return;
  const s = document.createElement('div');
  s.className = 'm3leitstreifen';
  s.innerHTML = `<span class="leitmarke">Leitung</span>
    <span>${m3Verbunden() ? 'Jeder Schritt, den Sie wählen, nimmt die Gruppe mit.' : 'Nicht mit einer Gruppe verbunden.'}</span>`;
  m3Zeile(kopf).prepend(s);
}
(function(){
  const _los2 = window.los;
  window.los = function(){ const r = _los2.apply(this, arguments); queueMicrotask(m3Streifen); return r; };
})();
window._m3spiel = z => {
  const m = z.ort.match(/^e(\d+)-t(\d+)$/);
  if (!m) return;
  const neu = {e: Number(m[1]), t: Number(m[2]), n: z.x};
  if (M3SPIEL && neu.n < M3SPIEL.n) return;
  const warDabei = !m3privat;
  M3SPIEL = neu;
  if (!m3Verbunden()) return;
  if (warDabei) m3Folgen();
  else m3Band();
};
window._m3bereit = () => {
  if (M3SPIEL) m3Folgen();
  else if (stand.aufnahme !== null) m3GruppeSetzen(m3Hier());
  m3Streifen();
};
/* gemeinsam_m4.js ruft das fuer die geteilte Simulation von M3 - hier gibt es keine. */
window._m3simBrett = () => {};

function m4Etappe(fn){ return function(){
  if (window._m4weg) window._m4weg();
  window._m4weg = null;
  window._m4auffrischen = null; window._m3neu = null;
  fn();
}; }

ETAPPEN.length = 0;
/* GEAENDERT (Rike, 2026-12-06 spaet): Sortieren ist Schritt 2 von
   Etappe 1, «Wo liegt w?» gestrichen. */
ETAPPEN.push(m4Etappe(() => etappeEins(0)),
             m4Etappe(() => etappeKonstruieren(1)));

/* KOPIERT 2026-12-06 aus meilenstein_3/anbauten.js, unveraendert -
   Startfeld (in der Gruppe / Ich uebe allein, ohne Aufnahme), Weiter,
   kein Zwischensichern, Mitnehmen. Meilenstein 3 bleibt unberuehrt. */
/* KOPIERT aus meilenstein_2/anbauten.js am 2026-10-29, unveraendert -
   wie Meilenstein 2 es aus Meilenstein 1 genommen hat. Der PRUEFEN-Satz
   unten trifft jetzt zu: Mit dem dritten Meilenstein gehoert das Geruest
   in eine gemeinsame Datei. Nicht jetzt - Meilenstein 1 und 2 sind
   draussen, und ein gemeinsamer Bau veraenderte sie mit. */

/* UEBERNOMMEN aus meilenstein_1/etappen.js am 2026-09-25 (Anbauten 1-4,
   Schlussbildschirm aus 5) - kopiert, nicht verlinkt: Meilenstein 1 ist
   draussen, und eine gemeinsame Datei haette ihn beim naechsten Bau
   mitveraendert. Geaendert ist nur Abschnitt 5 (eine Etappe, dazu die
   Schreibfelder). PRUEFEN: Zieht ein dritter Meilenstein dasselbe
   Geruest nach, gehoert es in eine gemeinsame Datei. */

/* ══════════════════════════════════════════════════════════════════
   ANBAUTEN — sie haengen sich VON AUSSEN an den Kern

   Alles hier unten aendert Verhalten des gemeinsamen Geruests, ohne
   `kern/flaechen/flaeche/flaeche.js` anzufassen. Das ist derselbe Griff,
   den `bauen/gemeinsam.js` benutzt: eine Funktion des Kerns wird
   umgehaengt, der alte Aufruf bleibt darin stehen.

   WARUM SO UND NICHT IM KERN: Der Kern traegt auch die vier Flaechen von
   «Daten und Zufall». Jede Zeile dort veraendert deren Ausgabe, und Rike
   hat ausdruecklich gesagt: «Ruehr Daten und Zufall nicht an.» Ein Anbau
   von aussen laesst sie byte-identisch - das ist nach dem Bauen mit
   Pruefsummen nachweisbar, eine Absicht nicht.

   `flaeche.js` ist ein gewoehnliches Skript, kein Modul: Seine
   `function`-Deklarationen liegen als beschreibbare Eigenschaften am
   `window`, und seine eigenen Aufrufe finden die neue Fassung.
   ══════════════════════════════════════════════════════════════════ */

/* ───────── 1 · Kein Zwischensichern ─────────

   Rike, 2026-09-09: «Wir muessen auch nicht zwischendrin sichern
   lassen, sondern das wird am Ende alles gesichert.» Der Knopf «Stand
   als Bild sichern» steht in der gemeinsamen Leiste des Kerns, also in
   JEDER Flaeche. Statt ihn dort zu entfernen - was ihn auch bei «Daten
   und Zufall» wegnaehme, wo er gebraucht wird - wird er hier nach dem
   Bauen der Leiste wieder herausgenommen. */
(function(){
  const _chrome = window._leisteChrome;
  window._leisteChrome = function(b){
    const r = _chrome.apply(this, arguments);
    b.querySelectorAll('.leiste .knopf').forEach(k => {
      if (k.textContent === 'Stand als Bild sichern') k.remove();
    });
    return r;
  };
})();


/* ───────── 2 · Das Startfeld: Pate, zwei Wege, Gruppenwahl ─────────

   Rike, 2026-09-09, zwei Entscheidungen in einem Satz:

     «Ich haette gerne, dass wir auf der Einstiegsseite noch mal
      jeweils den Paten fuer die Station sehen.»
     «Und dann waere eben wichtig beim Start, dass sie quasi eingeben,
      entweder los geht's in der Gruppe oder ein Klick auf: wir
      machen's alleine.»

   Dazu, dass die Aufgabe selbst dort NICHT mehr steht: «Wir brauchen da
   gar keine Einstiegsfrage. Das ist anders als bei Daten und Zufall.»

   ── Warum «alleine» die SEITE WECHSELT und keinen Schalter umlegt ──

   Fassung B nimmt auf. Laege ihr Code auf derselben Seite, haenge das
   Aufnehmen nur noch an einer Verzweigung - und ein Fehlklick in Rikes
   Sitzung startete ein Mikrofon in einem Raum, in dem fuenf Leute
   reden. Heute ist das unmoeglich, weil `index.html` gar keinen
   Aufnahmecode enthaelt. Diese Eigenschaft bleibt: Der Knopf fuehrt
   nach `aufnahme.html`.

   ── Die Gruppennummer ──

   Knoepfe statt Tippfeld, Rikes Wahl: «Knoepfe statt tippen ist
   wahrscheinlich besser.» Wer sich vertippt, sitzt sonst allein in
   einem Raum, in dem nie etwas ankommt - oder im Brett einer anderen
   Gruppe. Wie viele: «Im Moment sind Gruppe eins bis neun vertreten.
   Ich vermute, dass es maximal fuenfzehn Gruppen am Ende gibt. Die
   Sache ist nur, es koennten tendenziell vielleicht auch mehr werden.»
   Deshalb `D.gruppen_max` aus thema.py UND ein Weg fuer den seltenen
   Fall daneben.

   Die Wahl SCHREIBT DIE ADRESSE (`?raum=`), statt sie nur im Speicher
   zu halten. Damit uebersteht sie ein Neuladen mitten in der Sitzung,
   und Rikes fertige `?raum=`-Links funktionieren unveraendert weiter -
   wer einen bekommt, sieht die Frage gar nicht. */
(function(){
  if (!D.pate && !D.gruppen_max) return;      // anderes Thema: nichts tun

  /* FEHLERBEHOBEN (2026-09-09, im Bau bemerkt): Diese Datei traegt
     BEIDE Fassungen - `index.html` und `aufnahme.html` binden dasselbe
     etappen.js ein. Ohne die Abfrage unten stand die Gruppenwahl auch
     in Fassung B, wo es gar kein gemeinsames Brett gibt, und der Knopf
     «Wir machen's alleine» zeigte dort auf die Seite selbst - eine
     Schlaufe.

     `D.aufnahme` unterscheidet die Fassungen: 'nie' ist A (im
     Meilensteinblock, Rike dabei), 'immer' ist B (allein, mit
     Aufnahme). In B bleibt das Startfeld des Kerns stehen, das die
     Aufnahme ansagt - und genau dort gehoert der Nachweissatz hin, der
     noch offen ist.

     Der Pate steht trotzdem in BEIDEN. Er gehoert zur Station, nicht
     zur Fassung. */
  const FASSUNG_A = (D.aufnahme || 'wahl') === 'nie';

  /* Die Stilregeln JETZT einhaengen, nicht erst mit der ersten Etappe.
     `stilSetzen()` lief bisher am Anfang von etappe1() - das genuegte,
     solange nur Etappen eigene Regeln brauchten. Das Startfeld kommt
     davor, und ohne diesen Aufruf stand der Pate ungestaltet da: ein
     380 Pixel breites Bild statt eines runden Ausschnitts. Der Aufruf
     ist gegen Mehrfachausfuehrung gesichert. */
  stilSetzen();

  const RAUM_DA = !!new URLSearchParams(location.search).get('raum');
  const M3_ALLEIN = !RAUM_DA && new URLSearchParams(location.search).get('allein') === '1';

  function pateHtml(){
    if (!D.pate) return '';
    return `<div class="pate">
      <img src="${D.pate.bild}" alt="${D.pate.name}">
      <div><b>${D.pate.name}</b><span>${D.pate.daten}</span></div></div>`;
  }

  function rahmen(inhalt){
    document.getElementById('buehne').innerHTML =
      `<div class="start">${pateHtml()}${inhalt}
       <p class="hinweis">${D.nachweis || ''}</p></div>`;
  }

  /* Der Raumname. Das Praefix kommt aus dem Thema, die Nummer von der
     Gruppe. So kann derselbe Knopf naechstes Semester wieder benutzt
     werden, ohne dass Gruppe 3 die Karten des vorigen Jahrgangs
     vorfindet - das Semester steckt im Praefix. */
  /* NEU (2026-09-23): Der Raumname traegt jetzt auch den TAG.

     Lars hat gemessen, was Rike gemeldet hatte: Meine Reparatur vom
     21.09. raeumt den Tisch AM RECHNER - die Sortierung liegt aber auf
     dem gemeinsamen Brett, und die blieb liegen. Wer Gruppe 8 waehlte,
     fand 36 Kaertchen der vorigen Sitzung vor. Der Vorsatz nannte nur
     das Semester (`kz-m1-hs26`), also trifft dieselbe Gruppennummer
     naechste Woche auf die Arbeit von dieser.

     Der Tag im Namen loest das ohne Aufraeumen: Alle, die am selben
     Tag dieselbe Nummer waehlen, sind zusammen - und die naechste
     Sitzung faengt von selbst auf leeren Brettern an. Gerechnet wird
     der Tag im Browser, nicht beim Bauen: Sonst haengt der Raum am
     Zeitpunkt der Auslieferung, und ein Neubau mitten in der Sitzung
     risse eine Gruppe auseinander.

     PRUEFEN (fuer Rike): Damit kommt eine Gruppe NICHT mehr an die
     Arbeit der vorigen Woche heran. Fuer die Meilensteine ist das
     richtig - jede Sitzung faengt neu an. Soll eine Gruppe je
     fortsetzen koennen, muss der Tag wieder heraus, und dann braucht
     es das Aufraeumen von Hand. */
  const heute = () => {
    const d = new Date();
    return d.getFullYear().toString().slice(2)
         + String(d.getMonth() + 1).padStart(2, '0')
         + String(d.getDate()).padStart(2, '0');
  };
  const raumname = (nr) => (D.raum_vorsatz || 'raum') + '-' + heute() + '-g' + nr;

  /* Der unberuehrte Ausgangszustand, gesichert BEVOR irgendetwas
     wiederhergestellt wird.

     Der Kern holt einen gespeicherten Stand erst beim ersten `los()`
     zurueck (`_wiederaufnehmen`), und dieser Anbau laeuft beim Laden
     der Datei - also davor. Was hier steht, ist der leere Tisch.

     WARUM EINE KOPIE STATT EINER LISTE VON FELDERN: Ein
     `stand.karten = {}` und so weiter waere eine Aufzaehlung, und eine
     Aufzaehlung vergisst. Genau daran ist am 20.09. schon einmal etwas
     gehangen - `stand.e3text` wurde beim Umbau uebersehen. Die Kopie
     kennt jedes Feld, auch die, die es erst spaeter geben wird. */
  const LEERER_TISCH = JSON.parse(JSON.stringify(stand));

  function gruppeGewaehlt(nr){
    const u = new URL(location.href);
    u.searchParams.set('raum', raumname(nr));
    history.replaceState(null, '', u);
    if (window.KASPER_GEMEINSAM_START) KASPER_GEMEINSAM_START(raumname(nr));

    /* FEHLERBEHOBEN (2026-09-21, Rikes Befund): «Ich kann zwar die
       Gruppennamen angeben, aber wenn ich dann einen neuen
       Gruppennamen habe, dann taucht in den Etappen 1, 2, 3 immer die
       Sortierung auf, die ich mit der anderen Gruppe schon gemacht
       habe.»

       URSACHE: Der Kern sichert den Stand nach `localStorage`, unter
       `kasper:` plus dem Namen des STUECKS - die Gruppe steht nicht im
       Schluessel. Zwoelf Stunden lang erbt deshalb jede naechste
       Gruppe am selben Rechner die Sortierung der vorigen.

       Der Kommentar im Kern nennt den Fall sogar - «am selben Rechner
       arbeitet naechste Woche eine andere Gruppe» - und leitet daraus
       die Haltbarkeit von zwoelf Stunden ab. Die Rechnung stimmt fuer
       naechste Woche und nicht fuer denselben Abend: Rike laesst die
       Gruppen nacheinander durch, mit einer Stunde Abstand.

       BEHOBEN WIRD ES HIER, nicht im Kern: Der Kern traegt auch die
       vier Flaechen von «Daten und Zufall», und dort gibt es weder
       Gruppen noch dieses Problem. Die Gruppenwahl ist ein Anbau von
       «Komplexe Zahlen», also gehoert die Reparatur daneben.

       Der Tisch wird GELEERT, nicht der Speicher geloescht: `los()`
       ruft am Ende `sichern()`, und damit ueberschreibt der leere
       Tisch den alten Eintrag von selbst. Eine zweite Stelle, die den
       Speicherschluessel kennen muesste, entsteht gar nicht erst.

       Was vom gemeinsamen Brett kommt, ist davon unberuehrt: Der neue
       Raum wird frisch gelesen. Wer dieselbe Gruppe noch einmal waehlt,
       bekommt ihren Stand also vom Server zurueck, nicht aus diesem
       Rechner. */
    /* NUR BEI EINEM ECHTEN WECHSEL leeren.

       FEHLERBEHOBEN (2026-09-23, Rikes Befund): «Wenn man auf Refresh
       macht, sollten die bisher sortierten Sachen nicht neu sortiert
       sein.» Sie waren es. Wer neu laedt und SEINE EIGENE Gruppe noch
       einmal waehlt, bekam den leeren Tisch der Reparatur vom 21.09. -
       obwohl er gar nicht die Gruppe gewechselt hat, sondern nur die
       Seite neu geladen hat.

       Die Abfrage unten kostet nichts und nimmt der Reparatur nichts:
       Die naechste Gruppe traegt eine andere Nummer, und fuer sie wird
       weiter geleert. */
    const wechsel = stand.gruppe && stand.gruppe !== nr;
    if (wechsel || !stand.gruppe){
      /* UND STUMM DABEI. Nach dem Leeren streut `felder()` die Karten
         neu und ruft `merken()`, und `merken()` meldet an das
         gemeinsame Brett. Der frisch gestreute Tisch ging damit an
         alle hinaus und warf die Sortierung der Gruppe um - genau das
         zweite, was Rike gesehen hat: «die Studierenden haben nicht
         immer alle Kaertchen gesehen und das hat sich immer so ein
         bisschen verschoben».

         Der Riegel faellt nach zweieinhalb Sekunden. So lange braucht
         die erste Antwort des Bretts; was in dieser Zeit von dort
         kommt, setzt den Tisch, und erst danach wird wieder gemeldet.
         Wer in diesen zwei Sekunden schon zieht, meldet es beim
         naechsten Zug - eine Bewegung, nicht die Arbeit. */
      window.KASPER_GEMEINSAM_STUMM = true;
      setTimeout(() => {
        window.KASPER_GEMEINSAM_STUMM = false;
        if (window.KASPER_GEMEINSAM_MELDEN) KASPER_GEMEINSAM_MELDEN();
      }, 2500);

      Object.keys(stand).forEach(k => { delete stand[k]; });
      Object.assign(stand, JSON.parse(JSON.stringify(LEERER_TISCH)));
    }

    stand.gruppe = nr;
    stand.aufnahme = false; stand.etappe = 0;
    los();
  }

  function gruppenfeld(){
    const max = D.gruppen_max || 15;
    let knoepfe = '';
    for (let i = 1; i <= max; i++) knoepfe += `<button data-g="${i}">${i}</button>`;
    rahmen(`<h2>In welcher Gruppe sind Sie?</h2>
      <p class="lage">Alle mit derselben Nummer arbeiten auf demselben Brett —
         jede und jeder am eigenen Rechner, und alle sehen, was die anderen
         schieben.</p>
      <div class="gruppengitter">${knoepfe}</div>
      <button class="andere" id="andere">Meine Gruppe hat eine höhere Nummer …</button>
      <div class="anderefeld" id="anderefeld" hidden>
        <input type="number" min="1" max="99" step="1" id="anderenr"
               placeholder="Nr.">
        <button class="knopf" id="anderelos">Weiter</button>
      </div>`);

    document.querySelectorAll('.gruppengitter button').forEach(b =>
      b.onclick = () => gruppeGewaehlt(parseInt(b.dataset.g, 10)));
    const feld = document.getElementById('anderefeld');
    document.getElementById('andere').onclick = () => {
      feld.hidden = false;
      document.getElementById('andere').hidden = true;
      document.getElementById('anderenr').focus();
    };
    const nimm = () => {
      const n = parseInt(document.getElementById('anderenr').value, 10);
      if (n >= 1 && n <= 99) gruppeGewaehlt(n);
    };
    document.getElementById('anderelos').onclick = nimm;
    document.getElementById('anderenr').onkeydown = e => {
      if (e.key === 'Enter') nimm();
    };
  }

  /* Fassung B: das Startfeld des Kerns behalten, aber den Paten davor
     setzen. Er gehoert zur Station. */
  if (!FASSUNG_A){
    const _start = window.startfeld;
    window.startfeld = function(){
      const r = _start.apply(this, arguments);
      const kasten = document.querySelector('.start');
      if (!kasten) return r;
      /* Der Einstiegskasten des Kerns setzt Lage, Frage und Nachsatz.
         Seit die Einstiegsfrage gestrichen ist, sind alle drei leer -
         und ein leerer Kasten mit Rahmen stand als weisser Streifen
         da. Er wird entfernt, wenn nichts darin steht; ein Thema mit
         Einstiegstext behaelt ihn. */
      const ein = kasten.querySelector('.einstieg');
      if (ein && !ein.textContent.trim() && !ein.querySelector('img'))
        ein.remove();
      if (D.pate && !kasten.querySelector('.pate'))
        kasten.insertAdjacentHTML('afterbegin', pateHtml());
      return r;
    };
    return;
  }

  /* FEHLERBEHOBEN (2026-09-23): Nach einem Neuladen der BLANKEN Adresse -
     also des Links, den Rike im Zoom gibt - kam die Arbeit zwar
     vollstaendig aus dem Browserspeicher zurueck, aber das gemeinsame
     Brett blieb ABGEHAENGT. Der Raumname steht nur in der Adresse; ohne
     `?raum=` faengt `gemeinsam.js` gar nicht erst an.

     Die Folge ist die schlimmste Sorte: Es sieht richtig aus. Die eigene
     Sortierung ist da, es fehlt keine Karte - nur sieht niemand sonst,
     was man schiebt, und man sieht die anderen nicht. Das erklaert Rikes
     «die Studierenden haben nicht immer alle Kaertchen gesehen und das
     hat sich immer so ein bisschen verschoben».

     Die Gruppe ist bekannt, sie ueberlebt im Speicher. Also wird die
     Adresse wiederhergestellt und das Brett nachtraeglich gestartet -
     beim ersten `los()`, denn erst dort holt der Kern den Stand zurueck.

     HIER und nicht beim Weiter-Knopf: `RAUM_DA` und `raumname` liegen in
     DIESEM Block. Ein erster Versuch stand im Abschnitt daneben und warf
     «RAUM_DA is not defined»; der Browser meldete es sofort, und dabei
     fiel auch der Weiter-Knopf aus. */
  /* GEAENDERT (Rike, 2026-10-30, VORSCHLAG_meilenstein_3_schritte.md E):
     Ohne Gruppe in der Adresse kommt JEDES Mal die Startseite - nicht mehr
     von selbst die zuletzt gewaehlte Gruppe. Die eigene Arbeit kommt
     trotzdem zurueck: Wer die Gruppe wieder waehlt, liest das Brett. Der
     gespeicherte Stand wird hier selbst zurueckgeholt (statt im ersten
     los() des Kerns), damit danach die Startseite gesetzt werden kann. */
  if (!RAUM_DA && !M3_ALLEIN){
    const _losStart = window.los;
    let erstes = true;
    window.los = function(){
      if (erstes){
        erstes = false;
        if (!_wiederaufgenommen){ _wiederaufgenommen = true; _wiederaufnehmen(); }
        stand.aufnahme = null;
      }
      return _losStart.apply(this, arguments);
    };
  }

  let raumNachgeholt = false;
  const _losRaum = window.los;
  window.los = function(){
    const r = _losRaum.apply(this, arguments);
    if (!raumNachgeholt){
      raumNachgeholt = true;
      if (!RAUM_DA && !M3_ALLEIN && stand.gruppe && stand.aufnahme !== null){
        const u = new URL(location.href);
        u.searchParams.set('raum', raumname(stand.gruppe));
        history.replaceState(null, '', u);
        if (window.KASPER_GEMEINSAM_START)
          KASPER_GEMEINSAM_START(raumname(stand.gruppe));
      }
    }
    return r;
  };

  window.startfeld = function(){
    /* Steht der Raum schon in der Adresse, ist die Gruppe entschieden -
       dann faellt die Frage weg. Das ist der Weg fuer Rikes fertige
       Links und fuer jeden, der neu laedt. */
    /* GEAENDERT (Rike, 2026-10-30, VORSCHLAG_meilenstein_3_fuehrung.md B):
       statt «Wir machen's alleine» (aufgezeichnet, abgegeben) jetzt «Ich
       uebe allein» - ohne Brett, ohne Aufzeichnung, alle Schritte frei.
       Die Adresse traegt `?allein=1`, damit Neuladen allein bleibt.
       aufnahme.html bleibt als Datei, ist aber nicht mehr verlinkt. */
    if (M3_ALLEIN){ stand.gruppe = null; stand.aufnahme = false; los(); return; }
    rahmen(`<h2>${(D.start && D.start.titel) || ''}</h2>
      <div class="wahl" data-weg="gruppe"><b>Los geht's — in der Gruppe</b>
        <span>Sie arbeiten gemeinsam an einem Brett. Es wird nichts
        aufgezeichnet.</span></div>
      <div class="wahl" data-weg="allein"><b>Ich übe allein</b>
        <span>Für sich erkunden, im eigenen Tempo. Alle Schritte sind
        offen. Es wird nichts aufgezeichnet und nichts abgegeben.</span></div>`);

    document.querySelectorAll('.wahl').forEach(w => w.onclick = () => {
      if (w.dataset.weg === 'allein'){ location.href = location.pathname + '?allein=1'; return; }
      if (RAUM_DA){ stand.aufnahme = false; stand.etappe = 0; los(); }
      else gruppenfeld();
    });
  };
})();


/* ───────── 3 · «Weiter» — und die Frage davor ─────────

   Rike, 2026-09-09, nach dem Ansehen:

     «Prinzipiell, wenn quasi diese Frage kommt, wenn ich auf die
      naechste Etappe rutsche, dann oeffnet sich schon das Bild von
      zwei. Also ich glaub, ich haette gerne, da wo Etappe eins steht,
      haette ich gerne ein Weiter, sodass man quasi durch die Etappen
      durchhuepft. Und dieses Weiter sollte verbunden sein mit der
      Frage, die aufploppt, bevor man dann auf Weiter geht.»

   Zwei Dinge, und das zweite behebt einen Baufehler von heute
   Vormittag: Die Frage lag als SCHICHT UEBER Etappe 2, das Bild stand
   also schon dahinter. Das war eine Ausweichloesung - ein eigener
   Bildschirm davor haette damals das Brett auf Etappe 2 gestellt,
   bevor Etappe 2 ihre Leitung angemeldet hat.

   JETZT RICHTIG GELOEST, ohne die Ausweiche: Nicht `los()` wird
   abgefangen, sondern der Weg dorthin. Der Weiter-Knopf zeigt die
   Frage, und erst ihr eigener Knopf ruft `los()` - EINMAL, zum
   richtigen Zeitpunkt. Damit laeuft der Raumwechsel aus
   `gemeinsam.js` weiter genau dann, wenn die Etappe gebaut wird.

   Der Knopf steht im Auftragskopf, gleich neben dem Etappenschild.
   Ueber die Kopfleiste kommt man weiter wie bisher - der Weiter-Knopf
   ist der Weg fuer die, die der Reihe nach durchgehen. */
(function(){
  const _los = window.los;
  window.los = function(){
    const r = _los.apply(this, arguments);
    weiterKnopf();
    return r;
  };

  function weiterKnopf(){
    if (stand.aufnahme === null) return;             // Startfeld
    const kopf = document.querySelector('.auftrag');
    if (!kopf || kopf.querySelector('.weiter')) return;
    const nach = stand.etappe + 1;
    const letzte = nach >= ETAPPEN.length;
    const k = document.createElement('button');
    k.className = 'knopf weiter';
    k.textContent = letzte ? 'Weiter zum Mitnehmen' : 'Weiter zu Etappe ' + (nach + 1);
    k.onclick = () => {
      /* Die Frage kommt VOR dem Wechsel - und nur auf dem Weg von
         Etappe 1 nach Etappe 2, wo die Sortierung fertig und die
         Frage beantwortbar ist. Einmal je Sitzung. */
      if (stand.etappe === 0 && !stand.uebergangGezeigt && D.uebergang){
        stand.uebergangGezeigt = true;
        frageZeigen(() => gehe(nach));
      } else {
        gehe(nach);
      }
    };
    // Direkt hinter das Etappenschild, wie Rike es beschrieben hat.
    const schild = kopf.querySelector('.rang');
    if (schild) schild.insertAdjacentElement('afterend', k);
    else kopf.insertAdjacentElement('afterbegin', k);
  }

  function gehe(nr){
    stand.etappe = nr;
    los();
    nav();
  }

  function frageZeigen(dann){
    const U = D.uebergang;
    const d = document.createElement('div');
    d.className = 'uebergang';
    d.innerHTML = `<div class="blatt2">
      <p class="frage">${U.frage}</p>
      <p>${U.nachsatz}</p>
      <div class="knopfreihe">
        <button class="knopf" id="uebergangweiter">${U.weiter}</button>
        <button class="knopf leer" id="uebergangbleiben">Noch hierbleiben</button>
      </div></div>`;
    document.body.appendChild(d);
    d.querySelector('#uebergangweiter').onclick = () => { d.remove(); dann(); };
    /* Wer noch etwas nachsehen will, kommt zurueck auf die eigene
       Sortierung - und nicht auf Etappe 2, wie es die Schicht von
       heute Vormittag getan haette. */
    d.querySelector('#uebergangbleiben').onclick = () => d.remove();
  }
})();


/* ───────── 4 · Keine Lösungen am Ausgang ─────────

   HIER STAND ein Knopf «Lösungen nachlesen» auf dem Schlussbildschirm.
   Er war Rikes Wunsch vom Vormittag des 2026-09-09 - und am Nachmittag
   hat sie ihn nach dem Ansehen zurueckgenommen:

     «Die Loesungen nachlesen, das macht irgendwie keinen Sinn auf der
      letzten Seite. Auf der letzten Seite brauchen wir keine
      Loesungen. Wir haben das Pruefen bei Etappe eins, das ist gut.
      Wir haben die richtigen Zeiger ein- und ausblenden auch drin.
      Einfach auf der letzten Seite nur noch die Moeglichkeit, alles
      runterzuladen.»

   Das ist stimmig: Jede Etappe hat ihre eigene Rueckmeldung an der
   Stelle, an der sie hilft. Eine Loesungsliste am Ausgang haette
   daneben nur noch die Rolle, das Nachdenken zu ersetzen.

   MIT ENTFERNT: `loesung_e1` wird von `flaeche.py` gar nicht mehr
   mitgegeben. Der Text stand in BEIDEN Dateien - auch in der, die die
   Studierenden oeffnen -, obwohl ein Kommentar im Generator das
   Gegenteil behauptete. Er stammte aus «Daten und Zufall», wo
   index.html die Kontrollfassung war; hier sind beide Dateien fuer
   die Studierenden. Nachgewiesen am 2026-09-09: 744 Zeichen mit allen
   sechs Rechnungen, in index.html und in aufnahme.html. */

/* ───────── 5 · Das Bild zum Mitnehmen — mit den Ueberlegungen ─────────

   Wie in Meilenstein 1, aber mit EINER Etappe. Unter das Bild der
   Quartette kommen die beiden Schreibfelder: `standAlsLeinwand()` des
   Kerns zeichnet Karten und Felder, aber keine Textfelder - ohne diesen
   Anbau fehlte genau das, was die Person selbst formuliert hat. */
(function(){
  if (!D.mitnehmen) return;

  const bilder = {};
  let sichtbar = null;
  const NAME = (D.stueck || 'sortierung')
    .replace(/[^0-9A-Za-zÄÖÜäöü]+/g, '-').replace(/^-|-$/g, '').toLowerCase();

  function umbrechen(g, text, breite){
    const zeilen = [];
    (text || '').split('\n').forEach(absatz => {
      let z = '';
      absatz.split(/\s+/).forEach(w => {
        const probe = z ? z + ' ' + w : w;
        if (g.measureText(probe).width > breite && z){ zeilen.push(z); z = w; }
        else z = probe;
      });
      zeilen.push(z);
    });
    return zeilen;
  }

  function mitUeberlegung(bild){
    const U = (D.e1 || {}).ueberlegung;
    const texte = (stand.texte || {});
    if (!U) return bild;
    /* Das Bild des Kerns entsteht in doppelter Aufloesung (2880 Punkte
       bei 1440 Fensterbreite). Feste Pixelgroessen standen darin wie
       Fussnoten - gemessen am 2026-09-25. Alles hier waechst deshalb
       mit der Bildbreite mit. */
    const m = Math.max(1, bild.width / 1100);
    const B = bild.width, rand = 30 * m, zeile = 27 * m;
    const schrift = (px, fett) => (fett ? '600 ' : '') + Math.round(px * m) + 'px system-ui, sans-serif';
    const g0 = document.createElement('canvas').getContext('2d');
    g0.font = schrift(18);
    const bloecke = U.fragen.map(f => ({
      frage: f.frage.replace(/<[^>]+>/g, ''),
      zeilen: umbrechen(g0, texte['m2-' + f.id] || '— nichts notiert —', B - 2 * rand)
    }));
    const hoehe = 70 * m + bloecke.reduce((s, b) => s + 40 * m + b.zeilen.length * zeile + 14 * m, 0);
    const c = document.createElement('canvas');
    c.width = B; c.height = bild.height + hoehe;
    const g = c.getContext('2d');
    const farbe = (w, ersatz) => getComputedStyle(document.body)
      .getPropertyValue(w).trim() || ersatz;
    g.fillStyle = farbe('--papier', '#F4F0E9');
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(bild, 0, 0);
    let y = bild.height + 44 * m;
    g.fillStyle = farbe('--akzent', '#007D57');
    g.font = schrift(22, true);
    g.fillText(U.kopf, rand, y);
    y += 16 * m;
    bloecke.forEach(b => {
      y += 32 * m;
      g.fillStyle = farbe('--tinte', '#2b2622');
      g.font = schrift(17, true);
      g.fillText(b.frage, rand, y);
      y += 6 * m;
      g.font = schrift(18);
      b.zeilen.forEach(z => { y += zeile; g.fillText(z, rand, y); });
      y += 14 * m;
    });
    return c;
  }

  window.bildSammeln = function(){
    if (sichtbar === null) return;
    /* NEU (2026-10-11): Das Eigenschaftsspiel hat Runden in EINER Etappe.
       Es sagt selbst, unter welcher Nummer das Bild liegt (null: kein
       Bild), und schaltet das Sammeln beim Rundenwechsel ab. */
    if (window._ruKeinBild) return;
    const schluessel = window.m2BildSchluessel ? window.m2BildSchluessel() : sichtbar + 1;
    if (schluessel === null) return;
    try {
      if (document.querySelector('.buehne .k'))
        /* FEHLERBEHOBEN (2026-09-25, im Browser gemessen): Hier stand
           `mitUeberlegung(standAlsLeinwand())`. `standAlsLeinwand()`
           liefert aber ein VERSPRECHEN, keine Leinwand - gezeichnet
           wurde auf «undefined», der Fehler verschwand im catch, und
           der Schlussbildschirm sagte «Noch nichts zum Mitnehmen».
           Meilenstein 1 reicht das Versprechen nur weiter und merkt es
           deshalb nicht. */
        bilder[schluessel] = Promise.resolve(standAlsLeinwand())
          .then(mitUeberlegung);
    } catch(e){ /* ein Bild fehlt, der Bildschirm bleibt heil */ }
  };

  const _los = window.los;
  window.los = function(){
    const r = _los.apply(this, arguments);
    sichtbar = (stand.aufnahme === null || stand.etappe >= ETAPPEN.length)
      ? null : stand.etappe;
    return r;
  };

  /* ---- Der Schlussbildschirm ---- */
  const _mitnehmen = window.mitnehmen;
  window.mitnehmen = function(){
    const nummern = Object.keys(bilder).map(Number).sort((a, b) => a - b);
    if (!nummern.length) return _mitnehmen.apply(this, arguments);

    // Runden statt Etappen, wo das Spiel die Namen liefert (2026-10-11).
    const WORT = window.m2BildName ? 'Runde' : 'Etappe';
    const name = n => window.m2BildName ? window.m2BildName(n) : 'Etappe ' + n;
    const b = document.getElementById('buehne');
    b.innerHTML = `<div class="start">
      <h2>Nehmen Sie Ihre Arbeit mit</h2>
      <p class="lage">Von ${nummern.length === 1 ? 'einer ' + WORT : 'jeder der ' + nummern.length + ' ' + WORT + 'n'}
        ist ein Bild entstanden — so, wie Sie am Ende gearbeitet haben. Für Ihre Notizen.</p>
      <p class="frage">${nummern.map(name).join(' · ')}</p>
      <div style="display:flex;gap:10px;margin-top:18px">
        <button class="knopf" id="holen">Bilder speichern</button></div>
      <p class="hinweis">Die Bilder bleiben auf Ihrem Rechner. Es wird nichts
         hochgeladen und nichts an uns gesendet.</p></div>`;

    const knopf = document.getElementById('holen');
    knopf.onclick = async () => {
      knopf.disabled = true; knopf.textContent = 'Wird vorbereitet …';
      const fertige = [];
      for (const n of nummern){
        try {
          const c = await bilder[n];
          if (c) fertige.push({nr: n, blob: await new Promise(f =>
            c.toBlob(f, 'image/png'))});
        } catch(e){ /* dieses eine Bild faellt aus */ }
      }
      const P = window.SORT_PAKET;
      if (P && fertige.length > 1){
        const dateien = [];
        for (const f of fertige)
          dateien.push({name: WORT.toLowerCase() + '-' + f.nr + '.png',
                        daten: await P.zuBytes(f.blob)});
        _herunterladen(P.zip(dateien), NAME + '_bilder.zip');
      } else {
        for (const f of fertige)
          _herunterladen(f.blob, NAME + '_' + WORT.toLowerCase() + '-' + f.nr + '.png');
      }
      knopf.disabled = false;
      knopf.textContent = fertige.length
        ? 'Gespeichert ✓ — nochmals speichern' : 'Kein Bild entstanden';
    };
  };
})();
