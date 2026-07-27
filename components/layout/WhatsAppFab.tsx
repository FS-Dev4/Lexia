import { siteConfig } from "@/lib/data";
import { WhatsAppIcon } from "@/components/ui/Icons";

export default function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${siteConfig.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-7 right-7 z-[600] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#1F2937] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.4)] transition-transform duration-300 ease-signature hover:scale-105"
    >
      <span className="absolute inset-0 animate-pulseRing rounded-full border-2 border-gold-light" />
      <WhatsAppIcon className="h-7 w-7 text-white" />
    </a>
  );
}
