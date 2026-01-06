"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      
      {/* Illustration fun */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <svg
          width="220"
          height="220"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="100" cy="100" r="80" fill="#1E1E1E" />
          <circle cx="70" cy="85" r="12" fill="#D69C39" />
          <circle cx="130" cy="85" r="12" fill="#D69C39" />
          <path
            d="M65 125 Q100 150 135 125"
            stroke="#D69C39"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
          <text
            x="50%"
            y="190"
            textAnchor="middle"
            fontSize="36"
            fill="#D69C39"
            fontWeight="bold"
          >
            404
          </text>
        </svg>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl font-bold text-slate-900"
      >
        Oups… on s’est perdu 🙈
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-3 max-w-sm text-sm text-slate-600"
      >
        La page demandée n’existe pas.  
        Mais rassurez-vous, chez <span className="font-semibold text-primary">Nanny Agency</span>,  
        on retrouve toujours notre chemin !
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 flex flex-col items-center gap-3 sm:flex-row"
      >
        <Link href="/">
          <Button className="rounded-full px-5">Retour à l’accueil</Button>
        </Link>

        <Link href="/contact">
          <Button
            variant="outline"
            className="rounded-full border-slate-300 bg-white px-5"
          >
            Contacter l’agence
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
