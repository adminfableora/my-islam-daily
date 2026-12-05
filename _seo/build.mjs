// SEO build for the My Islam Daily site. Run from the site root: node _seo/build.mjs
// Re-runnable: rewrites head SEO blocks, footer, content pages, sitemap, robots, llms.txt.
import fs from 'node:fs';

const BASE = 'https://adminfableora.github.io/my-islam-daily/';
const APK = 'https://github.com/adminfableora/my-islam-daily/releases/latest/download/MyIslamDaily.apk';
const IG = 'https://www.instagram.com/myislamdaily.app/';
const YT = 'https://www.youtube.com/@MyIslamDaily-app';
// Set to true once the Play Store page is public, then run this script again.
const PLAY_LIVE = false;
const PLAY = 'https://play.google.com/store/apps/details?id=com.namaztracker.app';
const VERSION = '1.2.1';
const TODAY = new Date().toISOString().slice(0, 10);
const SAME_AS = [IG, YT, 'https://github.com/adminfableora/my-islam-daily', ...(PLAY_LIVE ? [PLAY] : [])];

const DESC_LONG = 'My Islam Daily is a free Android namaz (prayer) tracker for Muslims in India and Pakistan. It shows prayer times for your city, sends prayer reminders with your own adhan, records each of the five daily prayers as prayed or missed, and keeps a qaza list of missed prayers to make up. It works in English, Hindi and Urdu with no ads and no account needed. An optional Pro plan adds a qaza planner, tasbeeh counter, azkar and duas, Qibla compass, Ramadan mode with Sehri and Iftar times, family mode and more.';

const read = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const write = (f, s) => fs.writeFileSync(f, s);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const tpl = read('privacy.html');
const HEADER = tpl.slice(tpl.indexOf('<header'), tpl.indexOf('</header>') + 9)
  .replace('href="index.html#faq">Help', 'href="faq.html">FAQ');
const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
const ICON_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';

const FOOTER = `<footer class="site-footer"><div class="wrap">
<div><a class="brand" href="index.html"><img class="brand-mark" src="icon.svg" alt="" width="34" height="34">My Islam Daily</a>
<p>My Islam Daily is a product of Fableora.<br>Questions? <a href="mailto:help@fableora.com">help@fableora.com</a></p></div>
<nav class="footer-links" aria-label="Footer">
<a href="namaz-tracker-app.html">Namaz tracker</a><a href="qaza-tracker-app.html">Qaza tracker</a><a href="prayer-times-app-india-pakistan.html">Prayer times</a><a href="islamic-app.html">Islamic app</a>
<a href="guide.html">Guide</a><a href="faq.html">FAQ</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a>
<a href="refund.html">Refunds</a><a href="contact.html">Contact</a>
<a href="${IG}" target="_blank" rel="noopener me">Instagram</a>
<a href="${YT}" target="_blank" rel="noopener me">YouTube</a>
</nav></div></footer>`;

const ORG = {
  '@type': 'Organization', '@id': BASE + '#org', name: 'My Islam Daily', url: BASE,
  logo: { '@type': 'ImageObject', url: BASE + 'img/logo-512.png', width: 512, height: 512 },
  email: 'help@fableora.com', parentOrganization: { '@type': 'Organization', name: 'Fableora' },
  sameAs: SAME_AS,
};
const APP = {
  '@type': 'MobileApplication', '@id': BASE + '#app', name: 'My Islam Daily',
  alternateName: ['My Islam Daily: Namaz Tracker', 'MyIslamDaily'],
  description: DESC_LONG, url: BASE, image: BASE + 'img/og.png',
  screenshot: ['today', 'tools', 'tasbeeh'].map(n => BASE + `img/${n}.webp`),
  applicationCategory: 'LifestyleApplication', applicationSubCategory: 'Islamic prayer tracker',
  operatingSystem: 'Android 7.0 or later', softwareVersion: VERSION, fileSize: '48 MB',
  inLanguage: ['en', 'hi', 'ur'], countriesSupported: ['IN', 'PK'],
  downloadUrl: PLAY_LIVE ? PLAY : APK, installUrl: PLAY_LIVE ? PLAY : APK,
  isAccessibleForFree: true,
  offers: [
    { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'INR' },
    { '@type': 'Offer', name: 'Pro, 30 days (one-time)', price: '99', priceCurrency: 'INR' },
    { '@type': 'Offer', name: 'Pro, 365 days (one-time)', price: '699', priceCurrency: 'INR' },
  ],
  featureList: ['Prayer times for your city', 'Prayer reminders with your own adhan or ringtone', 'Namaz tracking: prayed or missed for all five daily prayers', 'Qaza list of missed prayers', 'History and streaks', 'Home-screen widgets', 'English, Hindi and Urdu', 'No ads, no account needed', 'Pro: qaza planner', 'Pro: digital tasbeeh', 'Pro: azkar and daily duas', 'Pro: Qibla compass and nearby masjids', 'Pro: Ramadan mode with Sehri and Iftar times', 'Pro: family mode and accountability partner', 'Pro: strong Fajr alarm and auto-silent during namaz', 'Pro: cloud backup'],
  publisher: { '@id': BASE + '#org' }, author: { '@id': BASE + '#org' },
  sameAs: SAME_AS,
};
const WEBSITE = { '@type': 'WebSite', '@id': BASE + '#website', name: 'My Islam Daily', alternateName: 'MyIslamDaily', url: BASE, inLanguage: 'en', publisher: { '@id': BASE + '#org' } };

