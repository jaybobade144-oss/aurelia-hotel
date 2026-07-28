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

    await page.waitForSelector('text=Login', { timeout: 5000 });
    console.log('Found header Login button. Clicking...');
    // Click the visible header login button
    const buttons = await page.locator('text=Login').elementHandles();
    // Click the first visible one that is not inside the hero
    await buttons[0].click();

    await page.waitForTimeout(500);
    console.log('URL after click:', page.url());
  } catch (err) {
    console.error('Error:', err);
    process.exitCode = 2;
  } finally {
    await browser.close();
  }
})();
