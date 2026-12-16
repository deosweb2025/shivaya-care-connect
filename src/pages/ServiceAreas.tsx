import { useState } from "react";
import { MapPin, Search, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { COMPANY, COVERAGE_HUBS, getWhatsAppUrl } from "@/data/company";
import { PincodeChecker } from "@/components/PincodeChecker";
import office2Img from "@/assets/Office2.jpeg";
import patientCareImg from "@/assets/service-patient-care.jpg";
import elderlyCareImg from "@/assets/service-elderly-care.jpg";

const ServiceAreas = () => {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  return (
    <main className="min-h-screen bg-[#fcfdfd]">
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50/70 via-white to-slate-50 py-7 md:py-10 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-4 h-4" />
            <span>Howrah • Kolkata • Hooghly</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our <span className="text-brand-600">Service Areas</span> &amp;
            Rapid Dispatch Hubs
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            From our Head Office at Shibpur, Howrah, we dispatch verified Ayas,
            Nurses, Patient Attendants, and Manpower across Greater Kolkata and
            Hooghly.
          </p>

          {/* Quick Local Area Filter */}
          <div className="max-w-md mx-auto pt-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter neighborhood (e.g. Shibpur, Salt Lake, Bally...)"
                aria-label="Filter neighborhood"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-200 shadow-soft text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        </div>
      </section>

      <PincodeChecker />

      {/* Hubs & Neighborhood Pills */}
      <section className="py-8 md:py-11 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {COVERAGE_HUBS.map((hub) => {
            const matchedAreas = normalized
              ? hub.areas.filter((a) => a.toLowerCase().includes(normalized))
              : hub.areas;

            if (normalized && matchedAreas.length === 0) return null;

            const hubPhoto =
              hub.id === "howrah"
                ? { src: office2Img, alt: "Shivaya MPC Shibpur Howrah Head Office" }
                : hub.id === "kolkata"
                ? { src: patientCareImg, alt: "Indian home nursing in Kolkata" }
                : { src: elderlyCareImg, alt: "Indian elderly home care in Hooghly and Dankuni" };

            return (
              <div
                key={hub.id}
                className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <img
                      src={hubPhoto.src}
                      alt={hubPhoto.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full sm:w-28 h-36 sm:h-20 rounded-2xl object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
                        {hub.badge}
                      </span>
                      <h2 className="text-2xl font-extrabold text-slate-900">
                        {hub.title}
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                        {hub.description}
                      </p>
                    </div>
                  </div>

                  {hub.hasMap && (
                    <a
                      href={COMPANY.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-brand-300 text-sm font-bold text-brand-700 shrink-0"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Open Shibpur Office Map</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {matchedAreas.map((area) => (
                    <a
                      key={area}
                      href={getWhatsAppUrl(
                        `Hello Shiva Aya Centre & MPC PVT. LTD, I need an Aya / Nurse / Attendant in ${area}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-xl bg-white border border-slate-200 hover:border-brand-300 hover:shadow-soft transition-all text-sm font-semibold text-slate-800"
                    >
                      <MapPin className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                      <span className="truncate">{area}</span>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Outstation / Direct Call Card */}
          <div className="rounded-3xl bg-slate-900 text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                Don&apos;t see your exact locality listed?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Call our 24×7 desk—we cover all major wards and hospitals across
                Howrah, Kolkata, and Hooghly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${COMPANY.primaryPhone}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold"
              >
                <Phone className="w-4 h-4" />
                <span>Call {COMPANY.primaryPhone}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Location</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServiceAreas;
