export const categories = [
  "Webbing",
  "Special ability",
  "Combat",
  "Science",
  "Experience",
  "Suit tech",
  "Personality",
  "Adversaries",
  "Sacrifice",
  "Themes",
];
type Hero = {
  title: string;
  name: string;
  year: number;
  world: string;
  color: string;
  fact: string;
  story: string[];
  credits: string;
  people: string;
  stats: string[];
  suits: [string, string, string, string][];
};
export const heroes: Hero[] = [
  {
    title: "The Original",
    name: "Tobey Maguire",
    year: 2002,
    world: "Raimi trilogy",
    color: "#ffb22e",
    fact: "Bruce Campbell plays a different character in each film of the trilogy.",
    story: [
      "Peter Parker brings his camera to a genetics lab. A missing spider finds him first. By morning he can see without glasses.",
      "He lets a thief run past him after a promoter cheats him. That evening Uncle Ben dies, and Peter finally understands the cost of looking away.",
      "On a runaway train, Peter gives everything to stop the cars. When his strength fails, the passengers catch him and carry him home.",
    ],
    credits:
      "Spider-Man (2002) / Spider-Man 2 (2004) / Spider-Man 3 (2007) / No Way Home (2021)",
    people:
      "Aunt May gives Peter the courage to start again. MJ wants a say in the risks they take. Harry Osborn has to choose between avenging his father and saving his friend.",
    stats: [
      "Organic wrist webbing",
      "Instinctive danger sense",
      "Close grapples and sheer endurance",
      "A physics student who impresses Otto Octavius",
      "School through adulthood",
      "Handmade fabric",
      "Earnest, quietly stubborn",
      "Green Goblin / Doctor Octopus / Sandman / Venom",
      "Walks away from MJ to keep her safe",
      "Responsibility and perseverance",
    ],
    suits: [
      [
        "The Human Spider",
        "Spider-Man • 2002",
        "A painted red hood and sweats disguise Peter in the ring. The webs come from his wrists.",
        "Amazing Fantasy #15",
      ],
      [
        "The Raimi Classic",
        "Spider-Man • 2002",
        "Raised silver webs catch the sun. A homemade identity becomes a public promise.",
        "Steve Ditko’s red and blue",
      ],
      [
        "The Black Suit",
        "Spider-Man 3 • 2007",
        "A living black layer amplifies strength and anger until Peter tears it away.",
        "Secret Wars #8",
      ],
    ],
  },
  {
    title: "The Amazing",
    name: "Andrew Garfield",
    year: 2012,
    world: "The Amazing Spider-Man",
    color: "#43cbff",
    fact: "Gwen’s graduation speech returns as the recording that brings Peter back to the streets.",
    story: [
      "A briefcase belonging to his father leads Peter Parker to Oscorp. Behind a locked door, a room full of spiders changes his life.",
      "Hunting Uncle Ben’s killer, Peter saves a child on a bridge. He hands over his mask so the boy can find the courage to climb.",
      "He cannot save Gwen at the clock tower. Years later, in another New York, he catches a falling MJ and holds her until they land.",
    ],
    credits:
      "The Amazing Spider-Man (2012) / The Amazing Spider-Man 2 (2014) / No Way Home (2021)",
    people:
      "Gwen Stacy works beside Peter as a scientist. Her father’s last request pulls them apart even as their curiosity keeps drawing them together.",
    stats: [
      "Mechanical web-shooters",
      "Wall crawling and reflexes",
      "Acrobatics and rapid web traps",
      "Adapts his gear against Electro with Gwen",
      "Teen vigilante to returning veteran",
      "Wrist cartridges",
      "Restless, witty, tender",
      "The Lizard / Electro / Green Goblin",
      "Leaves the mask behind while grieving Gwen",
      "Loss and redemption",
    ],
    suits: [
      [
        "Vigilante",
        "The Amazing Spider-Man • 2012",
        "A bandana and street clothes conceal a teenager hunting one man. Early shooters extend his reach.",
        "The improvised disguise in Amazing Fantasy #15",
      ],
      [
        "First suit",
        "The Amazing Spider-Man • 2012",
        "Amber lenses and long blue panels give the mechanical web-slinger a lean silhouette.",
        "A reinterpretation of Ditko’s mask",
      ],
      [
        "Wide lenses",
        "The Amazing Spider-Man 2 • 2014",
        "Enormous white eyes and a restored red belt make the neighborhood hero easier to read in motion.",
        "The oversized eyes of Todd McFarlane’s art",
      ],
    ],
  },
  {
    title: "The Avenger",
    name: "Tom Holland",
    year: 2016,
    world: "Marvel Cinematic Universe",
    color: "#ff4950",
    fact: "Peter’s first MCU battle takes place at an airport in Germany, far from Queens.",
    story: [
      "We meet Peter Parker six months into his powers. He scavenges electronics, makes his own fluid and patrols Queens between classes.",
      "Tony Stark takes back his suit. Buried beneath rubble with nobody answering his calls, Peter finds the strength to lift it himself.",
      "After May dies, Peter still chooses to cure the villains. To close the fractures in the sky, he asks Strange to erase everyone’s memory of him.",
    ],
    credits:
      "Civil War (2016) / Homecoming (2017) / Infinity War (2018) / Endgame (2019) / Far From Home (2019) / No Way Home (2021)",
    people:
      "Tony opens a door to the Avengers. Ned becomes the guy in the chair. MJ solves Peter’s secret, and Aunt May teaches him what to do with it.",
    stats: [
      "Synthetic fluid and wrist launchers",
      "Peter tingle",
      "Improvisation with scenery",
      "Chemistry and engineering",
      "Local patrols to cosmic battles",
      "AI, drones and nanotech across suits",
      "Eager, talkative, inventive",
      "Vulture / Mysterio / Green Goblin",
      "Lets MJ and Ned forget him",
      "Growing up and independence",
    ],
    suits: [
      [
        "Homemade",
        "Civil War • 2016",
        "A cutoff hoodie and goggles help Peter manage heightened senses on a student budget.",
        "The wrestling outfit in Amazing Fantasy #15",
      ],
      [
        "Stark suit",
        "Civil War • 2016",
        "Moving lenses focus his vision. A web menu tests how much responsibility he can handle.",
        "Classic mask with expressive comic eyes",
      ],
      [
        "Iron Spider",
        "Infinity War • 2018",
        "Four mechanical legs extend from gold-trimmed nanotech armor built for an Avenger.",
        "Amazing Spider-Man #529",
      ],
      [
        "Upgraded Suit",
        "Far From Home • 2019",
        "Peter designs a red and black suit aboard Happy’s jet. Web wings help him navigate London as he takes on Mysterio’s drones.",
        "A nod to the black shading and underarm webs in Amazing Fantasy #15",
      ],
      [
        "The Night Monkey",
        "Far From Home • 2019",
        "Black tactical fabric and flip-up goggles let Peter operate abroad under another identity.",
        "A visual echo of Spider-Man Noir",
      ],
      [
        "A Brand New Day",
        "No Way Home • 2021",
        "Shimmering blue and stitched red mark a return to sewing, study and solitary patrols.",
        "Classic red and blue",
      ],
    ],
  },
  {
    title: "The Unbreakable",
    name: "Yuri Lowenthal",
    year: 2018,
    world: "Insomniac Games",
    color: "#8bf4e2",
    fact: "The first game opens eight years into Peter’s career behind the mask.",
    story: [
      "Peter Parker has already spent years saving New York. Taking Wilson Fisk off the board leaves a dangerous opening in the city.",
      "By day he builds prosthetics alongside Otto Octavius. By night he watches his mentor turn their work into a weapon.",
      "One dose could save Aunt May or be used to produce a cure for thousands. May tells Peter she knows, and he lets her go.",
    ],
    credits:
      "Marvel’s Spider-Man (2018) / Marvel’s Spider-Man: Miles Morales (2020) / Marvel’s Spider-Man 2 (2023)",
    people:
      "MJ investigates alongside Peter. May gives him a home at FEAST. He mentors Miles while trying to save his oldest friend, Harry Osborn.",
    stats: [
      "Mechanical web-shooters",
      "Spider-sense and aerial control",
      "Air combos, gadgets and finishers",
      "Prosthetics researcher",
      "Eight years at debut",
      "Impact webs, drones and spider arms",
      "Seasoned, dryly funny",
      "Doctor Octopus / Mister Negative / Kraven / Venom",
      "Gives up the chance to save May",
      "Mentorship and balance",
    ],
    suits: [
      [
        "Classic",
        "Marvel’s Spider-Man • 2018",
        "A familiar red and blue suit takes a beating in the Fisk raid. Web-shooters remain intact.",
        "Amazing Fantasy #15",
      ],
      [
        "Advanced",
        "Marvel’s Spider-Man • 2018",
        "White armor shields the knuckles and chest. Otto’s notes help Peter rebuild.",
        "Insomniac’s take on the classic chest spider",
      ],
      [
        "Symbiote",
        "Marvel’s Spider-Man 2 • 2023",
        "An organic shell sprouts tendrils. Its power starts to isolate Peter from his friends.",
        "Secret Wars #8",
      ],
      [
        "Advanced 2.0",
        "Marvel’s Spider-Man 2 • 2023",
        "Redesigned paneling and mechanical arms give Peter more ways to fight beside Miles.",
        "A nod to the Iron Spider’s limbs",
      ],
    ],
  },
  {
    title: "The Ultimate",
    name: "Shameik Moore",
    year: 2018,
    world: "Animated Spider-Verse",
    color: "#e67bff",
    fact: "Miles paints his own emblem over a suit from the underground Spider-Cave.",
    story: [
      "Brooklyn artist Miles Morales sneaks into a tunnel to paint with Uncle Aaron. A spider marked 42 bites him beside his mural.",
      "Miles cannot make himself invisible on cue. Then his father speaks to him through a closed door, and he finally hears what he needs.",
      "Glass rises around his fingertips as he jumps. Later, when a whole society tells him how his father’s story must end, Miles writes his own.",
    ],
    credits: "Into the Spider-Verse (2018) / Across the Spider-Verse (2023)",
    people:
      "Rio and Jeff give Miles roots in Brooklyn. Aaron nurtures his art. Gwen and Peter B. Parker show him both the comfort and the limits of belonging.",
    stats: [
      "Mechanical web-shooters",
      "Bioelectric venom and camouflage",
      "Stealth and explosive contact strikes",
      "Quick with physics and dimensional clues",
      "New recruit to solo protector",
      "Web gear and improvised streetwear",
      "Artistic, independent",
      "Kingpin / The Spot / Prowler",
      "Risks belonging to the Spider Society to save his father",
      "Identity and self-determination",
    ],
    suits: [
      [
        "Store costume",
        "Into the Spider-Verse • 2018",
        "A loose red costume has no special equipment. It gives a grieving kid a way to show up.",
        "Peter’s original colors",
      ],
      [
        "Leap of faith",
        "Into the Spider-Verse • 2018",
        "Black fabric, red spray paint and sneakers. The venom strike is Miles’s own power.",
        "Ultimate Fallout #4",
      ],
      [
        "Brooklyn",
        "Across the Spider-Verse • 2023",
        "Long red side stripes frame a streamlined black silhouette for solo patrols.",
        "Miles’s Ultimate Comics black and red",
      ],
    ],
  },
];
