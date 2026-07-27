import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="bg-navy text-white">
      <div className="wrap">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.08}
              className={`border-b border-white/10 px-6 py-16 text-center md:border-b-0 md:border-r md:last:border-r-0`}
            >
              <div className="font-serif text-[clamp(38px,4vw,56px)] font-semibold text-gold-light">
                {stat.value !== null ? <Counter value={stat.value} suffix={stat.suffix} /> : stat.display}
              </div>
              <div className="mt-2.5 text-[12.5px] font-semibold uppercase tracking-wide text-white/60">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