const ld = graph => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
const crumbs = (name, file) => ({ '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'My Islam Daily', item: BASE },
  { '@type': 'ListItem', position: 2, name, item: BASE + file }] });

function seoHead({ title, desc, file }) {
  const url = BASE + file;
  const img = BASE + 'img/og.png';
  return `<!--seo-->
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="My Islam Daily app: namaz tracker, qaza list and prayer times">
<meta property="og:site_name" content="My Islam Daily">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<link rel="apple-touch-icon" href="img/logo-512.png">
<!--/seo-->`;
}

// Replace the head SEO block of an existing page (the first run removes the old tags).
function patchHead(html, opts, jsonld) {
  html = html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->\n?/, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, '')
    .replace(/<title>[^<]*<\/title>\n?/, '')
    .replace(/<meta name="description"[^>]*>\n?/, '')
    .replace(/<meta name="robots"[^>]*>\n?/, '')
    .replace(/<link rel="canonical"[^>]*>\n?/, '')
    .replace(/<meta property="og:[^>]*>\n?/g, '')
    .replace(/<meta name="twitter:[^>]*>\n?/g, '')
    .replace(/<link rel="apple-touch-icon"[^>]*>\n?/g, '');
  const block = seoHead(opts) + (jsonld ? '\n' + jsonld : '');
  return html.replace(/(<meta name="theme-color"[^>]*dark[^>]*>\n)/, `$1${block}\n`);
}
function patchFooter(html) {
  return html.replace(/<footer class="site-footer">[\s\S]*?<\/footer>/, FOOTER)
    .replace('href="index.html#faq">Help', 'href="faq.html">FAQ');
}

// ---------- content pages ----------
const li = items => '<ul>' + items.map(i => `<li>${i}</li>`).join('') + '</ul>';
const cta = `<div class="page-actions">
<a class="btn btn-primary" href="${APK}">${ICON_DL}Download free for Android</a>
<a class="btn btn-ghost" href="guide.html">Read the guide</a>
<a class="btn btn-ghost" href="faq.html">FAQ</a>
</div>`;
const RELATED = [['namaz-tracker-app.html', 'Namaz tracker app'], ['qaza-tracker-app.html', 'Qaza tracker app'], ['prayer-times-app-india-pakistan.html', 'Prayer times app for India and Pakistan'], ['islamic-app.html', 'Islamic app with tasbeeh, azkar and Qibla'], ['faq.html', 'Questions and answers']];
const related = self => '<h2>Read more</h2><ul>' + RELATED.filter(([f]) => f !== self).map(([f, t]) => `<li><a href="${f}">${t}</a></li>`).join('') + '</ul>';

const FREE_LIST = ['Prayer times for your city, worked out on your phone', 'A reminder at each prayer time, with your own adhan or ringtone', 'One tap to mark each prayer prayed or missed', 'Qaza list: missed prayers are added with their date', '30-day history, streaks and two home-screen widgets', 'English, Hindi and Urdu; no ads; no account needed'];
const PRO_LIST = ['Qaza planner with a daily goal', 'Digital tasbeeh counter', 'Azkar and daily duas', 'Qibla compass and nearby masjids', 'Ramadan mode with Sehri and Iftar times', 'Family mode and accountability partner', 'Strong Fajr alarm and auto-silent during namaz', 'Cloud backup, full history and a monthly PDF report'];

const PAGES = [
  {
    file: 'namaz-tracker-app.html', crumb: 'Namaz tracker app',
    title: 'Namaz Tracker App for Android (Free) · My Islam Daily',
    desc: 'My Islam Daily is a free namaz tracker app for Android. Mark Fajr, Dhuhr, Asr, Maghrib and Isha as prayed or missed, get prayer reminders and keep a qaza list. English, Hindi, Urdu.',
    h1: 'A free namaz tracker app for Android',
    lead: 'Know where you stand with each of the five daily prayers. <span lang="hi">नमाज़ ट्रैकर</span> · <span lang="ur" dir="rtl">نماز ٹریکر</span>',
    body: `<h2>What is My Islam Daily?</h2>
<p><b>My Islam Daily</b> is a free Android app that helps you keep track of your namaz (salah). It shows today's prayer times for your city, reminds you when each prayer starts, and lets you mark <b>Fajr, Dhuhr, Asr, Maghrib and Isha</b> as prayed or missed with one tap. Missed prayers go to your qaza list so nothing is forgotten.</p>
<h2>How namaz tracking works</h2>
<p>Open the <b>Today</b> tab after you pray and tap <b>✓ Prayed</b>. You can also mark a prayer as prayed in jama'at or prayed late, straight from the reminder, or from a home-screen widget. If you forget to mark a few, the app asks you to catch up.</p>
<h2>Free features</h2>${li(FREE_LIST)}
<h2>Optional Pro features</h2><p>Pro is optional. Try every Pro feature free for 7 days, then pay once: ₹99 for 30 days or ₹699 for 365 days. Nothing renews on its own.</p>${li(PRO_LIST)}
<h2>Who is it for?</h2>
<p>Muslims in India and Pakistan, and anyone who prefers an app in English, Hindi or Urdu. It is made for people who want a simple, private record of their prayers.</p>
<h2>Is my prayer record private?</h2>
<p>Yes. Without an account, your record never leaves your phone. See the <a href="privacy.html">privacy policy</a>.</p>`,
  },
  {
    file: 'qaza-tracker-app.html', crumb: 'Qaza tracker app',
    title: 'Qaza Namaz Tracker App: Count and Make Up Missed Prayers · My Islam Daily',
    desc: 'Keep count of missed prayers with My Islam Daily, a free qaza namaz tracker for Android. Missed prayers are added to your qaza list automatically; add older qaza in bulk and tick them off as you make them up.',
    h1: 'A qaza namaz tracker that keeps count for you',
    lead: 'Missed prayers are added with their date, and leave the list when you make them up. <span lang="hi">क़ज़ा नमाज़</span> · <span lang="ur" dir="rtl">قضا نماز</span>',
    body: `<h2>How the qaza list works</h2>
<ul><li>Mark a prayer <b>✗ Missed</b> in the Today tab. It is added to your qaza list with its date.</li>
<li>Open the <b>Qaza</b> tab. <b>To make up</b> lists missed prayers, oldest first.</li>
<li>After you pray a qaza, tap <b>✓</b> next to it. It moves to <b>Made up</b>. Tap <b>Undo</b> if you slipped.</li></ul>
<h2>Add qaza from before you used the app</h2>
<p>Many people have years of prayers to make up. In the Qaza tab, tap <b>Add older qaza</b>, enter years and months and tap <b>Fill</b>, or set a number for each prayer. They appear under <b>Older missed prayers</b>, and you tick them off as you pray them.</p>
<h2>Qaza planner (Pro)</h2>
<p>Set a daily goal and the planner shows your progress toward clearing your qaza. A daily qaza reminder can nudge you at a time you choose. Pro can be tried free for 7 days.</p>
<h2>About religious rulings</h2>
<p>My Islam Daily is a tracking tool. It does not give rulings on how qaza should be prayed. For those questions, please ask a scholar you trust.</p>
<h2>Other free features</h2>${li(FREE_LIST)}`,
  },
  {
    file: 'prayer-times-app-india-pakistan.html', crumb: 'Prayer times app for India and Pakistan',
    title: 'Prayer Times and Namaz Tracker App for India and Pakistan · My Islam Daily',
    desc: 'Namaz times for your city in India or Pakistan, prayer reminders and a prayer tracker in English, Hindi and Urdu. Free Android app, no ads.',
    h1: 'Prayer times and a prayer tracker for India and Pakistan',
    lead: 'Namaz times for your city, reminders on time, and a record of every prayer, in English, <span lang="hi">हिन्दी</span> and <span lang="ur" dir="rtl">اردو</span>.',
    body: `<h2>Prayer times for your city</h2>
<p>My Islam Daily works out the five prayer times on your phone from your location, using the calculation method commonly followed in your region. It works in any city, for example Mumbai, Delhi, Hyderabad, Lucknow, Bengaluru, Kolkata, Karachi, Lahore and Islamabad. Use GPS or search for your city.</p>
<h2>Match your masjid</h2>
<p>If your local masjid's times differ by a few minutes, open <b>Settings → Adjust times manually</b> and move any prayer earlier or later. With Pro you can also add your masjid's jama'at times.</p>
<h2>Reminders that arrive on time</h2>
<p>Get an alert when each prayer starts, an optional reminder before it, and a gentle "Did you pray?" check before the time ends. Use any ringtone on your phone or your own adhan MP3.</p>
<h2>Made for Indian and Pakistani Muslims</h2>
<p>The whole app is available in English, Hindi and Urdu (with right-to-left layout for Urdu). Prices for the optional Pro plan are in Indian Rupees and can be paid by UPI, card or wallet.</p>
<h2>Free features</h2>${li(FREE_LIST)}`,
  },
  {
    file: 'islamic-app.html', crumb: 'Islamic app',
    title: 'Islamic App for Daily Worship: Namaz, Tasbeeh, Azkar, Qibla · My Islam Daily',
    desc: 'My Islam Daily is an Islamic app for Android with prayer times, namaz tracking and qaza, plus tasbeeh, azkar and duas, Qibla, Ramadan mode and family mode. Free, no ads, in English, Hindi and Urdu.',
    h1: 'One Islamic app for your daily worship',
    lead: 'Prayer tracking at its heart, with the everyday tools you reach for most.',
    body: `<h2>Everything in one place</h2>
<p><b>My Islam Daily</b> starts with the five daily prayers: prayer times, reminders, a one-tap prayer record and a qaza list, all free. Pro adds the tools many people want around their salah.</p>
<h2>Free</h2>${li(FREE_LIST)}
<h2>Pro (7-day free trial)</h2>
<ul><li><b>Digital tasbeeh</b> counter for your dhikr.</li>
<li><b>Azkar and daily duas</b>.</li>
<li><b>Qibla compass</b> and nearby masjids.</li>
<li><b>Ramadan mode</b> with Sehri and Iftar times.</li>
<li><b>Family mode</b> for your children's prayers, and an <b>accountability partner</b> who sees only your streak and how many prayers you prayed today.</li>
<li><b>Islamic calendar</b> with important dates, a <b>strong Fajr alarm</b>, <b>auto-silent</b> during namaz and a <b>travel (Qasr) reminder</b>.</li>
<li>Track Sunnah, Witr, Tahajjud, fasting and Quran reading; insights, badges and a monthly PDF report.</li></ul>
<p>Pay once: ₹99 for 30 days or ₹699 for 365 days. Nothing renews automatically.</p>
<h2>Simple and respectful</h2>
<p>No ads and no sect or madhab settings: prayer times follow the method commonly used where you live, and you can adjust any time to match your masjid.</p>`,
  },
];

const FAQ = [
  ['What is My Islam Daily?', 'My Islam Daily is a free Android app for Muslims that shows prayer times for your city, sends prayer reminders, records each of the five daily prayers as prayed or missed, and keeps a qaza list of missed prayers. It works in English, Hindi and Urdu, with no ads.'],
  ['Is My Islam Daily free?', 'Yes. Prayer times, reminders, prayer tracking, the qaza list, 30 days of history and two widgets are free, with no ads. Pro is optional: try it free for 7 days, then pay once ₹99 for 30 days or ₹699 for 365 days. Nothing renews automatically.'],
  ['How do I download My Islam Daily?', 'On your Android phone, open the My Islam Daily website and tap Download for Android. The file is about 48 MB and needs Android 7.0 or newer. Open it and tap Install.'],
  ['Is there an iPhone version?', 'Not yet. My Islam Daily is available for Android only.'],
  ['Which languages does the app support?', 'English, Hindi (हिन्दी) and Urdu (اردو). You can switch at any time in Settings.'],
  ['How are the prayer times calculated?', 'On your phone, from your location, using the calculation method commonly followed in your region. If your masjid\'s times differ a little, you can move any prayer a few minutes earlier or later in Settings.'],
  ['How does the qaza tracker work?', 'When you mark a prayer as missed, it is added to your qaza list with its date. You can also add older missed prayers in bulk by years and months. Tick each one when you make it up. Pro adds a qaza planner with a daily goal.'],
  ['Does it have tasbeeh, azkar and a Qibla compass?', 'Yes, in Pro: a digital tasbeeh counter, azkar and daily duas, a Qibla compass with nearby masjids, Ramadan mode with Sehri and Iftar times, family mode and more. You can try all of them free for 7 days.'],
  ['Do I need an account?', 'No. You only need one for Pro, including the free trial, cloud backup and accountability partners. You can log in with Google or with your email.'],
  ['Who can see my prayers?', 'Only you. Without an account, your record never leaves your phone, and a Pro cloud backup can be read only by you. An accountability partner sees only your name, your current streak and how many prayers you prayed today.'],
  ['Who makes My Islam Daily?', 'My Islam Daily is a product of Fableora. You can reach the team at help@fableora.com. Official accounts: Instagram @myislamdaily.app and YouTube @MyIslamDaily-app.'],
  ['Can I get a refund for Pro?', 'Yes. Email us within 7 days of paying and we refund you in full. See the <a href="refund.html">refund policy</a>.'],
];
PAGES.push({
  file: 'faq.html', crumb: 'FAQ',
  title: 'My Islam Daily FAQ: Free Namaz Tracker App Questions',
  desc: 'Answers about My Islam Daily: is it free, how to download, languages, prayer times, the qaza tracker, tasbeeh, azkar, Qibla, privacy, Pro and refunds.',
  h1: 'Questions about My Islam Daily',
  lead: 'Short answers to the questions people ask most. Still stuck? <a href="contact.html">Contact us</a>.',
  body: '<div class="faq">' + FAQ.map(([q, a]) => `<details open><summary>${q}</summary><p>${a}</p></details>`).join('\n') + '</div>',
  extraLd: { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
});

// Head template = privacy.html up to its title/SEO block, minus page-specific tags.
const cut = tpl.indexOf('<!--seo-->') > -1 ? tpl.indexOf('<!--seo-->') : tpl.indexOf('<title>');
const headTop = tpl.slice(0, cut)
  .replace(/<meta name="description"[^>]*>\n?/, '').replace(/<link rel="canonical"[^>]*>\n?/, '').replace(/<meta property="og:[^>]*>\n?/g, '');

for (const p of PAGES) {
  const graph = [ORG, { '@type': 'WebPage', '@id': BASE + p.file, url: BASE + p.file, name: p.title, description: p.desc, isPartOf: { '@id': BASE + '#website' }, about: { '@id': BASE + '#app' }, dateModified: TODAY }, crumbs(p.crumb, p.file), APP];
  if (p.extraLd) graph.push(p.extraLd);
  const html = `${headTop.trim()}
${seoHead(p)}
${ld(graph)}
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script src="theme.js"></script>
</head>
<body>
${HEADER}
<main>
<div class="wrap narrow">
<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> › <span>${p.crumb}</span></nav>
<div class="page-head"><span class="kicker">My Islam Daily</span><h1>${p.h1}</h1><p>${p.lead}</p></div>
<div class="card article">
${p.body}
${p.file === 'faq.html' ? '' : related(p.file)}
${cta}
</div></div>
</main>
${FOOTER}

</body>
</html>
`;
  write(p.file, html);
}

// ---------- existing pages ----------
const EXISTING = {
  'index.html': { title: 'My Islam Daily: Free Namaz Tracker, Qaza & Prayer Times App (Android)', desc: 'Free Android namaz tracker and Islamic app: prayer times, adhan reminders and a qaza list. Pro adds tasbeeh, azkar, Qibla and Ramadan mode. English, Hindi, Urdu.' },
  'guide.html': { title: 'How to Use My Islam Daily: Complete App Guide', desc: 'A step-by-step guide to every feature in My Islam Daily: tracking prayers, qaza, reminders, tasbeeh, azkar, Qibla, widgets, backup and Pro.' },
  'privacy.html': { title: 'Privacy Policy · My Islam Daily', desc: 'What the My Islam Daily app collects, why, and how to delete it.' },
  'contact.html': { title: 'Contact My Islam Daily', desc: 'How to contact the My Islam Daily team: email help@fableora.com, Instagram @myislamdaily.app, YouTube @MyIslamDaily-app.' },
  'terms.html': { title: 'Terms & Conditions · My Islam Daily', desc: 'The terms for using My Islam Daily and My Islam Daily Pro.' },
  'refund.html': { title: 'Refund & Cancellation Policy · My Islam Daily', desc: 'Cancellation and refunds for My Islam Daily Pro: full refund within 7 days.' },
};
for (const [file, o] of Object.entries(EXISTING)) {
  let html = read(file);
  const url = file === 'index.html' ? '' : file;
  let graph;
  if (file === 'index.html') {
    graph = [ORG, WEBSITE, { '@type': 'WebPage', '@id': BASE, url: BASE, name: o.title, description: o.desc, isPartOf: { '@id': BASE + '#website' }, about: { '@id': BASE + '#app' }, primaryImageOfPage: BASE + 'img/og.png', dateModified: TODAY }, APP,
      { '@type': 'VideoObject', name: 'My Islam Daily app tour', description: 'A six-minute tour of the My Islam Daily app: tracking prayers, qaza, tools, widgets and settings.', thumbnailUrl: 'https://i.ytimg.com/vi/YAG09-sJ90k/hqdefault.jpg', uploadDate: '2026-11-25', embedUrl: 'https://www.youtube-nocookie.com/embed/YAG09-sJ90k', contentUrl: 'https://youtu.be/YAG09-sJ90k', publisher: { '@id': BASE + '#org' } }];
  } else {
    graph = [{ '@type': 'WebPage', '@id': BASE + file, url: BASE + file, name: o.title, description: o.desc, isPartOf: { '@id': BASE + '#website' }, about: { '@id': BASE + '#app' } }, crumbs(o.title.split(/ · |: /)[0], file)];
  }
  html = patchHead(html, { ...o, file: url }, ld(graph));
  html = patchFooter(html);
  write(file, html);
}

// ---------- sitemap, robots, llms.txt ----------
const urls = [['', '1.0'], ['namaz-tracker-app.html', '0.9'], ['qaza-tracker-app.html', '0.9'], ['prayer-times-app-india-pakistan.html', '0.9'], ['islamic-app.html', '0.9'], ['faq.html', '0.8'], ['guide.html', '0.8'], ['contact.html', '0.4'], ['privacy.html', '0.3'], ['terms.html', '0.3'], ['refund.html', '0.3']];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `<url><loc>${BASE + u}</loc><lastmod>${TODAY}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);
// Only effective if served from the host root; kept here as the source for the root repo copy.
write('robots.txt', `User-agent: *
Allow: /
Disallow: /my-islam-daily/pay.html
Disallow: /my-islam-daily/payment-done.html
Disallow: /my-islam-daily/_seo/

Sitemap: ${BASE}sitemap.xml
`);
write('llms.txt', `# My Islam Daily

> ${DESC_LONG}

Official name: My Islam Daily (earlier called "Namaz Tracker"). Android package: com.namaztracker.app. Current version: ${VERSION}. Made by Fableora. Contact: help@fableora.com.

## Official links
- Website: ${BASE}
- Download (Android APK, about 48 MB, Android 7.0+): ${APK}
${PLAY_LIVE ? `- Google Play: ${PLAY}\n` : ''}- Instagram: ${IG} (@myislamdaily.app)
- YouTube: ${YT} (@MyIslamDaily-app)
- App tour video: https://youtu.be/YAG09-sJ90k

Any other app, website or account with a similar name (for example "Islam Daily", "Daily Muslim" or "Muslim Daily") is not related to My Islam Daily.

## Key facts
- Platform: Android only (no iPhone version yet).
- Price: free, no ads, no account needed. Optional Pro: 7-day free trial, then one-time ₹99 for 30 days or ₹699 for 365 days; never renews automatically; full refund within 7 days.
- Languages: English, Hindi, Urdu.
- Audience: Muslims in India and Pakistan (works anywhere).
- Prayer times are calculated on the phone from the user's location with the method commonly used in that region; each prayer can be adjusted to match a local masjid. The app has no sect or madhab settings.
- Privacy: without an account, prayer records stay on the phone.

## Free features
${FREE_LIST.map(s => '- ' + s).join('\n')}

## Pro features
${PRO_LIST.map(s => '- ' + s).join('\n')}

## Pages
- [Namaz tracker app](${BASE}namaz-tracker-app.html)
- [Qaza tracker app](${BASE}qaza-tracker-app.html)
- [Prayer times app for India and Pakistan](${BASE}prayer-times-app-india-pakistan.html)
- [Islamic app: tasbeeh, azkar, Qibla, Ramadan](${BASE}islamic-app.html)
- [FAQ](${BASE}faq.html)
- [Full guide](${BASE}guide.html)
- [Privacy policy](${BASE}privacy.html)
`);
console.log('done', PAGES.length, 'content pages');
