const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    p.setDefaultTimeout(8500);
    p.on("pageerror", (e) => console.log(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 140));
    });
    await p.goto("http://localhost:3000");
    await p.waitForSelector(".skip");
    for (let j = 0; j < 6; j++) {
      await p.waitForTimeout(j ? 1150 : 1290);
      await p.screenshot({ path: "/tmp/r" + j + ".jpg" });
    }
    await p.locator(".intro").waitFor({ state: "detached" });
    await p.getByRole("button", { name: "Clash", exact: true }).click();
    const fight = p.getByRole("button", { name: "FIGHT" });
    await fight.waitFor();
    await p.waitForTimeout(800);
    assert.equal(await p.locator(".verdict").count(), 0);
    await fight.click();
    await p.waitForSelector(".faceoff");
    for (let n = 1; n <= 7; n++) {
      await p.getByText("Round " + n + " / 7", { exact: true }).waitFor();
      const values = await p.locator(".tally strong").allTextContents();
      assert.equal(Number(values[0]) + Number(values[1]), n);
      assert.equal(await p.locator(".award svg").count(), 0);
    }
    await p.waitForSelector(".award svg");
    await p.screenshot({ path: "/tmp/result.jpg" });
    await p.getByText("Rematch").click();
    await p.getByText("Show result").click();
    await p.setViewportSize({ width: 390, height: 844 });
    await p.screenshot({ path: "/tmp/results.jpg" });
    await p.emulateMedia({ reducedMotion: "reduce" });
    const results = {};
    for (let a = 0; a < 5; a++)
      for (let c = 0; c < 5; c++) {
        await p.locator("select").first().selectOption(String(a));
        await p.locator("select").last().selectOption(String(c));
        assert.equal(await p.locator(".verdict").count(), 0);
        await fight.click();
        if (a === c) {
          await p.getByText(/Mirror match/).waitFor();
          await p.locator(".mirror img").evaluate((img) => img.decode());
          assert.equal(await p.locator(".tally").count(), 0);
          continue;
        }
        await p.waitForSelector(".award svg");
        const scores = (await p.locator(".tally strong").allTextContents()).map(
          Number,
        );
        assert.equal(scores[0] + scores[1], 7);
        assert.equal(
          await p.locator(".award h2").textContent(),
          await p
            .locator(".tally>div>b")
            .nth(scores[0] > 3 ? 0 : 1)
            .textContent(),
        );
        results[a + "," + c] = scores;
        if (c < a)
          assert.deepEqual(scores, [...results[c + "," + a]].reverse());
      }
    console.log("All matchups passed");
  } finally {
    await b.close();
  }
})();
