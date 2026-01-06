"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { Card } from "@/components/ui/card"

interface Feature {
  icon: LucideIcon
  title: string
  description: string
  size?: "sm" | "md" | "lg"
}

interface BentoFeaturesProps {
  features: Feature[]
}

export function BentoFeatures({ features }: BentoFeaturesProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid auto-rows-fr gap-4 md:grid-cols-3 md:gap-6"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon
            const colSpan =
              feature.size === "lg" ? "md:col-span-2" : feature.size === "md" ? "md:col-span-1" : "md:col-span-1"

            return (
              <motion.div key={idx} variants={item} className={colSpan}>
                <Card className="group h-full p-8 transition-all duration-300 hover:shadow-lg">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
