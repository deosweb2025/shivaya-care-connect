import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import {
  ChevronRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { getServiceBySlug, SERVICES_DATA } from "@/data/services";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { PincodeChecker } from "@/components/PincodeChecker";
import { ShiftSchedules } from "@/components/ShiftSchedules";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug);

  return (
    <main className="min-h-screen bg-[#fcfdfd]">
      {/* Breadcrumb + Split Hero */}
      <section className="bg-gradient-to-b from-brand-50/70 via-white to-slate-50 py-7 md:py-10 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500 mb-8"
          >
            <Link to="/" className="hover:text-brand-600">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/services" className="hover:text-brand-600">
              Services
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-900 font-bold">{service.shortTitle}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className={`text-xs font-extrabold uppercase tracking-widest ${service.eyebrowColor}`}>
                {service.eyebrow}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg font-semibold text-brand-700">
                {service.subtitle}
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                {service.description}
              </p>

              <ul className="grid sm:grid-cols-2 gap-2.5 pt-2">
                {service.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2 text-sm font-semibold text-slate-800 bg-white p-3 rounded-xl border border-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <a
                  href={`tel:${COMPANY.primaryPhone}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm sm:text-base font-bold shadow-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Coordinator: {COMPANY.primaryPhone}</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    `Hello Shiva Aya Centre & MPC PVT. LTD, I want to enquire about ${service.title}. Please share available caregiver profiles and charges.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-bold shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-card bg-white">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-2.5 text-xs font-bold text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {COMPANY.iso} Certified • Aadhaar &amp; Background Verified Staff
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Duties + Common Booking Scenarios */}
      <section className="py-8 md:py-11 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Scope of Care &amp; Daily Duties
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Clear, reliable assistance performed with patience and hygiene.
            </p>
            <div className="mt-6 space-y-3">
              {service.careDuties.map((duty) => (
                <div
                  key={duty}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-slate-800 font-medium">
                    {duty}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              When Families Book This Service
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Tailored for both home and hospital care situations.
            </p>
            <div className="mt-6 rounded-2xl overflow-hidden border border-slate-200 shadow-soft bg-white">
              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <img
                  src={service.secondaryImage}
                  alt={service.secondaryImageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="mt-4 space-y-4">
              {service.scenarios.map((scenario) => (
                <div
                  key={scenario.title}
                  className="rounded-2xl p-5 bg-brand-50/60 border border-brand-100"
                >
                  <h3 className="text-base font-extrabold text-slate-900">
                    {scenario.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {scenario.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PincodeChecker />
      <ShiftSchedules />

      {/* Cross-links to Other Services */}
      <section className="py-7 md:py-9 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
            Explore Other Services
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-brand-300 hover:shadow-soft transition-all flex items-center justify-between gap-3"
              >
                <div>
                  <p className={`text-[10px] font-extrabold uppercase tracking-wider ${item.eyebrowColor}`}>
                    {item.eyebrow}
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    {item.shortTitle}
                  </h3>
                </div>
                <ArrowRight className="w-4 h-4 text-brand-600 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetail;
