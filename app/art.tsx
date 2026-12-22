import { SuitArt } from "./suit-art";
import { Printed } from "./printed";
import { frames } from "./frames";
import { PortraitFiles } from "./portraits";
import { memo, useId, useContext, useState } from "react";
const ink = "#080811";
const colors = ["#ffae31", "#29c7ff", "#ff413d", "#95eae8", "#df59ff"];
export function Spider({ color = "currentColor" }: { color?: string }) {
  return (
    <svg viewBox="-60 -55 120 110" fill={color} aria-hidden>
      {[1, -1].map((d) => (
        <path
          key={d}
          transform={"scale(" + d + " 1)"}
          d="M-1 -24L4 -24 8 -32 8 -19 13 -15 34 -34 29 -52 42 -33 17 -8 43 -21 43 -40 52 -18 18 -2 49 3 57 37 41 10 15 6 37 19 36 53 28 24 10 12 12 28 0 44 -1 44Z"
        />
      ))}
    </svg>
  );
}
function CityArt({ i, sky = colors[i] }: { i: number; sky?: string }) {
  const night = sky === "#050509";
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 700"
      preserveAspectRatio="none"
      className="city"
    >
      <rect width="400" height="700" fill={sky} />
      {Array.from({ length: 60 }, (_, j) => (
        <path
          key={j}
          fill={j % 2 ? "#fff" : "#131122"}
          opacity={night ? (j % 4 ? 0.045 : 0.13) : j % 4 ? 0.17 : 0.55}
          transform={"rotate(" + j * 6 + " 200 320)"}
          d={
            "M200 -200l" +
            ((j % 5) + 1) * 6 +
            " 0L200 " +
            (100 + (j % 9) * 18) +
            "Z"
          }
        />
      ))}
      {Array.from({ length: 16 }, (_, j) => (
        <g
          key={j}
          transform={
            "translate(" +
            (((j * 57) % 425) - 32) +
            " " +
            (84 + ((j * 131) % 250)) +
            ") skewX(" +
            (j % 2 ? 9 : -11) +
            ")"
          }
          fill={night ? "#343746" : ink}
          opacity={j < 8 ? 0.32 : 0.82}
        >
          <path d="M0 600V0H10V-13H21L23 -65 25 -13H35V0H48V600Z" />
          {Array.from({ length: 24 }, (_, n) => (
            <path
              key={n}
              stroke={night ? "#bbc2d2" : sky}
              strokeWidth="6"
              strokeDasharray="4 3 6 9"
              d={"M4 " + (10 + n * 12) + "h40"}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
function PortraitArt({
  i,
  variant = i === 1 ? 2 : 1,
}: {
  i: number;
  variant?: number;
}) {
  const id = useId();
  const improvised = variant === 0 && i !== 3;
  const gold = i === 2 && variant === 2;
  const white = (i === 3 && variant !== 0) || (i === 0 && variant === 2);
  const dark =
    (i === 4 && variant !== 0) ||
    (i === 0 && variant === 2) ||
    (i === 2 && variant === 4) ||
    (i === 3 && variant === 2);
  const light = colors[i],
    red = dark ? "#282541" : i === 1 ? "#ec112f" : "#ff2935",
    shade = dark ? "#080715" : "#700922",
    metal = gold ? "#ffdf8a" : i === 0 ? "#c4b3a6" : dark ? "#c52144" : ink;
  const face =
    "M100 210C91 122 134 79 206 80Q302 80 303 193L296 253Q290 291 245 340Q224 361 194 349L133 298Q108 276 100 210Z";
  const body =
    "M-45 640L-8 427Q-3 373 77 360L135 318L142 242H265L277 324L341 358Q403 365 420 453L462 720H-42Z";
  const lens = [
    "M-9 0Q-60 -21 -102 -64Q-90 12 -51 28Q-12 43 -9 0Z",
    "M-8 -1Q-61 -27 -102 -73Q-98 35 -52 44Q-13 50 -8 -1Z",
    "M-11 0Q-40 -7 -91 -56Q-81 25 -38 29Q-13 29 -11 0Z",
    "M-9 0Q-54 -18 -99 -66Q-84 27 -47 34Q-13 43 -9 0Z",
    "M-9 1Q-63 -38 -100 -78Q-107 31 -51 44Q-14 53 -9 1Z",
  ][improvised ? 2 : i === 1 && variant === 1 ? 0 : i];
  const offset = [36, -21, 0, 20, -34][i];
  const web = (
    Array.from({ length: 20 }, (_, j) => {
      const a = (j * Math.PI) / 10;
      return "M0 0L" + Math.cos(a) * 490 + " " + Math.sin(a) * 490;
    }).join(" ") +
    Array.from({ length: 12 }, (_, k) => {
      const r = 19 + k * 33;
      return (
        "M" +
        r +
        " 0" +
        Array.from({ length: 20 }, (_, j) => {
          const a = ((j + 1) * Math.PI) / 10;
          return (
            " Q" +
            Math.cos(a - 0.157) * r * 0.86 +
            " " +
            Math.sin(a - 0.157) * r * 0.86 +
            " " +
            Math.cos(a) * r +
            " " +
            Math.sin(a) * r
          );
        }).join("")
      );
    }).join("")
  ).replace(/-?\d+\.\d+(?:e-\d+)?/g, (s) => Number(s).toFixed(2));
  return (
    <svg className="portrait" aria-hidden viewBox="0 0 400 700">
      <defs>
        <radialGradient
          id={id}
          cx={offset > 0 ? "70%" : "30%"}
          cy="27%"
          r="73%"
        >
          <stop stopColor={dark ? "#514676" : "#ff6946"} />
          <stop offset=".17" stopColor={dark ? "#373354" : "#ff5845"} />
          <stop offset=".37" stopColor={red} />
          <stop offset=".8" stopColor={shade} />
          <stop offset="1" stopColor={ink} />
        </radialGradient>
        <linearGradient id={id + "eye"} x2=".24" y2="1">
          <stop stopColor={light} />
          <stop offset=".44" stopColor="white" />
          <stop offset=".82" stopColor="#fff" />
          <stop offset="1" stopColor="#8aa3be" />
        </linearGradient>
        <pattern
          id={id + "dots"}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(30)"
        >
          <circle r="1.45" cx="2" cy="2" fill={ink} />
        </pattern>
        {[body, face].map((p, n) => (
          <clipPath key={n} id={id + n}>
            <path d={p} />
          </clipPath>
        ))}
        <path id={id + "web"} d={web} fill="none" />
      </defs>
      <g transform={"rotate(" + [-10, 12, -4, -13, 9][i] + " 200 300)"}>
        {[body, face].map((p, n) => (
          <g key={n}>
            <path
              d={p}
              stroke={ink}
              strokeWidth="14"
              fill={"url(#" + id + ")"}
            />
            <g clipPath={"url(#" + id + n + ")"}>
              {!n && (
                <path
                  fill={ink}
                  d="M75 360L154 324 121 269 254 290 272 344 304 369 226 356 258 382 167 358 105 387 150 352ZM0 390L87 371 45 400 14 453 111 395 42 461 114 432 163 479 46 469 0 615ZM310 359L370 389 332 384 407 451 339 423 311 472 279 441 297 389Z"
                />
              )}
              <g
                opacity={improvised ? 0 : 1}
                transform={
                  "translate(" +
                  (200 + offset) +
                  " " +
                  (n ? 240 : 445) +
                  ") scale(1 " +
                  (n ? 1.19 : 0.88) +
                  ")"
                }
              >
                <use
                  href={"#" + id + "web"}
                  stroke={ink}
                  strokeWidth={i === 0 ? 4 : 2.2}
                />
                <use
                  href={"#" + id + "web"}
                  stroke={metal}
                  strokeWidth={i === 0 ? 1.55 : 1}
                  transform="translate(0 -1)"
                />
              </g>
              {!!n && (
                <g transform={offset >= 0 ? "" : "translate(400) scale(-1 1)"}>
                  <path
                    fill={ink}
                    opacity=".83"
                    d="M85 82L180 80Q113 111 138 198L155 225 146 258 196 308 175 301 221 340 263 317 232 367 104 321Z"
                  />
                  <path
                    fill={ink}
                    d="M155 174L202 211 179 180 229 224 259 210 241 243 248 268 227 263 232 239ZM261 153L249 208 260 194 258 210 288 162Z"
                  />
                </g>
              )}
              <path
                d={p}
                fill={"url(#" + id + "dots)"}
                opacity=".48"
                stroke={light}
                strokeWidth="11"
              />
              <path
                fill={light}
                d="M104 222Q94 112 188 84Q119 109 117 165L126 147ZM260 99Q306 121 298 221L286 160 284 181ZM-12 459Q-16 379 91 356L42 382 56 381 15 411ZM285 328L378 365 407 428 362 385 341 380Z"
              />
              {n === 1 && (
                <g stroke={light} opacity=".56" fill="none">
                  {Array.from({ length: 14 }, (_, k) => (
                    <path
                      key={k}
                      strokeWidth={k % 3 === 0 ? 1.6 : 0.6}
                      d={
                        "M" +
                        (120 + k * 2) +
                        " " +
                        (130 - k * 2) +
                        "l" +
                        (17 + k * 2) +
                        " -20M" +
                        (262 + k * 2) +
                        " " +
                        (286 - k * 3) +
                        "l-19 29"
                      }
                    />
                  ))}
                </g>
              )}
              {n ? (
                [1, -1].map((d) => (
                  <g
                    key={d}
                    transform={
                      "translate(" +
                      (200 + offset) +
                      " 236) scale(" +
                      d * (0.93 + (d * offset) / 180) +
                      " 1)"
                    }
                  >
                    <path
                      d={lens}
                      transform="translate(-2 4)"
                      stroke={i === 4 ? "#06cef6" : ink}
                      strokeWidth="14"
                      fill={ink}
                    />
                    <path d={lens} stroke={ink} strokeWidth="13" fill={ink} />
                    <path
                      d={lens}
                      fill={"url(#" + id + "eye)"}
                      stroke={
                        improvised
                          ? ink
                          : gold
                            ? "#ffc151"
                            : i === 4
                              ? "#ff1546"
                              : i === 0
                                ? "#a69e96"
                                : ink
                      }
                      strokeWidth={improvised || i === 4 ? 10 : 5}
                    />
                    <path
                      d={lens}
                      fill={"url(#" + id + "dots)"}
                      opacity=".12"
                    />
                  </g>
                ))
              ) : (
                <>
                  <path
                    fill={dark ? ink : "#102145"}
                    stroke={ink}
                    strokeWidth="9"
                    d="M0 443L60 407 91 502 164 547 140 700H0ZM400 419L340 402 311 494 260 552 281 700H400Z"
                  />
                  {improvised && (
                    <path
                      fill={shade}
                      stroke={ink}
                      strokeWidth="8"
                      d="M58 371Q102 328 132 328L198 386 271 326Q330 343 350 375L230 420 210 474 183 427Z"
                    />
                  )}
                  {gold && (
                    <path
                      fill="#eebe58"
                      stroke={ink}
                      strokeWidth="7"
                      d="M31 380L171 438 36 410ZM368 370L226 433 358 402ZM178 468L80 594 106 537ZM229 466L340 587 310 532Z"
                    />
                  )}
                  {i === 4 && variant === 2 && (
                    <path
                      d="M42 377L116 450 135 608M353 376L287 446 254 607"
                      stroke="#ef1643"
                      fill="none"
                      strokeWidth="20"
                    />
                  )}
                  <g
                    transform={
                      "translate(" +
                      (128 + offset) +
                      " 367) scale(" +
                      (white ? 1.36 : i === 2 ? 0.76 : 1) +
                      ")"
                    }
                  >
                    <svg width="148" height="148">
                      <Spider
                        color={
                          white
                            ? "white"
                            : gold
                              ? "#eebe58"
                              : dark && i === 4
                                ? "#ff1641"
                                : ink
                        }
                      />
                    </svg>
                  </g>
                </>
              )}
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

export const City = memo(CityArt);
export const Portrait = memo(function Portrait({
  i,
  variant,
}: {
  i: number;
  variant?: number;
}) {
  const files = useContext(PortraitFiles);
  const suit = variant === undefined ? undefined : files[i + "-" + variant];
  const src =
    suit ??
    (variant === undefined || frames[i].suit === variant
      ? files[String(i)]
      : undefined);
  const [failed, setFailed] = useState("");
  const id = useId();
  if (!src || failed === src) return <PortraitArt i={i} variant={variant} />;
  if (suit)
    return (
      <SuitArt
        brooklyn={i === 4 && variant === 2}
        src={suit}
        onError={() => setFailed(src)}
      />
    );
  if (!suit && src.endsWith("/portrait.png"))
    return <Printed i={i} src={src} onError={() => setFailed(src)} />;
  return (
    <svg className="portrait" aria-hidden viewBox="0 0 400 700">
      <defs>
        <pattern
          id={id}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <circle cx="2" cy="2" r="1.1" fill="#0a0414" />
        </pattern>
        <mask id={id + "alpha"} style={{ maskType: "alpha" }}>
          <use href={"#" + id + "still"} />
        </mask>
      </defs>
      <image
        id={id + "still"}
        href={src}
        width="400"
        height="700"
        preserveAspectRatio="xMidYMin slice"
        onError={() => setFailed(src)}
        style={{ filter: "contrast(1.24) saturate(1.22)" }}
      />
      <g mask={"url(#" + id + "alpha)"}>
        <rect
          width="400"
          height="700"
          fill={"url(#" + id + ")"}
          opacity=".35"
        />
        <image
          href="/textures/grain.svg"
          width="400"
          height="700"
          preserveAspectRatio="none"
          opacity=".25"
          style={{ mixBlendMode: "overlay" }}
        />
      </g>
    </svg>
  );
});
