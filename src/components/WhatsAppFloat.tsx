import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="פנייה מהירה ב-WhatsApp למלכה לוי"
      className="fixed bottom-5 left-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-5 font-bold text-white shadow-lg hover:bg-[#1EBE5D] transition-transform hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden sm:inline text-sm">WhatsApp להצעת מחיר</span>
    </a>
  );
}
