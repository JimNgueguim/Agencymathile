import { Mail, Phone } from "lucide-react";
import { Button } from "./ui/button";
import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b bg-white/80 backdrop-blur">
      {/* top strip */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-3 w-3" />
            +1 (438) 341-9800
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <Mail className="h-3 w-3" />
            contact@nannyagency.ca
          </span>
        </div>
        <div className="hidden gap-3 sm:flex">
          <span>Lundi – Samedi</span>
          <span>8h30 – 20h00</span>
        </div>
      </div>

      {/* main nav */}
      <nav className="border-t bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
          <Link href={"/"} className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="logo"  
                width={80}
                height={80}
              />
            {/* </div> */}
            <span className="text-lg text-primary font-semibold tracking-tight">
              Home <span className="text-[#B98E1E]">Nanny</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="/" className="hover:text-primary">
              Accueil
            </Link>
            <Link href="/#services" className="hover:text-primary">
              Nos services
            </Link>
            <Link href="/contact" className="hover:text-primary">
              Contact
            </Link>
            <Link href="/about" className="hover:text-primary">
              A propos
            </Link>
          </div>

          <Button className="hidden rounded-full px-4 text-sm md:inline-flex">
            Demander un appel
          </Button>
        </div>
      </nav>
    </header>
  );
}
