// SEO build for the My Islam Daily site. Run from the site root: node _seo/build.mjs
// Re-runnable: rewrites head SEO blocks, footer, content pages, sitemap, robots, llms.txt.
import fs from 'node:fs';

const BASE = 'https://adminfableora.github.io/my-islam-daily/';
const APK = 'https://github.com/adminfableora/my-islam-daily/releases/latest/download/MyIslamDaily.apk';
const IG = 'https://www.instagram.com/myislamdaily.app/';
const YT = 'https://www.youtube.com/@MyIslamDaily-app';
const PIN = 'https://www.pinterest.com/myislamdaily/';
const THREADS = 'https://www.threads.com/@myislamdaily.app';
const FB = 'https://www.facebook.com/profile.php?id=61597415664838';
const XURL = 'https://x.com/myislamdaily';
const PH = 'https://www.producthunt.com/products/my-islam-daily';
const IH = 'https://www.indiehackers.com/product/my-islam-daily';
// Set to true once the Play Store page is public, then run this script again.
const PLAY_LIVE = false;
const PLAY = 'https://play.google.com/store/apps/details?id=com.namaztracker.app';
// Paste the public Indus Appstore listing URL here once it is approved, then run this script again.
const INDUS = '';
const VERSION = '1.3.3';
const TODAY = new Date().toISOString().slice(0, 10);
const SAME_AS = [IG, YT, FB, XURL, PIN, THREADS, PH, IH, 'https://github.com/adminfableora/my-islam-daily', ...(PLAY_LIVE ? [PLAY] : []), ...(INDUS ? [INDUS] : [])];

const DESC_LONG = 'My Islam Daily is a free Android namaz (prayer) tracker for Muslims in India and Pakistan. It shows prayer times for your city, sends prayer reminders with your own adhan, records each of the five daily prayers as prayed or missed, and keeps a qaza list of missed prayers to make up. It also includes the full Quran with Urdu, Hindi and English translation, free. It works in English, Hindi and Urdu with no ads and no account needed. An optional Pro plan adds a qaza planner, tasbeeh counter, azkar and duas, Qibla compass, Ramadan mode with Sehri and Iftar times, family mode and more.';

const read = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const write = (f, s) => fs.writeFileSync(f, s);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const tpl = read('privacy.html');
const HEADER = `<header class="site-header"><div class="wrap">
<a class="brand" href="index.html" aria-label="My Islam Daily, home"><img class="brand-mark" src="icon.svg" alt="" width="36" height="36">My Islam Daily</a>
<nav class="nav" aria-label="Main">
<a class="link" href="index.html#today">Today</a>
<a class="link" href="tools.html">Tools</a>
<a class="link" href="index.html#quran">Quran</a>
<a class="link" href="index.html#pricing">Pricing</a>
<a class="link" href="guide.html">Guide</a>
<a class="link" href="faq.html">FAQ</a>
<button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch theme"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg></button>
</nav>
<a class="btn btn-small header-cta" href="${APK}">Download</a>
<details class="menu"><summary aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></summary><div><a href="index.html#today">Today</a><a href="tools.html">Tools</a><a href="index.html#quran">Quran</a><a href="index.html#pricing">Pricing</a><a href="guide.html">Guide</a><a href="faq.html">FAQ</a></div></details>
</div></header>`;
const bodyTag = file => file === 'index.html' ? '<body class="home">' : '<body>';
const fixCsp = html => html.includes("font-src") ? html : html.replace("style-src 'self';", "style-src 'self'; font-src 'self';");
const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
const ICON_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';

const FOOTER = `<footer class="site-footer"><div class="wrap">
<div class="foot-top">
<div><a class="brand" href="index.html"><img class="brand-mark" src="icon.svg" alt="" width="36" height="36">My Islam Daily</a>
<p>A free namaz tracker for Android, made by Fableora. Questions? <a href="mailto:help@fableora.com">help@fableora.com</a></p></div>
<nav class="foot-col" aria-label="The app"><h2>The app</h2><a href="download.html">Download</a><a href="tools.html">Free tools</a><a href="guide.html">Guide</a><a href="faq.html">FAQ</a><a href="hi.html" lang="hi">हिंदी</a><a href="ur.html" lang="ur">اردو</a></nav>
<nav class="foot-col" aria-label="Prayer"><h2>Prayer</h2><a href="namaz-tracker-app.html">Namaz tracker</a><a href="qaza-tracker-app.html">Qaza tracker</a><a href="qaza-namaz-calculator.html">Qaza calculator</a><a href="prayer-times-app-india-pakistan.html">Prayer times</a><a href="fajr-alarm-app.html">Fajr alarm</a></nav>
<nav class="foot-col" aria-label="More"><h2>More</h2><a href="quran-app-urdu-hindi-translation.html">Quran</a><a href="ramadan-app.html">Ramadan app</a><a href="tasbeeh-counter-app.html">Tasbeeh</a><a href="qibla-direction-app.html">Qibla</a><a href="islamic-app.html">Islamic app</a></nav>
<nav class="foot-col" aria-label="Follow us"><h2>Follow us</h2><a href="${IG}" target="_blank" rel="noopener me">Instagram</a><a href="${YT}" target="_blank" rel="noopener me">YouTube</a><a href="${FB}" target="_blank" rel="noopener me">Facebook</a><a href="${XURL}" target="_blank" rel="noopener me">X</a><a href="${PIN}" target="_blank" rel="noopener me">Pinterest</a><a href="${THREADS}" target="_blank" rel="noopener me">Threads</a></nav>
</div>
<div class="foot-end"><span>My Islam Daily is a product of Fableora.</span><nav aria-label="Legal"><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="refund.html">Refunds</a><a href="contact.html">Contact</a></nav></div>
</div></footer>`;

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
  screenshot: ['today-asr', 'qaza', 'history', 'quran-reader', 'ramadan'].map(n => BASE + `img/app/${n}.webp`),
  applicationCategory: 'LifestyleApplication', applicationSubCategory: 'Islamic prayer tracker',
  operatingSystem: 'Android 7.0 or later', softwareVersion: VERSION, fileSize: '70 MB',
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

