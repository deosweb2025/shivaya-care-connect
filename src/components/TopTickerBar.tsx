import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { Phone, MessageCircle, ShieldCheck, MapPin } from "lucide-react";

const TickerSegment = () => (
  <div className="flex items-center gap-8 px-4 text-xs sm:text-sm font-medium whitespace-nowrap">
    <span className="inline-flex items-center gap-2 text-slate-200">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
      </span>
      <MapPin className="w-3.5 h-3.5 text-brand-400" />
      <span>Head Office: {COMPANY.shortAddress}</span>
    </span>

    <span className="text-slate-600">|</span>

    <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold">
      <ShieldCheck className="w-3.5 h-3.5" />
      <span>{COMPANY.iso} Certified • Govt. Regd. No: {COMPANY.regdNo}</span>
    </span>

    <span className="text-slate-600">|</span>

    <a
      href={`tel:${COMPANY.primaryPhone}`}
      className="inline-flex items-center gap-1.5 text-white hover:text-brand-300 transition-colors font-semibold"
    >
      <Phone className="w-3.5 h-3.5 text-brand-400" />
      <span>24×7 Helpline: {COMPANY.primaryPhoneFormatted} / {COMPANY.secondaryPhone}</span>
    </a>

    <span className="text-slate-600">|</span>

    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-semibold"
    >
      <MessageCircle className="w-3.5 h-3.5" />
      <span>WhatsApp Instant Booking</span>
    </a>

    <span className="text-slate-600">|</span>

    <span className="text-slate-300">
      Serving All Howrah, Shibpur, Kolkata, Salt Lake, New Town &amp; Hooghly
    </span>
  </div>
);

export const TopTickerBar = () => {
  return (
    <div className="bg-slate-900 text-white py-2 overflow-hidden border-b border-slate-800">
      <div className="flex w-max animate-ticker ticker-track">
        <TickerSegment />
        <TickerSegment />
      </div>
    </div>
  );
};
