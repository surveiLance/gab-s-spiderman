import Image from "next/image";
import { useState, useEffect } from "react";
import { heroes } from "./data";
import { RotateCcw, Trophy } from "lucide-react";

// Editorial preferences, strongest case first. No numeric power estimates.
const rounds: [string, number[], string[]][] = [
  [
    "Endurance",
    [0, 3, 2, 1, 4],
    [
      "Stops a runaway train with his body and webs.",
      "Pushes through a leg wound to reach Oscorp tower.",
      "Lifts the rubble of a collapsed building alone.",
      "Fights through the Sinister Six breakout and its aftermath.",
      "Gets back up after Kingpin’s crushing blow.",
    ],
  ],
  [
    "Aerial agility",
    [1, 4, 3, 0, 2],
    [
      "Swings between a falling tram and MJ at the Queensboro Bridge.",
      "Changes direction midair to save multiple people in Times Square.",
      "Weaves through the crumbling mirror dimension over New York.",
      "Chains web launches, dives and wing glides across Manhattan.",
      "Escapes a city full of pursuing Spider-People.",
    ],
  ],
  [
    "Equipment",
    [2, 3, 1, 4, 0],
    [
      "Organic webbing eliminates the need for a launcher.",
      "Modifies his shooters to survive electrical attacks.",
      "Iron Spider armor combines nanotech and extra mechanical limbs.",
      "Combines mechanical arms with deployable gadgets.",
      "Uses mechanical web-shooters and improvises with a collider access key.",
    ],
  ],
  [
    "Stealth",
    [4, 2, 3, 1, 0],
    [
      "Clings to a ceiling to hide from Norman Osborn.",
      "Uses wall crawling to slip through Oscorp.",
      "Has access to a dedicated stealth suit and reconnaissance drone.",
      "Builds overhead web lines for silent takedowns.",
      "Camouflage lets him disappear in plain sight.",
    ],
  ],
  [
    "Field experience",
    [3, 0, 1, 2, 4],
    [
      "Mentors two younger Peters after years of fighting alone.",
      "Returns to action after losing Gwen and helps two other Peters.",
      "Faces threats ranging from neighborhood crime to Thanos.",
      "Already has eight years of patrols behind him when his first game opens.",
      "Protects Brooklyn alone before taking on the Spider Society.",
    ],
  ],
  [
    "Scientific improvisation",
    [1, 3, 2, 0, 4],
    [
      "Recognizes the danger in Otto’s fusion experiment.",
      "Works out how to protect his web-shooters with Gwen.",
      "Uses geometry to trap Strange in the Mirror Dimension.",
      "Builds a countermeasure to Otto’s mechanical arms.",
      "Uses his understanding of the collider to confront Kingpin.",
    ],
  ],
  [
    "Close combat",
    [4, 0, 3, 2, 1],
    [
      "Survives a brutal close-range fight with the Green Goblin.",
      "Uses fast web restraints to control the Lizard.",
      "Turns the environment against stronger opponents like the Vulture.",
      "Chains precise dodges, launchers and finishers.",
      "A venom strike turns a single touch into a decisive opening.",
    ],
  ],
];
export function Verdict({ pair, names }: { pair: number[]; names: string[] }) {
  const [count, setCount] = useState(0);
  const same = pair[0] === pair[1];
  const decisions = rounds.map(([, order]) =>
    order.indexOf(pair[0]) < order.indexOf(pair[1]) ? 0 : 1,
  );
  const total = rounds.length;
  // Beat zero is the face-off. Hold the seventh point before the trophy.
  const done = count > total;
  const facing = count === 0;
  const revealed = Math.min(count, total);
  useEffect(() => {
    if (done) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(
      () => setCount(reduced || same ? total + 1 : count + 1),
      reduced ? 0 : facing ? 1200 : 720,
    );
    return () => clearTimeout(timer);
  }, [same, count, total, done, facing]);
  if (same && done)
    return (
      <div className="verdict mirror" role="status">
        <h2>Mirror match • Draw</h2>
        <Image
          src="/pointing.png"
          width={7201}
          height={5401}
          sizes="(max-width: 680px) 80vw, 520px"
          alt="Two identical Spider-Men pointing at each other"
        />
      </div>
    );
  const left = decisions.slice(0, revealed).filter((d) => d === 0).length;
  const scores = [left, revealed - left];
  const winner = left > revealed - left ? 0 : 1;
  return (
    <div className={facing ? "verdict faceoff" : "verdict"}>
      <div className="tally">
        {scores.map((s, j) => (
          <div key={j} style={{ color: heroes[pair[j]].color }}>
            <strong key={s}>{s}</strong>
            <b>{names[j]}</b>
          </div>
        ))}
        <div className="award" aria-live="polite" aria-atomic="true">
          {done ? (
            <>
              <b>
                <Trophy size={18} /> Winner
              </b>
              <h2 key="winner">{names[winner]}</h2>
            </>
          ) : facing ? (
            <h2>Face off!</h2>
          ) : (
            <>
              <b>
                Round {count} / {total}
              </b>
              <h2 key={count}>{rounds[count - 1][0]}</h2>
              <span
                key={"point-" + count}
                className="point-credit"
                style={{ color: heroes[pair[decisions[count - 1]]].color }}
              >
                +1 {names[decisions[count - 1]]}
              </span>
            </>
          )}
        </div>
      </div>
      <div className="points" aria-hidden>
        {decisions.map((d, k) => (
          <i
            key={k}
            style={{
              background: k < count ? heroes[pair[d]].color : undefined,
            }}
          />
        ))}
      </div>
      <div className="rules">
        <small>Fan verdict • One point per category. First to four wins.</small>
        <button onClick={() => setCount(done ? 0 : total + 1)}>
          {done ? (
            <>
              <RotateCcw size={14} />
              Rematch
            </>
          ) : (
            "Show result"
          )}
        </button>
      </div>
      {!same && (
        <details>
          <summary>How the points were awarded</summary>
          <small>
            These picks reflect our favorite feats across the films and games.
            Each category favors a different skill. The rankings are subjective.
          </small>
          {rounds.map(([title, , why], n) => (
            <div className="round" key={title}>
              <b>{title}</b>
              {n < count ? (
                <>
                  <strong style={{ color: heroes[pair[decisions[n]]].color }}>
                    +1 {names[decisions[n]]}
                  </strong>
                  <span>{why[pair[decisions[n]]]}</span>
                </>
              ) : (
                <span>Pending</span>
              )}
            </div>
          ))}
        </details>
      )}
    </div>
  );
}
