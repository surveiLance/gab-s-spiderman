import { useContext, useEffect, useRef, useState } from "react";
import { Download, Shuffle, RotateCcw, Check } from "lucide-react";
import { PortraitFiles } from "./portraits";
import { heroes } from "./data";

const ink = "#100d1a",
  paper = "#fff4d6";
const paints = [
  "#ff3447",
  "#ffc334",
  "#39ceff",
  "#50edc3",
  "#d077ff",
  "#10295c",
];
const styles = ["Sunburst", "After dark", "Pop art"];
const titles = [
  "With great power",
  "The last swing",
  "Friendly neighborhood",
  "City at war",
  "Leap of faith",
];
type Design = {
  hero: number;
  suit: number;
  style: number;
  color: number;
  headline: string;
  x: number;
  y: number;
  zoom: number;
};
function initial(hero: number, suit: number): Design {
  return {
    hero,
    suit,
    style: hero === 4 ? 1 : 0,
    color: hero === 1 && suit === 1 ? 5 : [1, 2, 0, 3, 4][hero],
    headline: titles[hero],
    x: 0,
    y: 0,
    zoom: 1,
  };
}
const clamp = (n: number, limit: number) =>
  Math.max(-limit, Math.min(limit, n));

function halftone(night: boolean) {
  const surface = document.createElement("canvas");
  surface.width = 1200;
  surface.height = 1800;
  const ctx = surface.getContext("2d")!;
  ctx.beginPath();
  for (let j = 0; j < 130; j++)
    for (let i = 0; i < 88; i++) {
      const x = i * 14 + (j % 2) * 7,
        y = j * 14,
        r = 1.1 + Math.abs(x - 600) / 180;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, 2 * Math.PI);
    }
  ctx.fillStyle = night ? "#ffffff24" : "#12082756";
  ctx.fill();
  return surface;
}

