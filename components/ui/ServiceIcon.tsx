type ServiceIconProps = {
  name: string;
  className?: string;
};

const paths: Record<string, string> = {
  civil: "M12 3v18M4 8l4-4 4 4M4 8a4 4 0 008 0M16 8l4-4 4 4M16 8a4 4 0 008 0",
  laboral: "M4 21V9l8-5 8 5v12M9 21v-6h6v6",
  comercial: "M3 10h18M5 10V6a2 2 0 012-2h10a2 2 0 012 2v4M4 10l1 10h14l1-10",
  empresarial: "M4 21V7l8-4 8 4v14M9 21v-4h6v4M9 12h.01M15 12h.01M9 8h.01M15 8h.01",
  administrativo: "M12 2l9 4v6c0 5-3.8 8.5-9 10-5.2-1.5-9-5-9-10V6l9-4z",
  familia: "M2 21v-2a5 5 0 015-5h4a5 5 0 015 5v0M17 12a4 4 0 014 4v2",
  tributario: "M4 4h16v16H4zM8 9h8M8 13h5M8 17h8",
  contratacion: "M9 2h6l1 4H8l1-4zM6 6h12v16H6zM9 11h6M9 15h6",
  pi: "M9 12l-2 9 5-3 5 3-2-9",
  corporativa: "M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5",
};

const extras: Record<string, string> = {
  familia: "M9 7a3 3 0 100-6 3 3 0 000 6zM17 7a2.4 2.4 0 100-4.8 2.4 2.4 0 000 4.8z",
  pi: "M12 3a5 5 0 100 10 5 5 0 000-10z",
};

export default function ServiceIcon({ name, className = "" }: ServiceIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={paths[name] ?? paths.civil} />
      {extras[name] ? <path d={extras[name]} /> : null}
    </svg>
  );
}
