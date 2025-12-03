import {
  Heart,
  Shield,
  Clock,
  Award,
  Users,
  Star,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { TrustBadge } from "@/components/TrustBadge";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { useEffect, useRef } from "react";

// AutoCounter Component (reusing from main page)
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

// Import useState if not already imported
import { useState } from "react";

const About = () => {
  const stats = [
    { value: 13, label: "Years Experience", suffix: "+" },
    { value: 13000, label: "Families Served", suffix: "+" },
    { value: 3000, label: "Trained Staff", suffix: "+" },
    { value: 24, label: "Support Available", suffix: "/7" },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const teamValues = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description:
        "Every caregiver is trained to provide care with genuine empathy and understanding.",
    },
    {
      icon: Shield,
      title: "Trust & Safety",
      description:
        "Government registered with verified staff for your complete peace of mind.",
    },
    {
      icon: Clock,
      title: "Reliable Service",
      description:
        "Punctual, dependable care services available round the clock.",
    },
    {
      icon: Award,
      title: "Professional Excellence",
      description:
        "Certified caregivers with continuous training and skill development.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-white">
      {/* Enhanced Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-white via-blue-50 to-blue-100 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-20 w-60 h-60 bg-blue-200/20 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-blue-100 rounded-full border border-blue-200">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <p className="text-sm font-medium text-blue-700">
                About SHIVAYA MPC PVT. LTD.
              </p>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900">
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Our Story
              </span>{" "}
              of Care
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Your Trusted Partner in Compassionate Caregiving Since Inception.
              Government registered and serving families across Howrah & Kolkata
              with heart.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section with Auto Counter */}
      <section className="py-12 bg-white border-y border-blue-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-700 mb-2">
                  <AutoCounter
                    end={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/20" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                  Who We Are
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-600 leading-relaxed">
                    <span className="font-semibold text-gray-900">
                      SHIVAYA MANPOWER & PLACEMENT CONSULTING SERVICES PVT. LTD.
                    </span>{" "}
                    is a Government-registered manpower and caregiving service
                    provider dedicated to delivering compassionate and trusted
                    home-care and staffing support across Howrah, Kolkata, and
                    nearby regions.
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    We understand that caring for your loved ones requires not
                    just skill, but heart. That's why every member of our team
                    is carefully selected, thoroughly trained, and deeply
                    committed to providing care with dignity, respect, and
                    genuine compassion.
                  </p>
                </div>
              </div>

              {/* Our Mission */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-white to-blue-50 rounded-3xl p-8 shadow-lg border border-blue-200"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-blue-100 border border-blue-200">
                    <Heart className="w-8 h-8 text-blue-700" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-gray-900">
                      Our Mission
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      To provide reliable, affordable, and compassionate
                      caregiving services that bring peace of mind to families.
                      We believe every individual deserves to be cared for with
                      dignity, and every family deserves support they can trust.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Our Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Our Core Values
                </h2>
                <p className="text-lg text-gray-600">
                  The principles that guide everything we do
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {teamValues.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 p-6 rounded-2xl bg-gradient-to-br from-white to-blue-50 border border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 group hover:border-blue-300"
                  >
                    <div className="flex-shrink-0">
                      <div className="p-3 rounded-xl bg-blue-100 group-hover:bg-blue-200 transition-colors duration-300 border border-blue-200">
                        <value.icon className="w-6 h-6 text-blue-700" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Our Commitment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 text-white overflow-hidden relative shadow-xl"
            >
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-6">
                  Our Commitment to You
                </h3>
                <ul className="space-y-4">
                  {[
                    "Safety and dignity of your loved ones is our top priority",
                    "Professional, trained, and compassionate caregivers",
                    "Quick response to emergency and urgent care requirements",
                    "Transparent communication and affordable pricing",
                    "Personalized care plans tailored to individual needs",
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-white/90 flex-shrink-0 mt-0.5" />
                      <span className="text-white/90">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center space-y-6"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                Ready to Experience Compassionate Care?
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Contact us today to discuss your care needs. We're here to help
                24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg px-8 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-blue-500/30"
                  >
                    <a href="/contact" className="flex items-center">
                      Get In Touch
                      <Phone className="ml-2 w-5 h-5" />
                    </a>
                  </Button>
                </motion.div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="text-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                    >
                      <a href="tel:9123810337">Call: 9123810337</a>
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="text-lg border-2 border-green-600 text-green-600 hover:bg-green-50"
                    >
                      <a href="tel:8910543334">Call: 8910543334</a>
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