function draw(
  texture: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  d: Design,
) {
  const accent = paints[d.color],
    night = d.style === 1,
    pop = d.style === 2;
  const w = 1200,
    h = 1800;
  ctx.save();
  const block = (
    x: number,
    y: number,
    width: number,
    height: number,
    fill: string,
  ) => {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, width, height);
  };
  const text = (
    s: string,
    x: number,
    y: number,
    size: number,
    color: string,
    max: number,
    font = "Bangers",
    stroke = 0,
  ) => {
    ctx.font = (font === "Bangers" ? "400 " : "700 ") + size + "px " + font;
    ctx.lineJoin = "round";
    ctx.textAlign = "center";
    ctx.fillStyle = color;
    if (stroke) {
      ctx.lineWidth = stroke;
      ctx.strokeStyle = ink;
      ctx.strokeText(s, x, y, max);
    }
    ctx.fillText(s, x, y, max);
  };
  block(0, 0, w, h, night ? ink : accent);
  ctx.save();
  ctx.translate(600, 878);
  if (pop) {
    ctx.rotate(-0.35);
    for (let j = -12; j < 13; j++) block(-1400, j * 125, 2800, 50, ink);
  } else {
    for (let k = 0; k < 48; k++) {
      ctx.rotate(Math.PI / 24);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-18, -1500);
      ctx.lineTo(k % 3 ? 32 : 110, -1500);
      ctx.closePath();
      ctx.fillStyle = night
        ? accent + "46"
        : d.color === 5
          ? "#4786d042"
          : paper + "90";
      ctx.fill();
    }
  }
  ctx.restore();
  const dots = () => ctx.drawImage(texture, 0, 0);
  dots();
  ctx.beginPath();
  ctx.arc(600, 873, pop ? 530 : 425, 0, Math.PI * 2);
  ctx.fillStyle = night ? accent : paper;
  ctx.fill();
  ctx.lineWidth = 14;
  ctx.strokeStyle = ink;
  ctx.stroke();
  for (let layer = 0; layer < 2; layer++) {
    ctx.save();
    ctx.translate(600, 0);
    ctx.rotate(layer ? 0.062 : -0.08);
    for (let i = 0; i < 16; i++) {
      const x = i * 100 - 800,
        y = 710 + ((i * 281 + layer * 147) % 410) + layer * 275;
      block(x, y, 103, 1060, layer ? ink : "#302241");
      block(x + 21, y - 26, 54, 40, ink);
      block(x + 44, y - 134, 7, 138, ink);
      for (let r = 0; r < 30; r++)
        for (let c = 0; c < 4; c++)
          if ((i * 7 + r * 3 + c) % 5 > 1)
            block(
              x + 12 + 22 * c,
              y + 16 + 24 * r,
              11,
              12,
              night ? paper : accent,
            );
    }
    ctx.restore();
  }
  // Printed masthead
  block(0, 0, w, 90, ink);
  text(
    "THWIP     /     FAN EDITION                                       NEW YORK CITY",
    600,
    60,
    42,
    paper,
    1100,
    "'Barlow Condensed'",
  );
  ctx.save();
  ctx.translate(600, 345);
  ctx.rotate(-0.067);
  text("THWIP", 10, 16, 300, ink, 1100, "Bangers", 28);
  text("THWIP", 0, -8, 300, paper, 1100, "Bangers", 20);
  ctx.restore();
  const upgraded = d.hero === 2 && d.suit === 3;
  const wide = (d.hero === 4 && d.suit === 2) || (d.hero === 2 && d.suit === 1);
  const firstSuit = d.hero === 1 && d.suit === 1;
  const centerY = upgraded ? 1010 : wide || firstSuit ? 920 : 955;
  const scale =
    Math.min(
      (wide ? 1100 : upgraded ? 1170 : 1550) / img.width,
      (firstSuit ? 1000 : 1290) / img.height,
    ) * d.zoom;
  const sw = img.width * scale,
    sh = img.height * scale;
  const cropped =
    (d.hero < 2 && d.suit !== 1) || (d.hero === 3 && [0, 2].includes(d.suit));
  const left = 600 - sw / 2 + d.x + (upgraded ? sw * 0.14 : 0),
    top = (cropped ? 1630 - sh : centerY - sh / 2) + d.y;
  ctx.save();
  for (const [color, x, y] of [
    [ink, 0, 15],
    ["#ff164a", 10, 0],
    ["#35f2ff", -10, 0],
  ] as const) {
    ctx.shadowColor = color;
    ctx.shadowOffsetX = x;
    ctx.shadowOffsetY = y;
    ctx.drawImage(img, left, top, sw, sh);
  }
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  ctx.globalAlpha = 0.24;
  dots();
  ctx.restore();
  // Corner stamp
  ctx.save();
  ctx.translate(123, 480);
  ctx.rotate(-0.1);
  block(-78, -83, 162, 186, ink);
  block(-72, -77, 145, 165, paper);
  text("ISSUE", 0, -31, 38, ink, 112, "'Barlow Condensed'");
  text("0" + (d.hero + 1), 0, 55, 94, ink, 121);
  ctx.restore();
  ctx.save();
  ctx.translate(600, 1488);
  ctx.rotate(-0.055);
  block(-750, -76, 1500, 259, ink);
  block(-750, -66, 1500, 210, accent);
  text(
    (d.headline.trim() || titles[d.hero]).toUpperCase(),
    0,
    94,
    159,
    paper,
    1070,
    "Bangers",
    18,
  );
  ctx.restore();
  block(0, 1668, w, 132, ink);
  text(
    heroes[d.hero].suits[d.suit][0].toUpperCase(),
    466,
    1753,
    63,
    paper,
    784,
    "'Barlow Condensed'",
  );
  block(929, 1693, 211, 78, paper);
  for (let n = 0; n < 36; n++)
    block(937 + 5.3 * n, 1700, 1 + ((n * n + d.suit) % 4), 63, ink);
  ctx.lineWidth = 18;
  ctx.strokeStyle = ink;
  ctx.strokeRect(9, 9, w - 18, h - 18);
  ctx.restore();
}

function restore(hero: number, suit: number, resume: boolean) {
  try {
    const saved: Design & { version?: number } = JSON.parse(
      sessionStorage.getItem("btm-cover") || "null",
    );
    if (saved?.hero === 2 && !saved.version && saved.suit >= 3) saved.suit++;
    if (
      saved &&
      (resume || (saved.hero === hero && saved.suit === suit)) &&
      heroes[saved.hero]?.suits[saved.suit] &&
      paints[saved.color] &&
      styles[saved.style] &&
      typeof saved.headline === "string" &&
      [saved.x, saved.y, saved.zoom].every(Number.isFinite)
    )
      return saved;
  } catch {}
  return initial(hero, suit);
}

