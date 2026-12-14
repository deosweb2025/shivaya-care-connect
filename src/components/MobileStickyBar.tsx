import { Phone, MessageCircle, ArrowUp } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/company";

export const MobileStickyBar = () => {
  return (
    <>
      {/* Desktop / Tablet Back-to-Top Floating Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center justify-center w-11 h-11 rounded-full bg-slate-900/90 hover:bg-brand-600 text-white shadow-elevated border border-slate-700 transition-colors"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Mobile Sticky Bottom Call + WhatsApp Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${COMPANY.primaryPhone}`}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-brand-600 active:bg-brand-700 text-white text-sm font-bold shadow-sm"
          >
            <Phone className="w-4 h-4" />
            <span>Call {COMPANY.primaryPhone}</span>
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white text-sm font-bold shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </>
  );
};
