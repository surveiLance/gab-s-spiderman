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
};
