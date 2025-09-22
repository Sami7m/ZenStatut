import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  X
} from "lucide-react";

import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "./components/ui/card";
import {
  productCategories,
  productOrigins,
  products,
  type Product,
  type ProductCategory,
  type ProductOrigin
} from "./data/products";

interface Slide {
  title: string;
  subtitle: string;
  description: string;
  origin: string;
  image: string;
  stats: string[];
}

const heroSlides: Slide[] = [
  {
    title: "Whey Protéine Premium",
    subtitle: "Performances Made in USA",
    description:
      "Boostez votre récupération musculaire avec des isolats certifiés et des goûts gourmands plébiscités par les athlètes d'élite.",
    origin: "USA",
    image:
      "https://images.unsplash.com/photo-1579721840641-012d9955c8f4?auto=format&fit=crop&w=960&q=80",
    stats: ["+24g de protéine/portion", "Isolate micro-filtré", "Zéro sucres ajoutés"]
  },
  {
    title: "Créatine Micronisée",
    subtitle: "Puissance Européenne",
    description:
      "Optimisez votre force explosive avec la créatine Creapure®, 100% pure et brevetée pour une assimilation maximale.",
    origin: "Europe",
    image:
      "https://images.unsplash.com/photo-1517637633369-e4ccff0b16c6?auto=format&fit=crop&w=960&q=80",
    stats: ["Qualité Creapure®", "Micronisation avancée", "+30% de force documentée"]
  },
  {
    title: "Vitamines & Minéraux",
    subtitle: "Formules Fonctionnelles",
    description:
      "Boost immunitaire et vitalité quotidienne grâce à des complexes multivitaminés pensés pour les sportifs exigeants.",
    origin: "Formules Avancées",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=960&q=80",
    stats: ["Immunité renforcée", "Absorption optimale", "Traçabilité internationale"]
  }
];

const navLinks = [
  { label: "Accueil", href: "#hero" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Comment acheter", href: "#process" },
  { label: "Témoignages", href: "#temoignages" },
  { label: "Contact", href: "#contact" }
];

const advantages = [
  {
    title: "100% Importé",
    description:
      "Des marques internationales officielles avec traçabilité et certificats d'authenticité.",
    icon: ShieldCheck
  },
  {
    title: "Livraison Express",
    description: "Commande préparée et livrée sur la Wilaya de Tizi Ouzou en 24-48h.",
    icon: Truck
  },
  {
    title: "Support 7j/7",
    description: "Coachs certifiés disponibles par WhatsApp pour toutes vos questions.",
    icon: Clock
  }
];

const steps = [
  {
    title: "Sélectionnez vos produits",
    description: "Ajoutez au panier ou contactez-nous directement via WhatsApp.",
    icon: Filter
  },
  {
    title: "Validation par WhatsApp",
    description:
      "Un conseiller confirme la commande, la disponibilité et le mode de livraison.",
    icon: MessageCircle
  },
  {
    title: "Paiement à la livraison",
    description: "Cash on Delivery disponible partout dans la Wilaya, sans frais cachés.",
    icon: CheckCircle2
  }
];

const testimonials = [
  {
    name: "Ahmed K.",
    city: "Tizi Ouzou",
    quote:
      "Service impeccable ! La whey est arrivée en 24h, emballage nickel et goût délicieux. Je recommande fort.",
    color: "from-emerald-400 to-emerald-600"
  },
  {
    name: "Sarah M.",
    city: "Azazga",
    quote:
      "Equipe super professionnelle. Ils ont pris le temps d'expliquer les doses créatine. Résultats visibles en 2 semaines.",
    color: "from-blue-400 to-blue-600"
  },
  {
    name: "Karim B.",
    city: "Draa Ben Khedda",
    quote:
      "Enfin un shop sérieux en Kabylie. Paiement à la livraison et vraie importation, je suis rassuré.",
    color: "from-slate-400 to-slate-600"
  }
];

const contacts = [
  {
    title: "Téléphone",
    detail: "+213 770 123 456",
    description: "Disponible de 8h à 20h, 7j/7",
    icon: Phone
  },
  {
    title: "WhatsApp",
    detail: "Commande directe",
    description: "Réponse en moins de 10 minutes",
    icon: MessageCircle
  },
  {
    title: "Zone de livraison",
    detail: "Wilaya de Tizi Ouzou",
    description: "Livraison offerte dès 10 000 DA",
    icon: MapPin
  }
];

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`h-4 w-4 ${index < rating ? "fill-brand-green text-brand-green" : "text-slate-300"}`}
        />
      ))}
    </div>
  );
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-DZ").format(price);
}

