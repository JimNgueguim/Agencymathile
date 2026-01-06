"use client";

import { BentoHero } from "@/components/bento-hero";
import { BentoFeatures } from "@/components/bento-features";
import { ImageGallery } from "@/components/image-gallery";
import {
  Heart,
  Shield,
  GraduationCap,
  Clock,
  Star,
  Activity,
} from "lucide-react";
import { Footer } from "@/components/mvpblocks/footer";
import { Header } from "@/components/mvpblocks/header";

// export const metadata = {
//   title: "Garde d'Enfants à Montréal | Service de Gardiennage Professionnel",
//   description:
//     "Service de garde d'enfants fiable à Montréal. Gardiennes qualifiées et vérifiées pour la sécurité et le bien-être de vos enfants.",
// }

export default function GardeEnfantsPage() {
  const features = [
    {
      icon: Heart,
      title: "Passion et bienveillance",
      description:
        "Nos gardiennes sont passionnées par le bien-être des enfants et créent un environnement chaleureux, sécuritaire et stimulant.",
      size: "lg" as const,
    },
    {
      icon: Shield,
      title: "Sécurité maximale",
      description:
        "Vérification approfondie des antécédents, formation en premiers soins et RCR pour tous nos professionnels.",
    },
    {
      icon: GraduationCap,
      title: "Éducation certifiée",
      description:
        "Personnel qualifié en éducation à l'enfance avec expérience dans le développement.",
    },
    {
      icon: Clock,
      title: "Disponibilité flexible",
      description:
        "Service à temps plein, partiel, occasionnel ou d'urgence selon vos besoins.",
    },
    {
      icon: Star,
      title: "Références vérifiées",
      description:
        "Toutes nos gardiennes ont d'excellentes références et années d'expérience.",
    },
    {
      icon: Activity,
      title: "Activités stimulantes",
      description:
        "Programme d'activités éducatives et récréatives adaptées à l'âge de vos enfants.",
    },
  ];

  const galleryImages = [
    { src: "/1.jpg", alt: "Jeux éducatifs" },
    { src: "/2.jpg", alt: "Lecture d'histoires" },
    { src: "/3.jpg", alt: "Activités créatives" },
    { src: "/1.jpg", alt: "Jeux extérieurs" },
    {
      src: "/2.jpg",
      alt: "Préparation de collations",
    },
    { src: "/3.jpg", alt: "Apprentissage guidé" },
    { src: "/1.jpg", alt: "Famille heureuse" },
    {
      src: "/safe-child-play-environment.jpg",
      alt: "Environnement sécuritaire",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 md:pt-14">
        <BentoHero
          title="Garde d'enfants de confiance"
          subtitle="Gardiennage professionnel à Montréal"
          description="Offrez à vos enfants les meilleurs soins avec nos services de garde professionnels. Des gardiennes qualifiées, aimantes et de confiance pour votre tranquillité d'esprit absolue."
          primaryCta="Trouver une gardienne"
          secondaryCta="Nous contacter"
          images={{
            main: "/2.jpg",
            secondary: [
              "/1.jpg",
              "/3.jpg",
            ],
          }}
        />

        <BentoFeatures features={features} />

        <ImageGallery
          title="Moments de joie et d'apprentissage"
          subtitle="Nos activités"
          images={galleryImages}
        />
      </main>
      <Footer />
    </div>
  );
}
