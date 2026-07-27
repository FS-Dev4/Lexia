"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceIcon from "@/components/ui/ServiceIcon";
import { ArrowIcon } from "@/components/ui/Icons";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="servicios" className="bg-bg-alt py-[130px] max-md:py-[90px]">
      <div className="wrap">
        <SectionHeading eyebrow="Áreas de práctica" title="Asesoría integral, en cada frente legal." />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/servicios/${service.slug}`}
              className="group relative flex min-h-[240px] flex-col justify-between bg-bg p-9 transition-all duration-400 ease-signature hover:bg-navy hover:shadow-xl"
            >
              <div>
                <div className="mb-6 h-[38px] w-[38px]">
                  <ServiceIcon name={service.icon} className="h-full w-full stroke-gold transition-colors duration-400 ease-signature group-hover:stroke-gold-light" />
                </div>
                <h3 className="mb-2.5 font-serif text-[20px] font-medium text-navy transition-colors duration-400 ease-signature group-hover:text-[#F6F4EF]">
                  {service.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-muted transition-colors duration-400 ease-signature group-hover:text-[#F0F0EB]/70">
                  {service.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-gold text-xs font-semibold tracking-wide transition-colors duration-400 group-hover:text-gold-light">
                <span>Ver área detallada &rarr;</span>
                <span className="translate-x-[-6px] opacity-0 transition-all duration-400 ease-signature group-hover:translate-x-0 group-hover:opacity-100">
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
