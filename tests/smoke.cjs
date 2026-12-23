const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.resolve("index.html")).href);

    await page.locator("#sampleBtn").click();
    await page.locator("#runBtn").click();

    const rows = Number(await page.locator("#sRows").textContent());
    const columns = Number(await page.locator("#sCols").textContent());
    const findings = Number(await page.locator("#sFind").textContent());
    const missing = Number(await page.locator("#sMiss").textContent());
    assert.ok(rows > 0, "sample data should produce data rows");
    assert.ok(columns >= 4, "sample should expose at least four columns");
    assert.ok(findings >= 3, "sample should surface multiple findings");
    assert.ok(missing > 0, "sample should detect missing cells");
    assert.equal(await page.locator("#downloadBtn").isEnabled(), true);

    await page.locator("#csvText").fill('"<img src=x onerror=alert(1)>",amount\nAlpha,12\nBeta,14');
    await page.locator("#runBtn").click();
    assert.equal(await page.locator("#profileBox img").count(), 0, "CSV headers must be escaped, not interpreted as HTML");
    assert.match(await page.locator("#profileBox").innerHTML(), /&lt;img/);

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.locator("#downloadBtn").click()
    ]);
    assert.equal(download.suggestedFilename(), "frame-perfect-finds-audit-report.txt");
    console.log("Frame Perfect Finds browser smoke tests passed.");
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
