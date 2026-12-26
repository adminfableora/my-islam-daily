// Home page: the five skies and the small "try it" tracker. Nothing here is stored or sent.
document.addEventListener('DOMContentLoaded', function () {
  var hero = document.querySelector('.hero');
  if (hero) {
    var NOTES = {
      fajr: ['Fajr', 'The strong alarm keeps ringing until you tap it.'],
      dhuhr: ['Dhuhr', 'Marked straight from the reminder. On Fridays it says Jumu\u2019ah.'],
      asr: ['Asr', 'Busy? Before the time ends, it quietly asks: did you pray?'],
      maghrib: ['Maghrib', 'In Ramadan, this is also your iftar time.'],
      isha: ['Isha', 'Mark it and all five are done. Your streak grows by a day.']
    };
    // The alert on the phone always names the chosen prayer (times match the demo screens).
    var TIMES = { fajr: '5:49 AM', dhuhr: '12:38 PM', asr: '4:31 PM', maghrib: '6:06 PM', isha: '7:25 PM' };
    var alertT = document.getElementById('alert-t'), alertB = document.getElementById('alert-b');
    var note = document.getElementById('day-note');
    var tabs = [].slice.call(hero.querySelectorAll('[data-set]'));
    var load = function () {
      [].forEach.call(hero.querySelectorAll('img[data-src]'), function (i) { i.src = i.getAttribute('data-src'); i.removeAttribute('data-src'); });
    };
    var set = function (k) {
      hero.setAttribute('data-sky', k);
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', String(t.getAttribute('data-set') === k)); });
      alertT.textContent = 'It\u2019s time for ' + NOTES[k][0];
      alertB.textContent = 'Started at ' + TIMES[k];
      note.textContent = '';
      var b = document.createElement('b');
      b.textContent = NOTES[k][0] + '. ';
      note.appendChild(b);
      note.appendChild(document.createTextNode(NOTES[k][1]));
    };
    tabs.forEach(function (t) { t.addEventListener('click', function () { load(); set(t.getAttribute('data-set')); }); });
    // Open on the sky outside the visitor's window (a rough guess from the clock, not a prayer time).
    var h = new Date().getHours();
    var k = h < 4 ? 'isha' : h < 10 ? 'fajr' : h < 15 ? 'dhuhr' : h < 18 ? 'asr' : h < 19 ? 'maghrib' : 'isha';
    if (k !== hero.getAttribute('data-sky')) { load(); set(k); }
    window.addEventListener('load', function () { setTimeout(load, 600); });
  }

  var tryBox = document.querySelector('.try');
  if (tryBox) {
    var count = document.getElementById('try-count'), list = document.getElementById('try-qaza'), empty = document.getElementById('try-empty');
    var draw = function () {
      var done = tryBox.querySelectorAll('.tick[data-v="prayed"][aria-pressed="true"]').length;
      count.textContent = done;
      list.textContent = '';
      var missed = tryBox.querySelectorAll('.tick[data-v="missed"][aria-pressed="true"]');
      empty.hidden = missed.length > 0;
      [].forEach.call(missed, function (m) {
        var name = m.closest('li').getAttribute('data-name'), li = document.createElement('li'), b = document.createElement('button');
        li.appendChild(document.createTextNode(name + ', today'));
        b.type = 'button'; b.textContent = 'Made up'; b.setAttribute('aria-label', name + ': made up');
        b.addEventListener('click', function () { m.setAttribute('aria-pressed', 'false'); draw(); });
        li.appendChild(b); list.appendChild(li);
      });
    };
    tryBox.addEventListener('click', function (e) {
      var t = e.target.closest('.tick');
      if (!t) return;
      var on = t.getAttribute('aria-pressed') !== 'true';
      [].forEach.call(t.parentNode.querySelectorAll('.tick'), function (x) { x.setAttribute('aria-pressed', 'false'); });
      t.setAttribute('aria-pressed', String(on));
      draw();
    });
    draw();
  }
});
