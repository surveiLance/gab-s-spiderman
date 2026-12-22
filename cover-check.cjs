const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
(async () => {
  const b = await chromium.launch({
    executablePath:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  try {
    for (const width of [1440, 390]) {
      const p = await b.newPage({
        viewport: { width, height: width === 390 ? 844 : 960 },
        hasTouch: width === 390,
      });
      p.setDefaultTimeout(8000);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 180));
      });
      await p.goto("http://localhost:3000/#vault-2");
      await p.getByLabel("Iron Spider", { exact: true }).click();
      await p.getByText(/Download transparent/).waitFor();
      const download = async (locator) => {
        const [file] = await Promise.all([
          p.waitForEvent("download"),
          locator.click(),
        ]);
        return sharp(await file.path()).metadata();
      };
      assert((await download(p.getByText(/Download transparent/))).hasAlpha);
      await p.getByText("Make a cover").click();
      await p.getByText(/Drag the character/).waitFor();
      assert.equal(await p.locator(".editor select").last().inputValue(), "2");
      await p.waitForTimeout(730);
      await p.screenshot({ path: "/tmp/lab" + width + ".jpg", fullPage: true });
      await p.getByLabel("Cover line").fill("The city never sleeps");
      await p.getByText("Pop art", { exact: true }).click();
      await p.getByLabel("Violet").click();
      await p.locator("canvas").focus();
      await p.keyboard.press("ArrowRight");
      const pic = await download(
        p.getByText("Download cover", { exact: false }),
      );
      assert.deepEqual(
        [pic.width, pic.height, pic.format],
        [1200, 1800, "png"],
      );
      await p.getByText("Remix", { exact: true }).click();
      await p.getByLabel("Cover line").fill("Saved edition");
      await p.getByRole("button", { name: "Compare", exact: true }).click();
      await p.locator(".duo").waitFor();
      await p.getByText("Cover Lab", { exact: true }).first().click();
      await p.getByText(/Drag the character/).waitFor();
      await p.waitForTimeout(750);
      assert.equal(
        await p.getByLabel("Cover line").inputValue(),
        "Saved edition",
      );
      await p.screenshot({
        path: "/tmp/mileslab" + width + ".jpg",
        fullPage: true,
      });
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      assert.deepEqual(errors, []);
      console.log(width, "passed");
    }
  } finally {
    await b.close();
  }
})();
