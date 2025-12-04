import {
  ArrowRight,
  Heart,
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Sparkles,
  ArrowUp,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import logo from "@/assets/logo.jpeg";

// AutoCounter Component (same as in other pages)
const AutoCounter = ({ end, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          let startTime = null;
          const animateCount = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = (currentTime - startTime) / (duration * 1000);

            if (progress < 1) {
              const currentCount = Math.floor(progress * end);
              setCount(currentCount);
              requestAnimationFrame(animateCount);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(animateCount);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current);
      }
    };
  }, [end, duration]);

  return (
    <span ref={countRef} className="inline-block">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const Footer = () => {
  const footerLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Our Services" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact Us" },
    { href: "tel:9123810337", label: "Emergency Support" },
  ];

  const services = [
    "Patient Attendants",
    "Mother & Baby Care",
    "Home Nursing",
    "Elderly Care",
    "24×7 Emergency Care",
    "Housekeeping Staff",
    "Office Manpower",
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content:
        "5/11, Kasundia Lane, Howrah – 711104 (Near Dalalpukur)",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "9123810337 / 8910543334",
    },
    {
      icon: Mail,
      title: "Email",
      content: "mpcspltdshivaya@gmail.com",
      link: "mailto:mpcspltdshivaya@gmail.com",
    },
    {
      icon: Clock,
      title: "Availability",
      content: "24×7 Emergency Support",
    },
  ];

  const stats = [
    { value: 13000, label: "Happy Families", suffix: "+" },
    { value: 3000, label: "Trained Staff", suffix: "+" },
    { value: 24, label: "Support", suffix: "/7" },
    { value: 13, label: "Years Experience", suffix: "+" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Stats Section */}
        <div className="py-12 border-b border-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-300 mb-2">
                  <AutoCounter
                    end={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <motion.div>
                  <img
                    src={logo}
                    alt="Shivaya MPC logo"
                    className="h-20 w-auto rounded-full object-cover border-2 border-blue-300"
                  />
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    SHIVAYA MPC PVT. LTD.
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Shield className="w-4 h-4 text-blue-300" />
                    <p className="text-sm text-white/60">
                      Govt. Regd. No.: 263036
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Providing trusted caregiving and manpower services across Howrah
                & Kolkata with compassion, dignity, and professional excellence
                since 2010.
              </p>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-300" />
                <span className="text-sm text-white/60">
                  Trusted by <AutoCounter end={13000} suffix="+" /> families
                </span>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <h4 className="text-xl font-bold relative inline-block">
                Quick Links
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-400/50" />
              </h4>
              <ul className="space-y-3">
                {footerLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * (index + 1) }}
                  >
                    <a
                      href={link.href}
                      className="group flex items-center gap-3 text-white/70 hover:text-blue-300 transition-all duration-300 py-2"
                    >
                      <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
                      <span className="relative after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-blue-300 after:transition-all after:duration-300 group-hover:after:w-full">
                        {link.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <h4 className="text-xl font-bold relative inline-block">
                Services
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-400/50" />
              </h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <motion.li
                    key={service}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * (index + 1) }}
                  >
                    <span className="group flex items-center gap-3 text-white/70 hover:text-blue-300 transition-all duration-300 py-2 cursor-pointer">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400/50 group-hover:bg-blue-300 transition-colors" />
                      <span className="relative after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-blue-300 after:transition-all after:duration-300 group-hover:after:w-full">
                        {service}
                      </span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <h4 className="text-xl font-bold relative inline-block">
                Contact Us
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-400/50" />
              </h4>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * (index + 1) }}
                    className="group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/20 group-hover:bg-blue-500/30 transition-colors">
                        <item.icon className="w-4 h-4 text-blue-300" />
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-1">{item.title}</p>
                        {item.link ? (
                          <a
                            href={item.link}
                            className="text-sm text-white/70 hover:text-blue-300 transition-colors block hover:underline"
                          >
                            {item.content}
                          </a>
                        ) : (
                          <p className="text-sm text-white/70">
                            {item.content}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Emergency CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 mb-8 text-center shadow-xl border border-blue-500/30"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <h5 className="text-xl font-bold text-white mb-2">
                  Need Immediate Assistance?
                </h5>
                <p className="text-white/90">
                  Available 24×7 for emergency care and urgent support
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:9123810337"
                  className="group bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-white/90 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-lg hover:shadow-blue-500/30"
                >
                  <Phone className="w-5 h-5" />
                  Call: 9123810337
                </a>
                <a
                  href="tel:8910543334"
                  className="group bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-lg hover:shadow-green-500/30"
                >
                  <Phone className="w-5 h-5" />
                  Call: 8910543334
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Copyright Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="border-t border-white/20 pt-8 pb-12"
        >
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="text-center lg:text-left">
              <p className="text-sm text-white/60">
                © 2025 SHIVAYA MANPOWER & PLACEMENT CONSULTING SERVICES PVT.
                LTD.
              </p>
              <p className="text-xs text-white/40 mt-1">
                All Rights Reserved | Regd. No.: 263036
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-1 h-1 rounded-full bg-white/30" />
              <p className="text-sm text-white/60">
                Developed & Maintained by{" "}
                <span className="text-primary-foreground">
                  Digital Exposure Online Services
                </span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Back to Top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl hover:shadow-blue-500/30 hover:scale-110 transition-all duration-300 z-50 border border-blue-400/30"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;
