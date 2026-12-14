import { Link } from "react-router-dom";
import { Phone, MessageCircle, ShieldCheck, ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { ServiceCard } from "@/components/ServiceCard";
import { PincodeChecker } from "@/components/PincodeChecker";
import { ShiftSchedules } from "@/components/ShiftSchedules";

const Services = () => {
  return (
    <main className="min-h-screen bg-[#fcfdfd]">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-brand-50/70 via-white to-slate-50 py-14 md:py-20 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{COMPANY.iso} Certified Care &amp; Staffing</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Specialized{" "}
            <span className="text-brand-600">Care &amp; Manpower</span> Services
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore dedicated home nursing, trained Ayas, male &amp; female
            patient attendants, newborn care, domestic helpers, and official
            manpower solutions across Howrah &amp; Kolkata.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`tel:${COMPANY.primaryPhone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call {COMPANY.primaryPhoneFormatted}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services 6-Card Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES_DATA.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          {/* Quick Directory of Detailed Highlights */}
          <div className="mt-16 rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-10">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                What Every Placement Includes
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Select any service card above for a full breakdown of care
                duties, shift timings, and common booking scenarios.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {SERVICES_DATA.map((service) => (
                <div
                  key={service.slug}
                  className="bg-white rounded-2xl p-5 border border-slate-200 flex items-start justify-between gap-4"
                >
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {service.title}
                    </h3>
                    <ul className="mt-2 space-y-1 text-xs sm:text-sm text-slate-600">
                      {service.highlights.slice(0, 3).map((hl) => (
                        <li key={hl}>• {hl}</li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to={`/services/${service.slug}`}
                    className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 whitespace-nowrap mt-1"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PincodeChecker />
      <ShiftSchedules />
    </main>
  );
};

export default Services;
