"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Baby, HeartPulse, Check } from "lucide-react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Service = {
  title: string;
  icon: React.ReactNode;
  description: string;
  tags: string[];
  highlights: string[];
  href: string;
  accent: "violet" | "emerald" | "sky";
};

const services: Service[] = [
  {
    title: "Entretien ménager",
    icon: <Sparkles className="h-5 w-5" />,
    description:
      "Nettoyage régulier ou ponctuel, adapté à votre rythme et à vos priorités.",
    tags: ["Nettoyage régulier", "Grand ménage", "Spécialisé"],
    highlights: ["Intervenants vérifiés", "Produits adaptés", "Planning flexible"],
    href: "/services/entretien-menager",
    accent: "violet",
  },
  {
    title: "Garde d'enfants",
    icon: <Baby className="h-5 w-5" />,
    description:
      "Des professionnels attentifs pour garder vos enfants en toute sérénité, chez vous.",
    tags: ["Babysitting", "Garde régulière", "Soutien scolaire"],
    highlights: ["Profils qualifiés", "Horaires souples", "Approche bienveillante"],
    href: "/services/garde-enfants",
    accent: "sky",
  },
  {
    title: "Accompagnement des aînés",
    icon: <HeartPulse className="h-5 w-5" />,
    description:
      "Un accompagnement humain et rassurant pour faciliter le quotidien des seniors.",
    tags: ["Aide quotidienne", "RDV médicaux", "Compagnie"],
    highlights: ["Suivi personnalisé", "Présence rassurante", "Aide au quotidien"],
    href: "/services/accompagnement-aines",
    accent: "emerald",
  },
];

const accents = {
  violet: {
    ring: "hover:ring-violet-200/70",
    bg: "bg-violet-500",
    soft: "bg-violet-50 text-violet-700 border-violet-200",
    glow: "from-violet-500/15 via-violet-500/0 to-transparent",
    text: "text-violet-700",
  },
  sky: {
    ring: "hover:ring-sky-200/70",
    bg: "bg-sky-500",
    soft: "bg-sky-50 text-sky-700 border-sky-200",
    glow: "from-sky-500/15 via-sky-500/0 to-transparent",
    text: "text-sky-700",
  },
  emerald: {
    ring: "hover:ring-emerald-200/70",
    bg: "bg-emerald-500",
    soft: "bg-emerald-50 text-emerald-700 border-emerald-200",
    glow: "from-emerald-500/15 via-emerald-500/0 to-transparent",
    text: "text-emerald-700",
  },
} as const;

export function ServiceCards() {
  return (
    <section className="w-full">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const a = accents[service.accent];

          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: 0.06 * index }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <Card
                className={[
                  "group relative flex h-full flex-col overflow-hidden border-slate-200 bg-white",
                  "shadow-sm ring-1 ring-transparent transition-all duration-200",
                  "hover:shadow-xl hover:shadow-slate-900/5",
                  a.ring,
                ].join(" ")}
              >
                {/* soft glow */}
                <div
                  className={[
                    "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100",
                    "bg-gradient-to-br",
                    a.glow,
                  ].join(" ")}
                />

                {/* top accent bar */}
                <div className="absolute inset-x-0 top-0 h-1.5">
                  <div className={["h-full w-full", a.bg].join(" ")} />
                </div>

                <CardHeader className="relative pb-3 pt-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className={[
                          "flex h-11 w-11 items-center justify-center rounded-2xl border",
                          "shadow-sm transition-transform duration-200 group-hover:scale-[1.03]",
                          a.soft,
                        ].join(" ")}
                      >
                        {service.icon}
                      </div>

                      <div className="space-y-1">
                        <CardTitle className="text-base font-semibold text-slate-900">
                          {service.title}
                        </CardTitle>
                        <p className="text-xs text-slate-500">
                          Service à domicile • Réponse rapide
                        </p>
                      </div>
                    </div>

                    <Badge
                      variant="outline"
                      className={[
                        "rounded-full px-2.5 py-1 text-[11px]",
                        "border-slate-200 bg-slate-50 text-slate-700",
                        "transition-colors duration-200 group-hover:bg-white",
                      ].join(" ")}
                    >
                      Populaire
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="relative flex flex-1 flex-col gap-4 pt-0">
                  <p className="text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  {/* quick benefits */}
                  <ul className="grid gap-2 text-sm text-slate-700">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span
                          className={[
                            "flex h-5 w-5 items-center justify-center rounded-full border",
                            "bg-white/80",
                            a.soft,
                          ].join(" ")}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-4 pt-1">
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="rounded-full border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-normal text-slate-700"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="text-xs text-slate-500">
                        Devis gratuit • Sans engagement
                      </div>

                      <Button asChild className="group/btn">
                        <Link href={service.href} aria-label={`En savoir plus sur ${service.title}`}>
                          En savoir plus
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
