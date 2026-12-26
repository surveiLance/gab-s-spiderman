// Lobby boxes that don't have their own pages yet.
// To use a real picture, set `image` to a file in /public; it replaces the stand-in.
export type Newcomer = {
  name: string;
  note: string;
  year: number;
  color: string;
  prop: "hat" | "helmet" | "hood" | "goggles" | "scarf" | "antenna";
  image?: string;
};

export const newcomers = {
  hammond: { name: "Nicholas Hammond", note: "The Amazing Spider-Man", year: 1977, color: "#e8a13a", prop: "scarf" },
  takuya: { name: "Takuya Yamashiro", note: "Toei’s Spider-Man", year: 1978, color: "#3beb72", prop: "helmet" },
  noir: { name: "Spider-Noir", note: "Live-action series", year: 2026, color: "#b9bcc6", prop: "hat" },
  ultimateGame: { name: "Ultimate Spider-Man", note: "The video game", year: 2005, color: "#4da2ff", prop: "goggles" },
  webOfShadows: { name: "Web of Shadows", note: "Video game", year: 2008, color: "#9371ce", prop: "hood" },
  shattered: { name: "Shattered Dimensions", note: "Video game", year: 2010, color: "#17ecf6", prop: "antenna" },
  insomniacMiles: { name: "Miles Morales", note: "Insomniac Games", year: 2020, color: "#ff4358", prop: "hood" },
  unlimited: { name: "Spider-Man Unlimited", note: "Animated series", year: 1999, color: "#ff7a2f", prop: "antenna" },
  newSeries: { name: "The New Animated Series", note: "Animated series", year: 2003, color: "#348bff", prop: "goggles" },
  spectacular: { name: "The Spectacular Spider-Man", note: "Animated series", year: 2008, color: "#ffda30", prop: "scarf" },
  ultimateShow: { name: "Ultimate Spider-Man", note: "Animated series", year: 2012, color: "#ff3544", prop: "helmet" },
  marvels: { name: "Marvel’s Spider-Man", note: "Animated series", year: 2017, color: "#6f8cff", prop: "hood" },
  friendly: { name: "Your Friendly Neighborhood Spider-Man", note: "Animated series", year: 2025, color: "#ffef9e", prop: "goggles" },
} satisfies Record<string, Newcomer>;

const ink = "#09080c";

// An original comic hero, deliberately not any published character.
export function StandIn({ hero }: { hero: Newcomer }) {
  if (hero.image)
    return <img className="doodle" src={hero.image} alt="" loading="lazy" />;
  const { prop, color } = hero;
  return (
    <svg className="doodle" viewBox="0 0 200 300" aria-hidden="true">
      <g stroke={ink} strokeWidth="5" strokeLinejoin="round">
        <path d="M62 128L14 290l52-18 20 26 20-40z" fill={color} />
        <path d="M70 130q30-16 60 0l16 78-20 6-6-34-4 56 14 62h-28l-8-52-14 52H52l20-66-4-52-14 34-20-10z" fill="#2b2a3a" />
        <path d="M100 142l9 19 21 2-16 14 5 21-19-11-19 11 5-21-16-14 21-2z" fill={color} />
        <circle cx="100" cy="86" r="38" fill="#f1c9a5" />
        <path d="M63 78q37-14 74 0l-4 22q-18 8-33-5-15 13-33 5z" fill={ink} />
        {prop === "hat" && <path d="M46 62h108l-22-6-6-30q-26-12-52 0l-6 30z" fill="#4a4a55" />}
        {prop === "helmet" && <path d="M58 76q2-46 42-46t42 46q-42-16-84 0zM94 30l6-22 6 22z" fill={color} />}
        {prop === "hood" && <path d="M54 116q-18-92 46-94 64 2 46 94l-10-20q6-48-36-48t-36 48z" fill={color} />}
        {prop === "goggles" && <path d="M62 56h76v8H62zM72 46h24v24H72zM104 46h24v24h-24z" fill={color} />}
        {prop === "scarf" && <path d="M68 116q32 20 64 0l4 18q-18 10-34 8l52 34-22 6-44-40q-18-8-24-12z" fill={color} />}
        {prop === "antenna" && <path d="M76 54L58 16l12-4 18 38zM124 54l18-38-12-4-18 38z" fill={color} />}
      </g>
      <path d="M80 86l14 3M106 89l14-3" stroke="#fff" strokeWidth="5" />
      <path d="M90 108q10 7 20-1" stroke={ink} strokeWidth="4" fill="none" />
    </svg>
  );
}
