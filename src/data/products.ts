export type ProductCategory = "whey" | "creatine" | "vitamines";
export type ProductOrigin = "USA" | "Europe";

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  origin: ProductOrigin;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
}

export const productCategories: { id: ProductCategory; label: string }[] = [
  { id: "whey", label: "Whey Protéine" },
  { id: "creatine", label: "Créatine" },
  { id: "vitamines", label: "Vitamines" }
];

export const productOrigins: { id: ProductOrigin; label: string }[] = [
  { id: "USA", label: "USA" },
  { id: "Europe", label: "Europe" }
];

export const products: Product[] = [
  {
    id: 1,
    name: "Optimum Nutrition Gold Standard Whey",
    category: "whey",
    origin: "USA",
    price: 18999,
    image:
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=640&q=80",
    rating: 5,
    reviews: 128,
    description: "Whey ultra-premium avec 24g de protéine par portion, digestion rapide et goût chocolat intense."
  },
  {
    id: 2,
    name: "MyProtein Impact Whey Isolate",
    category: "whey",
    origin: "Europe",
    price: 17999,
    image:
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=640&q=80",
    rating: 5,
    reviews: 93,
    description: "Isolate à filtration multi-étapes, 90% de protéine pure, zéro sucre ajouté."
  },
  {
    id: 3,
    name: "Creapure Micronized Creatine",
    category: "creatine",
    origin: "Europe",
    price: 12999,
    image:
      "https://images.unsplash.com/photo-1586402187821-0d62f310dabe?auto=format&fit=crop&w=640&q=80",
    rating: 5,
    reviews: 76,
    description: "Créatine 100% Creapure, micronisation extrême pour une absorption parfaite."
  },
  {
    id: 4,
    name: "MuscleTech Platinum Creatine",
    category: "creatine",
    origin: "USA",
    price: 13999,
    image:
      "https://images.unsplash.com/photo-1586402187821-0d62f310dabe?auto=format&fit=crop&w=640&q=80",
    rating: 5,
    reviews: 101,
    description: "Formule créatine monohydrate ultra pure 5g par portion, résultats scientifiquement prouvés."
  },
  {
    id: 5,
    name: "Solgar Formula VM-75",
    category: "vitamines",
    origin: "Europe",
    price: 11999,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=640&q=80",
    rating: 5,
    reviews: 65,
    description: "Complexe multivitaminé avancé pour énergie durable et immunité renforcée."
  },
  {
    id: 6,
    name: "Animal Pak Performance",
    category: "vitamines",
    origin: "USA",
    price: 14999,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=640&q=80",
    rating: 5,
    reviews: 84,
    description: "Formule iconique 11-tablets pour athlètes exigeants, couverture micronutritionnelle totale."
  }
];
