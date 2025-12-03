import { Button } from "@/components/ui/button";
import { Phone, Menu, X, MapPin } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.jpeg";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/gallery", label: "Gallery" },
    { to: "/contact", label: "Contact" },
  ];

  // Handle scroll shadow effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Disable scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Scroll to top action
  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300 backdrop-blur-md",
        scrolled
          ? "bg-white/95 border-b border-blue-100 shadow-soft"
          : "bg-white/90"
      )}
    >
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-col sm:flex-row items-center justify-between text-sm">
            <div className="flex items-center gap-2 mb-2 sm:mb-0">
              <MapPin className="w-4 h-4" />
              <span>Howrah, Kolkata • 24×7 Emergency Support</span>
            </div>
              <span className="hidden sm:inline text-white/90">
                Govt. Regd. No.: 263036
              </span>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <NavLink
            to="/"
            onClick={handleHomeClick}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity group"
          >
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={logo}
                alt="Shivaya MPC logo"
                className="h-16 w-auto rounded-full object-cover"
              />
            </motion.div>
            <div className="space-y-0.5">
              <h2 className="text-xl font-bold text-blue-800">
                SHIVAYA MPC PVT. LTD.
              </h2>
              <p className="text-xs text-blue-600">Aya & Nursing Services</p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => link.to === "/" && handleHomeClick()}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium hover:scale-105"
                activeClassName="text-blue-600 font-semibold"
              >
                {link.label}
              </NavLink>
            ))}

            <div className="h-6 w-px bg-blue-200" />

            <div className="flex gap-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  asChild
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl hover:shadow-blue-500/30 hover:from-blue-700 hover:to-blue-800 transition-all"
                >
                  <a
                    href="tel:9123810337"
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call: 9123810337</span>
                  </a>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  asChild
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg hover:shadow-xl hover:shadow-green-500/30 hover:from-green-700 hover:to-green-800 transition-all"
                >
                  <a
                    href="tel:8910543334"
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call: 8910543334</span>
                  </a>
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Mobile Toggle Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="lg:hidden p-3 rounded-xl bg-blue-100 hover:bg-blue-200 text-blue-700"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pt-6 pb-8 space-y-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => {
                      if (link.to === "/") handleHomeClick();
                      setIsOpen(false);
                    }}
                    className="block py-4 px-6 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl font-medium"
                    activeClassName="text-blue-600 bg-blue-50"
                  >
                    {link.label}
                  </NavLink>
                ))}

                <div className="pt-4 space-y-3 px-6">
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl hover:shadow-blue-500/30 hover:from-blue-700 hover:to-blue-800 transition-all"
                  >
                    <a
                      href="tel:9123810337"
                      className="flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call: 9123810337</span>
                    </a>
                  </Button>

                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg hover:shadow-xl hover:shadow-green-500/30 hover:from-green-700 hover:to-green-800 transition-all"
                  >
                    <a
                      href="tel:8910543334"
                      className="flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call: 8910543334</span>
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
