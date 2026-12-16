import { Link } from "react-router-dom";
import {
  ShieldCheck,
  HeartHandshake,
  Clock,
  Award,
  CheckCircle2,
  Phone,
  MessageCircle,
  FileCheck2,
  UserCheck,
  RefreshCw,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { VerificationTrustSection } from "@/components/VerificationTrustSection";
import office1 from "@/assets/Office1.jpeg";
import receptionist1 from "@/assets/Receptionist1.jpeg";

const STATS = [
  { value: "13+", label: "Years of Dedicated Service" },
  { value: COMPANY.familiesServed, label: "Happy Families Served" },
  { value: COMPANY.verifiedStaff, label: "Verified Care & Support Staff" },
  { value: "24×7", label: "Emergency & Coordination Support" },
];

const VETTING_PILLARS = [
  {
    step: "01",
    icon: FileCheck2,
    title: "Identity & KYC Verification",
    desc: "Original Aadhaar Card, Voter ID, and permanent residential details verified and logged in our Shibpur registry.",
  },
  {
    step: "02",
    icon: UserCheck,
    title: "Practical Care Screening",
    desc: "Assessment of patient handling, baby hygiene, vitals familiarity, and polite family communication.",
  },
  {
    step: "03",
    icon: HeartHandshake,
    title: "Empathetic Family Matching",
    desc: "Matching male/female attendants, Ayas, or nurses based on patient mobility, language, and shift duration.",
  },
  {
    step: "04",
    icon: RefreshCw,
    title: "Continuous Coordinator Follow-Up",
    desc: "Ongoing check-ins and prompt replacement support whenever a family needs an urgent schedule adjustment.",
  },
];

const About = () => {
  return (
    <main className="min-h-screen bg-[#fcfdfd]">
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50/70 via-white to-slate-50 py-7 md:py-10 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>{COMPANY.iso} Certified • Since {COMPANY.sinceYear}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Trusted Caregiving Built on{" "}
            <span className="text-brand-600">Accountability &amp; Heart</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            <strong>{COMPANY.fullName}</strong> is an ISO 9001:2015 certified
            and Government-registered caregiving &amp; manpower consultancy
            headquartered in Shibpur, Howrah—serving families, hospitals, and
            organizations across West Bengal.
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-white border-b border-slate-100 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-center"
              >
                <p className="text-3xl sm:text-4xl font-extrabold text-brand-600">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Real Office Photos */}
      <section className="py-8 md:py-11 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
              WHO WE ARE
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              A Real Office, Real Coordinators &amp; Verified Caregivers
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Inviting a caregiver or domestic helper into your home requires
              complete peace of mind. That is why we operate openly from our
              permanent Howrah office at{" "}
              <strong className="text-slate-900">{COMPANY.address}</strong>—not
              as an anonymous phone-only broker.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              From 24×7 Aya &amp; Nursing care for newborns and bedridden seniors
              to reliable housekeepers, labour, and official staff, every
              placement is backed by documented KYC and responsive human
              coordination.
            </p>

            <ul className="space-y-2.5 pt-2">
              {[
                "Men's & Women's Patient Attendants for Home & Hospital",
                "24×7 Aya & Certified Nurse availability",
                "Trained Ayas for Newborn Baby & Postnatal Mother Care",
                "Housekeepers, Labour & Official Manpower with GST Compliance",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-semibold text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-soft aspect-[4/3]">
              <img
                src={office1}
                alt="Shiva Aya Centre & MPC PVT. LTD Shibpur Office"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-soft aspect-[4/3] mt-6">
              <img
                src={receptionist1}
                alt="Shivaya MPC Reception & Care Coordination Desk"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Official Registration & Legal Accountability */}
      <VerificationTrustSection />

      {/* 4-Step Vetting Process */}
      <section className="py-8 md:py-11 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
              OUR QUALITY PROCESS
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Our 4-Pillar Caregiver Verification Standard
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VETTING_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.step}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-extrabold text-slate-400">
                      STEP {pillar.step}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-7 md:py-9 bg-brand-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-200">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span>24×7 Helpline Open</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Speak With Our Coordination Desk Today
          </h2>
          <p className="text-sm sm:text-base text-brand-100">
            Visit us at Shibpur, Howrah or message us on WhatsApp for fast
            caregiver profiles.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <a
              href={`tel:${COMPANY.primaryPhone}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-bold text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call {COMPANY.primaryPhoneFormatted}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Request Callback</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
