import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  ArrowRight,
  FileCheck2,
  Building2,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import office1Img from "@/assets/Office1.jpeg";

export const VerificationTrustSection = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Official Verification Certificate Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-card overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-brand-600 via-emerald-500 to-brand-700" />

              <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wider border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Officially Verified Entity
                  </span>
                  <h3 className="mt-2.5 text-lg font-extrabold text-slate-900 leading-snug">
                    {COMPANY.fullName}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    Corporate &amp; Statutory Compliance Record
                  </p>
                </div>

                <div className="shrink-0 w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col items-center justify-center text-amber-700 shadow-sm">
                  <Award className="w-6 h-6 text-amber-600" />
                  <span className="text-[9px] font-extrabold tracking-wider uppercase mt-0.5">
                    ISO 9001
                  </span>
                </div>
              </div>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100">
                  <dt className="text-slate-500 font-medium">Quality Standard</dt>
                  <dd className="font-bold text-slate-900 bg-brand-50 text-brand-700 px-2.5 py-0.5 rounded-md border border-brand-100">
                    {COMPANY.iso} Certified
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100">
                  <dt className="text-slate-500 font-medium">Corporate ID (CIN)</dt>
                  <dd className="font-mono text-xs sm:text-sm font-bold text-slate-900">
                    {COMPANY.cin}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100">
                  <dt className="text-slate-500 font-medium">GST Registration</dt>
                  <dd className="font-mono text-xs sm:text-sm font-bold text-slate-900">
                    {COMPANY.gst}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100">
                  <dt className="text-slate-500 font-medium">Govt. Regd. No.</dt>
                  <dd className="font-bold text-slate-900">{COMPANY.regdNo}</dd>
                </div>
                <div className="flex items-start justify-between gap-3 pt-1">
                  <dt className="text-slate-500 font-medium shrink-0">Head Office</dt>
                  <dd className="text-right font-semibold text-slate-800 text-xs sm:text-sm">
                    {COMPANY.address}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div className="text-xs leading-snug text-emerald-950">
                  <p className="font-bold">100% Govt. ID &amp; Aadhaar Verified Staff</p>
                  <p className="text-emerald-800 mt-0.5">
                    Every Aya, Nurse, Attendant &amp; Manpower staff holds verified KYC records.
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center gap-3.5 p-2.5">
                <img
                  src={office1Img}
                  alt="Shivaya MPC Shibpur Howrah Head Office Desk"
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-14 rounded-xl object-cover shrink-0 border border-slate-200"
                />
                <div className="text-xs">
                  <p className="font-bold text-slate-900">Registered Shibpur Office</p>
                  <p className="text-slate-600 mt-0.5">
                    Walk-in verification desk at Kasundia Lane, Howrah – 711104
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Accountability Copy & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
                GOVERNMENT REGISTERED &amp; ISO CERTIFIED AGENCY
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Official Registration &amp; 100% Legal Accountability
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Unlike unverified local brokers,{" "}
              <strong className="text-slate-900">
                Shivaya Manpower &amp; Placement Consultancy Pvt. Ltd.
              </strong>{" "}
              is an incorporated Private Limited company holding{" "}
              <strong className="text-slate-900">ISO 9001:2015</strong> quality
              certification, active <strong className="text-slate-900">CIN</strong> &amp;{" "}
              <strong className="text-slate-900">GST</strong> compliance, and{" "}
              <strong className="text-slate-900">Govt. Regd. No. {COMPANY.regdNo}</strong>.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Verified Background & KYC",
                  desc: "Original Aadhaar, Voter ID, and permanent residential address checked prior to home entry.",
                },
                {
                  title: "Prompt Replacement Guarantee",
                  desc: "Zero care-gap promise—if a caregiver takes leave, we arrange an immediate standby.",
                },
                {
                  title: "Transparent & Fair Pricing",
                  desc: "Clear shift charges with GST billing availability for corporate & home clients.",
                },
                {
                  title: "Physical Office in Shibpur",
                  desc: "Walk in anytime at Kasundia Lane, Howrah for face-to-face family consultation.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
              >
                <Building2 className="w-4 h-4 text-brand-400" />
                <span>Read Our Full Story &amp; Verification Pillars</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
