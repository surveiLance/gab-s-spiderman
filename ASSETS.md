# Artwork manifest

The five user-supplied posters are stored unchanged as public/characters/{universe}/portrait.png (portrait.jpeg for Andrew) in debut order. app/frames.ts defines their individual silhouette paths and mask centers in source pixels. app/printed.tsx renders the clipped Next.js optimized images with separate ink, color registration, hatching and halftone layers. Update the matching path and measurements when replacing a poster. The second vault slot for each universe uses its supplied portrait unless a dedicated suit file exists. The vault uses nineteen standalone transparent PNGs in public/cutouts. Run `node scripts/export-suits.mjs` with Node 24 to render them again using the silhouette paths in app/suit-frames.ts and app/frames.ts. The original files remain unchanged. Fonts are bundled from Fontsource.

| Folder under public | File | Target size | Use |
| --- | --- | --- | --- |
| characters/{universe} | portrait.png or portrait.jpeg | Original poster dimensions | Intro, splash, featured suit, story and comparison. |
| backgrounds | {universe}.webp | 2400 × 1600, opaque | Replace the procedural skyline beneath portraits. |
| animations | 01 through 05, supplied sequence layers | 1920 × 1080, alpha | The opening uses the supplied cutouts on swinging, split-panel and falling paths. Additional animation files are optional. |
| suits/{universe} | 01.webp onward | 1200 × 2100, alpha | Replace shared portrait variations in the vault. Match the order below. |
| villains/{universe} | 01.webp onward | 800 × 800, alpha | Replace abstract glyphs beside the selected enemy description. Match the order below. |

| Universe key | Suit studies | Villains |
| --- | --- | --- |
| raimi | The Human Spider, The Raimi Classic, The Black Suit | Green Goblin, Doctor Octopus, Sandman, Venom |
| amazing | Vigilante, First suit, Wide lenses | Lizard, Electro, Green Goblin |
| mcu | Homemade, Stark, Iron Spider, Upgraded Suit, The Night Monkey, A Brand New Day | Vulture, Mysterio, Green Goblin |
| insomniac | Classic, Advanced, Symbiote, Advanced 2.0 | Doctor Octopus, Mister Negative, Kraven, Venom |
| miles | Store costume, Leap of faith, Brooklyn | Kingpin, Spot, Prowler |

Preserve the portrait and city CSS classes and view boxes in app/art.tsx when integrating new assets. Keep all artwork local and document usage rights before public release. The vault is a flat illustration viewer with background depth. The gallery symbols are temporary and do not depict the actual villains.

## Importing authorized stills

The layout discovers local portraits and suit files at build time. Use the names in the table above with lowercase .webp, .png, .jpg, .jpeg or .avif extensions, in that priority order. Restart development and refresh after adding files, or rebuild for production. A character portrait supplies the intro still, home, story and comparison views. Dedicated suit files take priority over featured portraits and vector studies. Missing or unreadable images fall back to the vector studies. Frame the eyes at roughly one third from the top. Transparent cutouts let the city show through. The SVG layer adds ink dots and grain without altering the original file.
