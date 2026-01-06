import CtaSection from "@/components/mvpblocks/cta-section";
import { ServiceSection } from "@/components/service-section";
import { StepSection } from "@/components/mvpblocks/step-section";
import { HeroSection } from "@/components/hero-section";
import { Footer } from "@/components/mvpblocks/footer";
import Testimonials from "@/components/mvpblocks/testimonials";
import { FaqSection } from "@/components/mvpblocks/faq";
import { NewsletterSection } from "@/components/newsletter-section";
import { PricingSection } from "@/components/pricing-section";
import { Header } from "@/components/mvpblocks/header";
import type { Metadata } from "next";
import { GallerySection } from "@/components/gallery-section";

export const metadata: Metadata = {
  title: "Home nanny services à domicile à Québec | Ménage, Garde d’enfants",
  description:
    "Home nanny de services à la personne à Québec : ménage à domicile, garde d’enfants et accompagnement des seniors. Devis gratuit.",
  openGraph: {
    title: "Home nanny services à domicile à Québec | Ménage, Garde d’enfants",
    description:
      "Home nanny de services à la personne à Québec : ménage à domicile, garde d’enfants et accompagnement des seniors. Devis gratuit.",
  },
  twitter: {
    title: "Home nanny services à domicile à Québec | Ménage, Garde d’enfants",
    description:
      "Home nanny de services à la personne à Québec : ménage à domicile, garde d’enfants et accompagnement des seniors. Devis gratuit.",
    // The main Twitter image is inherited from the root layout
  },
};


export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 md:pt-14">
        <HeroSection />
        <ServiceSection />
        <StepSection />
        <CtaSection />
        <Testimonials />
        <PricingSection />
        <NewsletterSection />
        <FaqSection />
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
