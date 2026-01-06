"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"
import { ArrowRight, MapPin, Clock, Phone } from "lucide-react"

interface BentoCtaProps {
  title: string
  description: string
}

export function BentoCta({ title, description }: BentoCtaProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left side - CTA content and info cards */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-4 text-balance text-4xl font-bold md:text-5xl">{title}</h2>
              <p className="mb-8 text-pretty text-lg leading-relaxed text-muted-foreground">{description}</p>
            </motion.div>

            <div className="grid gap-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Card className="p-6">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-semibold">Partout à Montréal</h3>
                  <p className="text-sm text-muted-foreground">Service disponible dans tous les arrondissements</p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="p-6">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-semibold">7 jours sur 7</h3>
                  <p className="text-sm text-muted-foreground">Réservation flexible selon vos disponibilités</p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Card className="p-6">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-semibold">Réponse rapide</h3>
                  <p className="text-sm text-muted-foreground">Devis gratuit en moins de 24 heures</p>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Right side - Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <Card className="p-8">
              <h3 className="mb-6 text-2xl font-bold">Demander un devis gratuit</h3>
              <form className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom complet</Label>
                    <Input id="name" placeholder="Jean Dupont" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input id="phone" type="tel" placeholder="(514) 123-4567" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Courriel</Label>
                  <Input id="email" type="email" placeholder="jean@exemple.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Adresse à Montréal</Label>
                  <Input id="address" placeholder="123 Rue Principale, Montréal, QC" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Détails de votre demande</Label>
                  <Textarea id="message" placeholder="Décrivez vos besoins..." rows={4} />
                </div>
                <Button size="lg" className="w-full text-base sm:w-auto">
                  Envoyer ma demande
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
