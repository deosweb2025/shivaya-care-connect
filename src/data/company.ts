export const COMPANY = {
  shortName: "Shiva Aya Centre & MPC PVT. LTD",
  brandPrefix: "Shiva Aya Centre &",
  brandHighlight: "MPC PVT. LTD",
  fullName: "SHIVAYA MANPOWER & PLACEMENT CONSULTANCY PVT. LTD.",
  tagline: "ISO 9001:2015 Certified • Govt. Registered Care & Manpower Agency",
  iso: "ISO 9001 : 2015",
  cin: "U70200WR2026PTC293253",
  gst: "19ABTCS3586L1Z8",
  udyamNo: "UDYAM-WB-08-0141084",
  enterpriseType: "Micro Enterprise - Services",
  businessActivity: "Employment Placement Agencies",
  registeredOfficeFull: "5/11, Kasundia Lane, Howrah - 711104, West Bengal, India",
  certificateIssueDate: "15 August 2024",
  regdNo: "293253",
  sinceYear: "2010",
  familiesServed: "13,000+",
  verifiedStaff: "3,000+",
  address: "5/11, Kasundia Lane, Howrah – 711104 (Near Dalalpukur)",
  shortAddress: "5/11, Kasundia Lane, Shibpur, Howrah - 711104",
  email: "mpcspltdshivaya@gmail.com",
  mapUrl: "https://maps.app.goo.gl/1QMHkLVkKCgwtks9A",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7367.933167436161!2d88.3087707!3d22.5803531!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277db612d216d%3A0x5fd13e55a77fc677!2sShiva%20aya%20Centre%20Howrah!5e0!3m2!1sen!2sin!4v1764762390527!5m2!1sen!2sin",
  primaryPhone: "8910543334",
  primaryPhoneFormatted: "+91 89105 43334",
  secondaryPhone: "9123810337",
  secondaryPhoneFormatted: "+91 91238 10337",
  allPhones: [
    { number: "8910543334", label: "24×7 Helpline (Primary)", isPrimary: true },
    { number: "9123810337", label: "Emergency Coordinator", isPrimary: true },
    { number: "8910485825", label: "Placement Desk", isPrimary: false },
    { number: "9883650397", label: "Office Support", isPrimary: false },
    { number: "8100134006", label: "Client Care", isPrimary: false },
  ],
  whatsappNumber: "918910543334",
};

