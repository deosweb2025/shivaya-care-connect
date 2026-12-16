import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { TopTickerBar } from "@/components/TopTickerBar";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Our Services" },
  { to: "/service-areas", label: "Service Areas" },
  { to: "/about", label: "About Us" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <div className="sticky top-0 z-40 w-full overflow-x-clip">
      <TopTickerBar />

      <header
        className={cn(
          "transition-all duration-200 backdrop-blur-md border-b",
          scrolled
            ? "bg-white/95 border-slate-200 shadow-soft"
            : "bg-white/95 border-slate-100"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2 gap-2 sm:gap-3">
            {/* Brand */}
            <Link
              to="/"
              className="flex items-center gap-2 sm:gap-2.5 min-w-0 group focus:outline-none"
            >
              <img
                src={logo}
                alt="Shiva Aya Centre & MPC PVT. LTD SMPC Logo"
                className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover border border-slate-200 shadow-sm group-hover:border-brand-300 transition-colors"
              />
              <div className="leading-tight min-w-0">
                <div className="text-xs sm:text-sm xl:text-base font-extrabold tracking-tight text-slate-900 truncate">
                  {COMPANY.brandPrefix}{" "}
                  <span className="text-brand-600">{COMPANY.brandHighlight}</span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 truncate">
                  ISO 9001:2015 • Govt. Regd. Healthcare Agency
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-3.5 xl:gap-5"
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={cn(
                      "text-[13px] xl:text-sm font-semibold transition-colors whitespace-nowrap py-1 border-b-2",
                      active
                        ? "text-brand-600 border-brand-600"
                        : "text-slate-700 border-transparent hover:text-brand-600"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action CTAs */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <a
                href={`tel:${COMPANY.primaryPhone}`}
                className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-2 xl:py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs xl:text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                <span>Call: {COMPANY.primaryPhoneFormatted}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-2 xl:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs xl:text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="lg:hidden shrink-0 p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 shadow-lg">
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={cn(
                      "px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
                      active
                        ? "bg-brand-50 text-brand-700"
                        : "text-slate-700 hover:bg-slate-50 hover:text-brand-600"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${COMPANY.primaryPhone}`}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-brand-600 text-white text-sm font-bold"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-emerald-600 text-white text-sm font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
