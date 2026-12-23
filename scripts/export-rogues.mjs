import { writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { rogues, fields, versions } from "../app/rogues.ts";

assert.deepEqual(
  rogues.map((group) => group.length),
  [5, 4, 7, 8, 4],
);
const text = rogues
  .map((group, i) => {
    const profiles = group.map(([name, identity, ...copy]) => {
      assert.equal(copy.length, 4);
      const bullets = copy.map((entry, k) => {
        const count = entry
          .replace(/\bDr\./g, "Dr")
          .match(/[.!?](?=\s|$)/g)?.length;
        assert.ok(
          count === 2 || count === 3,
          name + " / " + fields[k] + " has " + count + " sentences",
        );
        return "* **" + fields[k] + ":** " + entry;
      });
      return "### " + name + " (" + identity + ")\n" + bullets.join("\n");
    });
    return "## " + versions[i] + "\n\n" + profiles.join("\n\n");
  })
  .join("\n\n");
await writeFile("public/rogues.md", text + "\n");
console.log("Verified 28 profiles and 112 categories");
