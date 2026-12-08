// Daily social robot (runs in GitHub Actions, no PC needed).
// 1) Rebuilds feed.xml (RSS 2.0) with every item dated today or earlier -> Pinterest auto-publishes pins from it.
// 2) If THREADS_TOKEN is set, posts today's item to Threads once (tracked in social/posted.json).
import fs from 'node:fs';
const SITE = 'https://adminfableora.github.io/my-islam-daily/';
const items = JSON.parse(fs.readFileSync('social/items.json', 'utf8'));
const postedPath = 'social/posted.json';
const posted = fs.existsSync(postedPath) ? JSON.parse(fs.readFileSync(postedPath, 'utf8')) : {};
const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10); // IST date
const due = items.filter((x) => x.date <= today).sort((a, b) => b.date.localeCompare(a.date));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const clean = (c) => c.split('\n\n')[0];
// Pinterest pin title: "<title> | <tag>", max 100 chars
const pinTitle = (x) => {
  const t = `${x.title} ${clean(x.caption)}`;
  const tag = /ramadan/i.test(t) ? 'Ramadan 2027' : /^(the dua for|rabb)/i.test(x.title) ? 'Dua from the Quran' : 'Islamic reminder';
  const max = 100 - tag.length - 3;
  const base = x.title.length > max ? x.title.slice(0, max - 1).trimEnd() + '…' : x.title;
  return `${base} | ${tag}`;
};
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel>
<title>My Islam Daily – daily reminders</title><link>${SITE}</link><description>Daily Islamic reminders and prayer tips from My Islam Daily, a free prayer tracker app for Android.</description><language>en</language>
${due.slice(0, 60).map((x) => `<item><title>${esc(pinTitle(x))}</title><link>${SITE}?p=${x.id}</link><guid isPermaLink="false">${x.id}</guid>
<pubDate>${new Date(x.date + 'T08:00:00Z').toUTCString()}</pubDate><description>${esc(clean(x.caption) + ' — Free namaz tracker app: My Islam Daily')}</description>
<enclosure url="${SITE}${x.image}" type="image/jpeg" length="0"/><media:content url="${SITE}${x.image}" medium="image" type="image/jpeg"/></item>`).join('\n')}
</channel></rss>
`;
fs.writeFileSync('feed.xml', rss);
console.log('feed items:', Math.min(due.length, 60), 'today:', today);

const token = process.env.THREADS_TOKEN;
const todayItem = items.find((x) => x.date === today);
if (token && todayItem && !posted[todayItem.id]) {
  const api = 'https://graph.threads.net/v1.0';
  const text = (todayItem.caption.length > 490 ? todayItem.caption.slice(0, 487) + '…' : todayItem.caption);
  const q = new URLSearchParams({ media_type: 'IMAGE', image_url: SITE + todayItem.image, text, access_token: token });
  const c = await (await fetch(`${api}/me/threads?${q}`, { method: 'POST' })).json();
  if (!c.id) { console.error('create failed', JSON.stringify(c)); process.exitCode = 1; }
  else {
    await new Promise((r) => setTimeout(r, 30000)); // Threads asks to wait before publishing
    const p = await (await fetch(`${api}/me/threads_publish?${new URLSearchParams({ creation_id: c.id, access_token: token })}`, { method: 'POST' })).json();
    if (p.id) { posted[todayItem.id] = p.id; console.log('threads posted', p.id); }
    else { console.error('publish failed', JSON.stringify(p)); process.exitCode = 1; }
  }
  // keep the long-lived token alive (valid 60 days; refreshing extends it)
  await fetch(`https://graph.threads.net/refresh_access_token?grant_type=th_refresh_token&access_token=${token}`).catch(() => {});
} else console.log(token ? 'nothing new for Threads today' : 'THREADS_TOKEN not set, skipping Threads');
fs.writeFileSync(postedPath, JSON.stringify(posted, null, 1));
