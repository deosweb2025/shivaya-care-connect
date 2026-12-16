import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { COMPANY, FAQ_ITEMS } from "@/data/company";
import { cn } from "@/lib/utils";

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-8 md:py-12 bg-white border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
            COMMON QUESTIONS
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Everything families ask before booking an Aya, Home Nurse, or Patient
            Attendant with Shiva Aya Centre & MPC PVT. LTD
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={cn(
                  "rounded-2xl border bg-white transition-all duration-200 overflow-hidden",
                  isOpen
                    ? "border-brand-400 shadow-card ring-1 ring-brand-100"
                    : "border-slate-200 hover:border-slate-300"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180 text-brand-600"
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-3.5">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={`tel:${COMPANY.primaryPhone}`}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-sm sm:text-base font-bold shadow-elevated transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call 24×7 Helpline: {COMPANY.primaryPhoneFormatted}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
