export type ServiceDetail = {
  slug: string;
  title: string;
  subtitle: string;
  icon: string;
  heroText: string;
  features: string[];
  approach: string;
  faq?: { question: string; answer: string }[];
};

export const servicesData: Record<string, ServiceDetail> = {
  civil: {
    slug: "civil",
    title: "Derecho Civil",
    subtitle: "Protección patrimonial, contratos y resolución de controversias entre particulares.",
    icon: "civil",
    heroText:
      "El derecho civil es el pilar de la seguridad jurídica personal y patrimonial. En Lexia Consultores redactamos, blindamos y defendemos contratos e intereses patrimoniales de nuestros clientes con el máximo rigor técnico.",
    features: [
      "Redacción y revisión de contratos civiles y de garantías",
      "Responsabilidad civil contractual y extracontractual",
      "Derechos de propiedad, posesión y litigios sobre bienes inmuebles",
      "Cobro ejecutivo y recuperación estratégica de cartera",
      "Representación judicial en disputas y controversias entre particulares",
    ],
    approach:
      "Abordamos cada disputa civil analizando meticulosamente los antecedentes probatorios para alcanzar acuerdos extrajudiciales óptimos o representar con firmeza y estrategia a nuestros clientes ante los juzgados civiles.",
    faq: [
      {
        question: "¿Qué debo hacer si una parte incumple un contrato civil?",
        answer:
          "El primer paso es la constitución en mora y una evaluación de los perjuicios. Analizamos las cláusulas del contrato para exigir su cumplimiento o la resolución con indemnización.",
      },
      {
        question: "¿Cómo funciona la recuperación de cartera ejecutable?",
        answer:
          "Si cuenta con títulos valores o documentos que presten mérito ejecutivo (pagarés, letras, contratos de arrendamiento), iniciamos procesos ejecutivos con embargos preventivos para asegurar el pago.",
      },
    ],
  },
  laboral: {
    slug: "laboral",
    title: "Derecho Laboral",
    subtitle: "Asesoría estratégica en contratación, gestión de personal y litigio laboral.",
    icon: "laboral",
    heroText:
      "Ofrecemos acompañamiento integral en materia de relaciones de trabajo, previniendo contingencias legales y representando a empleadores y trabajadores en conciliaciones y demandas ante tribunales laborales.",
    features: [
      "Diseño de esquemas de contratación, reglamentos internos y políticas",
      "Liquidación de prestaciones sociales y fueros de estabilidad laboral",
      "Gestión de terminaciones de contrato y despidos justificados",
      "Atención de procedimientos por acoso laboral y comités de convivencia",
      "Representación ante el Ministerio del Trabajo y juzgados laborales",
    ],
    approach:
      "Priorizamos la prevención mediante auditorías de nómina y contratos, y actuamos con firmeza en instancias judiciales o administrativas cuando los derechos de nuestros clientes son vulnerados.",
    faq: [
      {
        question: "¿Cómo prevenir demandas laborales en mi empresa?",
        answer:
          "Manteniendo contratos al día, reglamentos de trabajo actualizados a la normativa vigente y un protocolo riguroso de llamado a descargos en procesos disciplinarios.",
      },
    ],
  },
  comercial: {
    slug: "comercial",
    title: "Derecho Comercial",
    subtitle: "Blindaje jurídico para negocios, operaciones mercantiles y acuerdos comerciales.",
    icon: "comercial",
    heroText:
      "El mundo mercantil exige agilidad y alta precisión jurídica. Asesoramos a empresarios y comerciantes en la estructuración de sus negocios, acuerdos entre socios y gestión de litigios comerciales.",
    features: [
      "Contratos de distribución, agencia comercial, franquicias y suministro",
      "Acuerdos entre socios, pactos de accionistas y normas de gobierno",
      "Protección al consumidor y defensa ante la Superintendencia de Industria y Comercio",
      "Títulos valores, operaciones bancarias y comerciales",
      "Solución de controversias comerciales en tribunales de arbitramento",
    ],
    approach:
      "Comprendemos la dinámica financiera y de negocios. Nuestras soluciones buscan resguardar la rentabilidad y la continuidad operativa y comercial de su empresa.",
  },
  empresarial: {
    slug: "empresarial",
    title: "Derecho Empresarial",
    subtitle: "Gobierno corporativo, reestructuraciones y cumplimiento normativo integral.",
    icon: "empresarial",
    heroText:
      "Acompañamos el ciclo de vida de su organización desde la constitución hasta reorganizaciones complejas, garantizando el cumplimiento estricto de los estándares legales corporativos.",
    features: [
      "Estructuración y constitución de sociedades de capital y personas",
      "Gobierno corporativo, actas de asamblea y juntas directivas",
      "Reorganización empresarial e insolvencia (Ley 1116)",
      "Compliance y sistemas de gestión de prevención de riesgos normativos",
      "Fusiones, adquisiciones (M&A) y alianzas estratégicas",
    ],
    approach:
      "Integramos la visión legal con la estrategia directiva para ofrecer un soporte preventivo continuo que reduzca significativamente contingencias fiscales y operativas.",
  },
  administrativo: {
    slug: "administrativo",
    title: "Derecho Administrativo",
    subtitle: "Defensa y representación ante entidades públicas y órganos del Estado.",
    icon: "administrativo",
    heroText:
      "Representamos a personas y empresas frente a actuaciones del Estado, licitaciones públicas, procedimientos sancionatorios y demandas de reparación directa.",
    features: [
      "Contratación estatal y asesoría en licitaciones públicas",
      "Recursos administrativos de reposición, apelación y vía gubernativa",
      "Acciones de nulidad y restablecimiento del derecho",
      "Procesos sancionatorios ante superintendencias y ministerios",
      "Reclamación por responsabilidad patrimonial y médica del Estado",
    ],
    approach:
      "Analizamos al detalle el procedimiento administrativo para identificar vicios de nulidad, violaciones al debido proceso y estructurar defensas técnicas sólidas.",
  },
  familia: {
    slug: "familia",
    title: "Derecho de Familia",
    subtitle: "Soluciones humanas y reservadas en sucesiones, custodia y patrimonio familiar.",
    icon: "familia",
    heroText:
      "Gestionamos los asuntos familiares con la mayor sensibilidad, confidencialidad y respeto por los vínculos personales y los intereses patrimoniales involucrados.",
    features: [
      "Divorcios de mutuo acuerdo ante notaría o contenciosos ante juzgado",
      "Liquidación de sociedad conyugal y patrimonial de hecho",
      "Custodia, fijación de régimen de visitas y cuota alimentaria",
      "Procesos de sucesión intestada o probatoria y testamentos",
      "Capitulaciones matrimoniales y afectación a vivienda familiar",
    ],
    approach:
      "Promovemos la conciliación extrajudicial como primera opción para proteger la estabilidad familiar, actuando con contundencia judicial cuando no es posible un acuerdo justo.",
  },
  tributario: {
    slug: "tributario",
    title: "Derecho Tributario",
    subtitle: "Planeación fiscal eficiente y defensa en requerimientos ante autoridades de impuestos.",
    icon: "tributario",
    heroText:
      "Asesoramos en el óptimo cumplimiento de obligaciones fiscales y defendemos los intereses de los contribuyentes frente a cobros e inspecciones de autoridades tributarias.",
    features: [
      "Planeación tributaria nacional y local para personas y empresas",
      "Respuesta a requerimientos ordinarios, especiales y pliegos de cargos",
      "Litigio tributario ante la jurisdicción contencioso-administrativa",
      "Trámite de devolución y compensación de saldos a favor",
      "Estructuración de inversiones y fiscalidad internacional",
    ],
    approach:
      "Trabajamos rigurosamente sobre la norma tributaria vigente para optimizar legalmente la carga fiscal de nuestros clientes y defender técnicamente cada actuación.",
  },
  contratacion: {
    slug: "contratacion",
    title: "Contratación",
    subtitle: "Elaboración, auditoría y negociación de contratos a la medida.",
    icon: "contratacion",
    heroText:
      "Un contrato minuciosamente redactado es la herramienta preventiva más valiosa. Diseñamos instrumentos jurídicos claros, equilibrados y blindados contra eventuales disputas.",
    features: [
      "Redacción a la medida de contratos civiles, comerciales e internacionales",
      "Auditoría preventiva de contratos existentes e identificación de riesgos",
      "Negociación de cláusulas complejas, confidencialidad y penalidades",
      "Contratos de arrendamiento comercial, obra y prestación de servicios",
      "Gestión de resolución y rescisión por incumplimiento",
    ],
    approach:
      "Evitamos plantillas estándar. Cada cláusula se redacta evaluando la naturaleza real de la transacción comercial y los riesgos específicos del sector.",
  },
  "propiedad-intelectual": {
    slug: "propiedad-intelectual",
    title: "Propiedad Intelectual",
    subtitle: "Registro, custodia y defensa de marcas, patentes y derechos de autor.",
    icon: "pi",
    heroText:
      "Los activos intangibles representan el mayor valor estratégico de las marcas modernas. Protegemos su innovación, identidad de marca y desarrollos tecnológicos.",
    features: [
      "Registro de marcas, lemas, nombres comerciales y enseñas",
      "Patentes de invención, modelos de utilidad y diseños industriales",
      "Protección de derechos de autor, licencias de software y obras",
      "Oposiciones de marca y acciones de cancelación por no uso",
      "Acuerdos de confidencialidad (NDA) y secreto empresarial",
    ],
    approach:
      "Efectuamos búsquedas exhaustivas de antecedentes marcarios y gestionamos cada etapa ante la Superintendencia de Industria y Comercio (SIC) para asegurar la concesión de sus activos.",
  },
  corporativa: {
    slug: "corporativa",
    title: "Asesoría Corporativa",
    subtitle: "Acompañamiento legal permanente como su departamento jurídico externo.",
    icon: "corporativa",
    heroText:
      "Brindamos a empresas y grupos económicos la tranquilidad de contar con un equipo legal multidisciplinario y disponible para orientar las operaciones diarias de su organización.",
    features: [
      "Consultoría jurídica ilimitada y directa en la operación cotidiana",
      "Revisión y validación legal de actas, contratos y ofertas comerciales",
      "Asistencia técnica en juntas directivas y asambleas de accionistas",
      "Gestión oportuna de requerimientos normativos y corporativos",
      "Elaboración de informes normativos y alertas legales del sector",
    ],
    approach:
      "Nos integramos como un aliado estratégico de la alta dirección, ofreciendo respuestas ágiles y asesoría preventiva para tomar decisiones operativas con total certeza jurídica.",
  },
};
