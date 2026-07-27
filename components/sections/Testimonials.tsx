import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="testimonios" className="bg-bg-alt py-[130px] max-md:py-[90px]">
      <div className="wrap">
        <SectionHeading eyebrow="Testimonios" title="La confianza de quienes ya nos confiaron su caso." />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="h-full rounded border border-line bg-bg p-8 transition-all duration-400 ease-signature hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-30px_rgba(11,30,54,0.35)]">
                <div className="mb-4 text-sm tracking-widest text-gold">★★★★★</div>
                <p className="font-serif text-[19px] italic leading-relaxed text-graphite">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-petrol to-navy font-serif text-base font-semibold text-gold-light">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-[13.5px] font-bold text-navy">{t.name}</div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
