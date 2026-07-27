"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { faqItems } from "@/lib/data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-[130px] max-md:py-[90px]">
      <div className="wrap">
        <SectionHeading eyebrow="Preguntas frecuentes" title="Resolvemos sus dudas antes de la consulta." />

        <Reveal className="max-w-[820px] border-t border-line-strong">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="border-b border-line-strong">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between py-6 text-left text-[17px] font-semibold text-navy"
                >
                  {item.question}
                  <span className="relative ml-5 h-[18px] w-[18px] shrink-0">
                    <span className="absolute left-0 top-2 h-[1.5px] w-[18px] bg-gold" />
                    <motion.span
                      animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                      transition={{ duration: 0.35 }}
                      className="absolute left-2 top-0 h-[18px] w-[1.5px] bg-gold"
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 0.8, 0.24, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[640px] pb-6 text-[14.5px] leading-relaxed text-muted">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
