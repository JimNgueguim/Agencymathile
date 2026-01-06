'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
// import { NumberTicker } from '@/components/ui/counter';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  Award,
  Briefcase,
  Code,
  Sparkles,
  Building,
  LineChart,
  CheckCircle,
  Clock,
  Zap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Baby,
  HeartHandshake,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { TeamSection } from '../team-section';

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
            <span className="ml-1 text-sm font-medium opacity-70">+</span>
          </h3>
          <p className="text-muted-foreground text-sm font-medium">{label}</p>
        </div>
      </div>
    </motion.div>
  );
};

export function AboutUs() {
  const aboutRef = useRef(null);
  const statsRef = useRef(null);
  const timelineRef = useRef(null);

  const aboutInView = useInView(aboutRef, { once: true, amount: 0.3 });
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.2 });

  const stats = [
    {
      value: 5000,
      label: 'Happy Clients',
      icon: <Users className="h-5 w-5" />,
      delay: 0,
      color: 'from-rose-500 to-orange-500',
      decimalPlaces: 0,
    },
    {
      value: 15,
      label: 'Years Experience',
      icon: <Clock className="h-5 w-5" />,
      delay: 0.1,
      color: 'from-blue-500 to-cyan-500',
      decimalPlaces: 0,
    },
    {
      value: 100,
      label: 'Projects Completed',
      icon: <CheckCircle className="h-5 w-5" />,
      delay: 0.2,
      color: 'from-green-500 to-emerald-500',
      decimalPlaces: 0,
    },
    {
      value: 24,
      label: 'Awards Won',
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
  socialLinks?: { platform: 'github' | 'twitter' | 'linkedin'; url: string }[];
}

  const defaultMembers: TeamMember[] = [
    {
      name: 'Dirane Code',
      role: 'Founder & CEO',
      bio: '10+ years of experience in product development and team leadership. Passionate about building products that make a difference.',
      imageUrl:
        'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=300&h=300&auto=format&fit=crop',
      location: 'San Francisco, CA',
      socialLinks: [
        { platform: 'twitter', url: 'https://twitter.com' },
        { platform: 'github', url: 'https://github.com' },
        { platform: 'linkedin', url: 'https://linkedin.com' },
      ],
    },
    {
      name: 'Lou tra mathild Yamissa',
      role: 'Lead Designer',
      bio: 'Award-winning designer with a passion for creating beautiful, functional interfaces that delight users.',
      imageUrl:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&h=300&auto=format&fit=crop',
      location: 'New York, NY',
      socialLinks: [
        { platform: 'twitter', url: 'https://twitter.com' },
        { platform: 'linkedin', url: 'https://linkedin.com' },
      ],
    }
  ];
  
  
  const services = [
    {
      icon: Baby,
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
    <section className="relative w-full overflow-hidden py-16 md:py-24">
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

      <div className="relative z-10 container mx-auto max-w-6xl px-4 md:px-6">
        {/* Header Section with Badge */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-4 flex justify-center"
          >
            <Badge
              variant="outline"
              className="border-primary/20 bg-primary/5 rounded-full px-4 py-1 text-sm font-medium"
            >
              <Sparkles className="text-primary mr-1 h-3.5 w-3.5" />
              About Us
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="from-foreground to-foreground/70 bg-gradient-to-b bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl"
          >
            About Our Company
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="text-muted-foreground mt-4 text-xl"
          >
            Delivering excellence for over 15 years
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

              <h2 className="text-2xl font-bold tracking-tight">Our Mission</h2>

              <p className="text-muted-foreground text-base leading-relaxed">
                To empower businesses with innovative digital solutions that
                drive growth, enhance user experiences, and create lasting value
                in an ever-evolving technological landscape.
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

              <h2 className="text-2xl font-bold tracking-tight">Our Vision</h2>

              <p className="text-muted-foreground text-base leading-relaxed">
                To be the leading provider of transformative digital
                experiences, recognized globally for our commitment to
                excellence, innovation, and client success.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
            className="mt-16 flex items-start gap-4"
          >
            <div className="from-primary/20 to-primary/5 text-primary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br">
              <Building className="h-5 w-5" />
            </div>
            <p className="text-muted-foreground text-base leading-relaxed">
              We are a passionate team of experts dedicated to delivering
              exceptional solutions that help businesses thrive in the digital
              landscape. Our commitment to innovation and quality has made us a
              trusted partner for organizations worldwide.
            </p>
          </motion.div>
        </div>

        {/* Timeline Section */}
        <div ref={timelineRef} className="relative mx-auto max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={
              timelineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-10 text-center text-2xl font-bold tracking-tight md:text-3xl"
          >
            Our Journey
          </motion.h2>

          <div className="border-border/60 relative ml-4 border-l pl-8 md:ml-0 md:border-none md:pl-0">
            {[
              {
                year: '2008',
                title: 'Founded',
                description:
                  'Our company was established with a vision to transform digital experiences.',
              },
              {
                year: '2015',
                title: 'Global Expansion',
                description:
                  'Expanded operations to serve clients across 20+ countries worldwide.',
              },
              {
                year: '2019',
                title: 'Innovation Award',
                description:
                  'Recognized for our cutting-edge solutions and technological innovation.',
              },
              {
                year: '2023',
                title: 'New Horizons',
                description:
                  'Launched new service offerings to meet evolving market demands.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={
                  timelineInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                }
                transition={{
                  duration: 0.5,
                  delay: 0.1 * index,
                  ease: 'easeOut',
                }}
                className="relative mb-10 md:grid md:grid-cols-5 md:gap-8"
              >
                <div className="md:col-span-1">
                  <div className="border-border bg-card absolute -left-12 flex h-8 w-8 items-center justify-center rounded-full border text-sm font-bold md:static md:h-auto md:w-auto md:rounded-none md:border-none md:bg-transparent md:text-xl">
                    {item.year}
                  </div>
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-lg font-bold md:text-xl">{item.title}</h3>
                  <p className="text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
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
    </section>
  );
}
