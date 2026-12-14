// Qaza namaz calculator: simple arithmetic only, runs in the browser. No rulings.
(function () {
  const $ = (id) => document.getElementById(id);
  const form = $('qc-form');
  if (!form) return;
  const num = (id) => Math.max(0, Math.floor(Number($(id).value) || 0));
  function calc(e) {
    if (e) e.preventDefault();
    const days = num('qc-years') * 365 + num('qc-months') * 30 + num('qc-days');
    const withWitr = $('qc-witr').checked;
    const perDay = Math.max(1, num('qc-pace') || 1);
    const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].concat(withWitr ? ['Witr'] : []);
    const total = days * prayers.length;
    const finishDays = Math.ceil(total / perDay);
    const finish = new Date(Date.now() + finishDays * 864e5);
    const out = $('qc-out');
    if (!days) { out.textContent = 'Enter how long you missed prayers for.'; return; }
    out.innerHTML = '';
    const p = document.createElement('p');
    p.innerHTML = '<b>' + days.toLocaleString('en-IN') + ' days</b> = <b>' + total.toLocaleString('en-IN') + ' prayers</b> in total (' + days.toLocaleString('en-IN') + ' of each: ' + prayers.join(', ') + ').';
    const q = document.createElement('p');
    q.innerHTML = 'At <b>' + perDay + ' qaza prayers a day</b>, you would finish in about <b>' + finishDays.toLocaleString('en-IN') + ' days</b>, around <b>' + finish.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) + '</b>.';
    out.appendChild(p); out.appendChild(q);
  }
  form.addEventListener('submit', calc);
  form.addEventListener('input', calc);
})();
