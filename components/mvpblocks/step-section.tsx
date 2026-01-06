"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  MessageCircle,
  ClipboardCheck,
  CalendarCheck,
  UserCheck,
} from "lucide-react";

const features = [
  {
    step: "Étape 1",
    title: "Demande",
    content:
      "Remplissez notre formulaire en ligne ou appelez-nous pour exprimer vos besoins.",
    icon: <MessageCircle className="text-primary h-6 w-6" />,
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070&auto=format&fit=crop",
  },
  {
    step: "Étape 2",
    title: "Évaluation",
    content:
      "Nous évaluons vos besoins et vous proposons une solution adaptée.",
    icon: <ClipboardCheck className="text-primary h-6 w-6" />,
    image:
      "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=2070&auto=format&fit=crop",
  },
  {
    step: "Étape 3",
    title: "Planification",
    content:
      "Nous planifions les interventions selon vos disponibilités.",
    icon: <CalendarCheck className="text-primary h-6 w-6" />,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  },
  {
    step: "Étape 4",
    title: "Réalisation",
    content:
      "Nos professionnels interviennent à votre domicile selon le planning établi.",
    icon: <UserCheck className="text-primary h-6 w-6" />,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  },
];


export function StepSection() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (4000 / 100));
      } else {
        setCurrentFeature((prev) => (prev + 1) % features.length);
        setProgress(0);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [progress]);

  return (
    <div className={"p-8 md:p-12"}>
      <div className="mx-auto w-full max-w-7xl">
        <div className="relative mx-auto mb-12 max-w-2xl sm:text-center">
          <div className="relative z-10">
            <h2 className="font-geist text-3xl font-bold tracking-tighter md:text-4xl lg:text-5xl">
              Comment ça fonctionne ?
            </h2>
            <p className="font-geist text-foreground/60 mt-3">
              Un processus simple et efficace pour répondre à vos besoins
            </p>
          </div>
          <div
            className="absolute inset-0 mx-auto h-44 max-w-xs blur-[118px]"
            style={{
              background:
                "linear-gradient(152.92deg, rgba(192, 15, 102, 0.2) 4.54%, rgba(192, 11, 109, 0.26) 34.2%, rgba(192, 15, 102, 0.1) 77.55%)",
            }}
          ></div>
        </div>
        <hr className="bg-foreground/30 mx-auto mb-10 h-px w-1/2" />

        <div className="flex flex-col gap-6 md:grid md:grid-cols-1 md:gap-10">
          <div className="order-2 grid w-full gap-6 md:grid-cols-2 md:gap-8 md:order-1">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex w-full items-start gap-6 rounded-xl p-4 md:gap-8 bg-white/80 backdrop-blur-md shadow-sm"
                initial={{ opacity: 0.3, x: -20 }}
                animate={{
                  opacity: index === currentFeature ? 1 : 0.4,
                  x: 0,
                  scale: index === currentFeature ? 1.03 : 1,
                }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full border-2 md:h-14 md:w-14 transition-all",
                    index === currentFeature
                      ? "border-emerald-600 bg-emerald-100 text-emerald-700 scale-110 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                      : "border-slate-300 bg-slate-100 text-slate-500"
                  )}
                >
                  {feature.icon}
                </motion.div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold md:text-xl">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm md:text-base">
                    {feature.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
