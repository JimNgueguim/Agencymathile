"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import NumberFlow from "@number-flow/react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  ArrowRight,
  Check,
  Baby,
  HeartHandshake
} from "lucide-react";

const plans = [
  {
    id: "home",
    name: "Pack Maison Essentielle",
    icon: Sparkles,
    price: {
      hourly: 19,
      package: 320, // ex : 4h / semaine
    },
    description:
      "Pour l’entretien régulier de votre logement, sans vous soucier du ménage.",
    features: [
      "Ménage et rangement des pièces principales",
      "Entretien des surfaces et sols",
      "Fréquence flexible (1 à 3 fois / semaine)",
      "Intervenant(e) dédié(e)",
      "Assurance et remplacement en cas d’absence",
    ],
    cta: "Choisir ce pack",
  },
  {
    id: "family",
    name: "Pack Famille & Enfants",
    icon: Baby,
    price: {
      hourly: 22,
      package: 380, // ex : garde régulière + aide aux devoirs
    },
    description:
      "Idéal pour les parents actifs qui veulent une garde fiable et bienveillante.",
    features: [
      "Garde d’enfants à domicile",
      "Routines du matin ou du soir",
      "Aide aux devoirs et activités calmes",
      "Possibilité de combiner avec un peu de ménage",
      "Suivi et échanges réguliers avec les parents",
    ],
    cta: "Pack le plus choisi",
    popular: true,
  },
  {
    id: "senior",
    name: "Accompagnement Sénior Sur-mesure",
    icon: HeartHandshake,
    price: {
      hourly: "À partir de 24 $/h",
      package: "Sur devis personnalisé",
    },
    description:
      "Un accompagnement bienveillant pour les aînés, adapté à chaque situation.",
    features: [
      "Aide aux tâches du quotidien",
      "Présence et compagnie à domicile",
      "Accompagnement aux rendez-vous médicaux",
      "Coordination avec la famille",
      "Plan d’accompagnement ajustable dans le temps",
    ],
    cta: "Parler à un conseiller",
  },
];

export function PricingSection() {
  const [frequency, setFrequency] = useState<"hourly" | "package">("hourly");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="not-prose relative flex w-full flex-col gap-16 overflow-hidden px-4 py-24 text-center sm:px-8">
      {/* halos de fond */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-primary/10 absolute -top-[10%] left-1/2 h-[40%] w-[60%] -translate-x-1/2 rounded-full blur-3xl" />
        <div className="bg-primary/5 absolute -right-[10%] -bottom-[10%] h-[40%] w-[40%] rounded-full blur-3xl" />
        <div className="bg-primary/5 absolute -bottom-[10%] -left-[10%] h-[40%] w-[40%] rounded-full blur-3xl" />
      </div>

      <div className="flex flex-col items-center justify-center gap-8">
        {/* Header section */}
        <div className="flex flex-col items-center space-y-2">
          <Badge
            variant="outline"
            className="mb-4 rounded-full border-primary/20 bg-primary/5 px-4 py-1 text-sm font-medium"
          >
            <Sparkles className="mr-1 h-3.5 w-3.5 animate-pulse text-primary" />
            Nos offres de services
          </Badge>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-b from-foreground to-foreground/40 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl"
          >
            Choisissez la formule idéale
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-md pt-2 text-lg text-muted-foreground"
          >
            Une tarification simple et transparente pour le ménage, la garde
            d’enfants et l’accompagnement des aînés. Pas de surprise, que de la
            sérénité.
          </motion.p>
        </div>

        {/* Tabs fréquence */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Tabs
            defaultValue={frequency}
            onValueChange={(value) => setFrequency(value as "hourly" | "package")}
            className="inline-block rounded-full bg-muted/30 p-1 shadow-sm"
          >
            <TabsList className="bg-transparent">
              <TabsTrigger
                value="hourly"
                className="rounded-full transition-all duration-300 data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                Par heure
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Cards plans */}
        <div className="mt-8 grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="flex"
            >
              <Card
                className={cn(
                  "relative h-full w-full bg-secondary/20 text-left transition-all duration-300 hover:shadow-lg",
                  plan.popular
                    ? "ring-2 ring-primary/50 shadow-md dark:shadow-primary/10"
                    : "hover:border-primary/30",
                  plan.popular &&
                    "bg-gradient-to-b from-primary/[0.03] to-transparent"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-0 right-0 mx-auto w-fit">
                    <Badge className="rounded-full bg-primary px-4 py-1 text-primary-foreground shadow-sm">
                      <Sparkles className="mr-1 h-3.5 w-3.5" />
                      Le plus choisi
                    </Badge>
                  </div>
                )}

                <CardHeader className={cn("pb-4", plan.popular && "pt-8")}>
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full",
                        plan.popular
                          ? "bg-primary/10 text-primary"
                          : "bg-secondary text-foreground"
                      )}
                    >
                      <plan.icon className="h-4 w-4" />
                    </div>
                    <CardTitle
                      className={cn(
                        "text-xl font-bold",
                        plan.popular && "text-primary"
                      )}
                    >
                      {plan.name}
                    </CardTitle>
                  </div>

                  <CardDescription className="mt-3 space-y-2">
                    <p className="text-sm">{plan.description}</p>

                    <div className="pt-2">
                      A négocier / heure
                    </div>
                  </CardDescription>
                </CardHeader>

                <CardContent className="grid gap-3 pb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.5 + featureIndex * 0.05,
                      }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <div
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full",
                          plan.popular
                            ? "bg-primary/10 text-primary"
                            : "bg-secondary text-secondary-foreground"
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span
                        className={
                          plan.popular
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }
                      >
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </CardContent>

                <CardFooter>
                  <Button
                    variant={plan.popular ? "default" : "outline"}
                    className={cn(
                      "group w-full font-medium transition-all duration-300",
                      plan.popular
                        ? "bg-primary hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20"
                        : "hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                    )}
                  >
                    {plan.cta}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </CardFooter>

                {/* effets de gradient subtils */}
                {plan.popular ? (
                  <>
                    <div className="pointer-events-none absolute inset-0 rounded-lg border border-primary/20" />
                    <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1/2 rounded-b-lg bg-gradient-to-t from-primary/[0.05] to-transparent" />
                  </>
                ) : (
                  <div className="pointer-events-none absolute inset-0 rounded-lg border border-transparent opacity-0 transition-opacity duration-300 hover:border-primary/10 hover:opacity-100" />
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
