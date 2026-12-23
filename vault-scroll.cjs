const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  try {
    for (const width of [390, 1440]) {
      const p = await b.newPage({
        viewport: { width, height: width === 390 ? 730 : 660 },
        hasTouch: width === 390,
      });
      await p.goto("http://localhost:3000/#vault-0");
      await p.locator(".suit0-0").waitFor({ timeout: 8000 });
      await p.evaluate(() => document.fonts.ready);
      const y = await p.evaluate(() => {
        window.scrollTo(
          0,
          Math.min(
            164,
            document.querySelector(".vault>.tabs").getBoundingClientRect().top -
              12,
          ),
        );
        return window.scrollY;
      });
      assert(y > 0);
      for (const j of [1, 2, 3, 4, 0]) {
        await p
          .locator(".vault>.tabs button")
          .nth(j)
          [width === 390 ? "tap" : "click"]();
        await p.locator(".suit" + j + "-0").waitFor();
        await p.waitForTimeout(200);
        assert.equal(await p.evaluate(() => scrollY), y);
      }
      console.log(width, "kept", y);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
