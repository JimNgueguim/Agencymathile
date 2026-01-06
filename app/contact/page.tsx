"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Footer } from "@/components/mvpblocks/footer";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Header } from "@/components/mvpblocks/header";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay },
  }),
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-emerald-50 text-slate-900">
      <Header />
      {/* Blobs verts de fond */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-emerald-200/60 blur-3xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-emerald-300/40 blur-3xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-[-140px] left-1/3 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-16 md:pt-20">
        {/* HERO */}
        <section className="mb-12 text-center md:mb-16">
          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0.05}
            variants={fadeUp}
            className="mt-3 text-3xl font-bold leading-tight text-slate-900 md:text-4xl lg:text-5xl"
          >
            Discutons de vos besoins
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.1}
            variants={fadeUp}
            className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 md:text-base"
          >
            Dites-nous ce dont vous avez besoin, nous vous répondons sous
            24&nbsp;heures avec des premières pistes d’organisation et une
            estimation claire.
          </motion.p>
        </section>

        {/* GRID : FORMULAIRE + INFOS */}
        <section className="grid gap-10 md:grid-cols-[1.3fr,1fr]">
          {/* FORMULAIRE */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.15}
            variants={fadeUp}
          >
            <Card className="border-emerald-100 bg-white/90 shadow-md backdrop-blur">
              <CardHeader>
                <CardTitle className="text-left text-lg font-semibold text-slate-900 md:text-xl">
                  Parlez-nous de votre situation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                      Nom & prénom
                    </label>
                    <Input
                      placeholder="Ex : Camille Dupont"
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                      E-mail
                    </label>
                    <Input
                      type="email"
                      placeholder="vous@example.com"
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                      Téléphone
                    </label>
                    <Input
                      type="tel"
                      placeholder="Ex : 06 12 34 56 78"
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                      Ville / quartier
                    </label>
                    <Input
                      placeholder="Ex : Lyon 3, Paris 11..."
                      className="bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                    Type de service
                  </label>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selectionner un sujet" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Selectionner un sujet</SelectLabel>
                        <SelectItem value="Entretien ménager">Entretien ménager</SelectItem>
                        <SelectItem value="Garde d'enfants">Garde d&apos;enfants</SelectItem>
                        <SelectItem value="Accompagnement aînés">Accompagnement aînés</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                    Décrivez votre besoin
                  </label>
                  <Textarea
                    placeholder="Ex : Garde de deux enfants (4 et 7 ans) après l’école, 3 soirs par semaine. Nous aimerions aussi un peu d’aide pour le rangement et les repas..."
                    rows={5}
                    className="bg-white"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* INFOS CONTACT + HORAIRES + ZONES */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.2}
            variants={fadeUp}
            className="space-y-5"
          >
            <Card className="border-emerald-100 bg-white/95 shadow-sm backdrop-blur">
              <CardHeader>
                <CardTitle className="text-left text-base font-semibold text-slate-900">
                  Contact direct
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Par téléphone</p>
                    <p className="text-sm text-slate-700">+1 (438) 341-9800</p>
                    <p className="text-xs text-slate-500">
                      Du lundi au vendredi – 8h30 à 20h
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Par e-mail</p>
                    <p className="text-sm text-slate-700">
                      contact@nannyagency.ca
                    </p>
                    <p className="text-xs text-slate-500">
                      Nous répondons généralement sous 24h ouvrées.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      Zones d&apos;intervention
                    </p>
                    <p className="text-sm text-slate-700">
                      Principales grandes villes et agglomérations.
                    </p>
                    <p className="text-xs text-slate-500">
                      Dites-nous votre ville, nous vérifions la disponibilité de
                      notre équipe.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
