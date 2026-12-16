import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { COMPANY, getWhatsAppUrl } from "@/data/company";

const SERVICE_OPTIONS = [
  "Old Age & Senior Citizen Care",
  "Aya for Mother & Newborn Baby Care",
  "Bedridden Patient & Home Nursing",
  "Male Attendant & Ward Boy",
  "Housekeeper / Domestic Helper / Labour Staff",
  "Official Staff & Clinical Manpower",
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    service: "",
    location: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, mobile, service, location, message } = formData;

    if (!name.trim() || !mobile.trim() || !service) {
      toast({
        title: "Missing Required Details",
        description: "Please enter your name, mobile number, and required service.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    const whatsappMessage = `Hello Shiva Aya Centre & MPC PVT. LTD, I would like to request a priority callback.

*Name:* ${name.trim()}
*Mobile:* ${mobile.trim()}
*Service Needed:* ${service}
*Area / Pincode:* ${location.trim() || "Not specified"}
*Patient / Requirement Notes:* ${message.trim() || "None"}`;

    window.open(getWhatsAppUrl(whatsappMessage), "_blank", "noopener,noreferrer");

    toast({
      title: "Opening WhatsApp Coordination Desk",
      description: "Your enquiry details are pre-filled—tap Send in WhatsApp for instant response.",
    });

    setIsSubmitting(false);
    setFormData({
      name: "",
      mobile: "",
      service: "",
      location: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-[#fcfdfd]">
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50/70 via-white to-slate-50 py-7 md:py-10 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
            ALWAYS ACCESSIBLE • 24×7 HELPLINE
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Office &amp;{" "}
            <span className="text-brand-600">24×7 Care Coordination</span> Desk
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Visit our registered Head Office in Shibpur, Howrah or submit the
            priority callback form below for urgent Aya, Nurse, or Manpower
            deployment.
          </p>
        </div>
      </section>

      {/* Main Split: Office & Helplines (Left) + Priority Callback Form (Right) */}
      <section className="py-8 md:py-11 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Office & Helplines */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
                OFFICE &amp; DIRECT HELPLINES
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Where to Find Us &amp; Direct Contact
              </h2>
            </div>

            {/* Registered Head Office Card */}
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-100 text-brand-800">
                    REGISTERED HEAD OFFICE
                  </span>
                  <h3 className="mt-1.5 text-lg font-extrabold text-slate-900">
                    Shibpur, Howrah
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {COMPANY.address}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={COMPANY.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={`tel:${COMPANY.primaryPhone}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-brand-300 text-slate-800 text-xs font-bold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-600" />
                  <span>Call Head Office</span>
                </a>
              </div>
            </div>

            {/* Direct Phone Lines */}
            <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-soft space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    24×7 Helpline Numbers
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tap any number to call directly
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {COMPANY.allPhones.map((item) => (
                  <a
                    key={item.number}
                    href={`tel:${item.number}`}
                    className={`p-3 rounded-xl border transition-colors ${
                      item.isPrimary
                        ? "bg-brand-50/70 border-brand-200 hover:bg-brand-100/70"
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <p className="text-sm font-extrabold text-slate-900">
                      +91 {item.number}
                    </p>
                    <p className="text-[11px] font-medium text-slate-600">
                      {item.label}
                    </p>
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                  <Mail className="w-4 h-4 text-brand-600" />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="hover:text-brand-600 font-semibold"
                  >
                    {COMPANY.email}
                  </a>
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  24×7 Open
                </span>
              </div>
            </div>

            {/* Official Compliance Quick Strip */}
            <div className="rounded-2xl bg-slate-900 text-slate-200 p-5 text-xs space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>{COMPANY.iso} Certified • Govt. Registered Agency</span>
              </div>
              <p className="text-slate-400">
                Regd. No.: <span className="text-slate-200 font-mono">{COMPANY.regdNo}</span> •
                CIN: <span className="text-slate-200 font-mono">{COMPANY.cin}</span> •
                GST: <span className="text-slate-200 font-mono">{COMPANY.gst}</span>
              </p>
            </div>
          </div>

          {/* Right Column: Priority Callback Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200 shadow-card p-6 sm:p-8 lg:p-10">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-100">
                PRIORITY HELPLINE
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Request a Priority Callback
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Fill in the short form below. Our care coordination desk will
                connect with you promptly via WhatsApp &amp; phone.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-extrabold uppercase tracking-wider text-slate-700"
                    >
                      Your Name *
                    </label>
                    <Input
                      id="contact-name"
                      type="text"
                      placeholder="e.g. Ramesh Chandra"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="h-11 rounded-xl border-slate-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-mobile"
                      className="block text-xs font-extrabold uppercase tracking-wider text-slate-700"
                    >
                      Your Mobile Number *
                    </label>
                    <Input
                      id="contact-mobile"
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={formData.mobile}
                      onChange={(e) =>
                        setFormData({ ...formData, mobile: e.target.value })
                      }
                      required
                      className="h-11 rounded-xl border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Service Needed *
                    </label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) =>
                        setFormData({ ...formData, service: value })
                      }
                      required
                    >
                      <SelectTrigger className="h-11 rounded-xl border-slate-200">
                        <SelectValue placeholder="Select care / manpower service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICE_OPTIONS.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-location"
                      className="block text-xs font-extrabold uppercase tracking-wider text-slate-700"
                    >
                      Your Area / Pincode
                    </label>
                    <Input
                      id="contact-location"
                      type="text"
                      placeholder="e.g. Shibpur / 711104"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      className="h-11 rounded-xl border-slate-200"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-extrabold uppercase tracking-wider text-slate-700"
                  >
                    Patient Condition / Special Instructions (Optional)
                  </label>
                  <Textarea
                    id="contact-notes"
                    placeholder="Describe walking ability, 12-hr day/night or 24-hr live-in preference, or recovery status..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="min-h-28 rounded-xl border-slate-200"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 h-12 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm sm:text-base"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    <span>
                      {isSubmitting ? "Opening WhatsApp..." : "Submit & Send on WhatsApp"}
                    </span>
                  </Button>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Direct WhatsApp</span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Embed */}
      <section className="py-7 md:py-9 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Visit Our Office in Shibpur, Howrah
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              {COMPANY.address}
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-card bg-white">
            <iframe
              title="Shiva Aya Centre & MPC PVT. LTD Shibpur Howrah Map"
              src={COMPANY.mapEmbedUrl}
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
