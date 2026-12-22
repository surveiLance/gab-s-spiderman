const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  try {
    for (const mobile of [false, true]) {
      let p = await b.newPage({
        viewport: mobile
          ? { width: 390, height: 844 }
          : { width: 1440, height: 900 },
        hasTouch: mobile,
      });
      p.on("pageerror", (e) => console.log(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") console.log(m.text().slice(0, 150));
      });
      await p.goto("http://localhost:3000");
      await p.locator(".skip")[mobile ? "tap" : "click"]();
      await p.evaluate(() => document.fonts.ready);
      async function shot(n) {
        await p.waitForTimeout(550);
        console.log(n, await p.evaluate(() => document.body.scrollWidth));
        await p.screenshot({ path: "/tmp/" + n + mobile + ".jpg" });
      }
      await shot("home");
      const panel = p.locator(".panel").nth(2);
      if (mobile) await panel.tap();
      else await panel.hover();
      await shot("hover");
      console.log("selected", await p.locator(".selected").innerText());
      if (mobile) await panel.tap();
      else await panel.click();
      await shot("story");
      await p.getByText("Suit Vault", { exact: true }).first().click();
      await shot("vault");
      await p.getByText("Compare", { exact: true }).first().click();
      await shot("compare");
    }
  } finally {
    await b.close();
  }
})();
