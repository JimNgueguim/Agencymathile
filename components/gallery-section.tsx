"use client"

import React from "react";
import CircularGallery from "./CircularGallery";
import { motion } from "framer-motion";

const items = [
  {
    id: "1",
    image: "/1.jpg",
    text: "Entretien ménager",
  },
  {
    id: "2",
    image: "/2.jpg",
    text: "Garde d'enfants",
  },
  {
    id: "3",
    image: "/3.jpg",
    text: "Accompagnement des aînés",
  },
];

export function GallerySection() {
  return (
    <div className="relative container py-10">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center">
          <motion.h2
            className="mb-4 text-3xl font-bold tracking-tight md:text-4xl"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Quelques images de nos agents sur le terrain
          </motion.h2>
          <motion.p
            className="text-muted-foreground mx-auto max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Glissez vers la droite pour faire défiler les images.
          </motion.p>
        </div>
        <div style={{ height: "600px" }}>
          <CircularGallery
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.02}
            items={items}
          />
        </div>
      </div>
    </div>
  );
}
