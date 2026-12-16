import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
  Clock,
} from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { SERVICES_DATA } from "@/data/services";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Official Registration */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logo}
                alt="Shiva Aya Centre & MPC PVT. LTD Logo"
                className="h-12 w-12 rounded-full object-cover border-2 border-brand-400/50"
              />
              <div>
                <h3 className="text-base font-extrabold text-white tracking-tight">
                  {COMPANY.shortName}
                </h3>
                <p className="text-xs text-brand-300 font-semibold">
                  {COMPANY.iso} Certified Agency
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              {COMPANY.fullName} — trusted home healthcare, verified Ayas,
              qualified nurses, and manpower placement across Howrah &amp; Kolkata
              since {COMPANY.sinceYear}.
            </p>

            <div className="rounded-xl bg-slate-800/80 border border-slate-700/80 p-3.5 space-y-1.5 text-xs">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>100% Aadhaar, Voter &amp; ID Verified Staff</span>
              </div>
              <p className="text-slate-400">
                <strong className="text-slate-200">CIN:</strong> {COMPANY.cin}
              </p>
              <p className="text-slate-400">
                <strong className="text-slate-200">GST:</strong> {COMPANY.gst}
              </p>
              <p className="text-slate-400">
                <strong className="text-slate-200">Regd. No.:</strong> {COMPANY.regdNo}
              </p>
            </div>
          </div>

          {/* Column 2: Specialized Services */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Our Specialized Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-400 hover:text-brand-300 transition-colors inline-block"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links & Coverage */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Quick Links &amp; Areas
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-brand-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-brand-300 transition-colors">
                  All Services Overview
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className="text-slate-400 hover:text-brand-300 transition-colors">
                  Service Areas &amp; Pincode Check
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-brand-300 transition-colors">
                  About Us &amp; ISO Verification
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-slate-400 hover:text-brand-300 transition-colors">
                  Office &amp; Care Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-brand-300 transition-colors">
                  24×7 Contact &amp; Callback Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Offices & 24/7 Helplines */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Our Office &amp; 24×7 Helpline
            </h4>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Howrah Head Office</p>
                  <p className="text-slate-400 text-xs leading-relaxed mt-0.5">
                    {COMPANY.address}
                  </p>
                  <a
                    href={COMPANY.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-400 hover:text-brand-300 mt-1"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-400 shrink-0 mt-1" />
                <div className="space-y-1">
                  <p className="font-semibold text-white">24×7 Helplines</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                    <a href="tel:8910543334" className="text-slate-300 hover:text-white font-semibold">
                      8910543334
                    </a>
                    <a href="tel:9123810337" className="text-slate-300 hover:text-white font-semibold">
                      9123810337
                    </a>
                    <a href="tel:8910485825" className="text-slate-300 hover:text-white font-semibold">
                      8910485825
                    </a>
                    <a href="tel:9883650397" className="text-slate-300 hover:text-white font-semibold">
                      9883650397
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-xs text-slate-300 hover:text-white underline-offset-2 hover:underline"
                >
                  {COMPANY.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-emerald-400 font-semibold">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Open 24 Hours • 365 Days Emergency Dispatch</span>
              </div>
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Shiva Aya Centre & MPC PVT. LTD Design &amp;
            Developed By{" "}
            <a
              href="https://www.teamdeoskolkata.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-400 hover:text-brand-300 font-semibold underline underline-offset-2 transition-colors"
            >
              DIGITAL EXPOSURE ONLINE SERVICES
            </a>
          </p>
          <p className="text-center sm:text-right">
            {COMPANY.iso} Certified • CIN: {COMPANY.cin} • GST: {COMPANY.gst}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
