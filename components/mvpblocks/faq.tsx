"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { PlusIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";

const items = [
  {
    id: "1",
    title: "Quels services propose Nanny Agency ?",
    content:
      "Nanny Agency offre trois types de prestations : l’entretien ménager (nettoyage régulier ou ponctuel), la garde d’enfants (occasionnelle ou régulière) et l’accompagnement des aînés (aide quotidienne, présence, accompagnement médical). Toutes nos interventions sont adaptées à vos besoins.",
  },
  {
    id: "2",
    title: "Comment fonctionne la personnalisation des services ?",
    content:
      "Chaque famille a des besoins différents. Lors d’un premier échange, nous évaluons votre situation et élaborons un plan d’accompagnement personnalisé. Horaires flexibles, fréquence des visites, tâches spécifiques… tout est ajusté selon vos préférences.",
  },
  {
    id: "3",
    title: "Les intervenants sont-ils qualifiés et vérifiés ?",
    content:
      "Oui, toutes nos intervenantes et intervenants sont sélectionnés avec soin. Nous vérifions leurs références, leur expérience et leur savoir-faire. Pour la garde d’enfants et l’accompagnement des aînés, nous privilégions des profils certifiés ou expérimentés.",
  },
  {
    id: "4",
    title: "Puis-je utiliser Nanny Agency pour des prestations ponctuelles ?",
    content:
      "Bien sûr ! Vous pouvez faire appel à nous pour un grand ménage, une garde d’enfants le temps d’une soirée, ou un accompagnement ponctuel pour un rendez-vous médical. Aucun engagement long n’est nécessaire.",
  },
  {
    id: "5",
    title: "Comment commencer avec Nanny Agency ?",
    content:
      "Vous pouvez remplir notre formulaire en ligne ou nous appeler directement. Nous échangeons ensuite pour comprendre vos besoins, planifions la première intervention, puis mettons en place un suivi simple et transparent.",
  },
];

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index,
      duration: 0.4,
    },
  }),
};

export function FaqSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 text-center">
          <motion.h2
            className="mb-4 text-3xl font-bold tracking-tight md:text-4xl"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Questions fréquentes Posées
          </motion.h2>
          <motion.p
            className="text-muted-foreground mx-auto max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Des réponses claires à vos questions pour comprendre comment Home Nanny
            fonctionne
          </motion.p>
        </div>

        <motion.div
          className="relative mx-auto max-w-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {/* Decorative gradient */}
          <div className="bg-primary/10 absolute -top-4 -left-4 -z-10 h-72 w-72 rounded-full blur-3xl" />
          <div className="bg-primary/10 absolute -right-4 -bottom-4 -z-10 h-72 w-72 rounded-full blur-3xl" />

          <Accordion
            type="single"
            collapsible
            className="border-border/40 bg-card/30 w-full rounded-xl border p-2 backdrop-blur-sm"
            defaultValue="1"
          >
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                custom={index}
                variants={fadeInAnimationVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <AccordionItem
                  value={item.id}
                  className={cn(
                    "bg-card/50 my-1 overflow-hidden rounded-lg border-none px-2 shadow-sm transition-all",
                    "data-[state=open]:bg-card/80 data-[state=open]:shadow-md"
                  )}
                >
                  <AccordionPrimitive.Header className="flex">
                    <AccordionPrimitive.Trigger
                      className={cn(
                        "group flex flex-1 items-center justify-between gap-4 py-4 text-left text-base font-medium",
                        "hover:text-primary transition-all duration-300 outline-none",
                        "focus-visible:ring-primary/50 focus-visible:ring-2",
                        "data-[state=open]:text-primary"
                      )}
                    >
                      {item.title}
                      <PlusIcon
                        size={18}
                        className={cn(
                          "text-primary/70 shrink-0 transition-transform duration-300 ease-out",
                          "group-data-[state=open]:rotate-45"
                        )}
                        aria-hidden="true"
                      />
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionContent
                    className={cn(
                      "text-muted-foreground overflow-hidden pt-0 pb-4",
                      "data-[state=open]:animate-accordion-down",
                      "data-[state=closed]:animate-accordion-up"
                    )}
                  >
                    <div className="border-border/30 border-t pt-3">
                      {item.content}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
