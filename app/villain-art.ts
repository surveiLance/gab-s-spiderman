// Pictures shown in each villain's file, keyed by "versionIndex:alias".
// Set `frame` to a caption for photos without a transparent background;
// they get a comic-book frame. Transparent PNGs are shown as cutouts.
type VillainImage = { src: string; alt: string; frame?: string };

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
  ],
};
