import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as icon from 'react-icons/fa'

const data = {
  facebookLink: "https://www.facebook.com/homenannyagency",
  instaLink: "https://www.instagram.com/homenannyagency",
  linkedInLink: "www.linkedin.com/in/home-nanny-officiel",
  tiktokLink: "https://www.tiktok.com/@homenannyagency",
  services: {
    aines: "/accompagnement-aines",
    menager: "/entretien-menager",
    enfant: "/garde-enfant",
  },
  about: {
    history: "/about",
    team: "/about",
    handbook: "/about",
    careers: "/about",
  },
  contact: {
    email: "contact@nannyagency.ca",
    phone: "+1 (438) 341-9800",
    address: "Québec, Montreal",
  },
  company: {
    name: "Home Nanny",
    description:
      "Des services de qualité pour votre maison et votre famille. Nous prenons soin de ce qui compte le plus pour vous.",
    logo: "/logo-home-nanny.png",
  },
};

const socialLinks = [
  { icon: <icon.FaFacebook className="size-6" />, label: "Facebook", href: data.facebookLink },
  { icon: <icon.FaInstagram className="size-6" />, label: "Instagram", href: data.instaLink },
  { icon: <icon.FaLinkedin className="size-6" />, label: "LinkedIn", href: data.linkedInLink },
  { icon: <icon.FaTiktok className="size-6" />, label: "TikTok", href: data.tiktokLink },
];

const aboutLinks = [
  { text: "Notre histoire", href: data.about.history },
  { text: "Nos valeurs", href: data.about.team },
  { text: "Notre équipe", href: data.about.handbook },
];

const serviceLinks = [
  { text: "Entretien ménager", href: data.services.menager },
  { text: "Garde d'enfants", href: data.services.enfant },
  { text: "Accompagnement des personnes âgées", href: data.services.aines },
];

const contactInfo = [
  { icon: Mail, text: data.contact.email, link: "mailto:contact@nannyagency.ca" },
  { icon: Phone, text: data.contact.phone, link: "https://wa.me/" + data.contact.phone },
  { icon: MapPin, text: data.contact.address, link: "https://www.google.com/maps", isAddress: true },
];

export function Footer() {
  return (
    <footer className="bg-secondary dark:bg-secondary/20 mt-16 w-full place-self-end rounded-t-xl">
      <div className="mx-auto max-w-screen-xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <div className="text-primary flex items-center justify-center gap-2 sm:justify-start">
              <Image
                src={data.company.logo || "/placeholder.svg"}
                alt="logo-home-nanny"
                className="h-28 w-28 rounded-full"
                width={40}
                height={40}
              />
              <span className="text-2xl font-semibold">
                {data.company.name}
              </span>
            </div>

            <p className="text-foreground/50 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left">
              {data.company.description}
            </p>

            <ul className="mt-8 flex justify-center gap-6 sm:justify-start md:gap-8">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <Link
                    prefetch={false}
                    href={href}
                    className="text-primary hover:text-primary/80 transition"
                  >
                    <span className="sr-only">{label}</span>
                  {Icon}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:col-span-2">
            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">A propos de Nous</p>
              <ul className="mt-8 space-y-4 text-sm">
                {aboutLinks.map(({ text, href }) => (
                  <li key={text}>
                    <a
                      className="text-secondary-foreground/70 transition"
                      href={href}
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">Nos Services</p>
              <ul className="mt-8 space-y-4 text-sm">
                {serviceLinks.map(({ text, href }) => (
                  <li key={text}>
                    <Link
                      className="text-secondary-foreground/70 transition"
                      href={href}
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">Contactez Nous</p>
              <ul className="mt-8 space-y-4 text-sm">
                {contactInfo.map(({ icon: Icon, text, link, isAddress }) => (
                  <li key={text}>
                    <a
                      className="flex items-center justify-center gap-1.5 sm:justify-start"
                      href={link}
                      target="_blank"
                    >
                      <Icon className="text-primary size-5 shrink-0 shadow-sm" />
                      {isAddress ? (
                        <address className="text-secondary-foreground/70 -mt-0.5 flex-1 not-italic transition">
                          {text}
                        </address>
                      ) : (
                        <span className="text-secondary-foreground/70 flex-1 transition">
                          {text}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-6">
          <div className="text-center sm:flex sm:justify-between sm:text-left">
            <p className="text-sm">
              <span className="block sm:inline">Tous droits réservés.</span>
            </p>

            <p className="text-secondary-foreground/70 mt-4 text-sm transition sm:order-first sm:mt-0">
              &copy; 2025 {data.company.name}
            </p>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-3">
          <p className="text-center text-sm text-muted-foreground">
            Designed & Developed by{" "}
            <a
              href="https://dirane.me"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary transition-colors underline decoration-primary/30 hover:decoration-primary"
            >
              Dirane Mekem
            </a>
          </p>
        </div>
    </footer>
  );
}