// Home page in three languages; each links to the others so Google shows the right one.
const LANG_ALTS = [['en', ''], ['hi', 'hi.html'], ['ur', 'ur.html']];
const hreflang = file => LANG_ALTS.some(([, f]) => f === file)
  ? LANG_ALTS.map(([l, f]) => `<link rel="alternate" hreflang="${l}" href="${BASE + f}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${BASE}">\n`
  : '';

function seoHead({ title, desc, file, locale = 'en_IN' }) {
  const url = BASE + file;
  const img = BASE + 'img/og.png';
  return `<!--seo-->
${hreflang(file)}<title>${esc(title)}</title>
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
<meta property="og:locale" content="${locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@myislamdaily">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<link rel="apple-touch-icon" href="img/logo-512.png">
<link rel="alternate" type="application/rss+xml" title="My Islam Daily – daily reminders" href="${BASE}feed.xml">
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
  return html.replace(/<footer class="site-footer">[\s\S]*?<\/footer>/, FOOTER);
}

// ---------- content pages ----------
const li = items => '<ul>' + items.map(i => `<li>${i}</li>`).join('') + '</ul>';
const cta = `<div class="page-actions">
<a class="btn btn-primary" href="${APK}">${ICON_DL}Download free for Android</a>
<a class="btn btn-ghost" href="guide.html">Read the guide</a>
<a class="btn btn-ghost" href="faq.html">FAQ</a>
</div>`;
const RELATED = [['namaz-tracker-app.html', 'Namaz tracker app'], ['qaza-tracker-app.html', 'Qaza tracker app'], ['prayer-times-app-india-pakistan.html', 'Prayer times app for India and Pakistan'], ['islamic-app.html', 'Islamic app with tasbeeh, azkar and Qibla'], ['ramadan-app.html', 'Ramadan 2027 app: Sehri and Iftar times'], ['tasbeeh-counter-app.html', 'Digital tasbeeh counter'], ['qibla-direction-app.html', 'Qibla direction and nearby masjids'], ['download.html', 'Download the APK'], ['quran-app-urdu-hindi-translation.html', 'Quran with Urdu, Hindi and English translation'], ['qaza-namaz-calculator.html', 'Qaza namaz calculator'], ['fajr-alarm-app.html', 'Strong Fajr alarm app'], ['faq.html', 'Questions and answers']];
const related = self => '<h2>Read more</h2><ul>' + RELATED.filter(([f]) => f !== self).map(([f, t]) => `<li><a href="${f}">${t}</a></li>`).join('') + '</ul>';

const FREE_LIST = ['Prayer times for your city, worked out on your phone', 'A reminder at each prayer time, with your own adhan or ringtone', 'One tap to mark each prayer prayed or missed', 'Qaza list: missed prayers are added with their date', '30-day history, streaks and two home-screen widgets', 'Full Quran with Urdu, Hindi and English translation and 12 reciters', 'Zakat calculator', 'English, Hindi and Urdu; no ads; no account needed'];
const PRO_LIST = ['Qaza planner with a daily goal', 'Digital tasbeeh counter', 'Azkar and daily duas', 'Qibla compass and nearby masjids', 'Ramadan mode with Sehri and Iftar times', 'Family mode and accountability partner', 'Strong Fajr alarm and auto-silent during namaz', 'Cloud backup, full history and a monthly PDF report'];

const PAGES = [
  {
    file: 'namaz-tracker-app.html', crumb: 'Namaz tracker app',
    title: 'Free Namaz Tracker App for Android, No Ads · My Islam Daily',
    desc: 'My Islam Daily is a free namaz tracker app for Android with no ads. Mark Fajr, Dhuhr, Asr, Maghrib and Isha as prayed or missed, get prayer reminders and keep a qaza list. English, Hindi, Urdu.',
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
<li><b>Family mode</b> for your children's prayers, and an <b>accountability partner</b> who sees your streak, today’s prayers and this week’s totals. One switch hides the details.</li>
<li><b>Islamic calendar</b> with important dates, a <b>strong Fajr alarm</b>, <b>auto-silent</b> during namaz and a <b>travel (Qasr) reminder</b>.</li>
<li>Track Sunnah, Witr, Tahajjud, fasting and Quran reading; insights, badges and a monthly PDF report.</li></ul>
<p>Pay once: ₹99 for 30 days or ₹699 for 365 days. Nothing renews automatically.</p>
<h2>Simple and respectful</h2>
<p>No ads and no sect or madhab settings: prayer times follow the method commonly used where you live, and you can adjust any time to match your masjid.</p>`,
  },
];

