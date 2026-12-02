import bottle1000mlImg from "../assets/bottle-1000ml.png";
import bottle500mlImg from "../assets/bottle-500ml.png";

export type PageRoute = "honey" | "about" | "contact";

export interface ProductVariant {
  id: "large" | "small";
  name: string;
  sizeLabel: string;
  price: number;
  rating: number;
  description: string;
  image: string;
}

export const PRODUCT_VARIANTS: ProductVariant[] = [
  {
    id: "large",
    name: "RAASNEY'S HONEY",
    sizeLabel: "1000ml",
    price: 200,
    rating: 4.8,
    description:
      "Each 1000ml bottle is carefully harvested and curated to preserve the authentic essence of floral origins, offering a taste that is both refined and naturally rich.",
    image: bottle1000mlImg,
  },
  {
    id: "small",
    name: "RAASNEY'S HONEY",
    sizeLabel: "500ml",
    price: 120,
    rating: 4.8,
    description:
      "Each 500ml bottle is carefully harvested and curated to preserve the authentic essence of floral origins, offering a taste that is both refined and naturally rich.",
    image: bottle500mlImg,
  },
];

export const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: "honey", label: "Honey" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact Us" },
];

export const ABOUT_BENEFITS = [
  {
    title: "NON-PERISHABLE",
    description: "Honey does not spoil or expire because of its low moisture.",
  },
  {
    title: "RAW BENEFITS",
    description: "Raw honey contains natural antioxidants.",
  },
  {
    title: "PURE ENERGY",
    description: "Honey is a natural, easily absorbed energy source.",
  },
];

export interface MomoOperator {
  id: "mtn" | "telecel" | "airteltigo";
  label: string;
  badgeColor: string;
  textColor: string;
  shortCode: string;
}

export const MOMO_OPERATORS: MomoOperator[] = [
  {
    id: "mtn",
    label: "MTN",
    badgeColor: "#FFCC00",
    textColor: "#201F1E",
    shortCode: "MTN",
  },
  {
    id: "telecel",
    label: "TELECEL",
    badgeColor: "#E60000",
    textColor: "#FFFFFF",
    shortCode: "TCL",
  },
  {
    id: "airteltigo",
    label: "AIRTELTIGO",
    badgeColor: "#0055A5",
    textColor: "#FFFFFF",
    shortCode: "AT",
  },
];
