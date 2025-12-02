import { Button } from "@/components/ui/button";
import { Phone, Menu, X, MapPin } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";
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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300 backdrop-blur-md",
        scrolled
          ? "bg-background/95 border-b border-border shadow-soft"
          : "bg-background/80"
      )}
    >
      {/* Top Banner */}
      <div className="bg-gradient-primary text-white">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-col sm:flex-row items-center justify-between text-sm">
            <div className="flex items-center gap-2 mb-2 sm:mb-0">
              <MapPin className="w-4 h-4" />
              <span>Howrah, Kolkata • 24×7 Emergency Support</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="tel:9123810337"
                className="hover:text-white/80 transition-colors font-medium"
              >
                <Phone className="w-4 h-4 inline mr-1" />
                9123810337
              </a>
              <div className="hidden sm:block h-4 w-px bg-white/30" />
              <span className="hidden sm:inline text-white/80">
                Govt. Regd. No.: 263036
              </span>
            </div>
          </div>
        </div>
      </div>

      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity group"
          >
            <motion.div whileHover={{ rotate: 360, scale: 1.1 }} transition={{ duration: 0.6 }}>
              <img src={logo} alt="Shivaya MPC logo" className="h-14 w-auto" />
            </motion.div>
            <div className="space-y-0.5">
              <h2 className="text-xl font-bold text-foreground tracking-tight leading-tight">
                SHIVAYA MPC PVT. LTD.
              </h2>
              <p className="text-xs text-muted-foreground tracking-wider font-medium">
                Aya & Nursing Services
              </p>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="text-foreground hover:text-primary transition-colors font-medium py-2 px-1"
                activeClassName="text-primary"
              >
                {link.label}
              </NavLink>
            ))}

            <div className="h-6 w-px bg-border" />

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <Button
                asChild
                className="bg-gradient-primary shadow-lg hover:shadow-xl relative"
              >
                <a href="tel:9123810337" className="flex items-center gap-2 whitespace-nowrap">
                  <Phone className="w-4 h-4" />
                  <span>Emergency Call</span>
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="lg:hidden p-3 rounded-xl bg-accent hover:bg-accent/80 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pt-6 pb-8 space-y-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className="block py-4 px-6 text-foreground hover:text-primary hover:bg-accent rounded-xl transition-colors font-medium"
                    activeClassName="text-primary bg-accent"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
