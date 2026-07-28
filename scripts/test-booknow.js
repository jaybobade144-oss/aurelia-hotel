import { chromium } from 'playwright';

(async () => {
  const url = process.env.URL || 'http://localhost:5175/';
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  page.on('console', msg => console.log('[browser console]', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('[page error]', err.toString()));

  try {
    console.log('Navigating to', url);
    await page.goto(url, { waitUntil: 'networkidle' });

    await page.waitForSelector('text=Book now', { timeout: 5000 });
    console.log('Found Book now button. Clicking...');
    await page.click('text=Book now');

    await page.waitForTimeout(500);
    console.log('URL after click:', page.url());

    const hash = await page.evaluate(() => location.hash);
    console.log('location.hash =', hash);
  } catch (err) {
    console.error('Error:', err);
    process.exitCode = 2;
  } finally {
    await browser.close();
  }
})();
