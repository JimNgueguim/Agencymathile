"use client";

import { BentoHero } from "@/components/bento-hero";
import { BentoFeatures } from "@/components/bento-features";
import { ImageGallery } from "@/components/image-gallery";
import { Heart, UserCheck, Home, Coffee, Calendar, Smile } from "lucide-react";
import { Footer } from "@/components/mvpblocks/footer";
import { Header } from "@/components/mvpblocks/header";

// export const metadata = {
//   title: "Accompagnement des Aînés à Montréal | Soins à Domicile",
//   description:
//     "Services d'accompagnement professionnel pour personnes âgées à Montréal. Aide à domicile, compagnie et soins personnalisés.",
// }

export default function AccompagnementAinesPage() {
  const features = [
    {
      icon: Heart,
      title: "Accompagnement humain",
      description:
        "Nous offrons une présence chaleureuse et attentionnée pour combattre l'isolement et maintenir une qualité de vie exceptionnelle.",
      size: "lg" as const,
    },
    {
      icon: UserCheck,
      title: "Personnel qualifié",
      description:
        "Accompagnateurs formés en gérontologie, patients et respectueux de la dignité.",
    },
    {
      icon: Home,
      title: "Maintien à domicile",
      description:
        "Permettez à vos proches de rester dans le confort de leur propre maison.",
    },
    {
      icon: Coffee,
      title: "Aide quotidienne",
      description:
        "Assistance pour les tâches: repas, hygiène, médication, rendez-vous médicaux.",
    },
    {
      icon: Calendar,
      title: "Suivi personnalisé",
      description:
        "Plan de soins individualisé adapté aux besoins spécifiques de chaque personne.",
    },
    {
      icon: Smile,
      title: "Activités stimulantes",
      description:
        "Encouragement à la socialisation et activités adaptées à chaque individu.",
    },
  ];

  const galleryImages = [
    {
      src: "/1.jpg",
      alt: "Moment de compagnie",
    },
    {
      src: "/3.jpg",
      alt: "Promenade accompagnée",
    },
    { src: "/2.jpg", alt: "Aide aux repas" },
    { src: "/1.jpg", alt: "Activités de lecture" },
    { src: "/3.jpg", alt: "Jardinage ensemble" },
    {
      src: "/1.jpg",
      alt: "Rendez-vous médicaux",
    },
    { src: "/2.jpg", alt: "Moments en famille" },
    {
      src: "/3.jpg",
      alt: "Confort à domicile",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 md:pt-14">
        <BentoHero
          title="Accompagnement avec dignité"
          subtitle="Soins à domicile à Montréal"
          description="Offrez à vos proches aînés l'attention et les soins qu'ils méritent. Nos accompagnateurs qualifiés assurent confort, sécurité et compagnie dans le respect et la dignité."
          primaryCta="Discuter de vos besoins"
          secondaryCta="Planifier une visite"
          images={{
            main: "/3.jpg",
            secondary: [
              "/2.jpg",
              "/1.jpg",
            ],
          }}
        />

        <BentoFeatures features={features} />

        <ImageGallery
          title="Moments de vie et de connexion"
          subtitle="Notre approche"
          images={galleryImages}
        />
      </main>
      <Footer />
    </div>
  );
}
