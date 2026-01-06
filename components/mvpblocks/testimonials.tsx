'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Marquee } from '@/components/ui/marquee';

export function Highlight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'bg-blue-500/10 p-1 py-0.5 font-bold text-primary',
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface TestimonialCardProps {
  name: string;
  role: string;
  img?: string;
  description: React.ReactNode;
  className?: string;
  [key: string]: any;
}

export function TestimonialCard({
  description,
  name,
  img,
  role,
  className,
  ...props // Capture the rest of the props
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        'mb-4 flex w-full cursor-pointer break-inside-avoid flex-col items-center justify-between gap-6 rounded-xl p-4',
        // theme styles
        'border-border bg-card/50 border shadow-sm',
        // hover effect
        'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md',
        className,
      )}
      {...props}
    >
      <div className="text-muted-foreground text-sm font-normal select-none">
        {description}
        <div className="flex flex-row py-1">
          <Star className="size-4 text-[#D59E3C]" />
          <Star className="size-4 text-[#D59E3C]" />
          <Star className="size-4 text-[#D59E3C]" />
          <Star className="size-4 text-[#D59E3C]" />
          <Star className="size-4 text-[#D59E3C]" />
        </div>
      </div>

      <div className="flex w-full items-center justify-start gap-5 select-none">
        <img
          width={40}
          height={40}
          src={img || ''}
          alt={name}
          className="size-10 rounded-full ring-1 ring-blue-500/20 ring-offset-2"
        />

        <div>
          <p className="text-foreground font-medium">{name}</p>
          <p className="text-muted-foreground text-xs font-normal">{role}</p>
        </div>
      </div>
    </div>
  );
}
const testimonials = [
  {
    name: "Élise Tremblay",
    role: "Maman de trois enfants, Montréal",
    img: "https://randomuser.me/api/portraits/women/45.jpg",
    description: (
      <p>
        Nanny Agency a transformé notre quotidien familial.
        <Highlight>
          Les intervenantes sont non seulement qualifiées, mais elles partagent
          notre culture et nos valeurs québécoises.
        </Highlight>{" "}
        Le service bilingue est un vrai plus pour l'éveil linguistique des enfants.
      </p>
    ),
  },
  {
    name: "David Fortin",
    role: "Consultant TI, Québec",
    img: "https://randomuser.me/api/portraits/men/38.jpg",
    description: (
      <p>
        Entre les réunions à Toronto et la vie à Québec, l'organisation était complexe.
        <Highlight>
          Le service d'entretien ménager s'adapte à mes déplacements et maintient
          la maison impeccable en mon absence.
        </Highlight>{" "}
        Un soulagement énorme.
      </p>
    ),
  },
  {
    name: "Sophie et Marc Gagnon",
    role: "Parents actifs, Laval",
    img: "https://randomuser.me/api/portraits/women/52.jpg",
    description: (
      <p>
        Avec nos horaires variables à Montréal, nous avions besoin de flexibilité.
        <Highlight>
          Les nounous comprennent les réalités des familles québécoises et
          s'adaptent même aux journées pédagogiques.
        </Highlight>{" "}
        Nos enfants les adorent.
      </p>
    ),
  },
  {
    name: "Louise Bélanger",
    role: "Fille aidante, Gatineau",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
    description: (
      <p>
        Mon père souhaitait rester dans sa maison d'Ottawa tout en recevant de l'aide.
        <Highlight>
          L'accompagnement des aînés est disponible des deux côtés de la rivière
          et le personnel connaît les ressources locales.
        </Highlight>{" "}
        Inestimable pour notre tranquillité d'esprit.
      </p>
    ),
  },
  {
    name: "Samuel Ouellet",
    role: "Père monoparental, Longueuil",
    img: "https://randomuser.me/api/portraits/men/41.jpg",
    description: (
      <p>
        Travaillant sur la Rive-Sud avec des horaires imprévisibles.
        <Highlight>
          La garde d'urgence et le service de repassage ont sauvé ma semaine
          plus d'une fois.
        </Highlight>{" "}
        Le soutien est rapide, fiable et chaleureux.
      </p>
    ),
  },
  {
    name: "Robert et Diane Chenevert",
    role: "Retraités, Trois-Rivières",
    img: "https://randomuser.me/api/portraits/men/72.jpg",
    description: (
      <p>
        Nous avons fait appel à Nanny Agency pour l'entretien de notre chalet
        en Mauricie et pour l'aide aux courses en hiver.
        <Highlight>
          Le personnel est familier avec les particularités de notre région
          et disponible même en période de grands froids.
        </Highlight>{" "}
        Service exceptionnel.
      </p>
    ),
  },
  {
    name: "Amélie Dubois",
    role: "Entrepreneure, Sherbrooke",
    img: "https://randomuser.me/api/portraits/women/39.jpg",
    description: (
      <p>
        J'organise souvent des rencontres d'affaires à domicile.
        <Highlight>
          Le service de nettoyage avant/après événements est parfaitement
          synchronisé avec mon agenda chargé entre Montréal et les Cantons-de-l'Est.
        </Highlight>{" "}
        Toujours professionnel.
      </p>
    ),
  },
  {
    name: "Mohamed Patel",
    role: "Infirmier, Toronto (origine montréalaise)",
    img: "https://randomuser.me/api/portraits/men/56.jpg",
    description: (
      <p>
        Mes parents âgés sont restés à Montréal pendant que je travaille en Ontario.
        <Highlight>
          Nanny Agency assure un suivi constant et me tient informé régulièrement,
          ce qui est crucial avec la distance.
        </Highlight>{" "}
        Le lien de confiance est solide.
      </p>
    ),
  },
  {
    name: "Isabelle Roy",
    role: "Professeure, Saguenay",
    img: "https://randomuser.me/api/portraits/women/61.jpg",
    description: (
      <p>
        En région éloignée, les services de qualité sont rares.
        <Highlight>
          Nanny Agency a su trouver des intervenantes locales compétentes
          pour la garde après l'école et le ménage hebdomadaire.
        </Highlight>{" "}
        Un service qui comprend les réalités du Québec en région.
      </p>
    ),
  },
  {
    name: "Antoine Lavoie",
    role: "Étudiant en médecine, centre-ville de Québec",
    img: "https://randomuser.me/api/portraits/men/29.jpg",
    description: (
      <p>
        Entre les stages à l'hôpital et les études, le temps manquait cruellement.
        <Highlight>
          Le service de ménage léger et de préparation de repas s'adapte
          parfaitement au budget et aux besoins des étudiants.
        </Highlight>{" "}
        Essentiel pour maintenir l'équilibre.
      </p>
    ),
  },
];

