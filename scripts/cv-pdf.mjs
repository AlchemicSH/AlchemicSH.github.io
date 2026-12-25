// /cv/ 페이지를 A4 PDF로 저장해요 → public/files/Se-Han_Lee_CV.pdf
// 사용법: npm run build && npm run cv:pdf   (Playwright 필요: npm i -D playwright && npx playwright install chromium)
// CV 데이터(src/data/cv.ts, publications.json)를 고치면 이걸 다시 돌려서 PDF를 갱신하세요.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const DIST = 'dist';
const OUT = 'public/files/Se-Han_Lee_CV.pdf';
const FONT_DIR = process.env.PRETENDARD_DIR; // (선택) 인터넷이 막힌 환경: pretendard npm 패키지의 dist/web/static 경로
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };

const server = createServer(async (req, res) => {
  let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  if (p.includes('..')) return res.writeHead(400).end();
  if (!extname(p)) p = join(p, 'index.html');
  try { res.writeHead(200, { 'content-type': TYPES[extname(p)] ?? 'application/octet-stream' }).end(await readFile(join(DIST, p))); }
  catch { res.writeHead(404).end(); }
}).listen(0);
const port = server.address().port;

const browser = await chromium.launch();
const page = await browser.newPage();
if (FONT_DIR) {
  // jsdelivr의 pretendard/dist/web/static/... 요청을 로컬 파일로 대신 응답
  await page.route('**/pretendard@*/dist/web/static/**', async (r) => {
    const rel = new URL(r.request().url()).pathname.split('/dist/web/static/')[1];
    const file = rel === 'pretendard.min.css' ? 'pretendard.css' : rel;
    try { r.fulfill({ contentType: TYPES[extname(file)] ?? 'font/woff', body: await readFile(join(FONT_DIR, file)) }); }
    catch { r.abort(); }
  });
}
await page.goto(`http://localhost:${port}/cv/`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await mkdir('public/files', { recursive: true });
await page.pdf({ path: OUT, preferCSSPageSize: true, printBackground: true });
console.log(`saved ${OUT}`);
await browser.close();
server.close();
