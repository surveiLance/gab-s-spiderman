// Lobby boxes that don't have their own story pages yet.
// Pictures are transparent PNG cut-outs, drawn over the comic city.
// `name` is the nickname on the box, `note` the actor or voice actor.
export type Newcomer = {
  name: string;
  note: string;
  year: number;
  color: string;
  image: string;
  // Framed like the original five portraits, so the heads line up.
  bust?: boolean;
  mono?: boolean; // black and white box
  href?: string; // where the box leads; boxes without one say "Coming soon"
};

const art = (slug: string) => `/spiders/${slug}.png`;

export const newcomers = {
  hammond: { name: "The Pioneer", note: "Nicholas Hammond", year: 1977, color: "#e8a13a", image: art("hammond"), bust: true },
  takuya: { name: "The Emissary", note: "Shinji Tōdō", year: 1978, color: "#3beb72", image: art("takuya"), bust: true },
  noir: { name: "The Shadow", note: "Nicolas Cage", year: 2026, color: "#c9c9c9", image: art("noir"), bust: true, mono: true },
  ultimateGame: { name: "The Prodigy", note: "Sean Marquette", year: 2005, color: "#4da2ff", image: art("ultimate-game") },
  webOfShadows: { name: "The Tempted", note: "Mike Vaughn", year: 2008, color: "#9371ce", image: art("web-of-shadows") },
  shattered: { name: "The Fractured", note: "Four Voices", year: 2010, color: "#17ecf6", image: art("shattered"), href: "fractured" },
  insomniacMiles: { name: "The Successor", note: "Nadji Jeter", year: 2020, color: "#ff4358", image: art("insomniac-miles"), bust: true },
  classic: { name: "The Classic", note: "Christopher Daniel Barnes", year: 1995, color: "#ffc928", image: art("animated-1995") },
  unlimited: { name: "The Castaway", note: "Rino Romano", year: 1999, color: "#ff7a2f", image: art("unlimited") },
  newSeries: { name: "The Sophomore", note: "Neil Patrick Harris", year: 2003, color: "#348bff", image: art("new-series") },
  spectacular: { name: "The Showstopper", note: "Josh Keaton", year: 2008, color: "#ffda30", image: art("spectacular") },
  ultimateShow: { name: "The Trainee", note: "Drake Bell", year: 2012, color: "#ff3544", image: art("ultimate-show") },
  marvels: { name: "The Whiz Kid", note: "Robbie Daymond", year: 2017, color: "#6f8cff", image: art("marvels") },
  friendly: { name: "The Neighbor", note: "Hudson Thames", year: 2025, color: "#ffef9e", image: art("friendly") },
} satisfies Record<string, Newcomer>;
