'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
// import { NumberTicker } from '@/components/ui/counter';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import {
  Users,
  Award,
  LineChart,
  CheckCircle,
  Clock,
  Zap,
  Sparkles,
  Baby,
  HeartHandshake,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TeamSection } from '@/components/team-section';
import { ValueSection } from '@/components/value-section';
import { Footer } from '@/components/mvpblocks/footer';
import { Header } from '@/components/mvpblocks/header';

interface StatItemProps {
  value: number;
  label: string;
  icon: React.ReactNode;
  delay?: number;
  decimalPlaces?: number;
  color?: string;
}

const StatItem = ({
  value,
  label,
  icon,
  delay = 0,
  decimalPlaces = 0,
  color = 'from-primary to-primary/70',
}: StatItemProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const { resolvedTheme } = useTheme();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: delay, ease: 'easeOut' }}
      className={cn(
        'group border-border/30 bg-card relative overflow-hidden rounded-xl border p-6',
        resolvedTheme === 'dark'
          ? 'shadow-xl shadow-black/5'
          : 'shadow-lg shadow-black/[0.03]',
      )}
    >
      <div
        className={cn(
          'absolute -top-6 -right-6 h-24 w-24 rounded-full bg-gradient-to-br opacity-20 blur-2xl transition-all duration-500 group-hover:opacity-30 group-hover:blur-3xl',
          color,
        )}
      />

      <div className="flex items-center gap-4">
        <div
          className={cn(
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white',
            color,
          )}
        >
          {icon}
        </div>

        <div className="flex flex-col">
          <h3 className="flex items-baseline text-3xl font-bold tracking-tight">
            {/* <NumberTicker
              value={value}
              decimalPlaces={decimalPlaces}
              className="tabular-nums"
            /> */}
            {value}
            <span className="ml-1 text-sm font-medium opacity-70">+</span>
          </h3>
          <p className="text-muted-foreground text-sm font-medium">{label}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default function AboutUs() {
  const aboutRef = useRef(null);
  const statsRef = useRef(null);
  const timelineRef = useRef(null);

  const aboutInView = useInView(aboutRef, { once: true, amount: 0.3 });
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.2 });

  const stats = [
    {
      value: 500,
      label: 'Clients Satisfait',
      icon: <Users className="h-5 w-5" />,
      delay: 0,
      color: 'from-rose-500 to-orange-500',
      decimalPlaces: 0,
    },
    {
      value: 5,
      label: 'Année d\'expérience',
      icon: <Clock className="h-5 w-5" />,
      delay: 0.1,
      color: 'from-blue-500 to-cyan-500',
      decimalPlaces: 0,
    },
    {
      value: 100,
      label: 'Projets Terminés',
      icon: <CheckCircle className="h-5 w-5" />,
      delay: 0.2,
      color: 'from-green-500 to-emerald-500',
      decimalPlaces: 0,
    },
    {
      value: 4,
      label: 'Prix d\'honneur',
      icon: <Award className="h-5 w-5" />,
      delay: 0.3,
      color: 'from-purple-500 to-violet-500',
      decimalPlaces: 0,
    },
  ];

  interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  location?: string;
  socialLinks?: { platform: 'github' | 'intagram' | 'linkedin'; url: string }[];
}

  const defaultMembers: TeamMember[] = [
    {
      name: 'Lou tra mathild Yamissa',
      role: 'Founder & CEO',
      bio: 'Plus de 10 ans d\'expérience en développement de produits et en gestion d\'équipe. Passionné par la création de produits qui font la différence.',
      imageUrl:
        '/lou mathild.jpg',
      location: 'Québec, Canada',
      socialLinks: [
        { platform: 'intagram', url: 'https://twitter.com' },
        { platform: 'linkedin', url: 'https://linkedin.com' },
      ],
    },
    {
      name: 'Dirane Code',
      role: 'Sotware Engineer & UI/UX Designer',
      bio: 'Plus de 5 ans d\'expérience en développement de logiciels. Passionné par la création de logiciels qui font la différence. Passionné par l\'UX Design et l\'UI Design.',
      imageUrl:
        '/mekem dirane.jpg',
      location: 'Douala, Cameroun',
      socialLinks: [
        { platform: 'github', url: 'https://github.com/diranecode' },
        { platform: 'linkedin', url: 'https://www.linkedin.com/in/dirane-mekem-63b588273' },
        { platform: 'intagram', url: 'https://twitter.com/dirane_code' },
      ],
    }
  ];
  
  
  const services = [
    {
      icon: Sparkles,
      title: "Entretien ménager",
      description:
        "Nettoyage régulier ou ponctuel, grand ménage, entretien du linge et rangement pour un intérieur toujours agréable.",
    },
    {
      icon: Baby,
      title: "Garde d’enfants",
      description:
        "Babysitting occasionnel ou garde régulière, avec des routines adaptées, jeux, devoirs et temps calmes.",
    },
    {
      icon: HeartHandshake,
      title: "Accompagnement des aînés",
      description:
        "Présence bienveillante, aide aux gestes du quotidien et accompagnement aux rendez-vous médicaux.",
    },
  ];
  
  const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay },
  }),
};

  return (
    <section className="relative w-full overflow-hidden">
      <Header />
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 opacity-[0.02] dark:opacity-[0.05]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto max-w-6xl px-4 md:px-6 py-8">
        {/* Header Section with Badge */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="from-foreground to-foreground/70 bg-gradient-to-b bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl"
          >
            A propos de Home Nanny
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="text-muted-foreground mt-4 text-xl"
          >
            L'excellence au service de la performance depuis plus de 5 ans
          </motion.p>
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="mb-20">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <StatItem
                key={index}
                value={stat.value}
                label={stat.label}
                icon={stat.icon}
                delay={stat.delay || index * 0.1}
                decimalPlaces={stat.decimalPlaces}
                color={stat.color}
              />
            ))}
          </div>
        </div>

        <ValueSection />

        {/* About Content Section */}
        <div ref={aboutRef} className="relative mx-auto mb-20">
          <div className="grid gap-16 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={
                aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
              }
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="relative space-y-6"
            >
              <div className="from-primary/80 to-primary/60 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg">
                <Zap className="h-6 w-6" />
              </div>

              <h2 className="text-2xl font-bold tracking-tight">Notre Mission</h2>

              <p className="text-muted-foreground text-base leading-relaxed">
                Fondée en 2020 par Lou tra mathild Yamissa, Home Nanny est née d'une vision simple mais puissante : offrir des services à domicile de qualité exceptionnelle qui répondent véritablement aux besoins des familles modernes. Après avoir travaillé pendant plus de 5 ans dans le secteur des services à la personne, mathild a constaté un manque de services vraiment personnalisés et fiables. Elle a décidé de créer une agence qui placerait la qualité, la confiance et le bien-être au cœur de son approche. Depuis, Home Nanny s'est développée pour devenir un acteur de référence dans la région de Montréal, tout en conservant ses valeurs fondatrices et son approche personnalisée qui fait sa réputation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={
                aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
              }
              transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              className="relative space-y-6"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/80 to-blue-500/60 text-white shadow-lg">
                <LineChart className="h-6 w-6" />
              </div>

              <h2 className="text-2xl font-bold tracking-tight">Nos engagements</h2>

              <p className="text-muted-foreground text-base leading-relaxed">
                Chez Home Nanny, nous nous engageons à offrir des services qui vont au-delà des attentes, avec une approche centrée sur l'humain et le bien-être.
                Sélection rigoureuse de notre personnel avec vérification des antécédents, Formation continue et supervision régulière de nos équipes, Évaluation constante de la qualité de nos services, Respect strict de la confidentialité et de la vie privée, Flexibilité et adaptation aux besoins changeants, Communication transparente et réactive
              </p>
            </motion.div>
          </div>
        </div>
        <section className="mt-20 rounded-3xl bg-gradient-to-r from-primary to-emerald-500 px-5 py-12 text-emerald-50 shadow-lg">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-8 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-100">
              Nos services
            </p>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
              Un seul partenaire pour tout votre quotidien.
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-emerald-50/90 md:text-base">
              Choisissez un seul service ou combinez-les : nous construisons
              un accompagnement global, coordonné et fluide.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                initial="hidden"
                animate="visible"
                custom={0.05}
                variants={fadeUp}
              >
                <Card className="h-full border-none bg-white/95 text-slate-900 shadow-md backdrop-blur">
                  <CardHeader className="space-y-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                      <Icon className="h-5 w-5 text-emerald-700" />
                    </div>
                    <CardTitle className="text-base text-slate-900">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-700">{description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
        <TeamSection members={defaultMembers} />
      </div>
      <Footer />
    </section>
  );
}
