import { chromium } from 'playwright';

(async () => {
  const base = process.env.URL || 'http://localhost:5175';
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  page.on('console', msg => console.log('[browser console]', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('[page error]', err.toString()));

  try {
    console.log('Navigating to login to authenticate');
    await page.goto(base + '/login', { waitUntil: 'networkidle' });
    await page.waitForSelector('text=Login as Guest', { timeout: 5000 });
    await page.click('text=Login as Guest');
    await page.waitForTimeout(500);

    console.log('Navigating to dashboard');
    await page.goto(base + '/customer/dashboard', { waitUntil: 'networkidle' });

    // Wait for dashboard hero
    await page.waitForSelector('text=Browse Rooms', { timeout: 5000 });
    const browseText = await page.locator('text=Browse Rooms').first().innerText();
    const bookingsText = await page.locator('text=My Bookings').first().innerText();
    console.log('Browse button text:', browseText);
    console.log('My Bookings button text:', bookingsText);
  } catch (err) {
    console.error('Error:', err);
    process.exitCode = 2;
  } finally {
    await browser.close();
  }
})();
