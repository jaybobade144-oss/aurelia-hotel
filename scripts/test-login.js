import { chromium } from 'playwright';

(async () => {
  const url = process.env.URL || "http://localhost:5175/login";
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  page.on("console", (msg) => {
    console.log(`[browser console] ${msg.type()}: ${msg.text()}`);
  });

  page.on("pageerror", (err) => {
    console.log(`[page error] ${err.toString()}`);
  });

  try {
    console.log("Navigating to", url);
    const resp = await page.goto(url, { waitUntil: "networkidle" });
    console.log("HTTP status:", resp && resp.status());

    // Wait for the login buttons to appear
    await page.waitForSelector("text=Login as Admin", { timeout: 5000 });
    console.log("Login buttons present");

    // Click the admin button
    await page.click("text=Login as Admin");
    console.log("Clicked Admin login button");

    // Wait a moment for any navigation / toast
    await page.waitForTimeout(1000);

    const currentURL = page.url();
    console.log("URL after click:", currentURL);

    // Read localStorage
    const auth = await page.evaluate(() => localStorage.getItem("hms_auth"));
    console.log("localStorage.hms_auth =", auth);

    // Check for toast element (sonner uses .sonner-toast maybe) - try to detect any toasts
    const toastExists = await page.locator("text=Welcome!").count();
    console.log("Found welcome toast count:", toastExists);
  } catch (err) {
    console.error("Test failed:", err);
    process.exitCode = 2;
  } finally {
    await browser.close();
  }
})();
