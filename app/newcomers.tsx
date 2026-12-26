// Lobby boxes that don't have their own story pages yet.
// `name` is the nickname on the box, `note` the actor or voice actor.
export type Newcomer = {
  name: string;
  note: string;
  year: number;
  color: string;
  image: string;
  focus?: string; // which part of the picture stays in view (CSS object-position)
  cutout?: boolean; // transparent picture: show all of it
  mono?: boolean; // black and white box
  href?: string; // where the box leads; boxes without one say "Coming soon"
};

const art = (slug: string) => `/spiders/${slug}.png`;

export const newcomers = {
  hammond: { name: "The Pioneer", note: "Nicholas Hammond", year: 1977, color: "#e8a13a", image: art("hammond"), focus: "55% 40%" },
  takuya: { name: "The Emissary", note: "Shinji Tōdō", year: 1978, color: "#3beb72", image: art("takuya") },
  noir: { name: "The Shadow", note: "Nicolas Cage", year: 2026, color: "#c9c9c9", image: art("noir"), mono: true },
  ultimateGame: { name: "The Prodigy", note: "Sean Marquette", year: 2005, color: "#4da2ff", image: art("ultimate-game") },
  webOfShadows: { name: "The Tempted", note: "Mike Vaughn", year: 2008, color: "#9371ce", image: art("web-of-shadows") },
  shattered: { name: "The Fractured", note: "Four Voices", year: 2010, color: "#17ecf6", image: art("shattered"), focus: "45% 50%", href: "fractured" },
  insomniacMiles: { name: "The Successor", note: "Nadji Jeter", year: 2020, color: "#ff4358", image: art("insomniac-miles"), focus: "66% 40%" },
  classic: { name: "The Classic", note: "Christopher Daniel Barnes", year: 1995, color: "#ffc928", image: art("animated-1995"), focus: "66% 40%" },
  unlimited: { name: "The Castaway", note: "Rino Romano", year: 1999, color: "#ff7a2f", image: art("unlimited"), focus: "40% 50%" },
  newSeries: { name: "The Sophomore", note: "Neil Patrick Harris", year: 2003, color: "#348bff", image: art("new-series") },
  spectacular: { name: "The Showstopper", note: "Josh Keaton", year: 2008, color: "#ffda30", image: art("spectacular"), cutout: true },
  ultimateShow: { name: "The Trainee", note: "Drake Bell", year: 2012, color: "#ff3544", image: art("ultimate-show"), cutout: true },
  marvels: { name: "The Whiz Kid", note: "Robbie Daymond", year: 2017, color: "#6f8cff", image: art("marvels") },
  friendly: { name: "The Neighbor", note: "Hudson Thames", year: 2025, color: "#ffef9e", image: art("friendly") },
} satisfies Record<string, Newcomer>;
