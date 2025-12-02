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
import logo from "@/assets/logo.png";

const Footer = () => {
  const footerLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Our Services" },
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
        "1 Ramkumar Bhattacharya Lane, Chakra Beriya, Shibpur, Howrah, West Bengal – 711103",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "9123810337",
      link: "tel:9123810337",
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
    { value: "500+", label: "Happy Families" },
    { value: "100+", label: "Trained Staff" },
    { value: "24/7", label: "Support" },
    { value: "10+", label: "Years Experience" },
  ];

  return (
    <footer className="relative bg-foreground text-background overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Stats Section */}
        <div className="py-12 border-b border-background/20">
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
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-background/70">{stat.label}</div>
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
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <img
                    src={logo}
                    alt="Shivaya MPC logo"
                    className="h-20 w-auto"
                  />
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    SHIVAYA MPC PVT. LTD.
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Shield className="w-4 h-4 text-primary" />
                    <p className="text-sm text-background/60">
                      Govt. Regd. No.: 263036
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-background/70 text-sm leading-relaxed">
                Providing trusted caregiving and manpower services across Howrah
                & Kolkata with compassion, dignity, and professional excellence
                since 2010.
              </p>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-background/60">
                  Trusted by 500+ families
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
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary/30" />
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
                      className="group flex items-center gap-3 text-background/70 hover:text-primary transition-all duration-300 py-2"
                    >
                      <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
                      <span className="relative after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-primary after:transition-all after:duration-300 group-hover:after:w-full">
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
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary/30" />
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
                    <span className="group flex items-center gap-3 text-background/70 hover:text-primary transition-all duration-300 py-2 cursor-pointer">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors" />
                      <span className="relative after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-primary after:transition-all after:duration-300 group-hover:after:w-full">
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
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary/30" />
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
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-1">{item.title}</p>
                        {item.link ? (
                          <a
                            href={item.link}
                            className="text-sm text-background/70 hover:text-primary transition-colors block hover:underline"
                          >
                            {item.content}
                          </a>
                        ) : (
                          <p className="text-sm text-background/70">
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
            className="bg-gradient-primary rounded-2xl p-6 mb-8 text-center"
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
              <a
                href="tel:9123810337"
                className="group bg-white text-primary px-6 py-3 rounded-xl font-semibold hover:bg-white/90 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-5 h-5" />
                Call Now: 9123810337
              </a>
            </div>
          </motion.div>
        </div>

        {/* Copyright Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="border-t border-background/20 pt-8 pb-12"
        >
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="text-center lg:text-left">
              <p className="text-sm text-background/60">
                © 2025 SHIVAYA MANPOWER & PLACEMENT CONSULTING SERVICES PVT.
                LTD.
              </p>
              <p className="text-xs text-background/40 mt-1">
                All Rights Reserved | Regd. No.: 263036
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-1 h-1 rounded-full bg-background/20" />
              <p className="text-sm text-background/60">
                Developed & Maintained by{" "}
                <a
                  href="https://digitalexposure.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  Digital Exposure Online Services
                </a>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Back to Top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-primary text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowUp className="w-5 h-5 rotate-270" />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;
