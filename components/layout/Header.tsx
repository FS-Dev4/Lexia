"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/lib/data";
import { BrandMark } from "@/components/ui/Icons";
import Button from "@/components/ui/Button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[500] border-b transition-all duration-300 ease-signature ${
          scrolled
            ? "border-white/10 bg-[#0B1E36]/95 py-3.5 backdrop-blur-md shadow-lg shadow-black/20"
            : "border-white/10 bg-[#0B1E36]/75 py-4 backdrop-blur-sm"
        }`}
      >
        <div className="wrap flex items-center justify-between">
          <Link href="#top" className="flex items-center gap-2.5 font-serif text-[26px] font-semibold tracking-wide text-[#F6F4EF] transition-opacity hover:opacity-90">
            <span className="h-[30px] w-[30px] shrink-0 text-gold-light">
              <BrandMark className="h-full w-full" />
            </span>
            Lexia
          </Link>

          <nav className="hidden gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[14px] font-medium tracking-wide text-[#F0F0EB]/90 hover:text-white transition-colors"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold-light transition-transform duration-300 ease-signature group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-4 w-[22px] flex-col justify-between md:hidden"
            >
              <span className="block h-[1.5px] bg-[#F6F4EF]" />
              <span className="block h-[1.5px] bg-[#F6F4EF]" />
              <span className="block h-[1.5px] bg-[#F6F4EF]" />
            </button>
            <Button href="#contacto" variant="ghost-light" className="hidden md:inline-flex">
              Solicitar asesoría
            </Button>
            <Button href="#top" variant="gold">
              Agendar consulta
            </Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[490] flex flex-col items-center justify-center gap-8 bg-navy md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-2xl text-[#F6F4EF]"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <Button href="#contacto" variant="gold" className="mt-2">
              Agendar consulta
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