// ---------- feature and download pages (added 2026-12-06) ----------
const APK_SIZE = '73,918,602 bytes (about 70 MB)';
const APK_SHA = '5e66e5fbd09decc9d99fb354abc9959195cd7b9934fca7c147406da328469d34';
PAGES.push(
  {
    file: 'download.html', crumb: 'Download APK',
    title: `Download My Islam Daily APK (v${VERSION}) – Free Namaz Tracker for Android`,
    desc: `Download the latest My Islam Daily APK, version ${VERSION}, free and safe from the official website. Install steps, file checksum and why Android shows a warning.`,
    h1: `Download My Islam Daily for Android (v${VERSION})`,
    lead: 'The official, free download. No ads, no account needed. Works on Android 7.0 or newer.',
    body: `<p><a class="btn btn-primary" href="${APK}">${ICON_DL}Download APK (v${VERSION})</a></p>
<h2>How to install</h2>
<ol><li>Tap <b>Download APK</b> above and wait for the file to finish (about 70 MB).</li>
<li>Open the downloaded file and tap <b>Install</b>.</li>
<li>If Android asks, allow your browser to install apps, then tap <b>Install</b> again.</li>
<li>Open My Islam Daily, choose English, Hindi or Urdu, set your location and allow notifications.</li></ol>
<h2>Why does Android show a warning?</h2>
<p>My Islam Daily is installed from this website, not from the Play Store, so Android shows its normal "unknown app" message for any app from outside the Play Store. You can scan the app with Google Play Protect: open the <b>Play Store</b> app, tap your profile picture, then <b>Play Protect → Scan</b>.</p>
<h2>Check the file</h2>
<ul><li>Version: ${VERSION}</li><li>Size: ${APK_SIZE}</li><li>SHA-256: <code>${APK_SHA}</code></li><li>Package name: com.namaztracker.app</li><li>Scanned on VirusTotal: <a href="https://www.virustotal.com/gui/file/5e66e5fbd09decc9d99fb354abc9959195cd7b9934fca7c147406da328469d34" target="_blank" rel="noopener">0 detections for version 1.3.3</a> (21 Dec 2026)</li></ul>
<p>Only download My Islam Daily from this website or from <a href="https://github.com/adminfableora/my-islam-daily/releases">our official GitHub releases</a>. Copies on other sites may be old or changed.</p>
<h2>What you get</h2>${li(FREE_LIST)}
<h2>What's new in ${VERSION}</h2><ul><li><b>Anonymous install count:</b> a random ID with app and Android version, phone model and language, at most once a day. No name, account or location. You can switch it off in Settings.</li><li><b>Partners:</b> see your own card exactly as your partners see it, and change the name they see with the pencil button.</li><li><b>Accountability partners:</b> see your partner's five prayers for today, this week's prayed, missed and qaza, and extras. A switch lets you choose what you share.</li><li><b>Your record:</b> a new card in History with prayed, jama'at, late, missed and qaza counts.</li><li><b>Quran (free):</b> full Quran with English, Hindi and Urdu translation, 12 reciters, bookmarks, khatam goal and hifz helper. Quran is now a tab in the bottom bar.</li><li><b>Ramadan:</b> sehri and iftar alarms, fasting tracker, missed-fast counter and duas with hadith sources.</li><li>Jumu'ah reminder, Islamic date reminders, Fajr-on-time badges.</li><li>Share your streak or a dua as a picture, zakat calculator and masjid finder.</li></ul>
<h2>Updating</h2><p>To update, download the new APK from this page and install it over the old one. Your prayer record stays on your phone.</p>`,
  },
  {
    file: 'ramadan-app.html', crumb: 'Ramadan app',
    title: 'Ramadan 2027 App: Sehri & Iftar Alarm, Fasting Tracker · My Islam Daily',
    desc: 'Get ready for Ramadan 2027 with My Islam Daily: Sehri and Iftar alarms and countdown for your city, a fasting tracker, missed-fast counter and Ramadan duas. Android, in English, Hindi and Urdu.',
    h1: 'A Ramadan app for Sehri, Iftar and every prayer',
    lead: 'Ramadan 1448 is expected to begin around 8–9 February 2027, depending on the moon sighting where you live.',
    body: `<h2>Ramadan mode</h2>
<p>When Ramadan begins, My Islam Daily switches on <b>Ramadan mode</b> by itself. The Today tab then shows when <b>Sehri ends</b> and when it is <b>Iftar</b> for your city, with a countdown, alongside the five daily prayers. You can also switch it on yourself from Tools.</p>
<h2>Sehri and Iftar alarms</h2>
<p>Set an alarm a chosen number of minutes before Sehri ends, and an Iftar alert at sunset for your city, so you don't oversleep Sehri or miss the moment to open your fast.</p>
<h2>Track your fasts and Taraweeh</h2>
<p>Tick each day's fast, mark Taraweeh, and count the Quran pages you read, all on the Today tab. A <b>missed-fast counter</b> keeps count of fasts to make up later, and the Ramadan screen has duas with their hadith sources.</p>
<h2>Quran in the same app</h2>
<p>The full Quran with Urdu, Hindi or English translation and 12 reciters is free in the app. <a href="quran-app-urdu-hindi-translation.html">See the Quran reader</a>.</p>
<h2>Prayer times and reminders</h2>
<p>Prayer times are worked out on your phone for your location, with the method commonly followed in your region, and you can adjust any time to match your masjid. Reminders arrive at each prayer time with your own adhan or ringtone.</p>
<h2>Moon sighting and the Hijri date</h2>
<p>The Islamic calendar in the app follows local moon sighting. In India and Pakistan the month often starts a day after Saudi Arabia; if your date is off by a day, adjust it in <b>Settings → Hijri date correction</b>.</p>
<h2>Free and Pro</h2>
<p>Prayer times, reminders and prayer tracking are free. Ramadan mode, including the Sehri and Iftar alarms, fasting tracker, missed-fast counter and Ramadan duas, is part of Pro: try it free for 7 days, then pay once (₹99 for 30 days, which covers the whole month, or ₹699 for 365 days). Nothing renews automatically.</p>`,
  },
  {
    file: 'tasbeeh-counter-app.html', crumb: 'Tasbeeh counter',
    title: 'Digital Tasbeeh Counter App for Android · My Islam Daily',
    desc: 'A simple digital tasbeeh counter in the My Islam Daily app: count 33, 99, 100 or without limit, see today\'s count and your total. Plus morning and evening azkar. English, Hindi, Urdu.',
    h1: 'A digital tasbeeh counter that keeps your count',
    lead: 'Tap anywhere on the screen to count your dhikr. <span lang="hi">तस्बीह</span> · <span lang="ur" dir="rtl">تسبیح</span>',
    body: `<h2>How the tasbeeh works</h2>
<ul><li>Open <b>Tools → Digital tasbeeh</b>.</li>
<li>Choose <b>33</b>, <b>99</b>, <b>100</b> or no limit (∞). With 33, you count 33, 33 and 34, which makes 100.</li>
<li>Tap anywhere on the screen to count. <b>Reset</b> starts over.</li>
<li>See today's count and your total.</li></ul>
<h2>Azkar and daily duas</h2>
<p>A checklist for the <b>morning</b>, the <b>evening</b> and <b>after salah</b>. Tick each one as you read it; the top shows how many are done.</p>
<h2>Free and Pro</h2>
<p>The tasbeeh and azkar are part of My Islam Daily Pro, which you can try free for 7 days. The app's prayer times, reminders, prayer tracking and qaza list are free.</p>
<h2>Free features</h2>${li(FREE_LIST)}`,
  },
  {
    file: 'qibla-direction-app.html', crumb: 'Qibla direction',
    title: 'Qibla Direction App with Compass and Nearby Masjids · My Islam Daily',
    desc: 'Find the Qibla direction from where you are with the My Islam Daily compass, and find masjids near you on a map. Android app in English, Hindi and Urdu.',
    h1: 'Find the Qibla and nearby masjids',
    lead: 'A Qibla compass that works from your location. <span lang="hi">क़िबला</span> · <span lang="ur" dir="rtl">قبلہ</span>',
    body: `<h2>How to use the Qibla compass</h2>
<ol><li>Make sure your location is set in the app.</li>
<li>Open <b>Tools → Qibla compass &amp; nearby masjids</b>.</li>
<li>Hold your phone flat. The mosque icon points to the Qibla; turn until it is at the top.</li>
<li>No compass sensor? Point the top of the phone north instead.</li>
<li>If the reading seems stuck, move the phone in a figure 8 to calibrate it.</li></ol>
<h2>Nearby masjids</h2>
<p>Tap <b>Find nearby masjids</b> to see masjids around you on a map. You can also save your masjid's jama'at times and get a reminder before each.</p>
<h2>Free and Pro</h2>
<p>The Qibla compass and nearby masjids are part of My Islam Daily Pro, which you can try free for 7 days. Prayer times, reminders, prayer tracking and the qaza list are free.</p>
<h2>Free features</h2>${li(FREE_LIST)}`,
  },
);

