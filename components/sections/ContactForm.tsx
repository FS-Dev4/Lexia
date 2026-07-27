"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/lib/data";

type Status = "idle" | "submitting" | "success" | "error";

const consultationTypes = [
  "Derecho Civil",
  "Derecho Laboral",
  "Derecho Comercial",
  "Derecho Empresarial",
  "Derecho Administrativo",
  "Derecho de Familia",
  "Derecho Tributario",
  "Contratación",
  "Propiedad Intelectual",
  "Asesoría Corporativa",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  return (
    <section id="contacto" className="py-[130px] max-md:py-[90px]">
      <div className="wrap grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow">Contacto</span>
          <h2 className="mt-5 font-serif text-[clamp(28px,3.2vw,38px)] font-medium text-navy">Hablemos de su caso.</h2>
          <p className="mt-4 max-w-[400px] text-[17px] leading-relaxed text-muted">
            Complete el formulario y un abogado se pondrá en contacto con usted en menos de 24 horas hábiles.
          </p>
          <ul className="mt-10 flex flex-col gap-5">
            <li className="flex items-start gap-4 text-[14.5px] text-graphite">
              <MapPinIcon className="mt-0.5 shrink-0 text-gold" /> {siteConfig.address}
            </li>
            <li className="flex items-start gap-4 text-[14.5px] text-graphite">
              <PhoneIcon className="mt-0.5 shrink-0 text-gold" /> {siteConfig.phoneDisplay}
            </li>
            <li className="flex items-start gap-4 text-[14.5px] text-graphite">
              <MailIcon className="mt-0.5 shrink-0 text-gold" /> {siteConfig.email}
            </li>
            <li className="flex items-start gap-4 text-[14.5px] text-graphite">
              <ClockIcon className="mt-0.5 shrink-0 text-gold" /> {siteConfig.hours}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="rounded border border-line bg-bg-alt p-10">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Nombre" htmlFor="nombre">
                <input id="nombre" name="nombre" type="text" required className="field-input" />
              </Field>
              <Field label="Correo" htmlFor="correo">
                <input id="correo" name="correo" type="email" required className="field-input" />
              </Field>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Teléfono" htmlFor="telefono">
                <input id="telefono" name="telefono" type="tel" required className="field-input" />
              </Field>
              <Field label="Tipo de consulta" htmlFor="tipo">
                <select id="tipo" name="tipo" className="field-input">
                  {consultationTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Mensaje" htmlFor="mensaje">
                <textarea
                  id="mensaje"
                  name="mensaje"
                  placeholder="Cuéntenos brevemente su situación..."
                  className="field-input min-h-[100px] resize-y"
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-2 w-full rounded bg-gradient-to-br from-gold-light to-gold px-6 py-3.5 text-[13.5px] font-bold tracking-wide text-navy transition-all duration-300 ease-signature hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(169,131,79,0.55)] disabled:opacity-60"
            >
              {status === "submitting" && "Enviando..."}
              {status === "success" && "Enviado ✓"}
              {status === "error" && "Intente de nuevo"}
              {status === "idle" && "Solicitar Asesoría"}
            </button>
            <p className="mt-3.5 text-center text-[11.5px] text-muted">
              Sus datos están protegidos bajo estricta confidencialidad profesional.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-bold uppercase tracking-wide text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}
