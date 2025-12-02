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
import { useEffect } from "react";

const About = () => {
  const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "500+", label: "Families Served" },
    { value: "100+", label: "Trained Staff" },
    { value: "24/7", label: "Support Available" },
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
    <div className="min-h-screen bg-gradient-soft">
      {/* Enhanced Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-20 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <p className="text-sm font-medium text-primary">
                About SHIVAYA MPC
              </p>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground">
              <span className="text-gradient">Our Story</span> of Care
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Your Trusted Partner in Compassionate Caregiving Since Inception.
              Government registered and serving families across Howrah & Kolkata
              with heart.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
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
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 md:py-28 bg-background relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent/20" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                  Who We Are
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">
                      SHIVAYA MANPOWER & PLACEMENT CONSULTING SERVICES PVT. LTD.
                    </span>{" "}
                    is a Government-registered manpower and caregiving service
                    provider dedicated to delivering compassionate and trusted
                    home-care and staffing support across Howrah, Kolkata, and
                    nearby regions.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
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
                className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-card border border-border"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-primary/10">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-card-foreground">
                      Our Mission
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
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
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Our Core Values
                </h2>
                <p className="text-lg text-muted-foreground">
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
                    className="flex gap-4 p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-border shadow-card hover:shadow-elevated transition-all duration-300 group"
                  >
                    <div className="flex-shrink-0">
                      <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                        <value.icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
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
              className="bg-gradient-primary rounded-3xl p-8 text-white overflow-hidden relative"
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
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                Ready to Experience Compassionate Care?
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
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
                    className="bg-gradient-primary text-lg px-8"
                  >
                    <a href="/contact" className="flex items-center">
                      Get In Touch
                      <Phone className="ml-2 w-5 h-5" />
                    </a>
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" variant="outline" className="text-lg">
                    <a href="tel:9123810337">Call: 9123810337</a>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
