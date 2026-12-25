import { useState, type CSSProperties } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Zap,
  Swords,
  Flag,
  Download,
} from "lucide-react";
import { fields, rogues, versions } from "./rogues";
import { heroes } from "./data";
import { villainArt } from "./villain-art";

const icons = [Crosshair, Zap, Swords, Flag];
const pad = (n: number) => String(n).padStart(2, "0");

// Choose the higher contrast of black or white using relative luminance.
function inkStyle(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179;
  return {
    "--villain": hex,
    "--lettering": light ? "#000" : "#fff",
    "--shadow": light ? "#fff9" : "#0009",
  } as CSSProperties;
}

export function Files({ hero }: { hero: number }) {
  const [index, select] = useState(0);
  const list = rogues[hero];
  const [name, identity, ink, ...copy] = list[index];
  const art = villainArt[`${hero}:${name}`];
  return (
    <div className="casebook" style={inkStyle(ink.hex)}>
      <div className="index-rail" role="group" aria-label="Villains">
        {list.map(([alias, , swatch], j) => (
          <button
            key={alias}
            style={inkStyle(swatch.hex)}
            title={swatch.name + " • " + swatch.hex}
            aria-pressed={index === j}
            onClick={() => select(j)}
          >
            <span>{pad(j + 1)}</span>
            {alias}
          </button>
        ))}
      </div>
      <div className="case-page">
        <div className="case-nav">
          <button
            aria-label="Previous villain"
            onClick={() => select((index + list.length - 1) % list.length)}
          >
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            File {pad(index + 1)} / {pad(list.length)} • {name}
          </span>
          <button
            aria-label="Next villain"
            onClick={() => select((index + 1) % list.length)}
          >
            <ChevronRight />
          </button>
        </div>
        <div key={index} className="case-sheet">
          <h3>
            {name} <span>({identity})</span>
          </h3>
          {art && (
            <div className="case-art">
              {art.map((image) => (
                <figure
                  key={image.src}
                  className={image.frame ? "comic-frame" : image.dark ? "cutout dark" : "cutout"}
                >
                  <img src={image.src} alt={image.alt} />
                  {image.frame && <figcaption>{image.frame}</figcaption>}
                </figure>
              ))}
            </div>
          )}
          <ul>
            {fields.map((field, k) => {
              const Icon = icons[k];
              return (
                <li key={field}>
                  <strong>
                    <Icon size={19} aria-hidden />
                    {field}:
                  </strong>
                  {copy[k]}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Gallery() {
  const [hero, select] = useState(0);
  return (
    <section className="gallery">
      <h1>
        Rogues’ <em>Gallery</em>
      </h1>
      <div className="tabs" role="group" aria-label="Spider-Man versions">
        {heroes.map((h, j) => (
          <button
            key={h.name}
            aria-pressed={hero === j}
            onClick={() => select(j)}
          >
            {j === 4 ? "Miles Morales" : h.name}
          </button>
        ))}
      </div>
      <div className="case-version">
        <h2>{versions[hero]}</h2>
        <a download href="/rogues.md">
          <Download size={16} /> All {rogues.flat().length} files
        </a>
      </div>
      <Files hero={hero} key={hero} />
    </section>
  );
}
