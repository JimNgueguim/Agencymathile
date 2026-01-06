"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // ou autre icône library

const SliderComponent = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + sliderImages.length) % sliderImages.length
    );
  };

  // Défilement automatique
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000); // Change toutes les 5 secondes

    return () => clearInterval(interval);
  }, [currentSlide]);

  return (
    <motion.div
      className="flex flex-col gap-4"
      initial="hidden"
      animate="visible"
      custom={0.1}
      variants={fadeUp}
    >
      <Card className="relative h-64 overflow-hidden rounded-3xl border-none bg-slate-900 shadow-xl md:h-full p-0">
        {/* Conteneur du slider */}
        <div className="relative h-full w-full">
          {sliderImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                currentSlide === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="w-full h-full object-cover"
                priority={index === 0}
              />
              {/* Overlay pour meilleure lisibilité */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 p-3 text-xs text-slate-700 shadow-lg backdrop-blur-sm">
                <p className="font-semibold text-slate-900">{image.title}</p>
                <p className="mt-1">{image.description}</p>
              </div>
            </div>
          ))}

          {/* Indicateurs de slide (points) */}
          <div className="absolute bottom-16 left-1/2 flex -translate-x-1/2 gap-2">
            {sliderImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 w-2 rounded-full transition-all ${
                  currentSlide === index
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Aller à l'image ${index + 1}`}
              />
            ))}
          </div>

          {/* Boutons de navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 backdrop-blur-sm transition-all hover:bg-white/30"
            aria-label="Image précédente"
          >
            <ChevronLeft className="h-5 w-5 text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 backdrop-blur-sm transition-all hover:bg-white/30"
            aria-label="Image suivante"
          >
            <ChevronRight className="h-5 w-5 text-white" />
          </button>
        </div>
      </Card>
    </motion.div>
  );
};

type Stat = {
  label: string;
  value: string;
};

const stats: Stat[] = [
  { label: "Familles accompagnées", value: "500+" },
  { label: "Années d’expérience", value: "5" },
  { label: "Note moyenne", value: "4,9 / 5" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay },
  }),
};

const sliderImages = [
  {
    src: "/1.jpg",
    alt: "Auxiliaire de vie avec une personne âgée",
    title: "Intervention en moins de 48h",
    description:
      "Des solutions adaptées à tous vos besoins domestiques, avec une équipe professionnelle et attentionnée.",
  },
  {
    src: "/2.jpg",
    alt: "Nounou jouant avec des enfants",
    title: "Garde d'enfants qualifiée",
    description:
      "Nos intervenantes sont diplômées et formées aux méthodes éducatives modernes.",
  },
  {
    src: "/3.jpg",
    alt: "Agent d'entretien ménager",
    title: "Ménage complet et écologique",
    description:
      "Utilisation de produits écologiques pour un environnement sain et sécuritaire.",
  },
  {
    src: "/1.jpg",
    alt: "Accompagnement aux courses",
    title: "Aide aux courses et repas",
    description:
      "Nous vous accompagnons dans vos déplacements et préparons des repas équilibrés.",
  },
  {
    src: "/3.jpg",
    alt: "Soutien aux familles",
    title: "Services 7j/7",
    description:
      "Disponibles même les week-ends et jours fériés pour plus de flexibilité.",
  },
];

export function HeroSection() {
  return (
    <section className="grid gap-10 md:grid-cols-[1.3fr,1fr] lg:gap-12">
      {/* texte principal */}
      <motion.div
        className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-md md:p-9"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="pointer-events-none absolute -left-24 -top-20 h-64 w-64 rounded-full bg-violet-100/60" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-emerald-100/70" />

        <div className="relative space-y-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Service d’aide à domicile
          </h2>
          <h1 className="text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
            Prenons soin de vos proches
            <span className="text-primary"> chez eux.</span>
          </h1>
          <p className="max-w-xl text-sm text-slate-600 md:text-base">
            Des services personnalisés d'entretien ménager, de garde d'enfants
            et d'accompagnement des personnes âgées pour vous simplifier la vie.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button className="button">
              <span className="button__icon-wrapper">
                <svg
                  width="10"
                  className="button__icon-svg"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 15"
                >
                  <path
                    fill="currentColor"
                    d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                  ></path>
                </svg>

                <svg
                  className="button__icon-svg button__icon-svg--copy"
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  fill="none"
                  viewBox="0 0 14 15"
                >
                  <path
                    fill="currentColor"
                    d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                  ></path>
                </svg>
              </span>
              <span className="text-white">Obtenir un devis</span>
            </button>
          </div>

          {/* stats */}
          <div className="mt-4 grid gap-4 border-t pt-4 text-sm sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-semibold text-slate-900">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* visuel + carte info rapide */}
      <SliderComponent />
    </section>
  );
}
