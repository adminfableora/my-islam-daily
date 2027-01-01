// My Islam Daily website: live prayer times, browser tracker, tasbeeh, Qibla and zakat.
// Everything runs on this device. Nothing is sent anywhere.
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const P = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const NAME = { fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' };
  const MONTHS = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhul Qadah', 'Dhul Hijjah'];
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem('mid.' + k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('mid.' + k, JSON.stringify(v)); } catch (e) { /* private mode: works until the tab closes */ } },
  };

  // ---------- the same region rules as the Android app (lib/services/prayer_times.dart) ----------
  const eastIran = (a, o) => (a >= 25.3 && a <= 31.3 && o >= 60 && o <= 61.4) || (a > 31.3 && a <= 37.5 && o >= 60 && o <= 60.9);
  const southAsia = (a, o) => a >= 5 && a <= 38 && o >= 60 && o <= 98 && !eastIran(a, o);
  function iraq(a, o) {
    if (a < 29 || a > 37.4 || o < 38.8 || o > 48.6) return false;
    if (a < 32.2 - (o - 39) * 0.42) return false;
    if (o < (a < 34.45 ? 38.8 + (a - 33.37) * 2 : 41 + (a - 34.45) * 0.55)) return false;
    return o < (a >= 34 ? 45.6 : a >= 32 ? 46 : 48);
  }
  function iran(a, o) {
    if (eastIran(a, o)) return true;
    if (a < 25 || a > 40 || o < 44 || o > 63 || iraq(a, o)) return false;
    if ((a > 37 && o < 44.4) || (a > 37.3 && o > 53.9)) return false;
    return a > (o < 51 ? 30 - (o - 48) * 0.75 : o < 56.5 ? 26.2 : 25);
  }
  function methodFor(a, o) {
    const box = (a1, a2, o1, o2) => a >= a1 && a <= a2 && o >= o1 && o <= o2;
    if (box(5.8, 9.9, 79.6, 82) || box(-1, 7.2, 72.5, 74)) return ['Karachi', 'shafi'];
    if (southAsia(a, o)) return ['Karachi', 'hanafi'];
    if (box(28.5, 30.1, 46.5, 48.5)) return ['Kuwait', 'shafi'];
    if (box(24.4, 26.2, 50.7, 51.7)) return ['Qatar', 'shafi'];
    if (box(22.6, 26.1, 51.5, 56.4)) return ['Dubai', 'shafi'];
    if (iran(a, o)) return ['Tehran', 'shafi'];
    if (iraq(a, o)) return ['MuslimWorldLeague', 'shafi'];
    if (box(16, 33, 34, 56)) return ['UmmAlQura', 'shafi'];
    if (box(36, 42, 26, 36.7) || box(36.8, 42, 36.7, 41) || box(37.2, 42, 41, 45)) return ['Turkey', 'hanafi'];
    if (box(-11, 7, 95, 141)) return ['Singapore', 'shafi'];
    if (box(15, 72, -170, -50)) return ['NorthAmerica', 'shafi'];
    if (box(-35, 37, -18, 52)) return ['Egyptian', 'shafi'];
    if (box(48, 61, -11, 2)) return ['MoonsightingCommittee', 'hanafi'];
    return ['MuslimWorldLeague', 'shafi'];
  }
  // day = {y, m, d}: a calendar day in the place itself.
  function timesFor(pl, day) {
    const [m, asr] = methodFor(pl.a, pl.b);
    const prm = adhan.CalculationMethod[m]();
    prm.madhab = asr === 'hanafi' ? adhan.Madhab.Hanafi : adhan.Madhab.Shafi;
    // Umm al-Qura sets Isha 120 minutes after Maghrib in Ramadan instead of 90.
    if (m === 'UmmAlQura' && hijri(day, pl).m === 9) prm.adjustments.isha = 30;
    prm.highLatitudeRule = adhan.HighLatitudeRule.MiddleOfTheNight;
    const t = new adhan.PrayerTimes(new adhan.Coordinates(pl.a, pl.b), new Date(day.y, day.m - 1, day.d), prm);
    return { fajr: t.fajr, sunrise: t.sunrise, dhuhr: t.dhuhr, asr: t.asr, maghrib: t.maghrib, isha: t.isha };
  }
  const fmts = {};
  const fmt = (key, loc, opt) => fmts[key] || (fmts[key] = new Intl.DateTimeFormat(loc, opt));
  const clock = (d, tz) => isNaN(d) ? 'Not available' : fmt('c' + tz, 'en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(d).replace(/\s/, '\u00a0');
  function partsIn(d, tz) {
    const o = {};
    fmt('p' + tz, 'en-GB', { year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone: tz }).formatToParts(d).forEach((x) => { o[x.type] = +x.value; });
    return { y: o.year, m: o.month, d: o.day, h: o.hour + o.minute / 60 };
  }
  const shift = (day, n) => { const d = new Date(Date.UTC(day.y, day.m - 1, day.d + n)); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }; };
  const key = (q) => q.y + '-' + String(q.m).padStart(2, '0') + '-' + String(q.d).padStart(2, '0');
  const longDay = (q, opt) => new Intl.DateTimeFormat('en-GB', Object.assign({ timeZone: 'UTC' }, opt)).format(new Date(Date.UTC(q.y, q.m - 1, q.d)));
  // Umm al-Qura calendar; South Asia usually starts the month a day later (same as the app).
  function hijri(day, pl) {
    const q = shift(day, southAsia(pl.a, pl.b) ? -1 : 0);
    const o = {};
    new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' })
      .formatToParts(new Date(Date.UTC(q.y, q.m - 1, q.d))).forEach((x) => { o[x.type] = parseInt(x.value, 10); });
    return { d: o.day, m: o.month, y: o.year || o.relatedYear, text: o.day + ' ' + MONTHS[o.month - 1] + ' ' + o.year };
  }
  function qibla(a, o) {
    const r = Math.PI / 180, kA = 21.4225 * r, d = (39.8262 - o) * r;
    const x = Math.sin(d), y = Math.cos(a * r) * Math.tan(kA) - Math.sin(a * r) * Math.cos(d);
    const deg = (Math.atan2(x, y) / r + 360) % 360;
    const h = Math.sin((kA - a * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(kA) * Math.sin(d / 2) ** 2;
    return { deg, km: 12742 * Math.asin(Math.sqrt(h)) };
  }
  window.MID = { timesFor, methodFor, hijri, qibla, clock, partsIn, shift };

  // ---------- place ----------
  const CITIES = window.MID_CITIES || [];
  const localTz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return 'Asia/Kolkata'; } })();
  let place = store.get('place', null);
  const okPlace = (p) => p && isFinite(p.a) && isFinite(p.b) && Math.abs(p.a) <= 90 && Math.abs(p.b) <= 180 && typeof p.n === 'string';
  if (okPlace(place)) { try { partsIn(new Date(), place.t); } catch (e) { place = null; } } else place = null;
  if (!place) place = CITIES.find((c) => c.t === localTz) || CITIES.find((c) => c.t === (localTz === 'Asia/Calcutta' ? 'Asia/Kolkata' : '')) || CITIES[0];
  if (!place) return;

  const watchers = [];
  function setPlace(p) { place = p; store.set('place', p); $$('[data-city]').forEach(syncSelect); watchers.forEach((f) => f()); }
  function syncSelect(sel) {
    let here = $('option[value="here"]', sel);
    if (place.id === 'here' && !here) { here = new Option('Your location', 'here'); sel.prepend(here); }
    if (place.id !== 'here' && here) here.remove();
    sel.value = place.id;
  }
  $$('[data-city]').forEach((sel) => {
    sel.textContent = '';
    const groups = {};
    CITIES.forEach((c) => {
      if (!groups[c.g]) { groups[c.g] = document.createElement('optgroup'); groups[c.g].label = c.g; }
      groups[c.g].append(new Option(c.n, c.id));
    });
    Object.values(groups).forEach((g) => { $$('option', g).sort((x, y) => x.text.localeCompare(y.text)).forEach((o) => g.append(o)); sel.append(g); });
    syncSelect(sel);
    sel.addEventListener('change', () => { const c = CITIES.find((x) => x.id === sel.value); if (c) setPlace(c); });
  });
  $$('[data-locate]').forEach((b) => b.addEventListener('click', () => {
    const say = $('#' + b.getAttribute('aria-describedby'));
    const tell = (t) => { if (say) say.textContent = t; };
    if (!navigator.geolocation) return tell('This browser can’t share a location. Pick the nearest city instead.');
    b.disabled = true; tell('Finding you…');
    navigator.geolocation.getCurrentPosition((g) => {
      b.disabled = false; tell('Using your location. It stays on this device.');
      setPlace({ id: 'here', n: 'your location', a: +g.coords.latitude.toFixed(3), b: +g.coords.longitude.toFixed(3), t: localTz });
    }, () => { b.disabled = false; tell('Location is off or blocked. Pick the nearest city instead.'); }, { timeout: 12000, maximumAge: 6e5 });
  }));

  // ---------- the day ----------
  function today() {
    const now = new Date(), day = partsIn(now, place.t), t = timesFor(place, day);
    let next = P.find((p) => t[p] > now), at = next && t[next], tomorrow = false;
    if (!next) { next = 'fajr'; at = timesFor(place, shift(day, 1)).fajr; tomorrow = true; }
    return { now, day, t, next, at, tomorrow };
  }
  function until(ms) {
    const m = Math.max(1, Math.ceil(ms / 6e4)), h = Math.floor(m / 60);
    return 'in ' + (h ? h + ' h ' : '') + (m % 60 || !h ? (m % 60) + ' min' : '').trim();
  }
  // Midnight sits at the bottom of the ring and noon at the top.
  const spot = (h) => { const r = (h / 24) * 2 * Math.PI; return [-Math.sin(r), Math.cos(r)]; };

  let track = store.get('track', {});
  if (!track || typeof track !== 'object' || Array.isArray(track)) track = {};
  function mark(k, p, v) {
    const day = track[k] || (track[k] = {});
    if (v) day[p] = v; else delete day[p];
    if (!Object.keys(day).length) delete track[k];
    store.set('track', track); watchers.forEach((f) => f());
  }

  // ---------- hero ring ----------
  const ring = $('#ring');
  if (ring) {
    const beads = $$('.bead', ring), nowBead = $('.now-bead', ring), btns = {};
    P.forEach((p) => {
      const b = btns[p] = $('[data-p="' + p + '"]', ring);
      b.addEventListener('click', () => { const s = today(); const k = key(s.day); if (s.t[p] <= s.now) mark(k, p, (track[k] || {})[p] === 'p' ? null : 'p'); });
    });
    const draw = () => {
      const s = today(), k = key(s.day), done = track[k] || {};
      beads.forEach((c, i) => c.classList.toggle('past', (i * 24) / beads.length <= s.day.h));
      const n = spot(s.day.h); nowBead.setAttribute('cx', n[0].toFixed(4)); nowBead.setAttribute('cy', n[1].toFixed(4));
      P.forEach((p) => {
        const h = partsIn(s.t[p], place.t).h, xy = spot(h), b = btns[p], ready = s.t[p] <= s.now;
        b.style.left = 'calc(50% + var(--r) * ' + xy[0].toFixed(4) + ')';
        b.style.top = 'calc(50% + var(--r) * ' + xy[1].toFixed(4) + ')';
        b.dataset.side = xy[1] < -0.9 ? 'top' : xy[1] > 0.93 ? 'bottom' : xy[0] < 0 ? 'left' : 'right';
        b.classList.toggle('done', done[p] === 'p' || done[p] === 'q');
        b.classList.toggle('missed', done[p] === 'm');
        b.classList.toggle('next', !s.tomorrow && s.next === p);
        b.setAttribute('aria-disabled', String(!ready));
        b.setAttribute('aria-pressed', String(done[p] === 'p'));
        $('small', b).textContent = clock(s.t[p], place.t);
      });
      $('#next-name').textContent = NAME[s.next];
      $('#next-time').textContent = clock(s.at, place.t) + (s.tomorrow ? ' tomorrow' : '');
      $('#next-in').textContent = until(s.at - s.now);
    };
    watchers.push(draw);
  }

  // ---------- today list + qaza ----------
  const list = $('#today-list');
  if (list) {
    const rows = {};
    P.forEach((p) => {
      const li = rows[p] = $('[data-row="' + p + '"]', list);
      $$('button', li).forEach((b) => b.addEventListener('click', () => {
        const k = key(today().day), v = b.dataset.v, cur = (track[k] || {})[p];
        mark(k, p, cur === v ? null : v);
      }));
    });
    const draw = () => {
      const s = today(), k = key(s.day), done = track[k] || {};
      $('#today-city').textContent = place.n;
      $('#today-date').textContent = longDay(s.day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      $('#today-hijri').textContent = hijri(s.day, place).text;
      $('#today-sunrise').textContent = clock(s.t.sunrise, place.t);
      P.forEach((p) => {
        const li = rows[p], ready = s.t[p] <= s.now, v = done[p];
        $('.t-time', li).textContent = clock(s.t[p], place.t);
        li.classList.toggle('is-next', !s.tomorrow && s.next === p);
        $$('button', li).forEach((b) => {
          b.disabled = !ready;
          b.setAttribute('aria-pressed', String(v === b.dataset.v || (v === 'q' && b.dataset.v === 'p')));
        });
      });
      $('#today-count').textContent = P.filter((p) => done[p] === 'p' || done[p] === 'q').length;
      const sig = k + JSON.stringify(track); if (sig === list.sig) return; list.sig = sig;
      const week = $('#week'); week.textContent = '';
      for (let i = -6; i <= 0; i++) {
        const q = shift(s.day, i), dd = track[key(q)] || {}, col = document.createElement('li');
        const nDone = P.filter((p) => dd[p] === 'p' || dd[p] === 'q').length;
        col.setAttribute('aria-label', longDay(q, { weekday: 'long' }) + ': ' + nDone + ' of 5 prayed');
        P.forEach((p) => { const e = document.createElement('i'); e.className = dd[p] ? 's-' + dd[p] : ''; col.append(e); });
        const c = document.createElement('span'); c.textContent = i === 0 ? 'Today' : longDay(q, { weekday: 'short' }); col.append(c);
        week.append(col);
      }
      const owed = [];
      Object.keys(track).sort().forEach((d) => P.forEach((p) => { if (track[d][p] === 'm') owed.push([d, p]); }));
      const box = $('#qaza-list'); box.textContent = '';
      owed.slice(0, 6).forEach(([d, p]) => {
        const li = document.createElement('li'), a = d.split('-').map(Number), b = document.createElement('button'), tx = document.createElement('span');
        const when = longDay({ y: a[0], m: a[1], d: a[2] }, { day: 'numeric', month: 'short' });
        tx.textContent = NAME[p] + ', ' + when;
        b.type = 'button'; b.className = 'btn btn-ghost btn-tiny'; b.textContent = 'Made up'; b.setAttribute('aria-label', NAME[p] + ' of ' + when + ': made up');
        b.addEventListener('click', () => { mark(d, p, 'q'); const f = $('#qaza-list button') || $('#qaza-head'); f.focus(); });
        li.append(tx, b); box.append(li);
      });
      $('#qaza-note').textContent = owed.length ? (owed.length > 6 ? 'And ' + (owed.length - 6) + ' more. ' : '') + 'Oldest first.' : 'Nothing to make up. A prayer you mark as missed waits here with its date.';
      $('#clear-track').hidden = !Object.keys(track).length;
    };
    $('#clear-track').addEventListener('click', () => {
      if (window.confirm('Clear every prayer you marked in this browser? This can’t be undone.')) { track = {}; store.set('track', track); watchers.forEach((f) => f()); }
    });
    watchers.push(draw);
  }

  // ---------- month timetable ----------
  const month = $('#month-body');
  if (month) {
    let off = 0;
    const draw = () => {
      const day = partsIn(new Date(), place.t), first = new Date(Date.UTC(day.y, day.m - 1 + off, 1));
      const y = first.getUTCFullYear(), m = first.getUTCMonth() + 1, n = new Date(Date.UTC(y, m, 0)).getUTCDate();
      const sig = [y, m, key(day), place.a, place.b].join(); if (sig === month.sig) return; month.sig = sig;
      $('#month-title').textContent = longDay({ y, m, d: 1 }, { month: 'long', year: 'numeric' }) + ', ' + place.n;
      month.textContent = '';
      for (let d = 1; d <= n; d++) {
        const q = { y, m, d }, t = timesFor(place, q), tr = document.createElement('tr');
        if (key(q) === key(day)) { tr.className = 'is-today'; tr.setAttribute('aria-current', 'date'); }
        const th = document.createElement('th'); th.scope = 'row'; th.textContent = longDay(q, { weekday: 'short', day: 'numeric' }); tr.append(th);
        ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach((p) => { const td = document.createElement('td'); td.textContent = clock(t[p], place.t); tr.append(td); });
        month.append(tr);
      }
      $('#month-prev').disabled = off <= 0; $('#month-next').disabled = off >= 11;
    };
    $('#month-prev').addEventListener('click', () => { off--; draw(); });
    $('#month-next').addEventListener('click', () => { off++; draw(); });
    $('#month-print').addEventListener('click', () => window.print());
    watchers.push(draw);
  }

  // ---------- tasbeeh ----------
  const tas = $('#tasbeeh');
  if (tas) {
    const N = 33, svg = $('svg', tas), NS = 'http://www.w3.org/2000/svg', out = $('#tas-count'), beads = [];
    let st = store.get('tasbeeh', {});
    st = { c: Math.max(0, Math.floor(+st.c || 0)), w: String(st.w || '') };
    const words = $$('input[name="tas-word"]');
    (words.find((w) => w.value === st.w) || words[0]).checked = true;
    for (let i = 0; i < N; i++) {
      const c = document.createElementNS(NS, 'circle'), r = (i / N) * 2 * Math.PI;
      c.setAttribute('cx', Math.sin(r).toFixed(4)); c.setAttribute('cy', (-Math.cos(r)).toFixed(4)); c.setAttribute('r', i ? 0.062 : 0.085);
      c.setAttribute('class', i ? 'bead' : 'bead imam'); svg.append(c); beads.push(c);
    }
    const draw = () => {
      const pos = st.c % N, full = Math.floor(st.c / N);
      beads.forEach((b, i) => b.classList.toggle('past', st.c > 0 && (pos === 0 || i < pos)));
      out.textContent = st.c;
      $('#tas-round').textContent = full ? (full === 1 ? '1 round' : full + ' rounds') + ' of 33' : 'Tap anywhere on the ring';
    };
    $('#tas-tap').addEventListener('click', () => { st.c++; store.set('tasbeeh', st); if (navigator.vibrate) navigator.vibrate(st.c % N ? 12 : [40, 60, 40]); draw(); });
    $('#tas-reset').addEventListener('click', () => { st.c = 0; store.set('tasbeeh', st); draw(); });
    words.forEach((w) => w.addEventListener('change', () => { st.w = w.value; st.c = 0; store.set('tasbeeh', st); draw(); }));
    draw();
  }

  // ---------- qibla ----------
  const dial = $('#qibla-dial');
  if (dial) {
    let head = 0;
    const turn = () => { const q = qibla(place.a, place.b); $('.q-card', dial).style.transform = 'rotate(' + -head + 'deg)'; $('.q-needle', dial).style.transform = 'rotate(' + q.deg + 'deg)'; };
    const dirs = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
    watchers.push(() => {
      const q = qibla(place.a, place.b);
      $('#qibla-deg').textContent = Math.round(q.deg) % 360 + '°';
      $('#qibla-dir').textContent = 'from true north, towards the ' + dirs[Math.round(q.deg / 45) % 8];
      $('#qibla-km').textContent = 'About ' + Math.round(q.km).toLocaleString('en-IN') + ' km from ' + place.n + ' to the Kaaba.';
      turn();
    });
    const btn = $('#qibla-live'), say = $('#qibla-say');
    btn.addEventListener('click', async () => {
      const D = window.DeviceOrientationEvent;
      if (!D) { say.textContent = 'This device has no compass. Use the degrees with a real compass or a map.'; return; }
      try { if (D.requestPermission && (await D.requestPermission()) !== 'granted') { say.textContent = 'Compass permission was not given.'; return; } } catch (e) { say.textContent = 'The compass could not start here.'; return; }
      let got = false;
      const on = (e) => {
        const h = typeof e.webkitCompassHeading === 'number' ? e.webkitCompassHeading : e.absolute && e.alpha != null ? 360 - e.alpha : null;
        if (h == null) return;
        if (!got) { got = true; btn.hidden = true; say.textContent = 'Hold the phone flat, away from metal. Turn until the gold bead is at the top.'; }
        const so = (screen.orientation && screen.orientation.angle) || 0;
        head = (h + so + 360) % 360; turn();
      };
      window.addEventListener('deviceorientationabsolute', on); window.addEventListener('deviceorientation', on);
      say.textContent = 'Starting the compass…';
      setTimeout(() => { if (!got) say.textContent = 'No compass found on this device. Use the degrees with a real compass or a map.'; }, 2500);
    });
  }

  // ---------- zakat (same rule as the app: 2.5% once wealth reaches the nisab) ----------
  const zk = $('#zakat-form');
  if (zk) {
    const num = (n) => Math.max(0, Number(zk.elements[n].value) || 0);
    const money = (v) => v.toLocaleString('en-IN', { maximumFractionDigits: 0 });
    const calc = (e) => {
      if (e && e.type === 'submit') e.preventDefault();
      const silver = zk.elements.basis.value === 'silver', price = num('price');
      $('#zk-price-label').textContent = (silver ? 'Silver' : 'Gold') + ' price today, for 1 gram';
      const total = Math.max(0, num('cash') + num('metal') + num('stock') + num('owed') - num('debts'));
      const nisab = (silver ? 612.36 : 87.48) * price, big = $('#zk-due'), note = $('#zk-note');
      if (!price) { big.textContent = '0'; note.textContent = 'Enter the ' + (silver ? 'silver' : 'gold') + ' price to work out the nisab.'; return; }
      const due = total >= nisab ? total * 0.025 : 0;
      big.textContent = money(due);
      note.textContent = 'Your total is ' + money(total) + ' and the nisab is ' + money(nisab) + '. ' + (due ? 'Zakat is 2.5% of the total.' : 'That is below the nisab, so no zakat is due on this amount.');
    };
    zk.addEventListener('input', calc); zk.addEventListener('submit', calc); calc();
  }

  // ---------- app screens ----------
  const tabs = $$('[role="tab"]');
  if (tabs.length) {
    const pick = (t, focus) => {
      tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(t));
      t.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
    pick(tabs[0]);
  }

  // ---------- Ramadan countdown ----------
  const ram = $('#ramadan-days');
  if (ram) watchers.push(() => {
    const d = partsIn(new Date(), place.t), left = Math.round((Date.UTC(2027, 1, 9) - Date.UTC(d.y, d.m - 1, d.d)) / 864e5);
    if (left > 0) { ram.textContent = left; $('#ramadan-word').textContent = left === 1 ? 'day to go' : 'days to go'; } else $('#ramadan-count').hidden = true;
  });

  const tick = () => watchers.forEach((f) => f());
  tick();
  setInterval(tick, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
})();
