"use client";
import { PortraitFiles } from "./portraits";
import { useContext } from "react";
import {
  useCallback,
  useState,
  useEffect,
  useRef,
  useLayoutEffect,
  type CSSProperties,
} from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ArrowLeft,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  X,
  MousePointer2,
  Layers,
  FastForward,
} from "lucide-react";
import { Portrait, Spider, City } from "./art";
import { heroes, categories } from "./data";
import { CoverLab } from "./cover";
import { Gallery, Files } from "./gallery";
import { newcomers as add, type Newcomer } from "./newcomers";
import { Fractured } from "./fractured";
import { Verdict } from "./verdict";

const css = (i: number) =>
  ({ "--accent": heroes[i].color, "--index": i }) as CSSProperties;
const label = (i: number) => (i === 4 ? "Miles Morales" : heroes[i].name);
const secrets = [
  "Pizza time! • 29 minutes left",
  "Excelsior! • For Stan Lee & Steve Ditko",
  "Two of a kind • The pointing meme",
  "We are Venom • Symbiote bonded",
  "Multiverse complete • All five explored",
];
// The title card: a web spins out and catches the site's name. No characters.
function Intro({ close }: { close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ onComplete: close });
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        t.to(".introTitle", { opacity: 1, duration: 0 }).to(
          {},
          { duration: 1.8 },
        );
        return;
      }
      const full = "polygon(0% 0%,100% 0%,100% 100%,0% 100%)";
      t.from(".sky", { opacity: 0, duration: 0.7 }, 0)
        .from(".sky .city", { yPercent: 30, duration: 1.4, stagger: 0.15 }, 0)
        .from(
          ".spin path",
          { strokeDashoffset: 1, duration: 0.8, stagger: 0.05 },
          0.3,
        )
        .set(".introTitle", { opacity: 1 }, 1.5)
        .from(
          ".word span",
          {
            scale: 3,
            opacity: 0,
            stagger: 0.14,
            duration: 0.35,
            ease: "back.out(1.4)",
          },
          1.5,
        )
        .from(".motto", { y: 30, opacity: 0, duration: 0.4 }, 2.2)
        .from(
          ".realms em",
          { scale: 0, opacity: 0, stagger: 0.22, duration: 0.3 },
          2.7,
        )
        .fromTo(
          ref.current,
          { clipPath: full },
          { clipPath: "polygon(0% 0%,100% 0%,100% 0%,0% 0%)", duration: 0.5 },
          4.6,
        );
    }, ref);
    return () => ctx.revert();
  }, [close]);
  const spokes = Array.from({ length: 12 }, (_, j) => (j * Math.PI) / 6);
  const at = (a: number, r: number) =>
    (Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r).toFixed(1);
  return (
    <div className="intro" ref={ref}>
      <div className="sky">
        <City i={0} />
        <City i={4} />
      </div>
      <svg
        className="spin"
        viewBox="-100 -100 200 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        {[
          ...spokes.map((a) => "M0 0L" + at(a, 145)),
          ...[18, 34, 54, 80, 112].map(
            (r) =>
              "M" +
              at(0, r) +
              spokes
                .map(
                  (a) =>
                    "Q" +
                    at(a + Math.PI / 12, r * 0.82) +
                    " " +
                    at(a + Math.PI / 6, r),
                )
                .join(""),
          ),
        ].map((d) => (
          <path key={d} d={d} pathLength="1" strokeDasharray="1" />
        ))}
      </svg>
      <div className="introTitle">
        <div className="word">
          <span>TH</span>
          <span>WIP</span>
        </div>
        <p className="motto">Every web leads somewhere.</p>
        <p className="realms">
          <em>Live Action</em>
          <em>Video Games</em>
          <em>Animation</em>
        </p>
      </div>
      <button className="skip" onClick={close}>
        Skip intro <FastForward size={16} />
      </button>
    </div>
  );
}
function Web() {
  return (
    <svg
      viewBox="0 0 300 160"
      className="web"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <path d="M0 0L290 48M0 0L230 103M0 0L178 157M0 0L80 160M0 0L21 160" />
      {[0.23, 0.5, 0.85, 1.3, 1.89].map((s) => (
        <path
          transform={"scale(" + s + ")"}
          key={s}
          d="M150 0Q131 11 141 23Q102 31 116 52Q82 53 91 80Q56 68 50 100Q32 89 14 111Q9 104 0 109"
        />
      ))}
    </svg>
  );
}
// Lobby categories, oldest first. A number is a hero with its own pages.
const groups = [
  ["Live Action", [add.hammond, add.takuya, 0, 1, 2, add.noir]],
  ["Video Games", [add.ultimateGame, add.webOfShadows, add.shattered, 3, add.insomniacMiles]],
  ["Animation", [add.classic, add.unlimited, add.newSeries, add.spectacular, add.ultimateShow, add.marvels, 4, add.friendly]],
] as const;
function Panels({ go }: { go: (v: string) => void }) {
  const [active, set] = useState(-1);
  return (
    <div
      className="panels"
      onPointerLeave={() => set(-1)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(-1);
      }}
    >
      {groups.map(([name, ids]) => (
        <div
          key={name}
          className="group"
          >
          <h2>{name}</h2>
          <div className="row">
            {ids.map((i) => {
              if (typeof i !== "number") {
                const n: Newcomer = i;
                const Box = n.href ? "button" : "div";
                return (
                  <Box
                    key={n.name + n.year}
                    className={
                      "panel soon " +
                      (n.mono ? "mono " : "") +
                      (active < 0 ? "" : "dim")
                    }
                    style={{ "--accent": n.color } as CSSProperties}
                    onClick={n.href ? () => go(n.href!) : undefined}
                  >
                    <City i={3} sky={n.color} />
                    {n.bust ? (
                      <svg className="portrait printed bust" viewBox="0 0 400 700" aria-hidden>
                        <image href={n.image} x="-200" width="800" height="800" />
                      </svg>
                    ) : (
                      <img
                        className="figure"
                        src={n.image}
                        alt=""
                        loading="lazy"
                      />
                    )}
                    <span className="fx" />
                    <span className="number">{n.year}</span>
                    <span className="caption">
                      <strong>{n.name}</strong>
                      <span className="actor">{n.note}</span>
                      <small>
                        {n.href ? "Choose your Spider ↗" : "Coming soon"}
                      </small>
                    </span>
                  </Box>
                );
              }
              const h = heroes[i];
              return (
              <button
                key={i}
                style={css(i)}
                className={
                  `panel p${i} ` +
                  (active === i ? "selected" : active < 0 ? "" : "dim")
                }
                onPointerMove={(e) => {
                  if (e.pointerType === "mouse" && active !== i) set(i);
                }}
                onFocus={(e) => {
                  if (e.target.matches(":focus-visible")) set(i);
                }}
                onClick={(e) => {
                  if (e.detail && matchMedia("(hover:none)").matches && active !== i)
                    set(i);
                  else go("story-" + i);
                }}
              >
                <City i={i} />
                <Portrait i={i} />
                <span className="fx" />
                <span className="number">{h.year}</span>
                <span className="caption">
                  <strong>{h.title}</strong>
                  <span className="actor">{label(i)}</span>
                  <span className="extra">
                    <span>
                      {i >= 3 ? "Voiced by " + h.name + " • " : ""}
                      {h.year} / {h.world}
                    </span>
                    <span>{h.stats[9]}</span>
                    <small>{h.fact}</small>
                    <em>
                      Explore universe <ArrowUpRight size={18} />
                    </em>
                  </span>
                </span>
              </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
// Snapshot just the changing panel on in-page turns. A new turn interrupts
// the last one, so fast clicks never queue behind a timer.
let currentTurn: ViewTransition | undefined;
function turn(scope: "section" | "chapter", update: () => void) {
  if (
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    update();
    return;
  }
  const root = document.documentElement;
  currentTurn?.skipTransition();
  root.dataset.turn = scope;
  const transition = document.startViewTransition(() => flushSync(update));
  currentTurn = transition;
  // A superseded turn can be skipped before the browser has captured it.
  transition.ready.catch((error) => {
    if (error.name !== "AbortError") console.error(error);
  });
  transition.finished.finally(() => {
    if (currentTurn === transition) {
      delete root.dataset.turn;
      currentTurn = undefined;
    }
  });
}

const chapters = ["Origin", "Turning point", "Legacy"];
const issues = [
  ["The missing spider", "One wrong turn", "The last stop"],
  ["Behind locked doors", "On the bridge", "A second chance"],
  ["After school", "Under the rubble", "Forgotten"],
  ["Power vacuum", "The mentor", "One last dose"],
  ["Number 42", "Through the door", "My own story"],
];
const costumes = [
  [0, 0, 1],
  [0, 1, 2],
  [0, 0, 5],
  [0, 1, 1],
  [0, 1, 2],
];

function Story({
  i,
  go,
  discover,
}: {
  i: number;
  go: (v: string) => void;
  discover: (n: number) => void;
}) {
  const h = heroes[i],
    [chapter, set] = useState(0);
  const ref = useRef<HTMLElement>(null);
  function readPage(n: number) {
    if (n !== chapter) turn("chapter", () => set(n));
  }
  const variant = costumes[i][chapter];
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("article").forEach((el) =>
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 94%" },
          y: 46,
          opacity: 0,
          duration: 0.55,
        }),
      );
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} style={css(i)} className={"story story" + i}>
      <div className="feature">
        <div className="scene">
          <City i={i} />
          <Portrait i={i} />
        </div>
        <div>
          <b>
            0{i + 1} / {h.world} • {h.year}
          </b>
          <h1>{h.title}</h1>
          <h2>{i === 4 ? "Miles Morales" : "Peter Parker"}</h2>
          <b>
            {i >= 3 ? "Voiced by" : "Played by"} {h.name}
          </b>
          <p>
            {h.stats[8]}. {h.stats[7]}.
          </p>
          <a
            className="action"
            href="#origin"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("origin")?.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
            }}
          >
            Read the story ↓
          </a>
        </div>
      </div>
      <article id="origin">
        <h2>Behind the mask</h2>
        <div className="tabs">
          {chapters.map((t, n) => (
            <button
              aria-pressed={chapter === n}
              key={t}
              onClick={() => readPage(n)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="comic" aria-live="polite" aria-atomic="true">
          <div className="narration">
            <b>
              Issue 0{i + 1} / {h.world}
            </b>
            <h3>{issues[i][chapter]}</h3>
            <p>{h.story[chapter]}</p>
          </div>
          <div className="illustration" aria-hidden="true">
            <City i={i} sky={suitSkies[h.suits[variant][0]]} />
            <Portrait i={i} variant={variant} />
          </div>
        </div>
        <div className="pager">
          <button
            aria-label="Previous page"
            disabled={!chapter}
            onClick={() => readPage(chapter - 1)}
          >
            <ChevronLeft />
          </button>
          Page 0{chapter + 1} / 03
          <button
            aria-label="Next page"
            disabled={chapter === 2}
            onClick={() => readPage(chapter + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </article>
      <article className="paper">
        <h2>Inner circle</h2>
        <p>{h.people}</p>
        <b>Appearances</b>
        <p>{h.credits}</p>
        {i === 1 && (
          <p>
            A third Amazing film was announced but never released. Proposed
            returns and storylines remain outside the two films’ continuity.
          </p>
        )}
      </article>
      <article>
        <h2>Rogues’ gallery</h2>
        <Files hero={i} />
      </article>
      <article className="paper">
        <h2>Margin notes</h2>
        <p>{h.fact}</p>
        <b>From the comics</b>
        <p>{h.suits.map((s) => s[3]).join(" • ")}</p>
        <button className="action" onClick={() => go("vault-" + i)}>
          Suit evolution <ArrowUpRight />
        </button>
        {!i && (
          <button className="delivery" onClick={() => discover(0)}>
            Joe’s • 29 min
          </button>
        )}
      </article>
      <button className="action" onClick={() => go("story-" + ((i + 1) % 5))}>
        Next universe <ChevronRight />
      </button>
    </section>
  );
}
// Unlisted suits retain their universe's original print color.
const suitSkies: Record<string, string> = {
  "The Human Spider": "#348bff",
  "The Black Suit": "#9371ce",
  Vigilante: "#ffda30",
  "Wide lenses": "#ff3544",
  Homemade: "#050509",
  "Iron Spider": "#ffda30",
  "Upgraded Suit": "#3beb72",
  "A Brand New Day": "#348bff",
  Classic: "#4da2ff",
  Symbiote: "#9197a6",
  "Advanced 2.0": "#ff4358",
  "Store costume": "#ffef9e",
  Brooklyn: "#17ecf6",
};
function Vault({
  i,
  go,
  discover,
}: {
  i: number;
  go: (v: string) => void;
  discover: (n: number) => void;
}) {
  const files = useContext(PortraitFiles);
  const [n, set] = useState(0),
    h = heroes[i],
    s = h.suits[n];
  const [monochrome, setMonochrome] = useState(false);
  function choose(j: number, direct = false) {
    const bonded = direct && j === 2 && (i === 0 || i === 3);
    set(j);
    setMonochrome(bonded);
    if (bonded) discover(3);
  }
  return (
    <section className="vault" style={css(i)}>
      <h1>Suit vault</h1>
      <div className="tabs">
        {heroes.map((a, j) => (
          <button
            key={j}
            aria-pressed={j === i}
            onClick={() => (j === i ? choose(0) : go("vault-" + j))}
          >
            {label(j)}
          </button>
        ))}
      </div>
      <div className="feature">
        <div
          className={`scene suit suit${i}-${n}${monochrome ? " monochrome" : ""}`}
        >
          <City i={i} sky={suitSkies[s[0]]} />
          <Portrait key={"suit-" + n} i={i} variant={n} />
        </div>
        <div>
          <b>
            {h.world} / 0{n + 1} of 0{h.suits.length}
          </b>
          <h2>{s[0]}</h2>
          <b>{s[1]}</b>
          <p>{s[2]}</p>
          <b>Comic connection</b>
          <p>{s[3]}</p>
          <div className="tabs">
            <button
              aria-label="Previous suit"
              onClick={() => choose((n + h.suits.length - 1) % h.suits.length)}
            >
              <ChevronLeft />
            </button>
            {h.suits.map((v, j) => (
              <button
                key={j}
                aria-label={v[0]}
                aria-pressed={j === n}
                onClick={() => choose(j, true)}
              >
                0{j + 1}
              </button>
            ))}
            <button
              aria-label="Next suit"
              onClick={() => choose((n + 1) % h.suits.length)}
            >
              <ChevronRight />
            </button>
          </div>
          <button
            className="action make-cover"
            onClick={() => go("cover-" + i + "-" + n)}
          >
            Make a cover <ArrowUpRight size={18} />
          </button>
          <small>
            {files[i + "-" + n] ? (
              <a
                className="get-png"
                href={files[i + "-" + n]}
                download={s[0] + ".png"}
              >
                Download transparent PNG ↓
              </a>
            ) : (
              "Concept art • suit studies"
            )}
          </small>
        </div>
      </div>
    </section>
  );
}
// Keep the five SVG portraits mounted so switching an opponent only
// changes visibility and never recreates their image or halftone mask.
function Fighter({ selected }: { selected: number }) {
  return (
    <div className="scene">
      <City i={selected} />
      {heroes.map((_, i) => (
        <div className="fighter" key={i} hidden={selected !== i}>
          <Portrait i={i} />
        </div>
      ))}
    </div>
  );
}

function Clash({ discover }: { discover: (n: number) => void }) {
  const [pair, set] = useState([0, 4]);
  const [started, start] = useState(false);
  return (
    <section className="compare">
      <h1>Clash</h1>
      <div className="duo">
        {pair.map((i, j) => (
          <div key={j} style={css(i)}>
            <select
              aria-label={"Character " + (j + 1)}
              value={i}
              onChange={(e) => {
                const v = Number(e.target.value);
                start(false);
                set(j ? [pair[0], v] : [v, pair[1]]);
              }}
            >
              {heroes.map((h, k) => (
                <option key={k} value={k}>
                  {label(k)}
                </option>
              ))}
            </select>
            <Fighter selected={i} />
          </div>
        ))}
        <strong>VS</strong>
      </div>
      {started ? (
        <Verdict pair={pair} names={pair.map(label)} />
      ) : (
        <button
          className="fight"
          onClick={() => {
            start(true);
            if (pair[0] === pair[1]) discover(2);
          }}
        >
          FIGHT
        </button>
      )}
      {categories.map((t, n) => (
        <div key={t} className="stat">
          <b>{t}</b>
          {pair.map((i, j) => (
            <p key={j}>{heroes[i].stats[n]}</p>
          ))}
        </div>
      ))}
    </section>
  );
}
function read(key: string): number[] {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}
function save(key: string, data: number[]) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {}
}
const tabs = [
  ["home", "Multiverse"],
  ["vault-0", "Suit Vault"],
  ["villains", "Villains"],
  ["clash", "Clash"],
  ["cover", "Cover Lab"],
] as const;
function route() {
  if (location.hash === "#compare") return "clash";
  const custom = location.hash.match(/^#cover-([0-4])-([0-5])$/);
  if (custom && heroes[+custom[1]].suits[+custom[2]])
    return location.hash.slice(1);
  return (
    location.hash
      .slice(1)
      .match(
        /^(story-[0-4]|vault-[0-4]|fractured(-[0-3])?|villains|clash|cover)$/,
      )?.[0] || "home"
  );
}
export default function Page() {
  const [view, setView] = useState("home"),
    [intro, show] = useState<boolean | null>(null),
    [found, update] = useState<number[]>([]),
    [toast, notify] = useState(-1);
  const finish = useCallback(() => show(false), []);
  const dialog = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  function discover(n: number) {
    const f = read("btm-found");
    if (!f.includes(n)) {
      f.push(n);
      save("btm-found", f);
      update(f);
    }
    notify(n);
  }
  useEffect(() => {
    let previous = "";
    function change() {
      const v = route();
      const switchingHeroes = ["vault-", "fractured"].some(
        (p) => previous.startsWith(p) && v.startsWith(p),
      );
      // Keep enough space below the viewport if the next biography is shorter.
      if (main.current) {
        main.current.style.minHeight = switchingHeroes
          ? Math.max(
              0,
              innerHeight -
                main.current.getBoundingClientRect().top -
                (main.current.nextElementSibling?.getBoundingClientRect()
                  .height ?? 0),
            ) + "px"
          : "";
      }
      const initial = !previous;
      previous = v;
      function renderPage() {
        setView(v);
        if (!switchingHeroes) window.scrollTo(0, 0);
      }
      if (initial || switchingHeroes) renderPage();
      else turn("section", renderPage);
      if (v.startsWith("story")) {
        const seen = [...new Set([...read("btm-seen"), Number(v.at(-1))])];
        save("btm-seen", seen);
        if (seen.length === 5 && !read("btm-found").includes(4)) discover(4);
      }
    }
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape" && !dialog.current?.open) {
        if (document.querySelector(".intro")) show(false);
        else location.hash = "home";
      }
    }
    const timer = setTimeout(() => {
      change();
      update(read("btm-found"));
      try {
        show(route() === "home" && !sessionStorage.getItem("btm-intro-v4"));
        if (route() === "home") sessionStorage.setItem("btm-intro-v4", "1");
      } catch {
        show(false);
      }
    }, 0);
    window.addEventListener("hashchange", change);
    window.addEventListener("keydown", esc);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", change);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    const t = setTimeout(() => notify(-1), 3500);
    return () => clearTimeout(t);
  }, [toast]);
  function go(v: string) {
    location.hash = v;
  }
  const [kind, key, costume] = view.split("-"),
    i = Number(key);
  return (
    <MotionConfig reducedMotion="user">
      <div
        onPointerMove={(e) => {
          // The lobby has no parallax; skip restyling the whole page there.
          if (view === "home") return;
          e.currentTarget.style.setProperty(
            "--x",
            (e.clientX / innerWidth - 0.5) * 18 + "px",
          );
          e.currentTarget.style.setProperty(
            "--y",
            (e.clientY / innerHeight - 0.5) * 14 + "px",
          );
        }}
      >
        <div inert={intro !== false}>
          <header>
            <button
              className="brand"
              aria-label="THWIP home"
              onClick={() => (view === "home" ? discover(1) : go("home"))}
            >
              <Spider />
              <span>THWIP</span>
            </button>
            <nav>
              {tabs.map(([path, t], j) => (
                <button
                  key={j}
                  aria-current={
                    kind === path.split("-")[0] ? "page" : undefined
                  }
                  onClick={() => go(path)}
                >
                  {t}
                </button>
              ))}
            </nav>
            <div className="tools">
              <button
                aria-label="Open collection"
                onClick={() => dialog.current?.showModal()}
              >
                <Layers size={18} />
                {found.length}/5
              </button>
              <button
                aria-label="Replay intro"
                onClick={() => {
                  scrollTo(0, 0);
                  show(true);
                }}
              >
                <RotateCcw size={16} />
                <span>Replay intro</span>
              </button>
            </div>
          </header>
          <main
            ref={main}
            key={kind === "vault" || kind === "fractured" ? kind : view}
          >
            {kind === "home" ? (
              <div className="home">
                <div className="mast">
                  <Web />
                  <Web />
                  <h1>
                    TH<em>WIP</em>
                  </h1>
                </div>
                <Panels go={go} />
                <div className="hint">
                  <MousePointer2 size={17} />
                  <span>Hover to preview</span>
                  <span>Tap to preview</span>
                  <i /> Select to explore
                </div>
              </div>
            ) : (
              <>
                <button className="back" onClick={() => go("home")}>
                  <ArrowLeft size={17} /> Multiverse
                </button>
                {kind === "story" ? (
                  <Story i={i} go={go} discover={discover} />
                ) : kind === "vault" ? (
                  <Vault key={i} i={i} go={go} discover={discover} />
                ) : kind === "fractured" ? (
                  <Fractured
                    pick={key === undefined ? undefined : i}
                    go={go}
                  />
                ) : kind === "villains" ? (
                  <Gallery />
                ) : kind === "cover" ? (
                  <CoverLab
                    resume={key === undefined}
                    hero={key === undefined ? 4 : i}
                    suit={costume === undefined ? 1 : Number(costume)}
                  />
                ) : (
                  <Clash discover={discover} />
                )}
              </>
            )}
          </main>
          <footer>
            THWIP • Unofficial fan project. Unaffiliated with Marvel, Sony or
            Insomniac Games.
          </footer>
          <dialog ref={dialog}>
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
            <h2>Hidden finds</h2>
            {secrets.map((s, n) => (
              <p key={s}>
                0{n + 1} / {found.includes(n) ? s : "???"}
              </p>
            ))}
          </dialog>
          <div role="status">
            {toast >= 0 && <div className="toast">{secrets[toast]}</div>}
          </div>
        </div>
        {intro === null ? (
          <div className="intro" />
        ) : (
          intro && <Intro close={finish} />
        )}
      </div>
    </MotionConfig>
  );
}
