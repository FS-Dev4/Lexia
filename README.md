# Lexia Consultores — Landing Page

Landing page premium para un bufete de abogados, construida en **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** y **Framer Motion**.

## Requisitos

- Node.js 18.18 o superior
- npm, pnpm o yarn

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — entorno de desarrollo
- `npm run build` — build de producción
- `npm run start` — sirve el build de producción
- `npm run lint` — linting con ESLint

## Estructura

```
app/
  layout.tsx        Metadatos SEO, fuentes (next/font), JSON-LD Schema.org
  page.tsx           Ensambla todas las secciones
  globals.css        Tailwind + tokens visuales personalizados
  api/contact/       Endpoint POST para el formulario (stub, listo para conectar a un ESP/CRM)
components/
  layout/            Header, Footer, WhatsAppFab
  sections/          Hero, WhyChoose, Services, Process, Stats, Testimonials, FAQ, FinalCTA, ContactForm
  ui/                Reveal (scroll animations), Counter (contadores animados), Button, íconos, etc.
lib/
  data.ts            Todo el contenido editable: servicios, proceso, testimonios, FAQ, datos de contacto
```

## Personalización rápida

- **Contenido**: edita `lib/data.ts` (textos, servicios, testimonios, preguntas frecuentes, teléfono/WhatsApp/correo/dirección).
- **Colores y tipografía**: `tailwind.config.ts` (sección `theme.extend`).
- **Formulario de contacto**: `app/api/contact/route.ts` — conecta tu proveedor de correo (Resend, SendGrid) o CRM donde dice `TODO`.
- **WhatsApp**: número configurado en `siteConfig.whatsappNumber` dentro de `lib/data.ts` (formato internacional, sin símbolos).

## Rendimiento y SEO

- Fuentes optimizadas con `next/font/google` (sin bloqueo de render).
- Metadatos Open Graph, Twitter Card y JSON-LD (`LegalService`) en `app/layout.tsx`.
- Animaciones respetan `prefers-reduced-motion`.
- Componentes de servidor por defecto; solo los componentes interactivos (`Header`, `FAQ`, `ContactForm`, `Hero`, `Counter`, `Reveal`) usan `"use client"`.

## Despliegue

Listo para desplegar en Vercel, Netlify o cualquier hosting compatible con Next.js:

```bash
npm run build
npm run start
```
