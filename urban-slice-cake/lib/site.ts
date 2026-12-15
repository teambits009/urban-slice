export const site = {
  name: "Urban Slice Cakes",
  email: "support@urbanslicecakes.com",
  phone: "+254 745 104 413",
  phoneHref: "tel:+254745104413",
  whatsapp: "254745104413",
  street: "South B, Zanzibar Road",
  city: "Nairobi, Kenya",
  instagram: "https://www.instagram.com/urban.slicecakes/",
  facebook: "https://www.facebook.com/urban.slicecakes/",
} as const;

export type Topping = "berry" | "citrus" | "shard" | "dollop" | "petal" | "mango";

export type Flavour = {
  id: string;
  name: string;
  note: string;
  sponge: string;
  filling: string;
  icing: string;
  shine: string;
  toppings: [Topping, Topping, Topping];
};

export const flavours: Flavour[] = [
  {
    id: "strawberry",
    name: "Strawberry",
    note: "Bright, sweet berry notes.",
    sponge: "#8f2f00",
    filling: "#ffe100",
    icing: "#ff5a8c",
    shine: "#ff9dbb",
    toppings: ["shard", "dollop", "berry"],
  },
  {
    id: "vanilla",
    name: "Vanilla",
    note: "Soft, mellow and timeless.",
    sponge: "#f0c25c",
    filling: "#ffffff",
    icing: "#fff3cf",
    shine: "#ffffff",
    toppings: ["dollop", "berry", "dollop"],
  },
  {
    id: "chocolate",
    name: "Chocolate",
    note: "Deep cocoa richness with a smooth finish.",
    sponge: "#b5541c",
    filling: "#f7d9b0",
    icing: "#7a2f10",
    shine: "#b3623a",
    toppings: ["shard", "dollop", "shard"],
  },
  {
    id: "red-velvet",
    name: "Red velvet",
    note: "Gentle cocoa with a delicate tang.",
    sponge: "#d3122c",
    filling: "#fff6ea",
    icing: "#ffffff",
    shine: "#ffdfe4",
    toppings: ["berry", "dollop", "berry"],
  },
  {
    id: "lemon",
    name: "Lemon",
    note: "Fresh citrus with a light finish.",
    sponge: "#ffc93d",
    filling: "#ffffff",
    icing: "#ffe94a",
    shine: "#fffbd0",
    toppings: ["citrus", "dollop", "citrus"],
  },
  {
    id: "marble",
    name: "Marble",
    note: "A beautiful swirl of vanilla and chocolate.",
    sponge: "#f0cf8e",
    filling: "#7a2f10",
    icing: "#8f4420",
    shine: "#c98258",
    toppings: ["shard", "dollop", "dollop"],
  },
  {
    id: "pistachio-rose",
    name: "Pistachio rose",
    note: "Toasty pistachio with a delicate floral finish.",
    sponge: "#93b13a",
    filling: "#ffc2d4",
    icing: "#d3e48a",
    shine: "#f2fac6",
    toppings: ["petal", "dollop", "petal"],
  },
  {
    id: "coconut-mango",
    name: "Coconut mango",
    note: "Juicy mango layered with soft coconut cream.",
    sponge: "#ffa51f",
    filling: "#ffe100",
    icing: "#ffffff",
    shine: "#ffeec2",
    toppings: ["mango", "dollop", "mango"],
  },
  {
    id: "salted-caramel",
    name: "Salted caramel",
    note: "Buttery caramel balanced with a little sea salt.",
    sponge: "#f2cf8a",
    filling: "#fff3cf",
    icing: "#d9741a",
    shine: "#ffb866",
    toppings: ["shard", "dollop", "shard"],
  },
];

export const occasions = [
  { id: "birthday", name: "Birthdays", label: "Birthday", note: "Make their day unforgettable with a cake made just for them." },
  { id: "graduation", name: "Graduations", label: "Graduation", note: "Celebrate every late night, big dream and well-earned milestone." },
  { id: "wedding", name: "Weddings", label: "Wedding", note: "A beautiful centrepiece for the beginning of your forever." },
  { id: "corporate", name: "Corporate", label: "Corporate event", note: "Bring the team together with something worth celebrating." },
  { id: "baby-shower", name: "Baby showers", label: "Baby shower", note: "Welcome a little one with a cake full of sweetness." },
  { id: "anniversary", name: "Anniversaries", label: "Anniversary", note: "Toast to every year, every memory and all the years ahead." },
] as const;

export const designs = [
  { id: "botanical", name: "Botanical Edit", note: "A garden-inspired showstopper, finished with edible blooms and painterly leaves." },
  { id: "midnight", name: "Midnight Cocoa", note: "Deep chocolate, satin ganache and a little edible gold for the after-dark cake lover." },
  { id: "sculpted", name: "Sculpted Celebration", note: "A modern silhouette with hand-shaped details in warm, expressive colour." },
] as const;

export type OccasionId = (typeof occasions)[number]["id"];
export type DesignId = (typeof designs)[number]["id"];

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
