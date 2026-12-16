import anniversary from "@/public/occasion-anniversary.webp";
import babyShower from "@/public/occasion-baby-shower.webp";
import birthday from "@/public/occasion-birthday.webp";
import corporate from "@/public/occasion-corporate.webp";
import graduation from "@/public/occasion-graduation.webp";
import wedding from "@/public/occasion-wedding.webp";
import blueDrip from "@/public/signature-blue-drip.jpg";
import cherryDrip from "@/public/signature-cherry-drip.jpg";
import grapeDrip from "@/public/signature-grape-drip.jpg";

export const site = {
  name: "Urban Slice Cakes",
  // Vercel supplies the address the site is really served from, including a custom domain once one is added.
  url: `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "www.urbanslicecake.com"}`,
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
    tone: "birthday",
    request: "a birthday cake",
    action: "Ask about birthday cakes",
    copy: "Their name and your message, piped on top by hand.",
    image: birthday,
    alt: "White birthday cake with a chocolate drip, cream rosettes, gold pearls and a piped birthday message",
  },
  {
    name: "Weddings",
    tone: "wedding",
    request: "a wedding cake",
    action: "Ask about wedding cakes",
    copy: "Tall, clean and elegant, with soft piping and touches of gold.",
    image: wedding,
    alt: "Tall white cake with a dark chocolate drip, piped cream, gold pearls and a small gold plaque",
  },
  {
    name: "Graduation",
    tone: "graduation",
    request: "a graduation cake",
    action: "Ask about graduation cakes",
    copy: "Something rich for the late nights that got them here.",
    image: graduation,
    alt: "Chocolate cake with piped chocolate rosettes, gold sprinkles and a dark chocolate drip",
  },
  {
    name: "Baby showers",
    tone: "baby-shower",
    request: "a baby shower cake",
    action: "Ask about baby shower cakes",
    copy: "Soft colours, piped edges and a little sparkle.",
    image: babyShower,
    alt: "Peach and white striped cake with piped rosettes and silver pearls",
  },
  {
    name: "Corporate",
    tone: "corporate",
    request: "a cake for a corporate event",
    action: "Ask about corporate cakes",
    copy: "Tell us how many people, and we’ll plan around them.",
    image: corporate,
    alt: "Dark chocolate cake covered in chocolate shavings with coffee-coloured cream rosettes",
  },
  {
    name: "Anniversaries",
    tone: "anniversary",
    request: "an anniversary cake",
    action: "Ask about anniversary cakes",
    copy: "Red, white and made to be shared by two. Or twenty.",
    image: anniversary,
    alt: "White cream cake with a red drip, red chocolate pieces, cherries and gold pearls",
  },
];

export const signatures = [
  {
    name: "Blue Drip",
    copy: "Sky-blue cream and a chocolate drip, piled high with grapes, strawberries and chocolates.",
    image: blueDrip,
    alt: "Blue cream cake with a chocolate drip, topped with green grapes, strawberries, chocolate and a gold Happy Birthday topper",
  },
  {
    name: "Grape & Chocolate",
    copy: "Textured white cream with a chocolate drip, red and green grapes and chocolate hearts.",
    image: grapeDrip,
    alt: "Textured white cake with a chocolate drip, red and green grapes, chocolate hearts and a gold Happy Birthday topper",
  },
  {
    name: "Cherry Red",
    copy: "A glossy red drip with cherries, red chocolate and gold pearls, and your message on top.",
    image: cherryDrip,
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
