export const site = {
  name: "Urban Slice Cakes",
  url: "https://urbanslicecakes.com",
  email: "support@urbanslicecakes.com",
  phone: "+254 745 104 413",
  phoneHref: "tel:+254745104413",
  whatsapp: "254745104413",
  map: "https://www.google.com/maps/dir/?api=1&destination=Zanzibar+Rd%2C+South+B%2C+Nairobi",
  mapEmbed: "https://www.google.com/maps?q=Zanzibar+Rd%2C+South+B%2C+Nairobi&z=16&output=embed",
  instagram: "https://www.instagram.com/urban.slicecakes/",
  facebook: "https://www.facebook.com/urban.slicecakes/",
} as const;

/** Link props that open a WhatsApp chat with the message already written. */
export function whatsapp(message: string) {
  return {
    href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`,
    target: "_blank",
    rel: "noopener noreferrer",
  };
}

export const orderMessage = "Hello Urban Slice, I'd love to order a cake.";

export const orderingFacts = [
  {
    title: "Give us 24 hours",
    copy: "Order at least a day ahead. For weddings and tiered cakes, the earlier you message us the better.",
  },
  {
    title: "Get your quote on WhatsApp",
    copy: "The price depends on size and design. Tell us what you have in mind and we’ll confirm it before you commit.",
  },
  {
    title: "Pick up or get it delivered",
    copy: "Collect from South B, Zanzibar Road, where we’re open 24/7, or have it delivered within Nairobi. We’ll confirm the fee for your area.",
  },
];

export const occasions = [
  {
    name: "Birthdays",
    request: "a birthday cake",
    label: "Enquire about birthday cakes",
    copy: "Make their day unforgettable with a cake made just for them.",
    image: "/occasion-birthday.jpg",
    alt: "White birthday cake with a chocolate drip, cream rosettes, gold pearls and a piped birthday message",
  },
  {
    name: "Graduation",
    request: "a graduation cake",
    label: "Enquire about graduation cakes",
    copy: "Celebrate every late night, big dream, and well-earned milestone.",
    image: "/occasion-graduation.jpg",
    alt: "Cream cake piped with glossy chocolate swirls and topped with gold-brushed chocolate discs",
  },
  {
    name: "Weddings",
    request: "a wedding cake",
    label: "Enquire about wedding cakes",
    copy: "A beautiful centrepiece for the beginning of your forever.",
    image: "/occasion-wedding.jpg",
    alt: "Tall white cake with a dark chocolate drip, piped cream, gold pearls and a small gold plaque",
  },
  {
    name: "Corporate",
    request: "a cake for a corporate event",
    label: "Enquire about corporate cakes",
    copy: "Bring the team together with something worth celebrating.",
    image: "/occasion-corporate.jpg",
    alt: "Chocolate cake with piped chocolate rosettes and a dark chocolate drip",
  },
  {
    name: "Baby showers",
    request: "a baby shower cake",
    label: "Enquire about baby shower cakes",
    copy: "Welcome a little one with a cake full of sweetness.",
    image: "/occasion-baby-shower.jpg",
    alt: "Peach and white striped cake with piped rosettes and silver pearls",
  },
  {
    name: "Anniversaries",
    request: "an anniversary cake",
    label: "Enquire about anniversary cakes",
    copy: "Toast to every year, every memory, and all the years ahead.",
    image: "/occasion-anniversary.jpg",
    alt: "White cream cake with red chocolate pieces, cherries and gold pearls",
  },
];

export const signatures = [
  {
    name: "Blue Drip",
    copy: "Sky-blue cream and a chocolate drip, piled high with grapes, strawberries and chocolates.",
    image: "/signature-blue-drip.jpg",
    alt: "Blue cream cake with a chocolate drip, topped with green grapes, strawberries, chocolate and a gold Happy Birthday topper",
  },
  {
    name: "Grape & Chocolate",
    copy: "Textured white cream with a chocolate drip, red and green grapes and chocolate hearts.",
    image: "/signature-grape-drip.jpg",
    alt: "Textured white cake with a chocolate drip, red and green grapes, chocolate hearts and a gold Happy Birthday topper",
  },
  {
    name: "Cherry Red",
    copy: "A glossy red drip with cherries, red chocolate and gold pearls, and your message on top.",
    image: "/signature-cherry-drip.jpg",
    alt: "White cream cake with a red drip, cherries, red chocolate, gold pearls and a piped birthday message",
  },
];

export const flavours = [
  "Chocolate",
  "Black forest",
  "White forest",
  "Vanilla",
  "Red velvet",
  "Strawberry",
  "Lemon",
  "Marble",
  "Mocha",
  "Blueberry",
  "Pistachio rose",
  "Coconut mango",
  "Salted caramel",
];
