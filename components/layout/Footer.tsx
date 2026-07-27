import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/data";
import { BrandMark, LinkedInIcon, InstagramIcon } from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="bg-navy py-20 text-[#F6F4EF]/70">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="#top" className="flex items-center gap-2.5 font-serif text-2xl font-semibold text-[#F6F4EF]">
              <span className="h-[30px] w-[30px] shrink-0">
                <BrandMark className="h-full w-full" />
              </span>
              Lexia
            </Link>
            <p className="mt-4 max-w-[280px] text-[13.5px] leading-relaxed">
              Firma de abogados boutique especializada en estrategia jurídica de alto nivel para personas y empresas.
            </p>
            <div className="mt-5 flex gap-3.5">
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/20 transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy"
              >
                <LinkedInIcon />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/20 transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#F6F4EF]">Firma</h4>
            <ul className="flex flex-col gap-3 text-[13.5px]">
              {navLinks.slice(0, 4).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#F6F4EF]">Áreas legales</h4>
            <ul className="flex flex-col gap-3 text-[13.5px]">
              <li><Link href="#servicios" className="hover:text-gold-light">Derecho Civil</Link></li>
              <li><Link href="#servicios" className="hover:text-gold-light">Derecho Laboral</Link></li>
              <li><Link href="#servicios" className="hover:text-gold-light">Derecho Comercial</Link></li>
              <li><Link href="#servicios" className="hover:text-gold-light">Derecho de Familia</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wide text-[#F6F4EF]">Contacto</h4>
            <ul className="flex flex-col gap-3 text-[13.5px]">
              <li>{siteConfig.address}</li>
              <li>{siteConfig.phoneDisplay}</li>
              <li>{siteConfig.email}</li>
              <li>{siteConfig.hours}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-7 text-xs">
          <span>© {new Date().getFullYear()} Lexia Consultores. Todos los derechos reservados.</span>
          <span>Diseño &amp; estrategia digital</span>
        </div>
      </div>
    </footer>
  );
}
