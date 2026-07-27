import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { processSteps } from "@/lib/data";

export default function Process() {
  return (
    <section id="proceso" className="py-[130px] max-md:py-[90px]">
      <div className="wrap">
        <SectionHeading eyebrow="Nuestro proceso" title="Un camino claro, de la consulta al resultado." />

        <div className="relative">
          <div className="absolute inset-y-6 left-8 w-px bg-gradient-to-b from-transparent via-line-strong to-transparent md:left-1/2 md:-translate-x-1/2" />

          {processSteps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <Reveal key={step.number} delay={i * 0.06}>
                <div className="grid grid-cols-[64px_1fr] items-center gap-6 py-10 md:grid-cols-[1fr_80px_1fr] md:gap-0">
                  {/* Left column (desktop) */}
                  <div className={`hidden md:block ${isEven ? "text-right" : ""}`}>
                    {isEven && <ProcessCopy step={step} align="right" />}
                  </div>

                  {/* Node — spans mobile col 1, desktop centered col */}
                  <div className="row-span-1 flex md:justify-center">
                    <div className="relative z-[1] flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-bg font-serif text-xl italic text-gold">
                      {step.number}
                    </div>
                  </div>

                  {/* Right column (desktop) + mobile copy */}
                  <div>
                    <div className="md:hidden">
                      <ProcessCopy step={step} />
                    </div>
                    <div className="hidden md:block">{!isEven && <ProcessCopy step={step} />}</div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessCopy({ step, align = "left" }: { step: { title: string; body: string }; align?: "left" | "right" }) {
  return (
    <div className={`max-w-[380px] ${align === "right" ? "ml-auto" : ""}`}>
      <h3 className="mb-2 font-serif text-[21px] font-medium text-navy">{step.title}</h3>
      <p className="text-sm leading-relaxed text-muted">{step.body}</p>
    </div>
  );
}
