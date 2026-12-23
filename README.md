# THWIP

An unofficial Spider-Man fan anthology with spoilers through Across the Spider-Verse and Marvel’s Spider-Man 2. The appearance lists are curated, not exhaustive.

Use Node 24 and run `npm ci`, then `npm run dev`. Open http://localhost:3000. For a production preview stop the development server, run `npm run build`, then `npm start`.

## Verification

Run `npm run lint` and `npm run typecheck`. With the server listening on port 3000, run `node check.cjs` for screenshots in /tmp and `node flow.cjs` for interaction checks. Both use Playwright and the standard macOS Google Chrome path. Adjust executablePath on other platforms.

## Editing

- app/data.ts contains the story, appearances, suits and comparison fields in display order. Comic connections include visual parallels and are not claims of confirmed production influences.
- app/printed.tsx and app/frames.ts apply the cutouts and comic treatment to the five supplied posters. app/art.tsx draws the skylines and alternate suit studies. app/style.css controls layout, lighting and reduced motion.
- app/page.tsx contains the intro, hash navigation, interactive views and discovery logic. Session storage controls the opening. The btm-found and btm-seen keys in local storage track discoveries on this device.
- See [ASSETS.md](ASSETS.md) for placeholder status and replacement artwork. No external art requests or analytics are used.

## Head to head

Clash waits for FIGHT before revealing scores. It uses seven subjective editorial rankings in app/verdict.tsx. Each category awards one point to the higher-ranked selection. Four points secure the win and all seven categories count toward the final score. Matching a character against themselves produces a draw. The expandable breakdown lists the winning feat for each point. Run `node score.cjs` against the local dev server to check all 25 selections, score totals, and symmetry when swapping the two sides.

## Cover Lab

Open `/#cover` or select **Make a cover** in the Suit Vault. Choose a suit, edit the cover line, and pick an ink and print style. Drag the character or focus the preview and use the arrow keys. Recenter resets position and zoom. The last draft stays in session storage in this browser tab. The preview is rendered to a 1200 × 1800 canvas. Downloads happen locally.

Run `node cover-check.cjs` with the dev server on port 3000 for desktop and mobile checks of both downloads and draft recovery. The Cover Lab and Suit Vault share the transparent PNGs under public/cutouts.
