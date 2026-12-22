import "@fontsource/bangers/latin-400.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/space-grotesk/latin-500.css";
import "./style.css";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { PortraitFiles } from "./portraits";
import { heroes } from "./data";

function getPortraits() {
  const files: Record<string, string> = {};
  const keys = ["raimi", "amazing", "mcu", "insomniac", "miles"];
  function add(key: string, base: string) {
    for (const ext of ["webp", "png", "jpg", "jpeg", "avif"]) {
      const file = base + "." + ext;
      if (existsSync(join(process.cwd(), "public", file))) {
        files[key] = "/" + file;
        return;
      }
    }
  }
  keys.forEach((name, i) => {
    add(String(i), "characters/" + name + "/portrait");
    heroes[i].suits.forEach((_, n) =>
      add(
        i + "-" + n,
        "cutouts/" + name + "/" + String(n + 1).padStart(2, "0"),
      ),
    );
  });
  return files;
}
export const metadata = {
  title: "Beyond the Mask • Five universes. Five stories. One legacy.",
  description: "An unofficial interactive Spider-Man fan anthology.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PortraitFiles value={getPortraits()}>{children}</PortraitFiles>
      </body>
    </html>
  );
}
