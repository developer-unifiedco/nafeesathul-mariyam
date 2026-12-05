// Fictional house fragrances and AED prices for the storefront demo.
export type BottleVariant = {
  sku: string;
  size: number;
  price: number;
};

export type Fragrance = {
  id: string;
  name: string;
  family: string;
  defaultSize: number;
  variants: BottleVariant[];
  notes: [string, string, string];
  image: string;
};

function perfume(
  id: string,
  name: string,
  family: string,
  price: number,
  notes: Fragrance["notes"],
): Fragrance {
  return {
    id,
    name,
    family,
    defaultSize: 75,
    variants: [
      { sku: id + "-50", size: 50, price: Math.round(price * 0.75 / 5) * 5 },
      { sku: id + "-75", size: 75, price },
      { sku: id + "-100", size: 100, price: Math.round(price * 1.25 / 5) * 5 },
    ],
    notes,
    image: `/fragrances/${id}.webp`,
  };
}

const bottles = {
  oud: perfume("oud", "Oud Nocturne", "Woody amber", 320, [
    "Black pepper",
    "Smoked oud",
    "Golden amber",
  ]),
  saffron: perfume("saffron", "Saffron Dusk", "Warm spice", 295, [
    "Saffron",
    "Iris",
    "Sandalwood",
  ]),
  rose: perfume("rose", "Rose Veil", "Soft floral", 280, [
    "Pink pepper",
    "Damask rose",
    "White musk",
  ]),
  neroli: perfume("neroli", "Neroli Linen", "Fresh citrus", 245, [
    "Bergamot",
    "Neroli",
    "White musk",
  ]),
  iris: perfume("iris", "Iris Silk", "Powdery floral", 265, [
    "Pear",
    "Iris",
    "Ambrette",
  ]),
  cedar: perfume("cedar", "Cedar Suede", "Dry woods", 290, [
    "Cardamom",
    "Cedar",
    "Suede",
  ]),
  tea: perfume("tea", "White Tea", "Fresh green", 235, [
    "Lemon peel",
    "White tea",
    "Soft musk",
  ]),
  blossom: perfume("blossom", "Orange Blossom", "Citrus floral", 255, [
    "Mandarin",
    "Orange flower",
    "Musk",
  ]),
  vanilla: perfume("vanilla", "Vanilla Satin", "Soft amber", 285, [
    "Pink pepper",
    "Vanilla orchid",
    "Tonka",
  ]),
  royale: perfume("royale", "Oud Royale", "Spiced oud", 355, [
    "Saffron",
    "Agarwood",
    "Labdanum",
  ]),
  velvet: perfume("velvet", "Velvet Oud", "Warm woods", 335, [
    "Plum",
    "Rose",
    "Oud",
  ]),
  santal: perfume("santal", "Oud Santal", "Creamy woods", 325, [
    "Cardamom",
    "Pale oud",
    "Sandalwood",
  ]),
  gardenia: perfume("gardenia", "Gardenia Pearl", "White floral", 275, [
    "Green leaves",
    "Gardenia",
    "Cashmere wood",
  ]),
  amber: perfume("amber", "Amber Vinyl", "Spicy amber", 310, [
    "Ginger",
    "Black vanilla",
    "Amber resin",
  ]),
  jasmine: perfume("jasmine", "Jasmine Nuit", "Warm floral", 300, [
    "Bitter orange",
    "Jasmine",
    "Benzoin",
  ]),
};

export const fragrances = Object.values(bottles);

type HeroScene = {
  fragrance: Fragrance;
  bottleImage: string;
  noteImages: [string, string, string];
};

export const houseHero = {
  title: "Our house,",
  accent: "in notes.",
  introduction:
    "We compose our perfumes around the character of each ingredient. Explore three scents from our collection.",
  action: { label: "Explore our fragrances", href: "#categories" },
  backgroundImage: "/fragrances/hero/atelier-light.webp",
  scenes: [
    {
      fragrance: bottles.oud,
      bottleImage: "/fragrances/hero/oud-bottle.webp",
      noteImages: [
        "/fragrances/hero/black-pepper.webp",
        "/fragrances/hero/oud-wood.webp",
        "/fragrances/hero/amber-resin.webp",
      ],
    },
    {
      fragrance: bottles.tea,
      bottleImage: "/fragrances/hero/tea-bottle.webp",
      noteImages: [
        "/fragrances/hero/lemon-peel.webp",
        "/fragrances/hero/tea-leaves.webp",
        "/fragrances/hero/soft-musk.webp",
      ],
    },
    {
      fragrance: bottles.vanilla,
      bottleImage: "/fragrances/hero/vanilla-bottle.webp",
      noteImages: [
        "/fragrances/hero/pink-pepper.webp",
        "/fragrances/hero/vanilla-orchid.webp",
        "/fragrances/hero/tonka.webp",
      ],
    },
  ] as HeroScene[],
};
export const spotlight = bottles.saffron;
export const bestsellers = [
  bottles.oud,
  bottles.rose,
  bottles.royale,
  bottles.neroli,
];
export const newArrivals = [
  bottles.saffron,
  bottles.iris,
  bottles.amber,
  bottles.jasmine,
];

export type Edit = {
  id: string;
  name: string;
  image: string;
  products: Fragrance[];
};
export const edits: Edit[] = [
  {
    id: "for-him",
    name: "For him",
    image: "him-editorial",
    products: [bottles.cedar, bottles.oud, bottles.santal, bottles.neroli],
  },
  {
    id: "for-her",
    name: "For her",
    image: "her-editorial",
    products: [bottles.iris, bottles.vanilla, bottles.rose, bottles.gardenia],
  },
  {
    id: "oud",
    name: "Oud",
    image: "campaign",
    products: [bottles.royale, bottles.velvet, bottles.santal, bottles.oud],
  },
  {
    id: "floral",
    name: "Floral",
    image: "materials",
    products: [
      bottles.rose,
      bottles.gardenia,
      bottles.iris,
      bottles.jasmine,
      bottles.blossom,
    ],
  },
  {
    id: "daily-wear",
    name: "Daily wear",
    image: "tea",
    products: [
      bottles.tea,
      bottles.neroli,
      bottles.blossom,
      bottles.iris,
      bottles.santal,
    ],
  },
  {
    id: "date-night",
    name: "Date night",
    image: "date-editorial",
    products: [bottles.vanilla, bottles.velvet, bottles.rose, bottles.jasmine],
  },
  {
    id: "party",
    name: "Party",
    image: "party-editorial",
    products: [
      bottles.amber,
      bottles.saffron,
      bottles.royale,
      bottles.jasmine,
      bottles.velvet,
      bottles.oud,
    ],
  },
];
