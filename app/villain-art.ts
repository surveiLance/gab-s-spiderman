// Pictures shown in each villain's file, keyed by "versionIndex:alias".
// Set `frame` to a caption for photos without a transparent background;
// they get a comic-book frame. Transparent PNGs are shown as cutouts.
type VillainImage = { src: string; alt: string; frame?: string; dark?: boolean };

export const villainArt: Record<string, VillainImage[]> = {
  "0:The Green Goblin": [
    {
      src: "/villains/tobey/green-goblin-01.jpg",
      alt: "The Green Goblin gripping Spider-Man's masked head",
      frame: "The Green Goblin",
    },
    {
      src: "/villains/tobey/green-goblin-02.png",
      alt: "The Green Goblin riding his glider",
    },
    {
      src: "/villains/tobey/green-goblin-03.jpg",
      alt: "Norman Osborn smiling outside in a suit",
      frame: "Norman Osborn",
    },
  ],
  "0:Doctor Octopus": [
    {
      src: "/villains/tobey/doctor-octopus-01.jpg",
      alt: "Doctor Octopus fighting Spider-Man on top of a train",
      frame: "Doctor Octopus",
    },
    {
      src: "/villains/tobey/doctor-octopus-02.png",
      alt: "Doctor Octopus with his four mechanical arms spread",
    },
    {
      src: "/villains/tobey/doctor-octopus-03.jpg",
      alt: "Doctor Octopus in profile surrounded by his arms",
      frame: "Doctor Octopus",
    },
  ],
  "0:The New Goblin": [
    {
      src: "/villains/tobey/new-goblin-01.jpg",
      alt: "Harry Osborn standing over Spider-Man",
      frame: "The New Goblin",
    },
    {
      src: "/villains/tobey/new-goblin-02.png",
      alt: "The New Goblin riding his board with bombs in hand",
    },
    {
      src: "/villains/tobey/new-goblin-03.jpg",
      alt: "Harry Osborn glaring from a rooftop at night",
      frame: "The New Goblin",
    },
  ],
  "0:Sandman": [
    {
      src: "/villains/tobey/sandman-01.jpg",
      alt: "A giant Sandman facing Spider-Man",
      frame: "Sandman",
    },
    {
      src: "/villains/tobey/sandman-02.png",
      alt: "Flint Marko walking with one arm turned to sand",
    },
    {
      src: "/villains/tobey/sandman-03.jpg",
      alt: "Flint Marko swinging a spiked fist of sand",
      frame: "Sandman",
    },
  ],
  "0:Venom": [
    {
      src: "/villains/tobey/venom-01.jpg",
      alt: "Venom roaring with his claws raised",
      frame: "Venom",
    },
    {
      src: "/villains/tobey/venom-02.png",
      alt: "Venom crouching with his tongue out",
    },
    {
      src: "/villains/tobey/venom-03.jpg",
      alt: "Eddie Brock with the symbiote pulled back from his face",
      frame: "Venom",
    },
  ],
  "1:The Lizard": [
    {
      src: "/villains/andrew/lizard-01.jpg",
      alt: "The Lizard reaching for Spider-Man",
      frame: "The Lizard",
    },
    {
      src: "/villains/andrew/lizard-02.png",
      alt: "The Lizard crouching with his tail raised",
    },
    {
      src: "/villains/andrew/lizard-03.jpg",
      alt: "Close view of the Lizard grinning",
      frame: "The Lizard",
    },
  ],
  "1:Electro": [
    {
      src: "/villains/andrew/electro-01.jpg",
      alt: "Electro throwing lightning, reflected in Spider-Man's eye",
      frame: "Electro",
    },
    {
      src: "/villains/andrew/electro-02.png",
      alt: "Electro in his suit with charged hands",
    },
    {
      src: "/villains/andrew/electro-03.jpg",
      alt: "Hooded Max Dillon glowing blue in Times Square",
      frame: "Electro",
    },
  ],
  "1:Green Goblin": [
    {
      src: "/villains/andrew/green-goblin-01.jpg",
      alt: "Harry Osborn fighting Spider-Man among clock gears",
      frame: "Green Goblin",
    },
    {
      src: "/villains/andrew/green-goblin-02.png",
      alt: "Harry Osborn's Green Goblin riding his glider",
    },
    {
      src: "/villains/andrew/green-goblin-03.jpg",
      alt: "Close view of Harry Osborn as the Green Goblin, grinning",
      frame: "Green Goblin",
    },
  ],
  "1:Rhino": [
    {
      src: "/villains/andrew/rhino-01.jpg",
      alt: "Spider-Man swinging past the charging Rhino amid explosions",
      frame: "Rhino",
    },
    {
      src: "/villains/andrew/rhino-02.png",
      alt: "The Rhino armor charging",
    },
    {
      src: "/villains/andrew/rhino-03.jpg",
      alt: "The Rhino standing in a wrecked street",
      frame: "Rhino",
    },
  ],
  "2:Vulture": [
    {
      src: "/villains/tom/vulture-01.jpg",
      alt: "Painting of the Vulture facing Spider-Man among flames",
      frame: "Vulture",
    },
    {
      src: "/villains/tom/vulture-02.png",
      alt: "The Vulture with his wings spread",
    },
    {
      src: "/villains/tom/vulture-03.jpg",
      alt: "The masked Vulture with glowing green eyes",
      frame: "Vulture",
    },
  ],
  "2:Shocker": [
    {
      src: "/villains/tom/shocker-01.jpg",
      alt: "A Shocker blasting Spider-Man beside a van",
      frame: "Shocker",
    },
    {
      src: "/villains/tom/shocker-02.png",
      alt: "Herman Schultz raising the Shocker gauntlet",
    },
    {
      src: "/villains/tom/shocker-03.jpg",
      alt: "Both Shockers holding their weapons",
      frame: "Shocker",
    },
  ],
  "2:Thanos": [
    {
      src: "/villains/tom/thanos-01.jpg",
      alt: "Spider-Man leaping at Thanos on Titan",
      frame: "Thanos",
    },
    {
      src: "/villains/tom/thanos-02.png",
      alt: "Thanos wearing the Infinity Gauntlet",
    },
    {
      src: "/villains/tom/thanos-03.jpg",
      alt: "Close view of Thanos in gold armor",
      frame: "Thanos",
    },
  ],
  "2:Mysterio": [
    {
      src: "/villains/tom/mysterio-01.jpg",
      alt: "Quentin Beck standing with Peter Parker",
      frame: "Mysterio",
    },
    {
      src: "/villains/tom/mysterio-02.png",
      alt: "Mysterio in full costume with his globe helmet",
    },
    {
      src: "/villains/tom/mysterio-03.jpg",
      alt: "Mysterio casting green smoke",
      frame: "Mysterio",
    },
  ],
  "2:Green Goblin": [
    {
      src: "/villains/tom/green-goblin-01.jpg",
      alt: "Peter Parker confronting Norman Osborn",
      frame: "Green Goblin",
    },
    {
      src: "/villains/tom/green-goblin-02.png",
      alt: "The hooded Green Goblin riding his glider",
    },
    {
      src: "/villains/tom/green-goblin-03.jpg",
      alt: "The armored Green Goblin flying through smoke",
      frame: "Green Goblin",
    },
  ],
  "2:Doctor Octopus": [
    {
      src: "/villains/tom/doctor-octopus-01.jpg",
      alt: "Doctor Octopus holding Spider-Man in his arms",
      frame: "Doctor Octopus",
    },
    {
      src: "/villains/tom/doctor-octopus-02.png",
      alt: "Doctor Octopus ready to fight with his four arms",
    },
    {
      src: "/villains/tom/doctor-octopus-03.jpg",
      alt: "Otto Octavius smiling in his dark coat",
      frame: "Doctor Octopus",
    },
  ],
  "2:Electro": [
    {
      src: "/villains/tom/electro-01.jpg",
      alt: "Spider-Man holding a device while Electro hovers behind",
      frame: "Electro",
    },
    {
      src: "/villains/tom/electro-02.png",
      alt: "Electro in his harness with yellow lightning",
    },
    {
      src: "/villains/tom/electro-03.jpg",
      alt: "Max Dillon powered up with the arc reactor",
      frame: "Electro",
    },
  ],
  "2:Sandman": [
    {
      src: "/villains/tom/sandman-01.jpg",
      alt: "A giant Sandman holding Spider-Man beside scaffolding",
      frame: "Sandman",
    },
    {
      src: "/villains/tom/sandman-02.png",
      alt: "Flint Marko in his full sand body",
    },
    {
      src: "/villains/tom/sandman-03.jpg",
      alt: "Sandman sitting on a couch",
      frame: "Sandman",
    },
  ],
  "2:The Lizard": [
    {
      src: "/villains/tom/lizard-01.jpg",
      alt: "The Lizard pinning Spider-Man on scaffolding",
      frame: "The Lizard",
    },
    {
      src: "/villains/tom/lizard-02.png",
      alt: "The Lizard crouching with his mouth open",
    },
    {
      src: "/villains/tom/lizard-03.jpg",
      alt: "The Lizard grinning in a dark cell",
      frame: "The Lizard",
    },
  ],
  "3:Mister Negative": [
    {
      src: "/villains/yuri/mister-negative-01.jpg",
      alt: "Mister Negative fighting Spider-Man on a subway train",
      frame: "Mister Negative",
    },
    {
      src: "/villains/yuri/mister-negative-02.png",
      dark: true, // white figure needs a dark backdrop
      alt: "Mister Negative leaping with his dark sword",
    },
    {
      src: "/villains/yuri/mister-negative-03.jpg",
      alt: "Martin Li with glowing eyes beside an Inner Demon",
      frame: "Mister Negative",
    },
  ],
  "3:Electro": [
    {
      src: "/villains/yuri/electro-01.jpg",
      alt: "Spider-Man punching Electro amid sparks",
      frame: "Electro",
    },
    {
      src: "/villains/yuri/electro-02.png",
      alt: "Electro floating with lightning between his hands",
    },
    {
      src: "/villains/yuri/electro-03.jpg",
      alt: "Electro surrounded by yellow lightning",
      frame: "Electro",
    },
  ],
  "3:Vulture": [
    {
      src: "/villains/yuri/vulture-01.jpg",
      alt: "Spider-Man kicking the Vulture in green light",
      frame: "Vulture",
    },
    {
      src: "/villains/yuri/vulture-02.png",
      alt: "The Vulture swooping with wings spread",
    },
    {
      src: "/villains/yuri/vulture-03.jpg",
      alt: "The Vulture hovering over the city",
      frame: "Vulture",
    },
  ],
  "3:Rhino": [
    {
      src: "/villains/yuri/rhino-01.jpg",
      alt: "Spider-Man facing the Rhino in a shipping yard",
      frame: "Rhino",
    },
    {
      src: "/villains/yuri/rhino-02.png",
      alt: "The Rhino charging",
    },
    {
      src: "/villains/yuri/rhino-03.jpg",
      alt: "Close view of the armored Rhino",
      frame: "Rhino",
    },
  ],
  "3:Scorpion": [
    {
      src: "/villains/yuri/scorpion-01.jpg",
      alt: "The Scorpion wrapping his tail around Spider-Man",
      frame: "Scorpion",
    },
    {
      src: "/villains/yuri/scorpion-02.png",
      alt: "The Scorpion leaping with his tail raised",
    },
    {
      src: "/villains/yuri/scorpion-03.jpg",
      alt: "Close view of the Scorpion in his green armor",
      frame: "Scorpion",
    },
  ],
  "3:Doctor Octopus": [
    {
      src: "/villains/yuri/doctor-octopus-01.jpg",
      alt: "Doctor Octopus fighting Spider-Man on a skyscraper",
      frame: "Doctor Octopus",
    },
    {
      src: "/villains/yuri/doctor-octopus-02.png",
      alt: "Doctor Octopus with his four mechanical arms",
    },
    {
      src: "/villains/yuri/doctor-octopus-03.jpg",
      alt: "Close view of Otto Octavius in goggles",
      frame: "Doctor Octopus",
    },
  ],
  "3:Kingpin": [
    {
      src: "/villains/yuri/kingpin-01.jpg",
      alt: "Kingpin grabbing Spider-Man",
      frame: "Kingpin",
    },
    {
      src: "/villains/yuri/kingpin-02.png",
      alt: "Wilson Fisk standing in a dark suit",
    },
    {
      src: "/villains/yuri/kingpin-03.jpg",
      alt: "Wilson Fisk looking down in a purple striped tie",
      frame: "Kingpin",
    },
  ],
  "3:Tombstone": [
    {
      src: "/villains/yuri/tombstone-01.jpg",
      alt: "Tombstone with Spider-Man hanging behind him",
      frame: "Tombstone",
    },
    {
      src: "/villains/yuri/tombstone-02.png",
      alt: "Tombstone standing in a biker vest",
    },
    {
      src: "/villains/yuri/tombstone-03.jpg",
      alt: "Tombstone crouching in a workshop",
      frame: "Tombstone",
    },
  ],
  "3:Kraven the Hunter": [
    {
      src: "/villains/yuri/kraven-01.jpg",
      alt: "Spider-Man and Miles battling Kraven and his hunters",
      frame: "Kraven the Hunter",
    },
    {
      src: "/villains/yuri/kraven-02.png",
      alt: "Kraven the Hunter in his fur collar",
    },
    {
      src: "/villains/yuri/kraven-03.jpg",
      alt: "Kraven looking down, weapon in hand",
      frame: "Kraven the Hunter",
    },
  ],
  "3:Venom": [
    {
      src: "/villains/yuri/venom-01.jpg",
      alt: "Venom holding Spider-Man in the air",
      frame: "Venom",
    },
    {
      src: "/villains/yuri/venom-02.png",
      alt: "Venom crouched with claws out",
    },
    {
      src: "/villains/yuri/venom-03.jpg",
      alt: "Venom roaring",
      frame: "Venom",
    },
  ],
  "4:Kingpin": [
    {
      src: "/villains/miles/kingpin-01.jpg",
      alt: "Miles and Spider-Gwen facing Kingpin",
      frame: "Kingpin",
    },
    {
      src: "/villains/miles/kingpin-02.png",
      alt: "Kingpin in his black suit with a cane",
    },
    {
      src: "/villains/miles/kingpin-03.jpg",
      alt: "Kingpin smiling in the dark",
      frame: "Kingpin",
    },
  ],
  "4:Prowler": [
    {
      src: "/villains/miles/prowler-01.jpg",
      alt: "The Prowler confronting Peter B. Parker",
      frame: "Prowler",
    },
    {
      src: "/villains/miles/prowler-02.png",
      alt: "The Prowler lunging with his cape out",
    },
    {
      src: "/villains/miles/prowler-03.jpg",
      alt: "The Prowler raising a claw",
      frame: "Prowler",
    },
  ],
  "4:Doctor Octopus": [
    {
      src: "/villains/miles/olivia-octavius-01.jpg",
      alt: "Olivia Octavius leaping with her tentacles",
      frame: "Doctor Octopus",
    },
    {
      src: "/villains/miles/olivia-octavius-02.png",
      dark: true,
      alt: "Olivia Octavius floating on four tentacles",
    },
    {
      src: "/villains/miles/olivia-octavius-03.jpg",
      alt: "Olivia Octavius adjusting her glove",
      frame: "Doctor Octopus",
    },
  ],
  "4:Tombstone": [
    {
      src: "/villains/miles/tombstone-01.jpg",
      alt: "Spider-Man Noir swinging toward Tombstone",
      frame: "Tombstone",
    },
    {
      src: "/villains/miles/tombstone-02.png",
      alt: "Tombstone in a grey suit holding two pistols",
    },
    {
      src: "/villains/miles/tombstone-03.jpg",
      alt: "Tombstone scowling in a ballroom",
      frame: "Tombstone",
    },
  ],
  "4:The Spot": [
    {
      src: "/villains/miles/the-spot-01.jpg",
      alt: "Miles kicking into one of the Spot's portals",
      frame: "The Spot",
    },
    {
      src: "/villains/miles/the-spot-02.png",
      dark: true,
      alt: "The Spot holding a portal in his hand",
    },
    {
      src: "/villains/miles/the-spot-03.jpg",
      alt: "The Spot transformed, wild with energy",
      frame: "The Spot",
    },
  ],
  "4:Spider-Man 2099": [
    {
      src: "/villains/miles/spider-man-2099-01.jpg",
      alt: "Spider-Man 2099 lunging at Miles",
      frame: "Spider-Man 2099",
    },
    {
      src: "/villains/miles/spider-man-2099-02.png",
      alt: "Spider-Man 2099 swinging with claws out",
    },
    {
      src: "/villains/miles/spider-man-2099-03.jpg",
      alt: "Spider-Man 2099 glaring in red light",
      frame: "Spider-Man 2099",
    },
  ],
};
