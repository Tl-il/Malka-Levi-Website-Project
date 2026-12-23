import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="פנייה מהירה ב-WhatsApp למלכה לוי"
      className="fixed bottom-5 left-5 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#25D366] font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1EBE5D] xl:h-12 xl:w-auto xl:px-4"
    >
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="hidden text-sm xl:inline">WhatsApp להצעת מחיר</span>
    </a>
  );
}
