import blueDrip from "@/public/signature-blue-drip.jpg";
import cherry from "@/public/signature-cherry-drip.jpg";
import chocolate from "@/public/gallery-chocolate.jpg";
import grapeDrip from "@/public/signature-grape-drip.jpg";
import peach from "@/public/gallery-peach.jpg";
import redGrape from "@/public/hero-cake.jpg";
import rosettes from "@/public/gallery-rosettes.jpg";
import swirl from "@/public/gallery-swirl.jpg";
import whiteGold from "@/public/gallery-white-gold.jpg";

export const galleryStyles = [
  { value: "all", label: "All cakes" },
  { value: "drip", label: "Drip" },
  { value: "fruit", label: "Fruit-topped" },
  { value: "chocolate", label: "Chocolate" },
  { value: "message", label: "With a message" },
  { value: "classic", label: "Simple & classic" },
];

export const gallery = [
  {
    name: "Blue Drip",
    styles: ["drip", "fruit"],
    image: blueDrip,
    alt: "Blue cream cake with a chocolate drip, green grapes, strawberries, chocolate and a gold topper",
  },
  {
    name: "Rosettes & Gold Pearls",
    styles: ["drip", "message"],
    image: rosettes,
    alt: "Round white cake with a chocolate drip, cream rosettes, gold pearls and a piped birthday message",
  },
  {
    name: "Red Grape Drip",
    styles: ["drip", "fruit"],
    image: redGrape,
    alt: "Tall white cake with a milk chocolate drip, red grapes, chocolate pieces and wafer rolls",
  },
  {
    name: "Black & White Swirl",
    styles: ["message", "chocolate"],
    image: swirl,
    alt: "Cream cake covered in dark chocolate swirls, with gold-brushed chocolate discs and a piped birthday message",
  },
  {
    name: "Cherry Red",
    styles: ["drip", "message", "fruit"],
    image: cherry,
    alt: "White cream cake with a red drip, cherries, red chocolate, gold pearls and a piped birthday message",
  },
  {
    name: "Chocolate Rosette",
    styles: ["drip", "chocolate"],
    image: chocolate,
    alt: "Chocolate cake with piped chocolate rosettes, gold sprinkles and a dark chocolate drip",
  },
  {
    name: "White & Gold",
    styles: ["drip", "classic"],
    image: whiteGold,
    alt: "Tall white cake with a dark chocolate drip, piped cream, gold pearls and a small gold plaque",
  },
  {
    name: "Grape & Chocolate",
    styles: ["drip", "fruit", "chocolate"],
    image: grapeDrip,
    alt: "Textured white cake with a chocolate drip, red and green grapes and chocolate hearts",
  },
  {
    name: "Peach & Pearl",
    styles: ["classic"],
    image: peach,
    alt: "Peach and white striped cake with piped rosettes and silver pearls",
  },
];
