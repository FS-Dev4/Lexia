import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { whyItems } from "@/lib/data";

export default function WhyChoose() {
  return (
    <section id="porque" className="py-[130px] max-md:py-[90px]">
      <div className="wrap">
        <SectionHeading
          eyebrow="Por qué elegir Lexia"
          title="El criterio importa tanto como la ley."
          description="No competimos por volumen de casos. Competimos por el resultado de cada uno de ellos."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {whyItems.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.08}
              className={`border-t border-line-strong pt-6 ${item.span} ${item.padTop ?? ""}`}
            >
              <span className="mb-3.5 block font-serif text-[15px] italic text-gold">{item.numeral}</span>
              <h3 className="mb-2.5 font-serif text-[21px] font-medium text-navy">{item.title}</h3>
              <p className="text-[14.5px] leading-relaxed text-muted">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
