"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Phone } from "lucide-react"
import Image from "next/image"

interface BentoHeroProps {
  title: string
  subtitle: string
  description: string
  primaryCta: string
  secondaryCta: string
  images: {
    main: string
    secondary: string[]
  }
}

export function BentoHero({ title, subtitle, description, primaryCta, secondaryCta, images }: BentoHeroProps) {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-muted-foreground">
              {subtitle}
            </span>
            <h1 className="mb-6 text-balance text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
              {title}
            </h1>
            <p className="mb-8 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">{description}</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="group text-base">
                {primaryCta}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="text-base bg-transparent">
                <Phone className="mr-2 h-4 w-4" />
                {secondaryCta}
              </Button>
            </div>
          </motion.div>

          {/* Right bento grid images */}
          <div className="lg:col-span-7">
            <div className="grid h-[500px] gap-4 md:h-[600px] md:grid-cols-2 md:grid-rows-3">
              {/* Large main image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative overflow-hidden rounded-2xl md:col-span-2 md:row-span-2"
              >
                <Image
                  src={images.main || "/placeholder.svg"}
                  alt="Service principal"
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>

              {/* Secondary images */}
              {images.secondary.map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
                  className="relative overflow-hidden rounded-2xl"
                >
                  <Image src={img || "/placeholder.svg"} alt={`Service ${idx + 1}`} fill className="object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
