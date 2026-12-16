import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  HeartHandshake,
  RefreshCw,
  ArrowRight,
  Star,
  Award,
  Clock,
  Users,
  Stethoscope,
  Baby,
  UserCheck,
  Building2,
} from "lucide-react";
import heroCareImg from "@/assets/hero-indian-care.jpg";
import office2Img from "@/assets/Office2.jpeg";
import patientCareImg from "@/assets/service-patient-care.jpg";
import elderlyCareImg from "@/assets/service-elderly-care.jpg";
import {
  COMPANY,
  COVERAGE_HUBS,
  CLIENT_REVIEWS,
  getWhatsAppUrl,
} from "@/data/company";
import { SERVICES_DATA } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { PincodeChecker } from "@/components/PincodeChecker";
import { VerificationTrustSection } from "@/components/VerificationTrustSection";
import { BusinessProfileSection } from "@/components/BusinessProfileSection";
import { ShiftSchedules } from "@/components/ShiftSchedules";
import { FaqSection } from "@/components/FaqSection";

const LOCAL_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Aya Centre in Howrah & Shibpur",
    desc: "Headquartered at Kasundia Lane, Shibpur—fast 2 to 8 hour placement across Howrah, Salkia, Santragachi & Bally.",
  },
  {
    icon: Stethoscope,
    title: "Home Nursing & Patient Care",
    desc: "Certified nurses and bedside attendants for post-surgery recovery, vitals monitoring, Ryles tube & catheter care.",
  },
  {
    icon: HeartHandshake,
    title: "Elderly Care in Howrah & Kolkata",
    desc: "Patient, respectful senior citizen companions trained for dementia, mobility support & daily personal hygiene.",
  },
  {
    icon: Baby,
    title: "Newborn & Mother Care (Japa Aya)",
    desc: "Gentle, motherly Ayas for baby oil massage, hygienic bathing, feeding burps & postnatal mother recovery.",
  },
  {
    icon: UserCheck,
    title: "Male Attendants & Ward Boys",
    desc: "Strong, polite male caregivers for bed-to-wheelchair lifting, male elder bathing & overnight hospital duty.",
  },
  {
    icon: Building2,
    title: "Housekeepers, Labour & Office Staff",
    desc: "ISO 9001:2015 compliant domestic helpers, cleaners, labour staff & official manpower with GST invoicing.",
  },
];

