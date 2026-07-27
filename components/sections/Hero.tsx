"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { heroIndicators, siteConfig } from "@/lib/data";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-[110px]"
      style={{
        background:
          "radial-gradient(1100px 700px at 82% -10%, rgba(169,131,79,0.12), transparent 60%), linear-gradient(180deg, #0B1E36 0%, #0C2440 55%, #0B1E36 100%)",
      }}
    >
      <div className="grid-overlay pointer-events-none absolute inset-0" />

      {/* Background element: Goddess of Justice (Themis) */}
      <div className="pointer-events-none absolute right-[-2%] top-1/2 w-[55%] max-w-[700px] -translate-y-1/2 opacity-40 max-md:right-[-10%] max-md:top-[12%] max-md:w-full max-md:translate-y-0 max-md:opacity-25">
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src="/images/goddess-of-justice.jpg"
            alt="Diosa de la Justicia - Lexia Consultores"
            fill
            className="object-cover object-center filter brightness-[0.9] contrast-[1.1]"
            priority
          />
          {/* Edge vignettes & theme gradient blending */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E36] via-transparent to-[#0B1E36]/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36] via-transparent to-[#0B1E36]/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#0B1E36_85%)]" />
        </div>
      </div>

      <div className="wrap relative z-[2] grid grid-cols-1 items-end gap-10 md:grid-cols-[1.15fr_0.85fr]">
        <div className="pb-[70px] max-md:pb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 rounded-full border border-gold/35 bg-gold/10 px-4.5 py-2 text-[14.5px] font-bold uppercase tracking-[0.2em] text-gold-light backdrop-blur-md shadow-[0_4px_20px_rgba(169,131,79,0.15)]"
          >
            <span className="h-2 w-2 rounded-full bg-gold-light animate-pulse" />
            Lexia Consultores &mdash; Firma de Abogados
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08 }}
            className="mt-6 font-serif text-[clamp(40px,5.4vw,74px)] font-medium leading-[1.1] tracking-tight text-[#F6F4EF]"
          >
            Protegemos sus intereses con{" "}
            <span className="relative inline-block">
              estrategia
              <svg viewBox="0 0 220 14" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-3.5 w-full">
                <path d="M2 10 C60 2, 160 2, 218 9" stroke="#A9834F" strokeWidth={2} fill="none" />
              </svg>
            </span>
            , experiencia y <em className="font-medium text-gold-light">resultados</em>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16 }}
            className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-[#F0F0EB]/70"
          >
            Asesoría jurídica de alto nivel para personas y empresas que no pueden permitirse el margen de error.
            Cada caso se estudia con la misma rigurosidad de una firma internacional.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24 }}
            className="mt-11 flex flex-wrap gap-4"
          >
            <Button href="#contacto" variant="gold" size="lg">
              Agendar Consulta
            </Button>
            <Button href={`https://wa.me/${siteConfig.whatsappNumber}`} variant="ghost-light" size="lg" external>
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Hablar por WhatsApp
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.32 }}
            className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4"
          >
            {heroIndicators.map((text) => (
              <div key={text} className="flex max-w-[150px] items-start gap-2.5 text-[13px] font-semibold leading-snug text-[#F0F0EB]/80">
                <CheckIcon className="mt-0.5 shrink-0 text-gold-light" />
                {text}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mb-[70px] animate-floaty rounded border border-white/[0.14] bg-white/[0.04] p-8 backdrop-blur-lg max-md:mb-0"
        >
          <span className="font-serif text-sm italic text-gold-light">Expediente &mdash; Resultado reciente</span>
          <h4 className="mt-2.5 font-serif text-xl font-medium text-[#F6F4EF]">
            Litigio comercial resuelto en 4 meses
          </h4>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#F0F0EB]/60">
            Representación de una pyme frente a incumplimiento contractual, con acuerdo favorable sin necesidad de
            juicio prolongado.
          </p>
          <div className="my-5 h-px bg-white/[0.14]" />
          <div className="flex justify-between">
            <div>
              <b className="block font-serif text-[26px] font-semibold text-white">+500</b>
              <span className="text-[11px] uppercase tracking-wide text-[#F0F0EB]/50">Casos</span>
            </div>
            <div>
              <b className="block font-serif text-[26px] font-semibold text-white">95%</b>
              <span className="text-[11px] uppercase tracking-wide text-[#F0F0EB]/50">Satisfacción</span>
            </div>
            <div>
              <b className="block font-serif text-[26px] font-semibold text-white">24/7</b>
              <span className="text-[11px] uppercase tracking-wide text-[#F0F0EB]/50">Digital</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-10 z-[2] hidden items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#F0F0EB]/50 md:flex">
        <span>Desplácese</span>
        <span className="relative h-[38px] w-px overflow-hidden bg-gradient-to-b from-white/60 to-transparent">
          <span className="absolute left-0 top-[-40%] h-[40%] w-full animate-scrolldrop bg-gold-light" />
        </span>
      </div>
    </section>
  );
}
