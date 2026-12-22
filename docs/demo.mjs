// The recording at the top of the README. Regenerate it from the repo root with:
//
//   npm run build && node docs/demo.mjs
//
// It serves dist/ with vite preview, walks through the site in Chromium and turns the
// video into docs/demo.gif. Needs ffmpeg, and Playwright's Chromium once:
// npx playwright install chromium
import { execFileSync, spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';

const port = 4180;
const url = `http://127.0.0.1:${port}/`;
const size = { width: 1280, height: 800 };

const server = spawn('node_modules/.bin/vite', ['preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
  stdio: 'ignore'
});
const tmp = await mkdtemp(join(tmpdir(), 'mini-coxinhas-demo-'));
const video = join(tmp, 'demo.webm');
const browser = await chromium.launch();

try {
  await waitForServer(url);
  const page = await browser.newPage({ viewport: size });
  await page.goto(url, { waitUntil: 'networkidle' });
  await loadImages(page);

  await page.screencast.start({ path: video, size });
  await page.screencast.showActions({ duration: 300, style: { title: 'display: none' } });
  await page.waitForTimeout(2000);

  // the menu: flip a few cards, then page through the coxinhas
  await page.getByRole('navigation').getByRole('link', { name: 'Produtos' }).click();
  await page.waitForTimeout(1200);
  const coxinhas = page.getByRole('list', { name: 'Coxinhas' }).getByRole('button');
  for (const i of [0, 1, 2]) {
    await coxinhas.nth(i).hover();
    await page.waitForTimeout(1000);
  }
  await page.getByRole('button', { name: 'Avançar Coxinhas' }).click();
  await page.waitForTimeout(1000);
  await coxinhas.nth(4).hover();
  await page.waitForTimeout(1000);

  // the pastéis and the rest of the menu
  await smoothScroll(page, '[aria-label="Pastéis"]', 1200);
  await page.getByRole('list', { name: 'Pastéis' }).getByRole('button').nth(2).hover();
  await page.waitForTimeout(1000);
  await smoothScroll(page, '[aria-label="Outros"]', 1000);
  await page.waitForTimeout(500);

  // contact and footer
  await page.getByRole('navigation').getByRole('link', { name: 'Contato' }).click();
  await page.waitForTimeout(2500);
  await smoothScroll(page, 'footer', 1200);
  await page.waitForTimeout(1200);

  await page.screencast.stop();
  toGif(video, 'docs/demo.gif');
} finally {
  await browser.close();
  server.kill();
  await rm(tmp, { recursive: true, force: true });
}

async function waitForServer(target) {
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(target)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`${target} didn't come up. Did you run npm run build?`);
}

// Cards load lazily, some of them off to the side of their row: load them all up front so
// none pop in during the recording.
async function loadImages(page) {
  await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = 'eager')));
  await page.waitForFunction(() => [...document.images].every((img) => img.complete));
}

// Eased scroll that lines the element up under the fixed header, or as far as the page goes.
async function smoothScroll(page, selector, ms) {
  await page.locator(selector).evaluate(
    (el, ms) =>
      new Promise((done) => {
        const from = window.scrollY;
        const bottom = document.documentElement.scrollHeight - window.innerHeight;
        const to = Math.min(el.getBoundingClientRect().top + from - 140, bottom);
        const start = performance.now();
        const step = (now) => {
          const t = Math.min((now - start) / ms, 1);
          const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
          window.scrollTo({ top: from + (to - from) * eased, behavior: 'instant' });
          if (t < 1) requestAnimationFrame(step);
          else done();
        };
        requestAnimationFrame(step);
      }),
    ms
  );
}

// 900px wide like the README shows it. mpdecimate drops the frames where nothing moves,
// which keeps the photos from blowing up the file, and -final_delay gives back the pause
// at the end that it would otherwise cut.
function toGif(input, output) {
  const filter =
    'fps=12,scale=900:-1:flags=lanczos,mpdecimate,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle';
  const args = ['-y', '-loglevel', 'error', '-i', input, '-vf', filter, '-final_delay', '200'];
  execFileSync('ffmpeg', [...args, output], { stdio: 'inherit' });
}
