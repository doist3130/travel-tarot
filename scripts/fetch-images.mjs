import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(import.meta.dirname, '..', 'public', 'images', 'destinations');
fs.mkdirSync(OUT_DIR, { recursive: true });

// slug -> Wikimedia Commons search query
const TARGETS = {
  jeju: 'Jeju Island South Korea landscape',
  busan: 'Busan South Korea Haeundae',
  gangneung: 'Gangneung South Korea',
  gyeongju: 'Gyeongju Bulguksa South Korea',
  yeosu: 'Yeosu South Korea night',
  jeonju: 'Jeonju Hanok Village',
  sokcho: 'Sokcho South Korea',
  tongyeong: 'Tongyeong South Korea',
  geoje: 'Geoje Island South Korea',
  damyang: 'Damyang bamboo forest',
  suwon: 'Suwon Hwaseong Fortress',
  daejeon: 'Daejeon South Korea skyline',
  gwangju: 'Gwangju South Korea',
  daegu: 'Daegu South Korea skyline',
  chuncheon: 'Chuncheon South Korea',
  mokpo: 'Mokpo South Korea',
  ulsan: 'Ulsan South Korea',
  everland: 'Everland amusement park South Korea',
  seoul: 'Seoul Gyeongbokgung Palace',
  tokyo: 'Tokyo Japan skyline',
  osaka: 'Osaka Castle Japan',
  bangkok: 'Bangkok Thailand temple',
  danang: 'Da Nang Vietnam Dragon Bridge',
  bali: 'Bali Indonesia rice terrace',
  paris: 'Paris Eiffel Tower',
  rome: 'Rome Colosseum Italy',
  prague: 'Prague Czech Republic old town',
  singapore: 'Singapore Marina Bay skyline',
  newyork: 'New York City Manhattan skyline',
  interlaken: 'Interlaken Switzerland Alps',
  london: 'London Big Ben England',
  neuschwanstein: 'Neuschwanstein Castle Germany',
  copenhagen: 'Copenhagen Denmark Nyhavn',
  beijing: 'Beijing China Forbidden City',
  gobidesert: 'Gobi Desert Mongolia',
  banff: 'Banff National Park Canada',
  sydney: 'Sydney Opera House Australia',
  cairo: 'Cairo Egypt pyramids Giza',
  dubai: 'Dubai United Arab Emirates skyline',
};

async function fetchWithRetry(url, opts, retries = 4) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, opts);
    if (res.status !== 429) return res;
    const wait = 2000 * (attempt + 1);
    await new Promise((r) => setTimeout(r, wait));
  }
  return fetch(url, opts);
}

async function searchImage(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=5&gsrnamespace=6&iiprop=url|mime&iiurlwidth=1280`;
  const res = await fetchWithRetry(url, { headers: { 'User-Agent': 'travel-tarot-site/1.0 (personal project image fetch)' } });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`non-JSON response (HTTP ${res.status}): ${text.slice(0, 80)}`);
  }
  const pages = data?.query?.pages;
  if (!pages) return null;
  for (const page of Object.values(pages)) {
    const info = page.imageinfo?.[0];
    if (info && (info.mime === 'image/jpeg' || info.mime === 'image/png')) {
      return info.thumburl || info.url;
    }
  }
  return null;
}

async function download(url, destPath) {
  const res = await fetchWithRetry(url, { headers: { 'User-Agent': 'travel-tarot-site/1.0 (personal project image fetch)' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
}

const results = [];
for (const [slug, query] of Object.entries(TARGETS)) {
  const destPath = path.join(OUT_DIR, `${slug}.jpg`);
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
    results.push([slug, 'SKIP', 'already exists']);
    continue;
  }
  try {
    const imgUrl = await searchImage(query);
    if (!imgUrl) {
      results.push([slug, 'NO_RESULT', '']);
      continue;
    }
    await download(imgUrl, destPath);
    results.push([slug, 'OK', imgUrl]);
  } catch (e) {
    results.push([slug, 'ERROR', String(e.message)]);
  }
  // be polite to the API
  await new Promise((r) => setTimeout(r, 1500));
}

for (const [slug, status, info] of results) {
  console.log(`${status.padEnd(9)} ${slug.padEnd(16)} ${info}`);
}
