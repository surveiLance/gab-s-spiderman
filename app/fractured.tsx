import type { CSSProperties } from "react";
import { City } from "./art";

// Spider-Man: Shattered Dimensions (2010). The reader picks in any order.
const spiders = [
  {
    name: "Amazing Spider-Man",
    voice: "Neil Patrick Harris",
    image: "shattered-amazing",
    color: "#ff4358",
    about:
      "The classic red-and-blue hero, drawn like a living comic book. Quick, chatty and at home on the rooftops, he is the one who gets pulled into hunting down the broken pieces of a powerful tablet.",
  },
  {
    name: "Ultimate Spider-Man",
    voice: "Josh Keaton",
    image: "shattered-ultimate",
    color: "#9371ce",
    about:
      "A younger Peter Parker in the black symbiote suit. His tendrils hit wide and hard, and the more he fights, the more of the suit’s rage he can let loose.",
  },
  {
    name: "Spider-Man 2099",
    voice: "Dan Gilvezan",
    image: "shattered-2099",
    color: "#348bff",
    about:
      "Miguel O’Hara guards a neon city of the future. He has talons, a sharper sense of timing, and long free-fall dives between the towers.",
  },
  {
    name: "Spider-Man Noir",
    voice: "Christopher Daniel Barnes",
    image: "shattered-noir",
    color: "#d9d2c3",
    about:
      "A 1930s vigilante in a black coat and goggles. He keeps to the shadows, stalking armed gangs and taking them down quietly.",
  },
];

export function Fractured({
  pick,
  go,
}: {
  pick?: number;
  go: (v: string) => void;
}) {
  const s = pick === undefined ? undefined : spiders[pick];
  return (
    <section className="fractured">
      <h1>The Fractured</h1>
      <p>Four dimensions. Start wherever you like.</p>
      <div className="shards-grid">
        {spiders.map((v, j) => (
          <button
            key={v.name}
            aria-pressed={pick === j}
            style={{ "--accent": v.color } as CSSProperties}
            onClick={() => go("fractured-" + j)}
          >
            <City i={3} sky={v.color} />
            <img className="figure" src={`/spiders/${v.image}.png`} alt="" />
            <strong>{v.name}</strong>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {s && (
          <div
            key={s.name}
            className="dossier"
            style={{ "--accent": s.color } as CSSProperties}
          >
            <div className="stage">
              <City i={3} sky={s.color} />
              <img
                className="figure"
                src={`/spiders/${s.image}.png`}
                alt={s.name}
              />
            </div>
            <div>
              <h2>{s.name}</h2>
              <b>Voiced by {s.voice}</b>
              <p>{s.about}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
