import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ShieldCheck, ZoomIn } from "lucide-react";
import businessProfileBanner from "@/assets/image1.jpeg";
import { COMPANY } from "@/data/company";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const PROFILE_DETAILS = [
  {
    label: "Registered Enterprise Name",
    value: "SHIVAYA MANPOWER & PLACEMENT CONSULTANCY PRIVATE LIMITED",
  },
  {
    label: "Udyam Registration Number",
    value: `${COMPANY.udyamNo} (${COMPANY.enterpriseType})`,
  },
  {
    label: "CIN & GSTIN Compliance",
    value: `CIN: ${COMPANY.cin} • GSTIN: ${COMPANY.gst}`,
  },
  {
    label: "Registered Head Office",
    value: COMPANY.registeredOfficeFull,
  },
  {
    label: "Business Activity",
    value: `${COMPANY.businessActivity} (Issued: ${COMPANY.certificateIssueDate})`,
  },
  {
    label: "Staff Security",
    value: "100% Government ID & Aadhaar Verified Attendants",
  },
];

export const BusinessProfileSection = () => {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section
      aria-labelledby="business-profile-heading"
      className="py-16 md:py-24 bg-[#f4f9fc] border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Certificate of Business Profile Banner Card */}
          <div className="lg:col-span-5 space-y-3.5">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="group relative block w-full text-left rounded-2xl bg-white p-2.5 sm:p-3 border border-slate-200/90 shadow-card hover:shadow-elevated hover:border-brand-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
              aria-label="Enlarge Certificate of Business Profile"
            >
              <div className="relative overflow-hidden rounded-xl bg-slate-900">
                <img
                  src={businessProfileBanner}
                  alt="Certificate of Business Profile for Shivaya Manpower & Placement Consultancy Private Limited showing CIN, GSTIN, and Udyam Registration No UDYAM-WB-08-0141084"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/75 text-white text-[11px] font-semibold backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5 text-brand-300" />
                  <span>Click to View Full Certificate</span>
                </span>
              </div>
            </button>

            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-semibold text-slate-700 px-1">
              <ShieldCheck className="w-4 h-4 text-brand-700 shrink-0" />
              <span>
                Govt. of India Ministry of MSME Udyam Reg:{" "}
                <strong className="text-brand-700 font-bold">
                  {COMPANY.udyamNo}
                </strong>
              </span>
            </div>
          </div>

          {/* Right: Registration Details & Accountability Copy */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
                GOVERNMENT REGISTERED AGENCY
              </p>
              <h2
                id="business-profile-heading"
                className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]"
              >
                Official Udyam Registration &amp; 100% Legal Accountability
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Unlike informal freelance brokers who operate with unregistered
              mobile numbers,{" "}
              <strong className="text-slate-900">
                SHIVAYA MANPOWER &amp; PLACEMENT CONSULTANCY PRIVATE LIMITED
              </strong>{" "}
              is an officially registered enterprise under the{" "}
              <strong className="text-slate-900">
                Ministry of Micro, Small and Medium Enterprises (MSME),
                Government of India
              </strong>{" "}
              (Udyam Registration No:{" "}
              <strong className="text-slate-900">{COMPANY.udyamNo}</strong>),
              backed by active MCA CIN and GST compliance.
            </p>

            <ul className="space-y-3 pt-1">
              {PROFILE_DETAILS.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 text-sm sm:text-[15px] leading-snug"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <p className="text-slate-700">
                    <span className="font-bold text-slate-900">
                      {item.label}:
                    </span>{" "}
                    {item.value}
                  </p>
                </li>
              ))}
            </ul>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
              We meet every attendant in person, verify their Aadhaar and
              government photo identity documents at our Kasundia Lane office,
              and provide continuous coordinator support so your family never
              faces unattended care emergencies.
            </p>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-brand-50 text-brand-700 text-sm font-bold border border-brand-200 shadow-soft transition-colors"
              >
                <span>Read Our Full Story &amp; Verification Pillars</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Full-size Certificate Lightbox */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-4xl p-3 sm:p-5 bg-white">
          <DialogHeader className="px-1">
            <DialogTitle className="text-base sm:text-lg font-extrabold text-slate-900">
              Certificate of Business Profile — {COMPANY.shortName}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-slate-600">
              Udyam Reg: {COMPANY.udyamNo} • CIN: {COMPANY.cin} • GSTIN:{" "}
              {COMPANY.gst}
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
            <img
              src={businessProfileBanner}
              alt="Full-size Certificate of Business Profile for Shivaya Manpower & Placement Consultancy Private Limited"
              className="w-full h-auto max-h-[75vh] object-contain mx-auto"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};