const HeroCarousel = ({
  activeIndex,
  onPrevious,
  onNext,
  onSelect
}: {
  activeIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}) => {
  const activeSlide = heroSlides[activeIndex];

  return (
    <section id="hero" className="relative overflow-hidden rounded-[2.5rem] bg-hero-grid p-8 pt-16 shadow-soft md:p-16">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="flex flex-col gap-6 text-slate-900">
          <Badge variant="success" className="w-fit bg-brand-green text-white">
            Nouveautés 2025
          </Badge>
          <div className="space-y-3">
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">
              {activeSlide.title}
            </h1>
            <p className="text-lg font-semibold text-brand-blue md:text-xl">
              {activeSlide.subtitle}
            </p>
            <p className="text-base text-slate-600 md:text-lg">
              {activeSlide.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {activeSlide.stats.map((stat) => (
              <Card
                key={stat}
                className="rounded-2xl border border-white/80 bg-white/80 px-5 py-4 shadow-subtle"
              >
                <p className="text-sm font-semibold text-slate-700">{stat}</p>
              </Card>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg" className="shadow-soft">
              Explorer la boutique
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Badge variant="info" className="font-medium">
              {activeSlide.origin}
            </Badge>
            <Badge variant="success" className="font-medium">
              100% Produits importés
            </Badge>
          </div>
        </div>

        <div className="relative flex flex-col items-center justify-center">
          <div className="relative w-full overflow-hidden rounded-[2rem] border border-white/70 bg-white/50 shadow-soft">
            <img
              src={`${activeSlide.image}&auto=compress`}
              alt={activeSlide.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute left-5 top-5 flex flex-col gap-2">
              <Badge className="bg-brand-green text-white">100% Importé</Badge>
              <Badge variant="info">Origine certifiée</Badge>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onPrevious} aria-label="Précédent">
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.title}
                  onClick={() => onSelect(index)}
                  className={`h-2.5 w-8 rounded-full transition ${
                    index === activeIndex ? "bg-brand-blue" : "bg-slate-200 hover:bg-slate-300"
                  }`}
                  aria-label={`Aller au slide ${index + 1}`}
                />
              ))}
            </div>
            <Button variant="ghost" size="icon" onClick={onNext} aria-label="Suivant">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ product, onAddToCart }: { product: Product; onAddToCart: () => void }) => {
  return (
    <Card className="h-full">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={`${product.image}&auto=compress`}
          alt={product.name}
          loading="lazy"
          className="h-52 w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex flex-col gap-2">
          <Badge className="bg-brand-green text-white">100% Importé</Badge>
          <Badge variant="info">{product.origin}</Badge>
        </div>
      </div>
      <CardHeader>
        <CardTitle className="text-xl leading-tight text-slate-900">
          {product.name}
        </CardTitle>
        <CardDescription>{product.description}</CardDescription>
      </CardHeader>
      <CardContent className="gap-3">
        <div className="flex items-center justify-between">
          <RatingStars rating={product.rating} />
          <span className="text-sm font-semibold text-slate-500">
            {product.reviews} avis
          </span>
        </div>
        <p className="text-2xl font-bold text-slate-900">
          {formatPrice(product.price)} <span className="text-base font-semibold">DA</span>
        </p>
      </CardContent>
      <CardFooter>
        <Badge variant="outline" className="capitalize">
          {product.category}
        </Badge>
        <Button onClick={onAddToCart} size="sm" className="px-5">
          <ShoppingCart className="h-4 w-4" />
          Ajouter au panier
        </Button>
      </CardFooter>
    </Card>
  );
};

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | "all">("all");
  const [originFilter, setOriginFilter] = useState<ProductOrigin | "all">("all");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const byCategory = categoryFilter === "all" || product.category === categoryFilter;
        const byOrigin = originFilter === "all" || product.origin === originFilter;
        return byCategory && byOrigin;
      }),
    [categoryFilter, originFilter]
  );

  const handleAddToCart = () => setCartCount((count) => count + 1);

  const handlePrevious = () =>
    setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const handleNext = () => setActiveSlide((prev) => (prev + 1) % heroSlides.length);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all ${
          isScrolled ? "bg-white/90 shadow-subtle backdrop-blur" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#hero" className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-white">
              NS
            </span>
            NutriStore Tizi Ouzou
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-brand-blue">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="relative hidden lg:flex">
              <Button variant="ghost" className="gap-2">
                <ShoppingCart className="h-4 w-4" />
                Panier
                {cartCount > 0 && (
                  <span className="ml-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-brand-blue px-2 text-xs font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Ouvrir la navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 pb-6 text-sm font-semibold text-slate-700 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-2xl bg-white/80 px-5 py-3 shadow-subtle"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="secondary"
              className="w-full justify-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              <ShoppingCart className="h-4 w-4" /> Panier ({cartCount})
            </Button>
          </div>
        )}
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-24 pt-32 md:pt-40">
        <HeroCarousel
          activeIndex={activeSlide}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onSelect={(index) => setActiveSlide(index)}
        />

        <section id="avantages" className="grid gap-6 md:grid-cols-3">
          {advantages.map((advantage) => (
            <Card key={advantage.title} className="relative overflow-hidden">
              <div className="absolute inset-0 -z-10 bg-card-gradient opacity-80" />
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-green shadow-subtle">
                  <advantage.icon className="h-6 w-6" />
                </div>
                <CardTitle>{advantage.title}</CardTitle>
                <CardDescription>{advantage.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>

        <section id="catalogue" className="space-y-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <Badge variant="info" className="w-fit">
                Catalogue premium
              </Badge>
              <h2 className="text-3xl font-bold md:text-4xl">Compléments importés prêts à l'envoi</h2>
              <p className="max-w-2xl text-base text-slate-600">
                Choisissez parmi les références internationales les plus fiables. Filtrez par catégorie ou par origine selon vos objectifs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                variant={categoryFilter === "all" ? "accent" : "ghost"}
                size="sm"
                onClick={() => setCategoryFilter("all")}
              >
                Tout voir
              </Button>
              {productCategories.map((category) => (
                <Button
                  key={category.id}
                  variant={categoryFilter === category.id ? "accent" : "ghost"}
                  size="sm"
                  onClick={() => setCategoryFilter(category.id)}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="outline" className="bg-white/80">
              Origines
            </Badge>
            <Button
              variant={originFilter === "all" ? "accent" : "ghost"}
              size="sm"
              onClick={() => setOriginFilter("all")}
            >
              Toutes
            </Button>
            {productOrigins.map((origin) => (
              <Button
                key={origin.id}
                variant={originFilter === origin.id ? "accent" : "ghost"}
                size="sm"
                onClick={() => setOriginFilter(origin.id)}
              >
                {origin.label}
              </Button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
            ))}
            {filteredProducts.length === 0 && (
              <div className="col-span-full rounded-3xl border border-dashed border-slate-200 bg-white/70 p-12 text-center text-slate-500">
                Aucun produit ne correspond à ces filtres pour le moment. Contactez-nous pour une commande personnalisée.
              </div>
            )}
          </div>
        </section>

        <section id="process" className="space-y-10">
          <div className="space-y-3">
            <Badge variant="success" className="w-fit">
              Achat simplifié
            </Badge>
            <h2 className="text-3xl font-bold md:text-4xl">Comment commander en toute sérénité</h2>
            <p className="max-w-2xl text-base text-slate-600">
              Paiement à la livraison, confirmation WhatsApp et livraison gratuite dès 10 000 DA.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <Card key={step.title} className="flex h-full flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue">
                    <step.icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-semibold text-brand-blue">Étape {index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.description}</p>
                {index === 2 && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    <li className="flex items-center gap-2">
                      <ArrowRight className="h-4 w-4 text-brand-green" /> Paiement Cash on Delivery
                    </li>
                    <li className="flex items-center gap-2">
                      <ArrowRight className="h-4 w-4 text-brand-green" /> Livraison gratuite dès 10 000 DA
                    </li>
                    <li className="flex items-center gap-2">
                      <ArrowRight className="h-4 w-4 text-brand-green" /> Suivi en temps réel via WhatsApp
                    </li>
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </section>

        <section id="temoignages" className="space-y-10">
          <div className="space-y-3">
            <Badge variant="info" className="w-fit">
              Témoignages vérifiés
            </Badge>
            <h2 className="text-3xl font-bold md:text-4xl">La communauté sportive de Tizi Ouzou témoigne</h2>
            <p className="max-w-2xl text-base text-slate-600">
              Des retours authentiques d'athlètes locaux qui ont adopté NutriStore pour leurs objectifs.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="flex h-full flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.color} text-lg font-bold text-white`}
                  >
                    {testimonial.name.slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.city}</p>
                    <RatingStars rating={5} />
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">“{testimonial.quote}”</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6 rounded-[2rem] border border-white/80 bg-white/80 p-10 shadow-subtle">
            <Badge variant="success" className="w-fit">
              Engagement qualité
            </Badge>
            <h2 className="text-3xl font-bold md:text-4xl">100% importé, 0 compromis sur l'authenticité</h2>
            <p className="text-base text-slate-600">
              Chaque lot provient directement de distributeurs officiels. Numéro de série vérifiable et certificats fournis sur demande. NutriStore est votre pont avec les marques internationales.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl bg-brand-green/10 px-5 py-4">
                <ShieldCheck className="h-6 w-6 text-brand-green" />
                <span className="text-sm font-semibold text-slate-700">Garantie d'authenticité signée</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-brand-blue/10 px-5 py-4">
                <Truck className="h-6 w-6 text-brand-blue" />
                <span className="text-sm font-semibold text-slate-700">Chaîne logistique maîtrisée</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4">
                <Clock className="h-6 w-6 text-slate-600" />
                <span className="text-sm font-semibold text-slate-700">Stock réfrigéré et contrôlé</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4">
                <Star className="h-6 w-6 text-brand-green" />
                <span className="text-sm font-semibold text-slate-700">Évaluations 5 étoiles garanties</span>
              </div>
            </div>
          </div>
          <Card id="contact" className="flex flex-col justify-between gap-6 rounded-[2rem] p-10">
            <div className="space-y-4">
              <Badge variant="info" className="w-fit">
                Contact express
              </Badge>
              <h3 className="text-2xl font-bold text-slate-900">Parlons de vos objectifs</h3>
              <p className="text-sm text-slate-600">
                WhatsApp reste le canal le plus rapide pour confirmer votre commande et profiter des offres en cours.
              </p>
            </div>
            <div className="space-y-4">
              {contacts.map((contact) => (
                <div
                  key={contact.title}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white/80 px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                      <contact.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{contact.title}</p>
                      <p className="text-sm text-slate-500">{contact.description}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-brand-blue">{contact.detail}</p>
                </div>
              ))}
            </div>
            <Button variant="accent" size="lg" className="justify-center">
              <MessageCircle className="h-5 w-5" /> Commander sur WhatsApp
            </Button>
          </Card>
        </section>
      </main>

      <footer className="bg-slate-900 py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-lg font-extrabold">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-white">
                NS
              </span>
              NutriStore Tizi Ouzou
            </div>
            <p className="text-sm text-slate-300">
              Importateur officiel de compléments alimentaires premium pour athlètes kabyles exigeants.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wide">À propos</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Authenticité certifiée</li>
              <li>Traçabilité internationale</li>
              <li>Livraison locale 24-48h</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wide">Produits</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Whey & Protéines</li>
              <li>Créatine & Force</li>
              <li>Vitamines & Santé</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wide">Support</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>WhatsApp : +213 770 123 456</li>
              <li>Email : hello@nutristore-dz.com</li>
              <li>Horaires : 8h - 20h</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          © 2025 NutriStore Tizi Ouzou. Tous droits réservés.
        </div>
      </footer>

      <a
        href="https://wa.me/213770123456"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-brand-green px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.02]"
      >
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
          <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-brand-green/40" />
          <MessageCircle className="h-5 w-5" />
        </span>
        Commander via WhatsApp
      </a>
    </div>
  );
}

export default App;
