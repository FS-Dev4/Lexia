export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Por qué Lexia", href: "#porque" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const heroIndicators: string[] = [
  "Más de 10 años de experiencia",
  "Atención personalizada",
  "Respuesta en menos de 24h",
  "Confidencialidad garantizada",
];

export type WhyItem = {
  numeral: string;
  title: string;
  body: string;
  span: string; // tailwind col-span classes
  padTop?: string;
};

export const whyItems: WhyItem[] = [
  {
    numeral: "I.",
    title: "Experiencia comprobada",
    body: "Más de una década asesorando personas naturales, pymes y grupos corporativos en escenarios de alta complejidad jurídica.",
    span: "md:col-span-5",
  },
  {
    numeral: "II.",
    title: "Transparencia desde la primera reunión",
    body: "Honorarios claros, plazos realistas y comunicación directa. Usted sabe en qué punto está su caso en todo momento, sin letra pequeña ni promesas vacías.",
    span: "md:col-span-7",
    padTop: "md:pt-24",
  },
  {
    numeral: "III.",
    title: "Estrategia, no plantillas",
    body: "Cada expediente se construye desde cero, con un plan de acción diseñado para su situación específica.",
    span: "md:col-span-4",
  },
  {
    numeral: "IV.",
    title: "Atención personalizada",
    body: "Trato directo con el abogado a cargo, no con un intermediario. Su caso nunca es un número más.",
    span: "md:col-span-4",
    padTop: "md:pt-14",
  },
  {
    numeral: "V.",
    title: "Orientados a resultados",
    body: "Medimos el éxito en soluciones concretas: acuerdos, sentencias favorables y protección efectiva de sus derechos.",
    span: "md:col-span-4",
  },
];

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: string; // key mapped in ServiceIcon component
};

export const services: Service[] = [
  { slug: "civil", title: "Derecho Civil", description: "Contratos, responsabilidad civil, propiedad y controversias entre particulares.", icon: "civil" },
  { slug: "laboral", title: "Derecho Laboral", description: "Contratación, despidos, acoso laboral y negociación colectiva.", icon: "laboral" },
  { slug: "comercial", title: "Derecho Comercial", description: "Operaciones mercantiles, sociedades y resolución de conflictos entre empresas.", icon: "comercial" },
  { slug: "empresarial", title: "Derecho Empresarial", description: "Gobierno corporativo, fusiones, adquisiciones y cumplimiento normativo.", icon: "empresarial" },
  { slug: "administrativo", title: "Derecho Administrativo", description: "Trámites ante entidades públicas, contratación estatal y recursos administrativos.", icon: "administrativo" },
  { slug: "familia", title: "Derecho de Familia", description: "Divorcios, custodia, alimentos y sucesiones, gestionados con discreción.", icon: "familia" },
  { slug: "tributario", title: "Derecho Tributario", description: "Planeación fiscal, respuesta a requerimientos de la DIAN y litigio tributario.", icon: "tributario" },
  { slug: "contratacion", title: "Contratación", description: "Redacción, revisión y negociación de contratos civiles y mercantiles.", icon: "contratacion" },
  { slug: "propiedad-intelectual", title: "Propiedad Intelectual", description: "Registro de marcas, patentes y protección de activos intangibles.", icon: "pi" },
  { slug: "corporativa", title: "Asesoría Corporativa", description: "Acompañamiento jurídico integral y permanente para su empresa.", icon: "corporativa" },
];

export type ProcessStep = {
  number: string;
  title: string;
  body: string;
};

export const processSteps: ProcessStep[] = [
  { number: "01", title: "Consulta", body: "Escuchamos su caso a fondo, sin tecnicismos, para entender exactamente qué está en juego." },
  { number: "02", title: "Análisis jurídico", body: "Estudiamos documentos, antecedentes y riesgos para construir una lectura precisa de su situación." },
  { number: "03", title: "Estrategia", body: "Diseñamos un plan de acción a la medida, con escenarios posibles y honorarios definidos." },
  { number: "04", title: "Representación", body: "Actuamos en su nombre ante las entidades, contrapartes o instancias judiciales que corresponda." },
  { number: "05", title: "Resultado", body: "Cerramos el caso con un desenlace medible, y un informe claro de lo alcanzado." },
];

export type Stat = {
  value: number | null;
  display?: string;
  suffix?: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 500, suffix: "+", label: "Casos atendidos" },
  { value: 95, suffix: "%", label: "Clientes satisfechos" },
  { value: 10, suffix: "+", label: "Años de experiencia" },
  { value: null, display: "24/7", label: "Atención digital" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Sentí que mi caso realmente les importaba. La comunicación fue constante y el resultado, mejor de lo esperado.",
    name: "María Camila R.",
    role: "Derecho de Familia",
    initials: "MC",
  },
  {
    quote: "Resolvieron un conflicto contractual complejo en tiempo récord. Profesionalismo absoluto de principio a fin.",
    name: "Jorge Restrepo",
    role: "Gerente General, Pyme Comercial",
    initials: "JR",
  },
  {
    quote: "Transparencia total con los honorarios y una estrategia clara desde la primera reunión. Los recomiendo sin dudar.",
    name: "Laura Pardo",
    role: "Derecho Laboral",
    initials: "LP",
  },
];

export type FaqItem = { question: string; answer: string };

export const faqItems: FaqItem[] = [
  {
    question: "¿Cuánto cuesta la primera consulta?",
    answer: "La primera consulta tiene un costo fijo y transparente, que se le informa antes de agendar. No hay cargos ocultos.",
  },
  {
    question: "¿En cuánto tiempo obtengo respuesta?",
    answer: "Respondemos cualquier solicitud en menos de 24 horas hábiles, y ofrecemos canales digitales para seguimiento continuo de su caso.",
  },
  {
    question: "¿Manejan casos fuera de la ciudad?",
    answer: "Sí. Contamos con atención remota y presencial según la naturaleza del caso, incluyendo representación en otras jurisdicciones.",
  },
  {
    question: "¿Cómo garantizan la confidencialidad?",
    answer: "Toda la información compartida está protegida por secreto profesional y protocolos internos de manejo documental seguro.",
  },
  {
    question: "¿Puedo cambiar de abogado si ya inicié un proceso?",
    answer: "Sí, es posible. En la primera consulta evaluamos el estado actual de su proceso y le explicamos los pasos para hacer la transición.",
  },
];

export const siteConfig = {
  name: "Lexia Consultores",
  phoneDisplay: "+57 322 830 2585",
  whatsappNumber: "573228302585",
  email: "luismj.dev@gmail.com",
  address: "Cll 117 #42b-74, Barranquilla",
  hours: "Lunes a viernes, 8:00 a.m. – 6:00 p.m.",
};
