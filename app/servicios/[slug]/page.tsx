import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import Button from "@/components/ui/Button";
import ServiceIcon from "@/components/ui/ServiceIcon";
import ContactForm from "@/components/sections/ContactForm";
import { CheckIcon, WhatsAppIcon, ArrowIcon } from "@/components/ui/Icons";
import { services } from "@/lib/data";
import { servicesData } from "@/lib/servicesData";
import type { Metadata } from "next";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    return { title: "Área no encontrada" };
  }

  return {
    title: `${service.title} | Lexia Consultores`,
    description: service.subtitle,
    openGraph: {
      title: `${service.title} | Lexia Consultores`,
      description: service.subtitle,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-bg">
        {/* Detail Hero Section */}
        <section className="relative overflow-hidden bg-navy pt-[150px] pb-[90px] text-white">
          <div className="grid-overlay pointer-events-none absolute inset-0 opacity-40" />

          <div className="wrap relative z-10">
            {/* Breadcrumb */}
            <nav className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-light/80">
              <Link href="/" className="hover:text-white transition-colors">
                Inicio
              </Link>
              <span>/</span>
              <Link href="/#servicios" className="hover:text-white transition-colors">
                Áreas de práctica
              </Link>
              <span>/</span>
              <span className="text-white">{service.title}</span>
            </nav>

            <div className="max-w-[820px]">
              <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                <div className="h-4 w-4">
                  <ServiceIcon name={service.icon} className="h-full w-full stroke-gold-light" />
                </div>
                Área de Práctica Especializada
              </div>

              <h1 className="font-serif text-[clamp(36px,5vw,62px)] font-medium leading-[1.1] tracking-tight text-[#F6F4EF]">
                {service.title}
              </h1>

              <p className="mt-5 font-serif text-[21px] italic leading-relaxed text-gold-light/90">
                {service.subtitle}
              </p>

              <p className="mt-6 text-[16.5px] leading-relaxed text-[#F0F0EB]/75">
                {service.heroText}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Button href="#contacto" variant="gold" size="lg">
                  Agendar consulta sobre {service.title}
                </Button>
                <Button href={`https://wa.me/573000000000?text=Hola,%20requiero%20asesor%C3%ADa%20en%20${encodeURIComponent(service.title)}`} variant="ghost-light" size="lg" external>
                  <WhatsAppIcon className="h-4 w-4" />
                  Consultar por WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Included & Features */}
        <section className="py-[100px] max-md:py-[70px]">
          <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="eyebrow mb-3">Servicios Incluidos</div>
              <h2 className="font-serif text-[32px] font-medium text-navy">
                Alcance y cobertura en {service.title}
              </h2>

              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                Brindamos representación y concepto jurídico integral adaptado a sus objetivos específicos. Nuestra práctica abarca:
              </p>

              <div className="mt-8 space-y-4">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4 rounded border border-line bg-white p-5 shadow-sm transition-all hover:border-gold/50">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <CheckIcon className="h-4 w-4 text-gold" />
                    </span>
                    <span className="text-[15px] font-medium text-navy">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Approach Side Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 rounded border border-gold/25 bg-navy p-8 text-white shadow-xl">
                <span className="font-serif text-sm italic text-gold-light">Nuestra Metodología</span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#F6F4EF]">
                  Enfoque en {service.title}
                </h3>

                <p className="mt-4 text-[14.5px] leading-relaxed text-[#F0F0EB]/75">
                  {service.approach}
                </p>

                <div className="my-6 h-px bg-white/10" />

                <div className="space-y-4 text-xs font-semibold uppercase tracking-wider text-gold-light/90">
                  <div className="flex items-center gap-2">
                    <CheckIcon className="text-gold" />
                    <span>Estudio previo de viabilidad</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckIcon className="text-gold" />
                    <span>Honorarios claros y transparentes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckIcon className="text-gold" />
                    <span>Atención personalizada con el abogado a cargo</span>
                  </div>
                </div>

                <div className="mt-8">
                  <Button href="#contacto" variant="gold" className="w-full">
                    Solicitar concepto legal
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specific FAQ Section if available */}
        {service.faq && service.faq.length > 0 && (
          <section className="bg-bg-alt py-[80px]">
            <div className="wrap max-w-4xl">
              <div className="eyebrow mb-2">Preguntas frecuentes</div>
              <h2 className="mb-8 font-serif text-[30px] font-medium text-navy">
                Dudas comunes en {service.title}
              </h2>

              <div className="space-y-6">
                {service.faq.map((item, index) => (
                  <div key={index} className="rounded border border-line bg-white p-6 shadow-sm">
                    <h4 className="font-serif text-[19px] font-semibold text-navy">
                      {item.question}
                    </h4>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Practice Areas Carousel/Grid */}
        <section className="border-t border-line py-[90px]">
          <div className="wrap">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="eyebrow mb-2">Otras áreas</div>
                <h3 className="font-serif text-[30px] font-medium text-navy">
                  Conozca nuestras áreas de práctica complementarias
                </h3>
              </div>
              <Link href="/#servicios" className="text-sm font-bold text-gold hover:text-navy transition-colors">
                Ver todas las áreas &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.slice(0, 3).map((other) => (
                <Link
                  key={other.slug}
                  href={`/servicios/${other.slug}`}
                  className="group rounded border border-line bg-white p-7 transition-all duration-300 hover:border-gold hover:shadow-lg"
                >
                  <div className="mb-4 h-8 w-8">
                    <ServiceIcon name={other.icon} className="h-full w-full stroke-gold transition-transform group-hover:scale-110" />
                  </div>
                  <h4 className="font-serif text-[19px] font-medium text-navy group-hover:text-gold transition-colors">
                    {other.title}
                  </h4>
                  <p className="mt-2 text-[13.5px] text-muted line-clamp-2">
                    {other.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
