"use client";

import { BentoHero } from "@/components/bento-hero";
import { BentoFeatures } from "@/components/bento-features";
import { ImageGallery } from "@/components/image-gallery";
import { Sparkles, Shield, Clock, Star, Home, Leaf } from "lucide-react";
import { Footer } from "@/components/mvpblocks/footer";
import { Header } from "@/components/mvpblocks/header";

// export const metadata = {
//   title: "Entretien Ménager à Montréal | Services de Nettoyage Professionnel",
//   description:
//     "Services d'entretien ménager professionnel à Montréal. Nettoyage résidentiel et commercial de qualité supérieure. Devis gratuit.",
// }

export default function EntretienMenagerPage() {
  const features = [
    {
      icon: Sparkles,
      title: "Nettoyage en profondeur",
      description:
        "Nous utilisons des techniques professionnelles et des produits écologiques pour un résultat impeccable dans chaque recoin de votre maison.",
      size: "lg" as const,
    },
    {
      icon: Shield,
      title: "Personnel vérifié",
      description:
        "Tous nos employés sont formés, assurés et ont fait l'objet d'une vérification des antécédents.",
    },
    {
      icon: Clock,
      title: "Horaires flexibles",
      description:
        "Service disponible 7 jours sur 7, adapté à votre emploi du temps.",
    },
    {
      icon: Leaf,
      title: "Produits écologiques",
      description:
        "Nous privilégions des produits respectueux de l'environnement et de votre santé.",
    },
    {
      icon: Star,
      title: "Satisfaction garantie",
      description:
        "Si vous n'êtes pas satisfait, nous revenons gratuitement pour corriger le travail.",
    },
    {
      icon: Home,
      title: "Tous types de propriétés",
      description:
        "Maisons, condos, appartements - nous adaptons notre service à vos besoins spécifiques.",
    },
  ];

  const galleryImages = [
    {
      src: "/1.jpg",
      alt: "Cuisine impeccable",
    },
    {
      src: "/3.jpg",
      alt: "Salle de bain étincelante",
    },
    { src: "/2.jpg", alt: "Salon organisé" },
    { src: "/2.jpg", alt: "Chambre rangée" },
    {
      src: "/3.jpg",
      alt: "Fenêtres éclatantes",
    },
    { src: "/1.jpg", alt: "Équipe professionnelle" },
    { src: "/3.jpg", alt: "Produits écologiques" },
    { src: "/2.jpg", alt: "Bureau à domicile" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 md:pt-14">
        <BentoHero
          title="Entretien ménager impeccable"
          subtitle="Services professionnels à Montréal"
          description="Profitez d'un intérieur impeccable avec nos services d'entretien ménager professionnels. Notre équipe expérimentée prend soin de votre maison comme si c'était la sienne."
          primaryCta="Obtenir un devis gratuit"
          secondaryCta="Appelez-nous"
          images={{
            main: "/1.jpg",
            secondary: [
              "/2.jpg",
              "/3.jpg",
            ],
          }}
        />

        <BentoFeatures features={features} />

        <ImageGallery
          title="Nos réalisations"
          subtitle="Galerie"
          images={galleryImages}
        />
      </main>
      <Footer />
    </div>
  );
}
