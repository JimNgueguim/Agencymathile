"use client"

import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Mail, Sparkles } from "lucide-react"
import { useState } from "react"

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: "easeOut" },
  }),
}

export function NewsletterSection() {
  const [email, setEmail] = useState("")

  return (
    <section className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-3xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute right-1/4 top-12 h-64 w-64 rounded-full bg-blue-200/20 blur-3xl" />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative"
      >
        <div className="relative overflow-hidden rounded-2xl border border-emerald-100/50 bg-gradient-to-br from-white/95 to-emerald-50/30 p-8 shadow-xl backdrop-blur-sm sm:p-12 lg:p-16">
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <motion.h2
              variants={fadeUp}
              custom={0.1}
              className="text-balance text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
            >
              Restez informé de nos actualités
            </motion.h2>

            <motion.p
              variants={fadeUp}
              custom={0.2}
              className="mt-4 text-pretty text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              Recevez chaque semaine des conseils pratiques, des idées inspirantes et des astuces pour simplifier votre
              quotidien familial.
            </motion.p>

            <motion.form
              variants={fadeUp}
              custom={0.3}
              className="mt-8 sm:mt-10"
              onSubmit={(e) => {
                e.preventDefault()
                console.log("[v0] Email soumis:", email)
              }}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.fr"
                    className="h-12 w-full rounded-xl border-slate-200 bg-white pl-10 pr-4 text-base shadow-sm transition-all placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="h-12 rounded-xl bg-emerald-600 px-8 text-base font-semibold shadow-lg shadow-emerald-600/25 transition-all hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/30 active:scale-[0.98]"
                >
                  S'abonner
                </Button>
              </div>

              <p className="mt-3 text-xs text-slate-500">🔒 Pas de spam. Désinscription en un clic à tout moment.</p>
            </motion.form>

            <motion.div
              variants={fadeUp}
              custom={0.4}
              className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
            >
              {["Conseils maison", "Éducation enfants", "Bien-être familial"].map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-emerald-700 shadow-sm backdrop-blur-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br from-emerald-100 to-blue-100 opacity-20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-gradient-to-tr from-emerald-100 to-teal-100 opacity-20 blur-3xl" />
        </div>
      </motion.div>
    </section>
  )
}