export function CoverLab({
  hero,
  suit,
  resume,
}: {
  hero: number;
  suit: number;
  resume: boolean;
}) {
  const [d, set] = useState(() => restore(hero, suit, resume));
  const texture = useRef<{ night: boolean; canvas: HTMLCanvasElement } | null>(
    null,
  );
  useEffect(() => {
    try {
      sessionStorage.setItem("btm-cover", JSON.stringify({ ...d, version: 2 }));
    } catch {}
  }, [d]);
  const files = useContext(PortraitFiles);
  const src = files[d.hero + "-" + d.suit];
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [loaded, load] = useState<HTMLImageElement | null>(null);
  const [error, fail] = useState(false);
  const ready = loaded?.getAttribute("src") === src;
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = src;
    Promise.all([
      img.decode(),
      document.fonts.load("400 60px Bangers"),
      document.fonts.load("700 60px 'Barlow Condensed'"),
    ])
      .then(() => {
        if (active) {
          load(img);
          fail(false);
        }
      })
      .catch(() => {
        if (active) fail(true);
      });
    return () => {
      active = false;
    };
  }, [src]);
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (ctx && loaded && ready) {
      const night = d.style === 1;
      if (texture.current?.night !== night)
        texture.current = { night, canvas: halftone(night) };
      draw(texture.current.canvas, ctx, loaded, d);
    }
  }, [loaded, ready, d]);
  function patch(p: Partial<Design>) {
    set((prev) => ({ ...prev, ...p }));
  }
  function download() {
    canvas.current?.toBlob((blob) => {
      if (!blob) {
        fail(true);
        return;
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download =
        "THWIP-" +
        heroes[d.hero].suits[d.suit][0].replaceAll(" ", "-") +
        ".png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    });
  }
  function mix() {
    const pick = (n: number) => Math.floor(Math.random() * n);
    const h = (d.hero + 1 + pick(4)) % 5;
    set({
      ...initial(h, pick(heroes[h].suits.length)),
      style: pick(3),
      color: pick(paints.length),
    });
  }
  return (
    <section
      className="lab"
      style={
        {
          "--accent": d.color === 5 ? paints[2] : paints[d.color],
        } as React.CSSProperties
      }
    >
      <div className="press">
        <canvas
          width={1200}
          height={1800}
          ref={canvas}
          tabIndex={0}
          aria-label="Comic preview. Drag the character or use the arrow keys to position it."
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerMove={(e) => {
            if (
              !drag.current ||
              !e.currentTarget.hasPointerCapture(e.pointerId)
            )
              return;
            const k = 1200 / e.currentTarget.getBoundingClientRect().width;
            const dx = k * (e.clientX - drag.current.x),
              dy = k * (e.clientY - drag.current.y);
            drag.current = { x: e.clientX, y: e.clientY };
            set((p) => ({
              ...p,
              x: clamp(p.x + dx, 540),
              y: clamp(p.y + dy, 660),
            }));
          }}
          onLostPointerCapture={() => (drag.current = null)}
          onKeyDown={(e) => {
            const step = (
              {
                ArrowLeft: [-24, 0],
                ArrowRight: [24, 0],
                ArrowUp: [0, -24],
                ArrowDown: [0, 24],
              } as Record<string, number[]>
            )[e.key];
            if (step) {
              e.preventDefault();
              patch({
                x: clamp(d.x + step[0], 540),
                y: clamp(d.y + step[1], 660),
              });
            }
          }}
        />
        <small>
          {error
            ? "Artwork unavailable. Try another suit."
            : ready
              ? "Drag the character to reframe"
              : "Preparing artwork…"}
        </small>
      </div>
      <div className="editor">
        <div className="labTitle">
          <h1>Cover Lab</h1>
          <button onClick={mix}>
            <Shuffle size={16} />
            Remix
          </button>
        </div>
        <div className="choices">
          <label>
            Universe
            <select
              value={d.hero}
              onChange={(e) => set(initial(+e.target.value, 1))}
            >
              {heroes.map((h, i) => (
                <option key={i} value={i}>
                  {i === 4 ? "Miles Morales" : h.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Suit
            <select
              value={d.suit}
              onChange={(e) =>
                patch({ suit: +e.target.value, x: 0, y: 0, zoom: 1 })
              }
            >
              {heroes[d.hero].suits.map(([name], j) => (
                <option key={j} value={j}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Cover line
          <input
            maxLength={30}
            value={d.headline}
            placeholder={titles[d.hero]}
            onChange={(e) => patch({ headline: e.target.value })}
          />
        </label>
        <fieldset>
          <legend>Print style</legend>
          <div className="tabs">
            {styles.map((s, i) => (
              <button
                key={s}
                aria-pressed={i === d.style}
                onClick={() => patch({ style: i })}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Ink color</legend>
          <div className="inks">
            {paints.map((p, i) => (
              <button
                key={p}
                aria-label={
                  ["Scarlet", "Gold", "Blue", "Mint", "Violet", "Navy"][i]
                }
                aria-pressed={i === d.color}
                style={{ background: p, color: i === 5 ? paper : ink }}
                onClick={() => patch({ color: i })}
              >
                {i === d.color && <Check />}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="zoom">
          <label>
            Zoom
            <input
              type="range"
              min=".65"
              max="1.8"
              step=".01"
              value={d.zoom}
              onChange={(e) => patch({ zoom: +e.target.value })}
            />
          </label>
          <button onClick={() => patch({ x: 0, y: 0, zoom: 1 })}>
            <RotateCcw size={16} />
            Recenter
          </button>
        </div>
        <button
          className="action"
          disabled={!ready || error}
          onClick={download}
        >
          <Download size={20} /> Download cover <small>1200 × 1800 PNG</small>
        </button>
      </div>
    </section>
  );
}
