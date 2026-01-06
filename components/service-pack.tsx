"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Baby,
  HeartHandshake,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const stats = [
  { label: "Familles accompagnées", value: "2 500+" },
  { label: "Intervenant·es de confiance", value: "120+" },
  { label: "Villes desservies", value: "35+" },
];

const services = [
  {
    icon: Baby,
    title: "Entretien ménager",
    description:
      "Nettoyage régulier ou ponctuel, grand ménage, entretien du linge et rangement pour un intérieur toujours agréable.",
  },
  {
    icon: Baby,
    title: "Garde d’enfants",
    description:
      "Babysitting occasionnel ou garde régulière, avec des routines adaptées, jeux, devoirs et temps calmes.",
  },
  {
    icon: HeartHandshake,
    title: "Accompagnement des aînés",
    description:
      "Présence bienveillante, aide aux gestes du quotidien et accompagnement aux rendez-vous médicaux.",
  },
];

const steps = [
  {
    title: "1. On vous écoute",
    text: "Vous nous expliquez votre situation, vos contraintes et vos attentes. Nous prenons le temps de comprendre votre quotidien.",
  },
  {
    title: "2. On construit ensemble",
    text: "Nous proposons un planning, un type d’intervenant et des missions précises, ajustables à tout moment.",
  },
  {
    title: "3. On vous accompagne",
    text: "Une fois les interventions lancées, nous assurons un suivi régulier et restons disponibles en cas de besoin.",
  },
];