export default function Testimonials() {
  return (
    <section className="relative container py-10">
      {/* Decorative elements */}
      <div className="absolute top-20 -left-20 z-10 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />
      <div className="absolute -right-20 bottom-20 z-10 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-foreground mb-4 text-center text-4xl leading-[1.2] font-bold tracking-tighter md:text-5xl">
          Ce que disent nos clients
        </h2>
        <h3 className="text-muted-foreground mx-auto mb-8 max-w-lg text-center text-lg font-medium tracking-tight text-balance">
          Ne vous fiez pas seulement à nos paroles. Voici ce que{' '}
          <span className="text-primary">
            de vrais clients
          </span>{' '}
          disent à propos de{' '}
          <span className="font-semibold text-primary">Nanny Agency</span>
        </h3>
      </motion.div>

      <div className="relative mt-6 max-h-screen overflow-hidden">
        <div className="gap-4 md:columns-2 xl:columns-3 2xl:columns-4">
          {Array(Math.ceil(testimonials.length / 3))
            .fill(0)
            .map((_, i) => (
              <Marquee
                vertical
                key={i}
                className={cn({
                  '[--duration:60s]': i === 1,
                  '[--duration:30s]': i === 2,
                  '[--duration:70s]': i === 3,
                })}
              >
                {testimonials.slice(i * 3, (i + 1) * 3).map((card, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: Math.random() * 0.8,
                      duration: 1.2,
                    }}
                  >
                    <TestimonialCard {...card} />
                  </motion.div>
                ))}
              </Marquee>
            ))}
        </div>
        <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-1/4 w-full bg-transparent from-20%"></div>
        <div className="from-background pointer-events-none absolute inset-x-0 top-0 h-1/4 w-full bg-gradient-to-b from-20%"></div>
      </div>
    </section>
  );
}