const Index = () => {
  return (
    <main className="min-h-screen bg-[#fcfdfd]">
      {/* 1. HERO SPLIT SECTION */}
      <section className="relative bg-gradient-to-b from-brand-50/70 via-white to-slate-50 border-b border-slate-100 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 md:py-10 lg:py-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Trust Conversion Stack */}
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-xs font-bold">
                <Award className="w-3.5 h-3.5 text-brand-600" />
                <span>
                  {COMPANY.iso} Certified • Govt. Regd. No. {COMPANY.regdNo} •
                  Shibpur, Howrah
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Caring for Your Loved Ones with the{" "}
                <span className="text-brand-600">Warmth &amp; Respect</span> of
                Family
              </h1>

              <p className="text-base sm:text-lg font-bold text-brand-700">
                #1 Trusted Aya Centre, Home Nursing &amp; Manpower Agency in
                Howrah, Kolkata &amp; Hooghly
              </p>

              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                Serving {COMPANY.familiesServed} families since{" "}
                {COMPANY.sinceYear} with 24×7 Men&apos;s &amp; Women&apos;s
                Patient Attendants, Trained Ayas, Qualified Nurses,
                Housekeepers, and Official Manpower.
              </p>

              {/* 3 Trust Micro-Cards */}
              <div className="grid sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-2xl bg-white p-3.5 border border-slate-200 shadow-soft">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Caregiver Security</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    100% Govt. ID &amp; Aadhaar Verified Staff
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-3.5 border border-slate-200 shadow-soft">
                  <div className="flex items-center gap-2 text-rose-600 font-bold text-xs">
                    <HeartHandshake className="w-4 h-4 shrink-0" />
                    <span>Empathetic Matching</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Trained, Patient &amp; Gentle Caregivers
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-3.5 border border-slate-200 shadow-soft">
                  <div className="flex items-center gap-2 text-brand-600 font-bold text-xs">
                    <RefreshCw className="w-4 h-4 shrink-0" />
                    <span>Zero Worry</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Prompt Replacement Guarantee
                  </p>
                </div>
              </div>

              {/* Dual Primary Conversion CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`tel:${COMPANY.primaryPhone}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-base font-extrabold shadow-elevated transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Coordinator: {COMPANY.primaryPhone}</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-base font-extrabold shadow-card transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Quick Office Map & Alt Helplines */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 pt-1">
                <a
                  href={COMPANY.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline"
                >
                  <MapPin className="w-4 h-4 text-brand-600" />
                  <span>View Shibpur Head Office Map</span>
                </a>
                <span className="text-slate-300">•</span>
                <span>
                  Alt Helplines:{" "}
                  <a
                    href="tel:9123810337"
                    className="font-bold text-slate-800 hover:text-brand-600"
                  >
                    9123810337
                  </a>{" "}
                  /{" "}
                  <a
                    href="tel:8910485825"
                    className="font-bold text-slate-800 hover:text-brand-600"
                  >
                    8910485825
                  </a>{" "}
                  /{" "}
                  <a
                    href="tel:9883650397"
                    className="font-bold text-slate-800 hover:text-brand-600"
                  >
                    9883650397
                  </a>
                </span>
              </div>
            </div>

            {/* Right Photo Card + Attached Official Registration Bar */}
            <div className="lg:col-span-5 min-w-0">
              <div className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-card">
                <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden bg-slate-100">
                  <img
                    src={heroCareImg}
                    alt="Trained Indian caregiver holding hands with a happy elderly Indian grandmother at home"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent" />
                  <div className="absolute bottom-4 inset-x-4 sm:bottom-5 sm:inset-x-5 text-white">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-brand-600/90 text-white mb-2">
                      REAL MOMENTS OF CARE
                    </span>
                    <p className="text-sm sm:text-base font-bold leading-snug">
                      &ldquo;Compassionate home nursing &amp; Aya support—trusted
                      by {COMPANY.familiesServed} families across Bengal.&rdquo;
                    </p>
                  </div>
                </div>

                {/* Attached Official Corporate Credentials Bar */}
                <div className="p-4 sm:p-5 bg-white flex items-center justify-between gap-3 border-t border-slate-100">
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900 truncate">
                      {COMPANY.iso} Certified • Govt. Regd. {COMPANY.regdNo}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 truncate mt-0.5">
                      CIN: {COMPANY.cin} • GST: {COMPANY.gst}
                    </p>
                  </div>
                  <Link
                    to="/about"
                    className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-bold border border-brand-200 transition-colors"
                  >
                    <span>Verify</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE PINCODE AVAILABILITY CHECKER */}
      <PincodeChecker />

      {/* 3. OUR DEDICATED CARE SERVICES (6 PHOTO CARDS) */}
      <section id="services" className="py-8 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
                COMPREHENSIVE HOME HEALTHCARE &amp; MANPOWER
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Our Dedicated Care Services
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600">
                Verified female Ayas, male patient attendants, qualified nurses,
                housekeepers, and office manpower tailored to your needs.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-600 hover:text-brand-700 shrink-0"
            >
              <span>View All Services Overview</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES_DATA.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. LOCAL COVERAGE NETWORK */}
      <section className="py-8 md:py-11 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
              LOCAL COVERAGE NETWORK
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Serving Howrah, Kolkata &amp; Hooghly Corridors
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Fast caregiver dispatch from our Shibpur Head Office across 25+
              neighborhoods and major hospitals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {COVERAGE_HUBS.map((hub) => {
              const hubPhoto =
                hub.id === "howrah"
                  ? { src: office2Img, alt: "Shivaya MPC Shibpur Howrah Head Office" }
                  : hub.id === "kolkata"
                  ? { src: patientCareImg, alt: "Indian nurse caring for patient across Kolkata" }
                  : { src: elderlyCareImg, alt: "Indian Aya assisting seniors across Hooghly and Dankuni" };

              return (
              <div
                key={hub.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-200">
                    <img
                      src={hubPhoto.src}
                      alt={hubPhoto.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50/95 text-emerald-700 border border-emerald-200 shadow-sm">
                      {hub.badge}
                    </span>
                  </div>

                  <div className="p-6 pb-0">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900">
                        {hub.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {hub.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {hub.areas.slice(0, 8).map((area) => (
                        <span
                          key={area}
                          className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mx-6 mb-6 mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                  <Link
                    to="/service-areas"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
                  >
                    <span>Explore All Areas</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {hub.hasMap && (
                    <a
                      href={COMPANY.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-slate-600 hover:text-brand-600 underline underline-offset-2"
                    >
                      Google Map
                    </a>
                  )}
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OFFICIAL REGISTRATION & LEGAL ACCOUNTABILITY */}
      <VerificationTrustSection />

      {/* 6. FLEXIBLE SHIFT SCHEDULES */}
      <ShiftSchedules />

      {/* 7. WHY FAMILIES TRUST US & VERIFIED CLIENT REVIEWS */}
      <section className="py-8 md:py-12 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
              TRUSTED CARE SINCE {COMPANY.sinceYear}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Families Choose Shiva Aya Centre & MPC PVT. LTD
            </h2>
            <p className="mt-3 text-base text-slate-600">
              {COMPANY.familiesServed} happy families • {COMPANY.verifiedStaff}{" "}
              trained staff • 24×7 emergency support
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {LOCAL_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 border border-brand-100 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Real Family Reviews (Stable 3-column Grid — Zero Layout Shift) */}
          <div className="pt-8 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                  VERIFIED CLIENT FEEDBACK
                </p>
                <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
                  What Families Across Howrah &amp; Kolkata Say
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-soft text-xs font-bold text-slate-800">
                <Users className="w-4 h-4 text-brand-600" />
                <span>{COMPANY.familiesServed} Families Served</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CLIENT_REVIEWS.map((review) => (
                <article
                  key={review.name}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-100">
                        {review.service}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {review.name}
                      </p>
                      <p className="text-xs text-slate-500">{review.location}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. UDYAM REGISTRATION & BUSINESS PROFILE BANNER */}
      <BusinessProfileSection />

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <FaqSection />

      {/* 10. URGENT CONVERSION STRIP */}
      <section className="bg-brand-600 text-white py-7 md:py-8 border-t border-brand-500">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-white/15">
            <Clock className="w-3.5 h-3.5" />
            <span>24×7 Emergency Care &amp; Same-Day Placement</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Need Urgent Aya, Nurse, or Attendant Support Today?
          </h2>
          <p className="text-sm sm:text-base text-brand-50 max-w-2xl mx-auto">
            Speak directly with our Shibpur care coordination desk for verified
            profiles and immediate dispatch.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`tel:${COMPANY.primaryPhone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-brand-700 hover:bg-brand-50 font-extrabold text-sm sm:text-base shadow-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call {COMPANY.primaryPhoneFormatted}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base shadow-sm transition-colors border border-emerald-500"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
