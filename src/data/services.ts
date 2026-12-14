import elderlyCareImg from "@/assets/service-elderly-care.jpg";
import babyCareImg from "@/assets/service-baby-care.jpg";
import patientCareImg from "@/assets/service-patient-care.jpg";
import maleAttendantImg from "@/assets/service-male-attendant.jpg";
import domesticHelpImg from "@/assets/service-domestic-help.jpg";
import manpowerImg from "@/assets/service-manpower.jpg";
import heroIndianImg from "@/assets/hero-indian-care.jpg";
import receptionImg from "@/assets/Receptionist1.jpeg";
import {
  HeartHandshake,
  Baby,
  Stethoscope,
  UserCheck,
  Home,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

export interface ServiceDetailData {
  slug: string;
  eyebrow: string;
  eyebrowColor: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  icon: LucideIcon;
  highlights: string[];
  careDuties: string[];
  scenarios: Array<{
    title: string;
    detail: string;
  }>;
  seoKeywords: string;
}

export const SERVICES_DATA: ServiceDetailData[] = [
  {
    slug: "elderly-care",
    eyebrow: "SENIOR & GERIATRIC CARE",
    eyebrowColor: "text-brand-600",
    title: "Old Age & Senior Citizen Care",
    shortTitle: "Elderly Home Care",
    subtitle: "Compassionate, dignified daily companionship and mobility support for seniors at home.",
    description:
      "Trained female and male Ayas dedicated to elderly assistance—helping with daily hygiene, medication schedules, nutritious meals, and warm companionship in Howrah & Kolkata.",
    image: elderlyCareImg,
    imageAlt: "Indian Aya offering water and daily medicine to senior Indian couple at home",
    secondaryImage: heroIndianImg,
    secondaryImageAlt: "Indian female caregiver holding hands with an elderly Indian grandmother",
    icon: HeartHandshake,
    highlights: [
      "Gentle assistance with bathing, grooming & dressing",
      "Timely meal preparation & medication reminders",
      "Dementia, Parkinson's & Alzheimer's patient patience",
      "12-hour Day/Night or 24-hour Live-In options",
    ],
    careDuties: [
      "Morning & evening sponge bath, oral hygiene, and clean linen upkeep",
      "Safe assistance with walking, wheelchair transfers, and washroom support",
      "Blood pressure, sugar, and daily medicine compliance tracking",
      "Empathetic conversation, reading, and companionship to prevent isolation",
      "Light senior-friendly meal & tea preparation",
      "Immediate family updates on appetite, sleep, or comfort changes",
    ],
    scenarios: [
      {
        title: "Parents Living Alone",
        detail: "When working children live away or overseas and need trusted daily supervision for aging parents.",
      },
      {
        title: "Dementia & Memory Care",
        detail: "Calm, patient caregivers trained to maintain soothing daily routines without frustration.",
      },
      {
        title: "Post-Fracture & Mobility Support",
        detail: "Safe physical assistance around stairs, beds, and physiotherapy exercises at home.",
      },
    ],
    seoKeywords: "Elderly care service in Howrah, Old age Aya Kolkata, Senior citizen attendant",
  },
  {
    slug: "mother-baby-care",
    eyebrow: "NEWBORN & POSTNATAL",
    eyebrowColor: "text-rose-600",
    title: "Mother & Newborn Baby Care (Aya)",
    shortTitle: "Mother & Baby Care",
    subtitle: "Motherly, hygienic newborn handling and postnatal recovery support for new mothers.",
    description:
      "Experienced, gentle Ayas trained in newborn baby massage, bathing, diaper hygiene, night-soothing, and caring support for mothers recovering after normal or C-section delivery.",
    image: babyCareImg,
    imageAlt: "Trained Indian Aya gently caring for a newborn baby at home",
    secondaryImage: heroIndianImg,
    secondaryImageAlt: "Compassionate Indian caregiver supporting family at home",
    icon: Baby,
    highlights: [
      "Hygienic newborn bathing, swaddling & oil massage",
      "Night wake-up, burping & feeding assistance",
      "C-section postnatal recovery help for new mothers",
      "Sanitized bottle prep & baby laundry care",
    ],
    careDuties: [
      "Traditional gentle baby oil massage and warm water bathing",
      "Feeding support, burping, and soothing colicky or sleepless newborns",
      "Strict hand-sanitization, sterilized bottle cleaning, and baby cloth washing",
      "Post-delivery rest support, warm compresses, and meal service for the mother",
      "Monitoring baby sleep cycles and diaper rash prevention",
      "Support for twin babies and premature baby home care",
    ],
    scenarios: [
      {
        title: "First-Time Parents & C-Section Recovery",
        detail: "Hands-on support during the crucial first 40–90 days so the new mother can heal properly.",
      },
      {
        title: "Working Mothers Returning to Office",
        detail: "Dependable 12-hour daytime babysitter Ayas you can trust with your infant.",
      },
      {
        title: "Hospital & Home Transition",
        detail: "Immediate Aya deployment right from maternity ward discharge.",
      },
    ],
    seoKeywords: "Baby care Aya in Howrah, Japa maid Kolkata, Newborn baby sitter Shibpur",
  },
  {
    slug: "patient-care",
    eyebrow: "HOME NURSING & RECOVERY",
    eyebrowColor: "text-emerald-600",
    title: "Bedridden Patient & Home Nursing",
    shortTitle: "Patient & Nursing Care",
    subtitle: "Skilled nurses and trained patient attendants for post-surgery, ICU step-down & bedridden care.",
    description:
      "Qualified nurses and experienced bedside attendants for home and hospital stays—covering vitals monitoring, Ryles tube feeding, catheter care, and bedsore prevention.",
    image: patientCareImg,
    imageAlt: "Qualified Indian nurse checking blood pressure of an elderly Indian patient at home",
    secondaryImage: elderlyCareImg,
    secondaryImageAlt: "Indian caregiver providing timely medicine and hydration",
    icon: Stethoscope,
    highlights: [
      "Certified Nurses for injections, IV & wound dressing",
      "Bedpan, diaper care & frequent bedsore turning",
      "Vitals monitoring (BP, SpO2, Sugar, Pulse)",
      "24×7 Hospital & Home bedside duty",
    ],
    careDuties: [
      "Scheduled turning & positioning every 2 hours to prevent pressure sores",
      "Ryles tube / PEG feeding, suctioning, and oxygen cylinder monitoring (trained nurses)",
      "Catheter bag emptying, colostomy hygiene, and adult diaper changes",
      "Wound dressing, suture care, and post-operative medication administration",
      "Regular BP, blood glucose, temperature, and pulse charting",
      "Coordinating closely with the family physician during recovery",
    ],
    scenarios: [
      {
        title: "Post-Surgery & Cardiac Discharge",
        detail: "Hospital-grade home nursing after bypass, orthopedic, or neuro surgeries.",
      },
      {
        title: "Stroke & Paralysis Rehabilitation",
        detail: "Patient, attentive 24-hour attendants assisting with feeding, hygiene, and limb comfort.",
      },
      {
        title: "Hospital Bedside Attendant",
        detail: "Day or night shift attendants at Howrah & Kolkata hospitals when family needs relief.",
      },
    ],
    seoKeywords: "Home nursing service Howrah, Bedridden patient care, 24x7 nurse near me",
  },
  {
    slug: "male-attendant",
    eyebrow: "MEN'S CARE & WARD SUPPORT",
    eyebrowColor: "text-indigo-600",
    title: "Male Attendants & Ward Boys",
    shortTitle: "Male Attendants",
    subtitle: "Strong, polite male caregivers for lifting, mobility, hospital accompaniment & male patient dignity.",
    description:
      "Aadhaar-verified Men's Attendants and Ward Boys experienced in assisting male seniors, heavy lifting transfers, dialysis visits, and round-the-clock hospital duty.",
    image: maleAttendantImg,
    imageAlt: "Trained Indian male medical attendant assisting a senior Indian gentleman indoors",
    secondaryImage: patientCareImg,
    secondaryImageAlt: "Indian home healthcare vitals monitoring and patient recovery",
    icon: UserCheck,
    highlights: [
      "Safe lifting, wheelchair & bed-to-chair transfers",
      "Respectful bathing & washroom care for male elders",
      "Hospital admission & dialysis escort support",
      "Available for 12-hr Day, Night & 24-hr shifts",
    ],
    careDuties: [
      "Safe physical lifting for heavy or immobilized male patients",
      "Dignified bathing, shaving, grooming, and diaper management",
      "Accompanying patients to diagnostic labs, physiotherapy, and doctor visits",
      "Overnight hospital ward monitoring and pharmacy runs",
      "Preventing falls during indoor walking and rehabilitation",
      "Coordinating smoothly with hospital nursing staff",
    ],
    scenarios: [
      {
        title: "Heavy Lifting & Paralysis Care",
        detail: "Essential physical strength for transferring patients safely between bed, wheelchair, and washroom.",
      },
      {
        title: "Overnight Hospital Duty",
        detail: "Alert male ward boys for ICU/general ward support in Howrah & Kolkata hospitals.",
      },
      {
        title: "Senior Gentleman Companionship",
        detail: "Respectful male caregivers ensuring comfort and privacy for elderly gentlemen.",
      },
    ],
    seoKeywords: "Male patient attendant Howrah, Ward boy service Kolkata, Men's Aya service",
  },
  {
    slug: "housekeeping-manpower",
    eyebrow: "DOMESTIC & FACILITY STAFF",
    eyebrowColor: "text-amber-600",
    title: "Housekeepers, Helpers & Labour Staff",
    shortTitle: "Housekeeping & Helpers",
    subtitle: "Reliable domestic helpers, home managers, cleaners & general labour staff verified by Shivaya MPC.",
    description:
      "Dependable background-checked housekeepers, domestic helpers, and support labour staff for residential households, apartments, clinics, and commercial premises.",
    image: domesticHelpImg,
    imageAlt: "Verified Indian female housekeeper tidying a bright Indian home living room",
    secondaryImage: manpowerImg,
    secondaryImageAlt: "Trained Indian facility support staff organizing premises",
    icon: Home,
    highlights: [
      "Daily home cleaning, sweeping, mopping & laundry",
      "Sanitized kitchen upkeep & dishwashing",
      "Verified residential & clinical housekeeping staff",
      "Part-time, full-day & live-in placements",
    ],
    careDuties: [
      "Thorough sweeping, mopping, dusting, and bathroom sanitization",
      "Utensil washing, kitchen organization, and grocery sorting",
      "Laundry washing, folding, and bedroom linen changes",
      "Domestic helper support for families with elderly or infants",
      "Trained housekeeping and general labour for clinics & residential societies",
    ],
    scenarios: [
      {
        title: "Busy Working Households",
        detail: "Keep your home spotless and stress-free with police & ID-verified housekeepers.",
      },
      {
        title: "Clinics & Healthcare Facilities",
        detail: "Hygienic clinical support cleaners and ward helpers trained for medical environments.",
      },
      {
        title: "Post-Illness Home Support",
        detail: "Extra domestic help when family members are recovering or caring for a newborn.",
      },
    ],
    seoKeywords: "Housekeeper service Howrah, Verified domestic helper Kolkata, Labour staff agency",
  },
  {
    slug: "office-manpower",
    eyebrow: "CORPORATE & CLINICAL STAFFING",
    eyebrowColor: "text-slate-700",
    title: "Official Staff & Clinical Manpower",
    shortTitle: "Office & Clinical Staff",
    subtitle: "ISO 9001:2015 certified staffing for official staff, receptionists, peons & clinical assistants.",
    description:
      "End-to-end manpower consultancy providing vetted office assistants, reception staff, peons, security helpers, and clinical support personnel across West Bengal.",
    image: manpowerImg,
    imageAlt: "Trained Indian office and facility support staff maintaining modern reception desk",
    secondaryImage: receptionImg,
    secondaryImageAlt: "Shivaya Manpower and Placement Consultancy coordination desk in Howrah",
    icon: Briefcase,
    highlights: [
      "Official staff, office boys & administrative helpers",
      "Hospital & diagnostic centre clinical support staff",
      "ISO 9001:2015 compliant & GST-registered billing",
      "Prompt replacement & dedicated account coordination",
    ],
    careDuties: [
      "Supplying punctual office assistants, peons, and front-desk reception staff",
      "Hospital & nursing home clinical support staff and ward helpers",
      "Proper GST invoicing (GSTIN: 19ABTCS3586L1Z8) for corporate compliance",
      "Documented ID, address, and reference verification for every candidate",
      "Flexible contract or permanent placement consulting",
    ],
    scenarios: [
      {
        title: "Corporate Offices & Showrooms",
        detail: "Dependable official staff, office attendants, and housekeeping teams with GST billing.",
      },
      {
        title: "Clinics, Labs & Nursing Homes",
        detail: "Trained non-medical and clinical support personnel ready for immediate onboarding.",
      },
      {
        title: "Commercial Establishments",
        detail: "Verified general labour and facility maintenance manpower across Howrah & Kolkata.",
      },
    ],
    seoKeywords: "Manpower consultancy Howrah, Office staff placement Kolkata, Clinical support staff",
  },
];

export function getServiceBySlug(slug: string | undefined): ServiceDetailData | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
