import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy to-petrol py-[130px] text-center">
      <div className="final-cta-grid pointer-events-none absolute inset-0" />
      <Reveal className="wrap relative z-[1]">
        <span className="eyebrow justify-center text-gold-light">Dé el primer paso</span>
        <h2 className="mx-auto mt-6 max-w-[780px] font-serif text-[clamp(32px,4.4vw,54px)] font-medium leading-[1.1] text-[#F6F4EF]">
          Obtenga hoy la asesoría legal que necesita.
        </h2>
        <p className="mx-auto mt-5 max-w-[520px] text-[#F0F0EB]/65">
          Una decisión legal bien asesorada hoy evita un problema mayor mañana. Agende su consulta en menos de dos
          minutos.
        </p>
        <Button href="#contacto" variant="gold" size="lg" className="mt-10">
          Agendar Consulta Ahora
        </Button>
      </Reveal>
    </section>
  );
}