// ---------- pages added 2026-12-14 ----------
PAGES.push(
  {
    file: 'fajr-alarm-app.html', crumb: 'Fajr alarm app',
    title: 'Strong Fajr Alarm App That Keeps Ringing Until You Wake · My Islam Daily',
    desc: 'Struggle to wake up for Fajr? My Islam Daily has a strong Fajr alarm that keeps ringing until you are really awake, plus adhan reminders for every prayer. Android, English, Hindi, Urdu.',
    h1: 'A strong Fajr alarm for heavy sleepers',
    lead: 'An alarm that keeps ringing until you are really awake, timed to Fajr for your city. <span lang="hi">फ़ज्र अलार्म</span> · <span lang="ur" dir="rtl">فجر الارم</span>',
    body: `<h2>How the strong Fajr alarm works</h2>
<p>A normal reminder is easy to swipe away half-asleep. The <b>strong Fajr alarm</b> in My Islam Daily rings on your phone's alarm sound and keeps ringing until you tap it or press <b>Prayed</b>, and it follows the Fajr time for your location, so it moves with the seasons by itself.</p>
<h2>Set it up</h2>
<ol><li>Open <b>Settings → Reminders, ringtones &amp; sounds</b>.</li>
<li>Turn on <b>Strong Fajr alarm</b>.</li>
<li>Allow <b>exact alarms</b> when Android asks, so it rings on time.</li>
<li>Optional: allow the app to ignore battery optimisation so the alarm is never delayed.</li></ol>
<h2>Every other prayer too</h2>
<p>For Dhuhr, Asr, Maghrib and Isha you get an alert at prayer time with your own adhan or ringtone, an optional reminder before it, and a gentle "Did you pray?" check. These reminders are free.</p>
<h2>Free and Pro</h2>
<p>The strong Fajr alarm is part of Pro, which you can try free for 7 days; after that you pay once (₹99 for 30 days or ₹699 for 365 days) and nothing renews by itself. Prayer times, reminders, prayer tracking, the qaza list and the Quran are free.</p>
<h2>Free features</h2>${li(FREE_LIST)}`,
  },
  {
    file: 'qaza-namaz-calculator.html', crumb: 'Qaza namaz calculator',
    title: 'Qaza Namaz Calculator: How Many Missed Prayers Do I Have? · My Islam Daily',
    desc: 'Free qaza namaz calculator: enter the years, months and days you missed and see how many qaza prayers that is, and when you could finish at your own daily pace.',
    h1: 'Qaza namaz calculator',
    lead: 'Work out how many missed prayers you have, and how long making them up could take. <span lang="hi">क़ज़ा नमाज़ कैलकुलेटर</span> · <span lang="ur" dir="rtl">قضا نماز کیلکولیٹر</span>',
    body: `<form id="qc-form" class="qc-form">
<div class="qc-row"><label for="qc-years">Years</label><input id="qc-years" type="number" min="0" inputmode="numeric" value="0"></div>
<div class="qc-row"><label for="qc-months">Months</label><input id="qc-months" type="number" min="0" inputmode="numeric" value="0"></div>
<div class="qc-row"><label for="qc-days">Days</label><input id="qc-days" type="number" min="0" inputmode="numeric" value="0"></div>
<div class="qc-row"><label for="qc-pace">Qaza prayers you can pray each day</label><input id="qc-pace" type="number" min="1" inputmode="numeric" value="5"></div>
<div class="qc-row qc-check"><input id="qc-witr" type="checkbox"><label for="qc-witr">Also count Witr</label></div>
<button class="btn btn-primary" type="submit">Calculate</button>
</form>
<div id="qc-out" class="qc-out" aria-live="polite"><p>Enter how long you missed prayers for.</p></div>
<script src="qaza-calc.js" defer></script>
<h2>How the calculator counts</h2>
<p>It counts one Fajr, Dhuhr, Asr, Maghrib and Isha for each day (and Witr if you tick it). A year is counted as 365 days and a month as 30 days, so the result is an estimate. Whether Witr is included, and any other question about how qaza should be prayed, depends on the scholarly guidance you follow; please ask a scholar you trust.</p>
<h2>Keep count in the app</h2>
<p>Counting is the easy part; keeping count for months is harder. In My Islam Daily, open the <b>Qaza</b> tab and tap <b>Add older qaza</b>: enter years and months and the app fills a separate count for each prayer. Tick one off each time you pray it. The qaza list is free; the Pro qaza planner adds a daily goal and shows your finish date.</p>
<p><a href="qaza-tracker-app.html">Read how the qaza tracker works</a>.</p>`,
  },
  {
    file: 'quran-app-urdu-hindi-translation.html', crumb: 'Quran app with Urdu translation',
    title: 'Free Quran App with Urdu, Hindi & English Translation · My Islam Daily',
    desc: 'Read the full Quran free in My Islam Daily with Urdu, Hindi and English translation, 12 reciters, bookmarks, a khatam goal and a hifz helper. Android, no ads.',
    h1: 'Read the Quran with Urdu, Hindi or English translation',
    lead: 'The full Quran is free inside My Islam Daily, with no ads. <span lang="hi">क़ुरआन हिंदी अनुवाद</span> · <span lang="ur" dir="rtl">قرآن اردو ترجمہ</span>',
    body: `<h2>What you get</h2>
<ul><li>The full Quran, with translation in <b>Urdu</b>, <b>Hindi</b> or <b>English</b>.</li>
<li><b>12 reciters</b> to listen to.</li>
<li><b>Bookmarks</b> so you can carry on where you stopped.</li>
<li>A <b>khatam goal</b> to plan finishing the Quran.</li>
<li>A <b>hifz helper</b> for memorising.</li>
<li>The Quran is its own tab in the bottom bar, next to your prayers.</li></ul>
<p>The Quran reader is free. There are no ads and you don't need an account.</p>
<h2>Prayers and Quran in one app</h2>
<p>My Islam Daily started as a namaz tracker: prayer times for your city, adhan reminders, a one-tap record of each prayer and a qaza list for missed prayers. With the Quran tab, your daily salah and your Quran reading sit in the same place, in English, Hindi or Urdu.</p>
<h2>Free features</h2>${li(FREE_LIST)}`,
  },
);

