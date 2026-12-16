import { useState } from "react";
import { Camera, Phone, MessageCircle, X, MapPin } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import office1 from "@/assets/Office1.jpeg";
import office2 from "@/assets/Office2.jpeg";
import office3 from "@/assets/Office3.jpeg";
import receptionist1 from "@/assets/Receptionist1.jpeg";
import receptionist2 from "@/assets/Receptionist2.jpeg";
import heroCare from "@/assets/hero-indian-care.jpg";
import elderlyCare from "@/assets/service-elderly-care.jpg";
import babyCare from "@/assets/service-baby-care.jpg";
import patientCare from "@/assets/service-patient-care.jpg";
import maleAttendant from "@/assets/service-male-attendant.jpg";
import domesticHelp from "@/assets/service-domestic-help.jpg";
import manpowerStaff from "@/assets/service-manpower.jpg";

interface GalleryItem {
  src: string;
  title: string;
  category: "Office & Desk" | "Caregiving Services";
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: office1,
    title: "Shivaya MPC Head Office Interior",
    category: "Office & Desk",
    alt: "Shiva Aya Centre & MPC PVT. LTD office interior in Shibpur, Howrah",
  },
  {
    src: office2,
    title: "Shibpur Office Entrance & Frontage",
    category: "Office & Desk",
    alt: "Shivaya MPC office exterior view",
  },
  {
    src: office3,
    title: "Consultation & Verification Counter",
    category: "Office & Desk",
    alt: "Shivaya MPC front office desk",
  },
  {
    src: receptionist1,
    title: "24×7 Care Coordination Desk",
    category: "Office & Desk",
    alt: "Shivaya MPC coordinator desk assisting families",
  },
  {
    src: receptionist2,
    title: "Staff Onboarding & Placement Support",
    category: "Office & Desk",
    alt: "Shivaya MPC placement reception team",
  },
  {
    src: heroCare,
    title: "Elderly Home Care & Warm Companionship",
    category: "Caregiving Services",
    alt: "Indian caregiver smiling and holding hands with an elderly Indian grandmother at home",
  },
  {
    src: elderlyCare,
    title: "Senior Medication & Daily Support",
    category: "Caregiving Services",
    alt: "Indian female Aya offering water and daily medicine to senior Indian couple",
  },
  {
    src: babyCare,
    title: "Newborn Baby & Mother Care (Aya)",
    category: "Caregiving Services",
    alt: "Trained Indian female Aya gently holding a newborn baby",
  },
  {
    src: patientCare,
    title: "Home Nursing & Vitals Monitoring",
    category: "Caregiving Services",
    alt: "Qualified Indian nurse checking blood pressure of an elderly Indian patient at home",
  },
  {
    src: maleAttendant,
    title: "Male Patient Attendant Support",
    category: "Caregiving Services",
    alt: "Trained Indian male attendant assisting a senior Indian gentleman indoors",
  },
  {
    src: domesticHelp,
    title: "Residential Housekeeping & Home Support",
    category: "Caregiving Services",
    alt: "Verified Indian female housekeeper tidying an Indian home living room",
  },
  {
    src: manpowerStaff,
    title: "Office & Clinical Facility Manpower",
    category: "Caregiving Services",
    alt: "Trained Indian facility support staff maintaining an office reception",
  },
];

const Gallery = () => {
  const [filter, setFilter] = useState<"All" | "Office & Desk" | "Caregiving Services">("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <main className="min-h-screen bg-[#fcfdfd]">
      {/* Header */}
      <section className="bg-gradient-to-b from-brand-50/70 via-white to-slate-50 py-7 md:py-10 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-4 h-4" />
            <span>Office &amp; Care Gallery</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Inside Our{" "}
            <span className="text-brand-600">Shibpur Office</span> &amp; Care
            Services
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            See our permanent consultation desk at Kasundia Lane, Howrah and
            glimpses of the compassionate home healthcare we provide every day.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {(["All", "Office & Desk", "Caregiving Services"] as const).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors border ${
                    filter === tab
                      ? "bg-brand-600 text-white border-brand-600"
                      : "bg-white text-slate-700 border-slate-200 hover:border-brand-300"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-8 md:py-11 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelected(item)}
                className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-soft hover:shadow-elevated hover:border-brand-200 transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-600">
                    {item.category}
                  </span>
                  <h2 className="mt-1 text-base font-extrabold text-slate-900">
                    {item.title}
                  </h2>
                </div>
              </button>
            ))}
          </div>

          {/* Visit Office CTA */}
          <div className="mt-14 rounded-3xl bg-slate-50 border border-slate-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
                <MapPin className="w-4 h-4" />
                <span>{COMPANY.address}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Want to Visit Our Office in Shibpur, Howrah?
              </h3>
              <p className="text-sm text-slate-600">
                Walk in or call ahead to review verified caregiver profiles in
                person.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 shrink-0">
              <a
                href={`tel:${COMPANY.primaryPhone}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold"
              >
                <Phone className="w-4 h-4" />
                <span>Call {COMPANY.primaryPhone}</span>
              </a>
              <a
                href={getWhatsAppUrl("Hello, I would like to schedule a visit to your Shibpur, Howrah office.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Visit on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selected.src}
              alt={selected.alt}
              className="w-full max-h-[75vh] object-contain bg-slate-950"
            />
            <div className="p-4 sm:p-5 bg-white">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand-600">
                {selected.category}
              </p>
              <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                {selected.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Gallery;
