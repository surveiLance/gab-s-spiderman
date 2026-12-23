const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  try {
    const p = await b.newPage({ viewport: { width: 1024, height: 768 } });
    p.setDefaultTimeout(12000);
    p.on("pageerror", (e) => console.error(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 200));
    });
    await p.goto("http://localhost:3000");
    await p.waitForSelector(".skip");
    for (let j = 0; j < 5; j++) {
      await p.waitForTimeout(1300);
      await p.screenshot({ path: "/tmp/intro" + j + ".jpg" });
    }
    await p.locator(".intro").waitFor({ state: "detached" });
    await p.reload();
    await p.waitForSelector("div:not([inert]) > header");
    assert.equal(await p.locator(".skip").count(), 0);
    await p.getByLabel("Replay intro").click();
    await p.getByText("Skip intro").click();
    console.log("intro pass");
    await p.mouse.move(1, 1);
    for (let j = 0; j < 5; j++) {
      const btn = p.locator(".panel").nth(j);
      await btn.focus();
      await p.keyboard.press("Enter");
      await p.locator(".story" + j).waitFor();
      const next = p.getByLabel("Next page");
      const prev = p.getByLabel("Previous page");
      assert(await prev.isDisabled());
      await next.click();
      await p.locator(".pager").filter({ hasText: "02 / 03" }).waitFor();
      await prev.click();
      await p.locator(".pager").filter({ hasText: "01 / 03" }).waitFor();
      await p.getByText("Turning point").click();
      await p.getByText("Legacy", { exact: true }).click();
      await p.locator(".pager").filter({ hasText: "03 / 03" }).waitFor();
      assert(await next.isDisabled());
      await p.keyboard.press("Escape");
      await p.locator(".home").waitFor();
    }
    assert.equal(await p.getByLabel("Open collection").innerText(), "1/5");
    await p.getByLabel("THWIP home").click();
    await p.reload();
    await p.getByLabel("Open collection").click();
    await p
      .getByText(/Excelsior/)
      .first()
      .waitFor();
    await p.keyboard.press("Escape");
    await p.getByText("Suit Vault", { exact: true }).first().click();
    for (let j = 0; j < 5; j++) {
      await p.locator(".vault>.tabs button").nth(j).click();
      await p.getByLabel("Next suit").click();
      await p.getByLabel("Previous suit").click();
    }
    await p.getByRole("button", { name: "Clash", exact: true }).click();
    await p.locator("select").last().selectOption("0");
    await p.getByRole("button", { name: "FIGHT" }).click();
    await p.locator(".toast").filter({ hasText: "Two of a kind" }).waitFor();
    const reduced = await b.newPage({
      reducedMotion: "reduce",
      viewport: { width: 768, height: 1024 },
    });
    await reduced.goto("http://localhost:3000");
    await reduced.waitForSelector(".skip");
    await reduced
      .locator(".intro")
      .waitFor({ state: "detached", timeout: 4500 });
    assert.equal(await reduced.evaluate(() => document.body.scrollWidth), 768);
    console.log("reduced motion pass");
    await p.goto("http://localhost:3000/#cover-2-5");
    await p.locator(".lab").waitFor();
    console.log("stories, vault, compare, saved tracker pass");
  } finally {
    await b.close();
  }
})();