export const getWhatsAppUrl = (
  message = "Hello Shiva Aya Centre & MPC PVT. LTD, I would like to enquire about booking a verified Aya / Nurse / Attendant."
) => `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;

export interface PincodeZoneInfo {
  hub: string;
  areas: string;
  dispatchTime: string;
}

const PINCODE_ZONES: Array<{
  prefixes: string[];
  exact?: Record<string, PincodeZoneInfo>;
  defaultInfo: PincodeZoneInfo;
}> = [
  {
    prefixes: ["711"],
    exact: {
      "711104": {
        hub: "Shibpur & Kasundia Head Office Hub",
        areas: "Kasundia, Dalalpukur, Shibpur, Chatterjeehat, Carry Road, Nabanna",
        dispatchTime: "2 to 6 hours (Priority Same-Day)",
      },
      "711102": {
        hub: "Shibpur & Botanical Garden Zone",
        areas: "Shibpur, B.Garden, Shalimar, Kazipada",
        dispatchTime: "3 to 8 hours",
      },
      "711101": {
        hub: "Howrah Maidan & Kadamtala Hub",
        areas: "Howrah Maidan, Kadamtala, Bantra, Tikiapara",
        dispatchTime: "3 to 8 hours",
      },
      "711105": {
        hub: "Dasnagar & Baltikuri Zone",
        areas: "Dasnagar, Shanpur, Makardah, Kona",
        dispatchTime: "4 to 10 hours",
      },
      "711106": {
        hub: "Salkia & Golabari Zone",
        areas: "Salkia, Pilkhana, Malipanchghara, Babudanga",
        dispatchTime: "4 to 10 hours",
      },
      "711109": {
        hub: "Baksara & Santragachi Hub",
        areas: "Baksara, Santragachi, Ramrajatala",
        dispatchTime: "3 to 8 hours",
      },
      "711201": {
        hub: "Bally & Belur Zone",
        areas: "Bally, Belur Math, Liluah",
        dispatchTime: "4 to 12 hours",
      },
    },
    defaultInfo: {
      hub: "Howrah District Coverage Hub",
      areas: "Howrah, Shibpur, Santragachi, Salkia, Bally, Salap, Andul, Mouri",
      dispatchTime: "4 to 12 hours",
    },
  },
  {
    prefixes: ["700"],
    exact: {
      "700091": {
        hub: "Salt Lake & Bidhannagar Hub",
        areas: "Salt Lake Sector I–V, Karunamoyee, City Centre",
        dispatchTime: "6 to 18 hours",
      },
      "700156": {
        hub: "New Town & Rajarhat Hub",
        areas: "New Town Action Area I–III, Eco Park, Chinar Park",
        dispatchTime: "6 to 18 hours",
      },
    },
    defaultInfo: {
      hub: "Kolkata Metropolitan Coverage Hub",
      areas: "Central, North & South Kolkata, Salt Lake, New Town, Behala, Tollygunge",
      dispatchTime: "6 to 24 hours",
    },
  },
  {
    prefixes: ["712"],
    defaultInfo: {
      hub: "Hooghly & North Corridor Hub",
      areas: "Dankuni, Uttarpara, Konnagar, Rishra, Serampore, Chandannagar",
      dispatchTime: "8 to 24 hours",
    },
  },
];

export function checkPincodeAvailability(rawInput: string): {
  valid: boolean;
  pincode: string;
  info?: PincodeZoneInfo;
  error?: string;
} {
  const cleaned = rawInput.trim().replace(/\D/g, "");
  if (cleaned.length !== 6) {
    return {
      valid: false,
      pincode: cleaned,
      error: "Please enter a valid 6-digit West Bengal pincode (e.g. 711104, 700091, 712311).",
    };
  }

  for (const zone of PINCODE_ZONES) {
    if (zone.exact && zone.exact[cleaned]) {
      return { valid: true, pincode: cleaned, info: zone.exact[cleaned] };
    }
    if (zone.prefixes.some((p) => cleaned.startsWith(p))) {
      return { valid: true, pincode: cleaned, info: zone.defaultInfo };
    }
  }

  if (cleaned.startsWith("7")) {
    return {
      valid: true,
      pincode: cleaned,
      info: {
        hub: "West Bengal Extended Care Network",
        areas: "Greater Kolkata & Surrounding Districts (Call to confirm exact shift slot)",
        dispatchTime: "12 to 24 hours",
      },
    };
  }

  return {
    valid: false,
    pincode: cleaned,
    error:
      "Our primary care hubs cover Howrah (711xxx), Kolkata (700xxx), and Hooghly (712xxx). Call +91 89105 43334 for special outstation requests.",
  };
}

export const COVERAGE_HUBS = [
  {
    id: "howrah",
    title: "Howrah & Shibpur (Head Office)",
    badge: "2–8 Hr Rapid Dispatch",
    description:
      "Headquartered at Kasundia Lane, Shibpur. Immediate coverage across Howrah Maidan, Salkia, Santragachi, Ramrajatala, Bally, Dasnagar, Andul & Mouri.",
    areas: [
      "Shibpur",
      "Howrah Maidan",
      "Kadamtala",
      "Santragachi",
      "Ramrajatala",
      "Baksara",
      "Salkia",
      "Bally",
      "Dasnagar",
      "Salap",
      "Kona",
      "Andul",
      "Mouri",
      "B.Garden",
      "Shalimar",
      "Chatterjeehat",
      "Nabanna",
      "Carry Road",
    ],
    hasMap: true,
  },
  {
    id: "kolkata",
    title: "Kolkata Metro & Hospital Belt",
    badge: "6–24 Hr Placement",
    description:
      "Dedicated home & hospital bedside attendants across North, Central, and South Kolkata including Salt Lake, New Town, Behala, and EM Bypass hospitals.",
    areas: [
      "Central Kolkata",
      "Salt Lake",
      "New Town",
      "Behala",
      "Tollygunge",
      "Ballygunge",
      "Garia",
      "Jadavpur",
      "Park Circus",
      "Dum Dum",
      "Shyambazar",
      "Alipore",
    ],
    hasMap: false,
  },
  {
    id: "hooghly",
    title: "Hooghly, Dankuni & Industrial Belt",
    badge: "Same / Next-Day Support",
    description:
      "Trusted placement for residential care, newborn Ayas, and office/facility manpower along Dankuni, Chamrail, Jagadishpur, Uttarpara, and Serampore.",
    areas: [
      "Dankuni",
      "Jagadishpur",
      "Chamrail",
      "Uttarpara",
      "Konnagar",
      "Rishra",
      "Serampore",
      "Liluah",
      "Belur",
    ],
    hasMap: false,
  },
];

export const SHIFT_TIERS = [
  {
    id: "day",
    name: "12-Hour Day Attendant",
    timing: "8:00 AM – 8:00 PM",
    badge: "Most Flexible",
    variant: "light" as const,
    description:
      "Ideal when family members are at work during daytime and need attentive elderly, baby, or patient support.",
    features: [
      "Morning hygiene, bathing & dressing support",
      "Timely meals, hydration & medicine reminders",
      "Mobility assistance & post-hospital physiotherapy walk",
      "Instant backup replacement if caregiver takes leave",
    ],
    ctaLabel: "Book Day Attendant",
    ctaHref: `tel:${COMPANY.primaryPhone}`,
    isExternal: false,
  },
  {
    id: "night",
    name: "12-Hour Night Attendant",
    timing: "8:00 PM – 8:00 AM",
    badge: "Most Popular",
    variant: "dark" as const,
    description:
      "Dedicated overnight vigilance for bedridden seniors, ICU step-down patients, and post-surgery hospital stays.",
    features: [
      "Alert overnight monitoring & vitals observation",
      "Bedpan, diaper & catheter hygiene assistance",
      "Scheduled night medication & positioning turns",
      "Home & hospital bedside coverage across Howrah/Kolkata",
    ],
    ctaLabel: "Book Night Attendant",
    ctaHref: `tel:${COMPANY.secondaryPhone}`,
    isExternal: false,
  },
  {
    id: "live-in",
    name: "24-Hour Live-In Caregiver",
    timing: "Round-the-Clock Stay-In",
    badge: "Complete Peace of Mind",
    variant: "emerald" as const,
    description:
      "Full-time trained Aya, nurse, or domestic caregiver residing at your home for continuous support and companionship.",
    features: [
      "Continuous day & night care with zero shift gaps",
      "Ideal for dementia, stroke recovery & newborn twins",
      "Aadhaar, address & background verified stay-in staff",
      "Direct coordinator support 365 days a year",
    ],
    ctaLabel: "WhatsApp for 24-Hr Care",
    ctaHref: getWhatsAppUrl(
      "Hello Shiva Aya Centre & MPC PVT. LTD, I need a 24-Hour Live-In Caregiver / Aya. Please share availability and charges."
    ),
    isExternal: true,
  },
];

export const FAQ_ITEMS = [
  {
    q: "How quickly can Shivaya MPC arrange an Aya, Nurse, or Attendant?",
    a: "For urgent home or hospital care in Howrah (Shibpur, Kasundia, Santragachi, Salkia, Bally) we typically deploy a verified caregiver within 2 to 8 hours. Across Greater Kolkata and Hooghly, placement is usually completed within 6 to 24 hours.",
  },
  {
    q: "Are your Ayas, Nurses, and Manpower staff background verified?",
    a: "Yes. Shivaya Manpower & Placement Consultancy Pvt. Ltd. is an ISO 9001:2015 certified and Govt. Registered (Regd. No. 293253, CIN: U70200WR2026PTC293253) organization. Every staff member undergoes mandatory Aadhaar & Voter ID verification, local address verification, and practical care screening before deployment.",
  },
  {
    q: "What happens if a caregiver takes leave or we want a replacement?",
    a: "We provide a prompt replacement guarantee. If your assigned Aya or attendant has an emergency leave or you feel they are not the right match for your family, our coordinator arranges a verified replacement promptly at no extra agency fee.",
  },
  {
    q: "Do you provide both Male and Female Patient Attendants for hospitals and homes?",
    a: "Yes. As highlighted across our services, we provide trained Men's and Women's Attendants, qualified Nurses, Ayas for Mother & Newborn Baby Care, Housekeepers, Labour Staff, and Office Manpower tailored to your shift preference.",
  },
  {
    q: "What shift options and pricing structure do you offer?",
    a: "You can book 12-Hour Day Shifts (8 AM–8 PM), 12-Hour Night Shifts (8 PM–8 AM), or 24-Hour Live-In caregivers. We follow transparent, affordable pricing with zero hidden charges—call +91 89105 43334 for an exact quote based on patient condition and location.",
  },
  {
    q: "Can we visit your office in Howrah before finalizing a caregiver?",
    a: "Absolutely. You are welcome to visit our office at 5/11, Kasundia Lane, Howrah – 711104 (Near Dalalpukur, Shibpur) for an in-person consultation, or request profiles and coordinator assistance directly via WhatsApp.",
  },
];

export const CLIENT_REVIEWS = [
  {
    name: "Monoranjan Behara",
    location: "Salkia, Howrah",
    text: "Genuinely good service. The manager arranged a babysitter in just one day shift. The Aya was very professional yet warm and helpful.",
    rating: 5,
    service: "Newborn & Baby Care",
  },
  {
    name: "Paromita Moitra",
    location: "Mouri, Howrah",
    text: "One of the most reliable centres for domestic help and caregiving in Howrah. Very responsive coordination and smooth overall service.",
    rating: 5,
    service: "Domestic & Home Support",
  },
  {
    name: "Runu Prasad",
    location: "Jagadishpur",
    text: "The person in charge is polite and understanding. The nurses provided were neat, clean, reliable, and punctual. Highly recommend.",
    rating: 5,
    service: "Home Nursing",
  },
  {
    name: "Biva Dalui",
    location: "Kolkata",
    text: "Taken service for my newborn baby. The Aya was very caring and motherly, and the whole onboarding process was completely hassle-free.",
    rating: 5,
    service: "Mother & Baby Care",
  },
  {
    name: "Shyamali Hansda",
    location: "Ramrajatala, Howrah",
    text: "Appreciable service for the last 2 years. Very customer-friendly, swift at resolving concerns, and quick with replacements when needed.",
    rating: 5,
    service: "24×7 Elderly Care",
  },
  {
    name: "Abhyuday Bhattacharya",
    location: "Chatterjeehat, Howrah",
    text: "The male nurse provided by the centre was always on time, very professional and polite. Super helpful people and easy to work with.",
    rating: 5,
    service: "Male Attendant & Nurse",
  },
];