const team = [
  { name: "Julie Martin", role: "Fondatrice & Directrice", initials: "JM" },
  { name: "Sami Ben Ali", role: "Responsable Recrutement", initials: "SB" },
  { name: "Clara Dupuis", role: "Coordinatrice Familles", initials: "CD" },
  { name: "Inès Laurent", role: "Référente Qualité", initials: "IL" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay },
  }),
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-emerald-50 text-slate-900">
      {/* Blobs de fond animés */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-emerald-300/40 blur-3xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-[-120px] left-1/3 h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-16 md:pt-20">
        {/* HERO */}
        <section className="grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-center">
          {/* Texte */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="space-y-6"
          >
            <Badge className="border border-emerald-200 bg-white/70 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              À propos de nous
            </Badge>

            <div className="space-y-3">
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                Nanny Agency,
                <span className="block text-emerald-600">
                  l’allié du quotidien des familles.
                </span>
              </h1>
              <p className="max-w-xl text-sm text-slate-700 md:text-base">
                Nous aidons les familles à souffler, à s’organiser et à vivre
                plus sereinement, grâce à des services à domicile fiables :
                entretien ménager, garde d’enfants et accompagnement des aînés.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/contact">
                <Button className="rounded-full bg-emerald-600 px-6 text-sm font-medium text-white shadow-md shadow-emerald-500/30 hover:bg-emerald-500">
                  Discuter de mon besoin
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  variant="outline"
                  className="rounded-full border-emerald-400 bg-white/70 text-sm font-medium text-emerald-700 hover:bg-emerald-50"
                >
                  Découvrir nos services
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-4 grid gap-4 rounded-2xl border border-emerald-100 bg-white/70 p-4 backdrop-blur-sm sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-lg font-semibold text-emerald-700">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Illustration + carte flottante */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.1}
            variants={fadeUp}
            className="relative"
          >
            <motion.div
              className="relative mx-auto flex max-w-md items-center justify-center"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Card className="relative w-full overflow-hidden border-none bg-white/80 shadow-xl backdrop-blur">
                <CardContent className="p-6">
                  <div className="relative h-56 w-full">
                    {/* Remplace l'image par ton illustration 3D / cartoon */}
                    <Image
                      src="/images/about-nanny-hero.png"
                      alt="Famille accompagnée par Nanny Agency"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
                    <span className="inline-flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
                        <Sparkles className="h-3 w-3 text-emerald-600" />
                      </span>
                      Interventions sur mesure
                    </span>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700">
                      +98% familles satisfaites
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Petite pastille flottante */}
              <motion.div
                className="absolute -right-2 top-5 rounded-2xl border border-emerald-100 bg-white/90 px-3 py-2 text-[11px] shadow-sm"
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
              >
                <p className="font-semibold text-emerald-700">
                  24h pour vous répondre
                </p>
                <p className="text-[10px] text-slate-500">
                  Un conseiller dédié à votre famille.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Notre approche */}
        <section className="mt-16 grid gap-10 md:grid-cols-[1.1fr,1.1fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="space-y-4"
          >
            <Badge className="bg-emerald-100 text-emerald-700">
              Notre approche
            </Badge>
            <h2 className="text-2xl font-semibold md:text-3xl">
              Une organisation fluide, pensée pour la vraie vie.
            </h2>
            <p className="text-sm text-slate-700 md:text-base">
              Chez Nanny Agency, on sait que le quotidien peut vite devenir
              une course. C’est pour ça qu’on a imaginé un accompagnement
              simple, humain, qui s’adapte à votre rythme plutôt que l’inverse.
            </p>

            <div className="mt-4 space-y-4">
              {steps.map((step, index) => (
                <div key={step.title} className="flex gap-3">
                  <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-700">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {step.title}
                    </p>
                    <p className="text-sm text-slate-600">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Liste avantages */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.1}
            variants={fadeUp}
          >
            <Card className="h-full border border-emerald-100 bg-white/80 shadow-sm backdrop-blur">
              <CardHeader>
                <CardTitle className="text-base text-emerald-700">
                  Ce que les familles apprécient chez nous
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-700">
                  {[
                    "Intervenant·es sélectionné·es et suivis par notre équipe.",
                    "Planning flexible, ajustable en quelques clics.",
                    "Communication transparente avant, pendant et après les prestations.",
                    "Un seul interlocuteur pour coordonner tous vos besoins.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Services */}
        <section className="mt-20 rounded-3xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-12 text-emerald-50 shadow-lg">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-8 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-100">
              Nos services
            </p>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
              Un seul partenaire pour tout votre quotidien.
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-emerald-50/90 md:text-base">
              Choisissez un seul service ou combinez-les : nous construisons
              un accompagnement global, coordonné et fluide.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                initial="hidden"
                animate="visible"
                custom={0.05}
                variants={fadeUp}
              >
                <Card className="h-full border-none bg-white/95/80 text-slate-900 shadow-md backdrop-blur">
                  <CardHeader className="space-y-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                      <Icon className="h-5 w-5 text-emerald-700" />
                    </div>
                    <CardTitle className="text-base text-slate-900">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-700">{description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Équipe */}
        <section className="mt-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-8 text-center"
          >
            <Badge className="bg-emerald-100 text-emerald-700">
              Notre équipe
            </Badge>
            <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
              Des personnes engagées derrière chaque visite.
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-700 md:text-base">
              Au téléphone, sur le terrain ou en coordination, notre équipe
              veille à ce que tout se déroule en douceur pour vous et vos
              proches.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-4">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial="hidden"
                animate="visible"
                custom={0.05 * index}
                variants={fadeUp}
              >
                <Card className="border border-emerald-100 bg-white/80 text-center shadow-sm backdrop-blur transition-transform hover:-translate-y-1">
                  <CardContent className="flex flex-col items-center gap-2 pt-6 pb-5">
                    <Avatar className="h-16 w-16 border-2 border-emerald-300 bg-emerald-50">
                      <AvatarFallback className="text-sm font-semibold text-emerald-800">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {member.name}
                    </p>
                    <p className="text-xs text-slate-600">{member.role}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.1}
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-white/80 px-5 py-5 text-sm text-slate-800 shadow-sm backdrop-blur md:flex-row md:px-7"
          >
            <p className="max-w-xl text-center md:text-left">
              Envie de savoir comment Nanny Agency peut s’adapter à votre
              famille ? Parlons-en autour de vos horaires et de vos priorités.
            </p>
            <Link href="/contact">
              <Button className="rounded-full bg-emerald-600 px-6 text-white hover:bg-emerald-500">
                Parler à un conseiller
              </Button>
            </Link>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
