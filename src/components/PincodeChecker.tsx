import { useState } from "react";
import {
  MapPin,
  Search,
  CheckCircle2,
  Phone,
  MessageCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import {
  checkPincodeAvailability,
  COMPANY,
  getWhatsAppUrl,
  type PincodeZoneInfo,
} from "@/data/company";

const QUICK_PINCODES = [
  { code: "711104", label: "Shibpur (HQ)" },
  { code: "711105", label: "Dasnagar" },
  { code: "700091", label: "Salt Lake" },
  { code: "712311", label: "Dankuni" },
];

export const PincodeChecker = () => {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState<{
    checked: boolean;
    valid: boolean;
    pincode: string;
    info?: PincodeZoneInfo;
    error?: string;
  } | null>(null);

  const runCheck = (codeToCheck: string) => {
    const res = checkPincodeAvailability(codeToCheck);
    setResult({ checked: true, ...res });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCheck(pincode);
  };

  return (
    <section
      id="pincode-checker"
      className="bg-brand-900 text-white py-6 md:py-8 border-y border-brand-800"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-2.5 lg:max-w-lg">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-200">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Instant Local Dispatch Check</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Check Caregiver Availability in Your Pincode
            </h2>
            <p className="text-sm sm:text-base text-brand-100/90 leading-relaxed">
              Enter your 6-digit West Bengal pincode to verify same-day Aya,
              Nurse, or Patient Attendant dispatch timing.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-brand-200">Try:</span>
              {QUICK_PINCODES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setPincode(item.code);
                    runCheck(item.code);
                  }}
                  className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-800/80 hover:bg-brand-700 text-brand-100 border border-brand-700 transition-colors"
                >
                  {item.code} ({item.label})
                </button>
              ))}
            </div>
          </div>

          <div className="w-full lg:max-w-md">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-2.5 bg-white/10 p-2 rounded-2xl border border-white/15 backdrop-blur-sm"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit pincode (e.g. 711104)"
                  aria-label="Enter 6-digit pincode"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-400"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
              >
                Check
              </button>
            </form>
          </div>
        </div>

        {/* Dynamic Availability Result */}
        {result?.checked && (
          <div className="mt-6">
            {result.valid && result.info ? (
              <div className="rounded-2xl bg-emerald-50 text-slate-900 p-5 sm:p-6 border border-emerald-200 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-emerald-700 font-extrabold text-base sm:text-lg">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Service Available in Pincode {result.pincode}!</span>
                  </div>
                  <p className="text-sm text-slate-700">
                    <strong className="text-slate-900">Coverage Hub:</strong>{" "}
                    {result.info.hub} — {result.info.areas}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5" />
                    Estimated Deployment: {result.info.dispatchTime}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={getWhatsAppUrl(
                      `Hello Shiva Aya Centre & MPC PVT. LTD, I checked availability for Pincode ${result.pincode} (${result.info.hub}). Please share verified Aya / Nurse options.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp for PIN {result.pincode}</span>
                  </a>
                  <a
                    href={`tel:${COMPANY.primaryPhone}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Coordinator</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-amber-50 text-slate-900 p-4 sm:p-5 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5 text-sm text-amber-900 font-medium">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{result.error}</span>
                </div>
                <a
                  href={`tel:${COMPANY.primaryPhone}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shrink-0"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {COMPANY.primaryPhoneFormatted}</span>
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
