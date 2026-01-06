import { Mail, Map, Phone } from "lucide-react";
import Link from "next/link";

export default function CtaSection() {
  return (
    <div className="w-full">
      <section className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-20">
        <div
          className="relative isolate w-full overflow-hidden rounded-2xl"
          style={{
            background: `
              radial-gradient(
                60% 120% at 20% 0%,
                rgba(185, 142, 30, 0.45),
                rgba(18, 107, 103, 0.95)
              ),
              linear-gradient(
                110deg,
                rgba(18, 107, 103, 0.95),
                rgba(185, 142, 30, 0.6)
              )
            `,
          }}
        >
          <img
            alt="bg"
            loading="lazy"
            width="1840"
            height="694"
            className="absolute top-0 opacity-25 mix-blend-overlay"
            src="/pattern.jpg"
          />

          <div className="relative isolate overflow-hidden px-4 py-12 sm:px-24">
            {/* Badge */}
            <p className="w-fit rounded-xl bg-[#B98E1E]/90 px-4 py-1 text-center text-sm font-semibold uppercase text-white">
              Entrer en contact
            </p>

            {/* Title */}
            <h2 className="mt-4 max-w-md text-4xl font-semibold text-white md:text-6xl">
              Comment pouvez-vous{" "}
              <span className="text-[#B98E1E]">nous contacter</span> ?
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-2xl text-base text-gray-200 md:text-lg">
              Plusieurs moyens simples et rapides pour entrer en relation avec
              notre équipe.
            </p>

            {/* Contact items */}
            <div className="mt-10 flex w-full flex-col gap-6 text-lg md:flex-row md:gap-10">
              <a
                className="flex items-center gap-3 text-white hover:text-[#B98E1E] transition"
                href="mailto:contact@nannyagency.ca"
              >
                <Mail className="h-7 w-7 text-[#B98E1E]" />
                contact@nannyagency.ca
              </a>

              <a
                className="flex items-center gap-3 text-white hover:text-[#B98E1E] transition"
                href="tel:+14383419800"
              >
                <Phone className="h-7 w-7 text-[#B98E1E]" />
                +1 (438) 341-9800
              </a>

              <Link
                prefetch={false}
                className="flex items-center gap-3 text-white hover:text-[#B98E1E] transition"
                href="/"
              >
                <Map className="h-7 w-7 text-[#B98E1E]" />
                Québec, Montréal
              </Link>
            </div>

            {/* List */}
            <ul className="mt-10 ml-4 list-disc space-y-2 text-sm text-gray-200 md:text-base">
              <li>Soumettez votre requête et précisez vos besoins.</li>
              <li>
                Nos experts vous recontactent rapidement pour vous accompagner
                efficacement.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