const FAQ = [
  ['What is My Islam Daily?', 'My Islam Daily is a free Android app for Muslims that shows prayer times for your city, sends prayer reminders, records each of the five daily prayers as prayed or missed, and keeps a qaza list of missed prayers. It works in English, Hindi and Urdu, with no ads.'],
  ['Is My Islam Daily free?', 'Yes. Prayer times, reminders, prayer tracking, the qaza list, 30 days of history and two widgets are free, with no ads. Pro is optional: try it free for 7 days, then pay once ₹99 for 30 days or ₹699 for 365 days. Nothing renews automatically.'],
  ['How do I download My Islam Daily?', 'On your Android phone, open the My Islam Daily website and tap Download for Android. The file is about 70 MB and needs Android 7.0 or newer. Open it and tap Install.'],
  ['Is there an iPhone version?', 'Not yet. My Islam Daily is available for Android only.'],
  ['Is My Islam Daily on the Google Play Store?', 'Not yet. Download it free from the official website or from the official GitHub releases page. The download page shows the file checksum and explains why Android asks before installing an app from outside the Play Store.'],
  ['Where can I follow My Islam Daily?', 'The official accounts are Instagram @myislamdaily.app, YouTube @MyIslamDaily-app, Facebook (the My Islam Daily page), X @myislamdaily, Pinterest (pinterest.com/myislamdaily) and Threads @myislamdaily.app.'],
  ['Does My Islam Daily have the Quran?', 'Yes. The full Quran is free in the app, with Urdu, Hindi or English translation, 12 reciters, bookmarks, a khatam goal and a hifz helper. It is a tab in the bottom bar.'],
  ['How do I count my qaza (missed) prayers?', 'Use the free qaza namaz calculator on this website to estimate the number, then add them in the app: Qaza tab, Add older qaza, enter years and months. Tick each one off as you pray it. For questions about how qaza should be prayed, ask a scholar you trust.'],
  ['Which languages does the app support?', 'English, Hindi (हिन्दी) and Urdu (اردو). You can switch at any time in Settings.'],
  ['How are the prayer times calculated?', 'On your phone, from your location, using the calculation method commonly followed in your region. If your masjid\'s times differ a little, you can move any prayer a few minutes earlier or later in Settings.'],
  ['How does the qaza tracker work?', 'When you mark a prayer as missed, it is added to your qaza list with its date. You can also add older missed prayers in bulk by years and months. Tick each one when you make it up. Pro adds a qaza planner with a daily goal.'],
  ['Does it have tasbeeh, azkar and a Qibla compass?', 'Yes, in Pro: a digital tasbeeh counter, azkar and daily duas, a Qibla compass with nearby masjids, Ramadan mode with Sehri and Iftar times, family mode and more. You can try all of them free for 7 days.'],
  ['Do I need an account?', 'No. You only need one for Pro, including the free trial, cloud backup and accountability partners. You can log in with Google or with your email.'],
  ['Who can see my prayers?', 'Only you. Without an account, your record never leaves your phone, and a Pro cloud backup can be read only by you. An accountability partner sees your name, streak, today’s five prayers (prayed or missed), this week’s prayed, missed and qaza totals, and extra worship. One switch hides those details, so they see only your name, streak and today’s count.'],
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
const headTop = fixCsp(tpl.slice(0, cut))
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
${bodyTag(p.file)}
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

// ---------- Hindi and Urdu home pages ----------
const LANG_PAGES = [
  {
    file: 'hi.html', lang: 'hi', dir: 'ltr', locale: 'hi_IN',
    title: 'My Islam Daily: फ्री नमाज़ ट्रैकर ऐप – नमाज़ के समय, अज़ान और क़ज़ा',
    desc: 'My Islam Daily एक फ्री Android ऐप है: आपके शहर के नमाज़ के समय, अज़ान रिमाइंडर, पाँचों नमाज़ों का ट्रैकर और क़ज़ा लिस्ट। हिंदी, उर्दू और अंग्रेज़ी में, बिना विज्ञापन।',
    crumb: 'हिंदी', home: 'होम',
    h1: 'नमाज़ ट्रैकर ऐप – हर नमाज़ का हिसाब',
    lead: 'आपके शहर के नमाज़ के समय, सही वक़्त पर रिमाइंडर, और क़ज़ा नमाज़ों की पूरी लिस्ट। बिल्कुल फ्री, बिना विज्ञापन।',
    whatH: 'My Islam Daily क्या है?',
    what: 'My Islam Daily एक फ्री Android ऐप है जो आपको पाँचों नमाज़ों – फ़ज्र, ज़ुहर, अस्र, मग़रिब और इशा – का हिसाब रखने में मदद करता है। नमाज़ पढ़ने के बाद एक टैप से ✓ लगाएँ। छूटी हुई नमाज़ अपने आप क़ज़ा लिस्ट में चली जाती है, ताकि आप बाद में अदा कर सकें।',
    freeH: 'फ्री फ़ीचर्स',
    free: ['आपके शहर के नमाज़ के समय, फ़ोन पर ही गिने जाते हैं', 'हर नमाज़ पर रिमाइंडर, अपनी अज़ान या रिंगटोन के साथ', 'एक टैप में नमाज़ पढ़ी या छूटी दर्ज करें', 'क़ज़ा लिस्ट: छूटी नमाज़ें तारीख़ के साथ जुड़ती हैं; पुरानी क़ज़ा भी साल और महीने के हिसाब से जोड़ें', '30 दिन की हिस्ट्री, स्ट्रीक और होम-स्क्रीन विजेट', 'हिंदी, उर्दू और अंग्रेज़ी; न विज्ञापन, न अकाउंट की ज़रूरत'],
    proH: 'Pro फ़ीचर्स (7 दिन फ्री ट्रायल)',
    proP: 'Pro ज़रूरी नहीं है। 7 दिन फ्री आज़माएँ, फिर एक बार पेमेंट करें: 30 दिन के लिए ₹99 या 365 दिन के लिए ₹699। अपने आप रिन्यू नहीं होता।',
    pro: ['क़ज़ा प्लानर, रोज़ के लक्ष्य के साथ', 'डिजिटल तस्बीह', 'अज़कार और रोज़ की दुआएँ', 'क़िबला कम्पास और आस-पास की मस्जिदें', 'रमज़ान मोड: सहरी और इफ़्तार के समय', 'फ़ैमिली मोड और अकाउंटेबिलिटी पार्टनर', 'फ़ज्र का तेज़ अलार्म और नमाज़ के दौरान ऑटो-साइलेंट'],
    dlH: 'डाउनलोड कैसे करें',
    dl: ['इस पेज पर “फ्री डाउनलोड करें” दबाएँ (फ़ाइल लगभग 70 MB, Android 7.0 या नया)।', 'डाउनलोड हुई फ़ाइल खोलें और Install दबाएँ। फ़ोन पूछे तो ब्राउज़र से ऐप इंस्टॉल करने की इजाज़त दें।', 'ऐप खोलें, भाषा में हिंदी चुनें, अपनी जगह चुनें और नोटिफ़िकेशन की इजाज़त दें।'],
    faqH: 'आम सवाल',
    faq: [['क्या My Islam Daily फ्री है?', 'हाँ। नमाज़ के समय, रिमाइंडर, ट्रैकिंग, क़ज़ा लिस्ट और 30 दिन की हिस्ट्री फ्री हैं, बिना विज्ञापन। Pro अपनी मर्ज़ी से है।'], ['नमाज़ के समय कैसे तय होते हैं?', 'आपकी जगह के हिसाब से, उसी तरीक़े से जो आपके इलाक़े में आम तौर पर माना जाता है। अगर आपकी मस्जिद का समय थोड़ा अलग है, तो सेटिंग्स में किसी भी नमाज़ को कुछ मिनट आगे-पीछे कर सकते हैं।'], ['मेरी नमाज़ों का रिकॉर्ड कौन देख सकता है?', 'सिर्फ़ आप। बिना अकाउंट के आपका रिकॉर्ड आपके फ़ोन से बाहर नहीं जाता।'], ['क्या यह iPhone के लिए है?', 'अभी नहीं। My Islam Daily सिर्फ़ Android के लिए है।']],
    dlBtn: 'फ्री डाउनलोड करें', other: '<a href="index.html" lang="en">Read in English</a> · <a href="ur.html" lang="ur" dir="rtl">اردو میں پڑھیں</a>',
  },
  {
    file: 'ur.html', lang: 'ur', dir: 'rtl', locale: 'ur_PK',
    title: 'My Islam Daily: مفت نماز ٹریکر ایپ – نماز کے اوقات، اذان اور قضا',
    desc: 'My Islam Daily ایک مفت اینڈرائیڈ ایپ ہے: آپ کے شہر کے نماز کے اوقات، اذان کی یاد دہانی، پانچوں نمازوں کا ٹریکر اور قضا کی فہرست۔ اردو، ہندی اور انگریزی میں، بغیر اشتہارات کے۔',
    crumb: 'اردو', home: 'ہوم',
    h1: 'نماز ٹریکر ایپ – ہر نماز کا حساب',
    lead: 'آپ کے شہر کے نماز کے اوقات، وقت پر یاد دہانی، اور قضا نمازوں کی مکمل فہرست۔ بالکل مفت، بغیر اشتہارات کے۔',
    whatH: 'My Islam Daily کیا ہے؟',
    what: 'My Islam Daily ایک مفت اینڈرائیڈ ایپ ہے جو آپ کو پانچوں نمازوں – فجر، ظہر، عصر، مغرب اور عشاء – کا حساب رکھنے میں مدد دیتی ہے۔ نماز پڑھنے کے بعد ایک ٹیپ سے ✓ لگائیں۔ چھوٹی ہوئی نماز خود بخود قضا کی فہرست میں چلی جاتی ہے تاکہ آپ بعد میں ادا کر سکیں۔',
    freeH: 'مفت فیچرز',
    free: ['آپ کے شہر کے نماز کے اوقات، فون پر ہی حساب ہوتے ہیں', 'ہر نماز پر یاد دہانی، اپنی اذان یا رنگ ٹون کے ساتھ', 'ایک ٹیپ میں نماز ادا یا قضا درج کریں', 'قضا کی فہرست: چھوٹی نمازیں تاریخ کے ساتھ جڑتی ہیں؛ پرانی قضا بھی سال اور مہینے کے حساب سے شامل کریں', '30 دن کی ہسٹری، اسٹریک اور ہوم اسکرین وجٹ', 'اردو، ہندی اور انگریزی؛ نہ اشتہار، نہ اکاؤنٹ کی ضرورت'],
    proH: 'Pro فیچرز (7 دن مفت ٹرائل)',
    proP: 'Pro لازمی نہیں۔ 7 دن مفت آزمائیں، پھر ایک بار ادائیگی کریں: 30 دن کے لیے ₹99 یا 365 دن کے لیے ₹699۔ خود بخود رینیو نہیں ہوتا۔',
    pro: ['قضا پلانر، روزانہ کے ہدف کے ساتھ', 'ڈیجیٹل تسبیح', 'اذکار اور روزمرہ کی دعائیں', 'قبلہ کمپاس اور قریبی مساجد', 'رمضان موڈ: سحری اور افطار کے اوقات', 'فیملی موڈ اور احتساب پارٹنر', 'فجر کا مضبوط الارم اور نماز کے دوران آٹو سائلنٹ'],
    dlH: 'ڈاؤن لوڈ کیسے کریں',
    dl: ['اس صفحے پر ”مفت ڈاؤن لوڈ کریں“ دبائیں (فائل تقریباً 70 MB، اینڈرائیڈ 7.0 یا نیا)۔', 'ڈاؤن لوڈ شدہ فائل کھولیں اور Install دبائیں۔ اگر فون پوچھے تو براؤزر سے ایپ انسٹال کرنے کی اجازت دیں۔', 'ایپ کھولیں، زبان میں اردو منتخب کریں، اپنی جگہ منتخب کریں اور نوٹیفکیشن کی اجازت دیں۔'],
    faqH: 'عام سوالات',
    faq: [['کیا My Islam Daily مفت ہے؟', 'جی ہاں۔ نماز کے اوقات، یاد دہانی، ٹریکنگ، قضا کی فہرست اور 30 دن کی ہسٹری مفت ہیں، بغیر اشتہارات کے۔ Pro اختیاری ہے۔'], ['نماز کے اوقات کیسے طے ہوتے ہیں؟', 'آپ کی جگہ کے مطابق، اسی طریقے سے جو آپ کے علاقے میں عام طور پر رائج ہے۔ اگر آپ کی مسجد کا وقت تھوڑا مختلف ہے تو سیٹنگز میں کسی بھی نماز کو چند منٹ آگے پیچھے کر سکتے ہیں۔'], ['میری نمازوں کا ریکارڈ کون دیکھ سکتا ہے؟', 'صرف آپ۔ اکاؤنٹ کے بغیر آپ کا ریکارڈ آپ کے فون سے باہر نہیں جاتا۔'], ['کیا یہ آئی فون کے لیے ہے؟', 'ابھی نہیں۔ My Islam Daily صرف اینڈرائیڈ کے لیے ہے۔']],
    dlBtn: 'مفت ڈاؤن لوڈ کریں', other: '<a href="index.html" lang="en" dir="ltr">Read in English</a> · <a href="hi.html" lang="hi" dir="ltr">हिंदी में पढ़ें</a>',
  },
];
for (const p of LANG_PAGES) {
  const graph = [ORG, { '@type': 'WebPage', '@id': BASE + p.file, url: BASE + p.file, name: p.title, description: p.desc, inLanguage: p.lang, isPartOf: { '@id': BASE + '#website' }, about: { '@id': BASE + '#app' }, dateModified: TODAY }, crumbs(p.crumb, p.file), APP,
    { '@type': 'FAQPage', inLanguage: p.lang, mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  const ul = a => '<ul>' + a.map(i => `<li>${i}</li>`).join('') + '</ul>';
  const html = `${headTop.trim().replace('<html lang="en">', `<html lang="${p.lang}" dir="${p.dir}">`)}
${seoHead(p)}
${ld(graph)}
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script src="theme.js"></script>
</head>
${bodyTag(p.file)}
${HEADER.replace('<header class="site-header">', '<header class="site-header" dir="ltr" lang="en">')}
<main>
<div class="wrap narrow">
<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">${p.home}</a> › <span>${p.crumb}</span></nav>
<div class="page-head"><span class="kicker">My Islam Daily</span><h1>${p.h1}</h1><p>${p.lead}</p></div>
<div class="card article">
<h2>${p.whatH}</h2><p>${p.what}</p>
<h2>${p.freeH}</h2>${ul(p.free)}
<h2>${p.proH}</h2><p>${p.proP}</p>${ul(p.pro)}
<h2>${p.dlH}</h2><ol>${p.dl.map(i => `<li>${i}</li>`).join('')}</ol>
<h2>${p.faqH}</h2><div class="faq">${p.faq.map(([q, a]) => `<details open><summary>${q}</summary><p>${a}</p></details>`).join('\n')}</div>
<p>${p.other}</p>
<div class="page-actions"><a class="btn btn-primary" href="${APK}">${ICON_DL}${p.dlBtn}</a></div>
</div></div>
</main>
${FOOTER.replace('<footer class="site-footer">', '<footer class="site-footer" dir="ltr" lang="en">')}

</body>
</html>
`;
  write(p.file, html);
}

// ---------- existing pages ----------
const EXISTING = {
  'index.html': { title: 'My Islam Daily: Free Namaz Tracker, Qaza & Prayer Times App (Android)', desc: 'Free Android namaz tracker and Islamic app: prayer times, adhan reminders and a qaza list. Pro adds tasbeeh, azkar, Qibla and Ramadan mode. English, Hindi, Urdu.' },
  'tools.html': { title: 'Free Islamic Tools: Prayer Timetable, Tasbeeh, Qibla, Qaza & Zakat', desc: 'Free tools that work in your browser: a monthly prayer timetable for your city, tasbeeh counter, Qibla direction, qaza count and zakat calculator.' },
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
  html = fixCsp(patchFooter(html))
    .replace(/<header class="site-header">[\s\S]*?<\/header>/, () => HEADER)
    .replace(/<body[^>]*>/, bodyTag(file));
  write(file, html);
}

// ---------- sitemap, robots, llms.txt ----------
const urls = [['', '1.0'], ['hi.html', '0.9'], ['ur.html', '0.9'], ['namaz-tracker-app.html', '0.9'], ['qaza-tracker-app.html', '0.9'], ['prayer-times-app-india-pakistan.html', '0.9'], ['islamic-app.html', '0.9'], ['download.html', '0.9'], ['qaza-namaz-calculator.html', '0.9'], ['fajr-alarm-app.html', '0.8'], ['quran-app-urdu-hindi-translation.html', '0.9'], ['ramadan-app.html', '0.9'], ['tasbeeh-counter-app.html', '0.8'], ['qibla-direction-app.html', '0.8'], ['tools.html', '0.9'], ['faq.html', '0.8'], ['guide.html', '0.8'], ['contact.html', '0.4'], ['privacy.html', '0.3'], ['terms.html', '0.3'], ['refund.html', '0.3']];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `<url><loc>${BASE + u}</loc><lastmod>${TODAY}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);
// Plain-text copy under a new name: Search Console kept showing "Couldn't fetch" for sitemap.xml.
write('sitemap-pages.txt', urls.map(([u]) => BASE + u).join('\n') + '\n');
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
- Download (Android APK, about 70 MB, Android 7.0+): ${APK}
${PLAY_LIVE ? `- Google Play: ${PLAY}\n` : ''}${INDUS ? `- Indus Appstore: ${INDUS}\n` : ''}- Instagram: ${IG} (@myislamdaily.app)
- YouTube: ${YT} (@MyIslamDaily-app)
- Facebook: ${FB}
- X (Twitter): ${XURL} (@myislamdaily)
- Pinterest: ${PIN}
- Product Hunt: ${PH}
- Indie Hackers: ${IH}
- Threads: ${THREADS} (@myislamdaily.app)
- Daily reminders feed (RSS): ${BASE}feed.xml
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
- [Hindi page (हिंदी)](${BASE}hi.html)
- [Urdu page (اردو)](${BASE}ur.html)
- [Namaz tracker app](${BASE}namaz-tracker-app.html)
- [Qaza tracker app](${BASE}qaza-tracker-app.html)
- [Prayer times app for India and Pakistan](${BASE}prayer-times-app-india-pakistan.html)
- [Islamic app: tasbeeh, azkar, Qibla, Ramadan](${BASE}islamic-app.html)
- [Download the APK (latest version, checksum, install steps)](${BASE}download.html)
- [Quran with Urdu, Hindi and English translation (free)](${BASE}quran-app-urdu-hindi-translation.html)
- [Qaza namaz calculator](${BASE}qaza-namaz-calculator.html)
- [Strong Fajr alarm app](${BASE}fajr-alarm-app.html)
- [Ramadan 2027 app: Sehri and Iftar times](${BASE}ramadan-app.html)
- [Digital tasbeeh counter](${BASE}tasbeeh-counter-app.html)
- [Qibla direction and nearby masjids](${BASE}qibla-direction-app.html)
- [Free web tools: monthly prayer timetable, tasbeeh, Qibla, qaza and zakat](${BASE}tools.html)
- [FAQ](${BASE}faq.html)
- [Full guide](${BASE}guide.html)
- [Privacy policy](${BASE}privacy.html)
`);
console.log('done', PAGES.length, 'content pages');
