import { ServiceCard } from "@/components/ServiceCard";
import {
  Heart,
  Users,
  Clock,
  Baby,
  Stethoscope,
  Home,
  Briefcase,
  UserCheck,
  Phone,
  HandPlatter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { motion } from "framer-motion";

const Services = () => {
  const services = [
    {
      icon: Users,
      title: "Patient Attendants",
      description:
        "Professional male & female caregivers for home and hospital patient care",
    },
    {
      icon: Baby,
      title: "Trained Ayas for Mother & Baby",
      description:
        "Experienced Ayas for newborn care and postnatal mother support at home",
    },
    {
      icon: Stethoscope,
      title: "Qualified Nurses",
      description:
        "Certified nurses for home nursing, medical support & post-surgery care",
    },
    {
      icon: Clock,
      title: "24×7 Patient Care",
      description:
        "Round-the-clock emergency care, bedridden support & critical patient monitoring",
    },
    {
      icon: Heart,
      title: "Elderly Home Care",
      description:
        "Compassionate care for seniors with dignity, safety & personalized attention",
    },
    {
      icon: Home,
      title: "Housekeepers & Helpers",
      description:
        "Trusted domestic helpers, housekeepers & labour staff for home management",
    },
    {
      icon: Briefcase,
      title: "Office Manpower",
      description:
        "Professional staff for offices, organizations & administrative roles",
    },
    {
      icon: UserCheck,
      title: "Clinical Support Staff",
      description:
        "Hospital and clinic manpower for healthcare facility support services",
    },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-white">
      {/* Hero Section */}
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
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-blue-100 rounded-full border border-blue-200">
              <HandPlatter className="w-4 h-4 text-blue-600" />
              <p className="text-sm font-medium text-blue-700">Our Services</p>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900">
              Our Comprehensive{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Care Services
              </span>
            </h1>
            <p className="text-xl text-gray-600">
              Professional healthcare and manpower services tailored to your
              family's needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                What We Offer
              </h2>
              <p className="text-lg text-gray-600">
                Comprehensive care solutions for every need
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "Patient Care Services",
                  description:
                    "Our trained patient attendants provide compassionate bedside care for individuals recovering from surgery, managing chronic conditions, or requiring long-term support. Available for both home and hospital settings.",
                },
                {
                  title: "Mother & Baby Care",
                  description:
                    "Specialized Ayas trained in newborn care, breastfeeding support, and postnatal mother recovery. We ensure both mother and baby receive the gentle, expert care they need during this precious time.",
                },
                {
                  title: "Professional Nursing",
                  description:
                    "Qualified and certified nurses for medical procedures, medication management, wound care, and post-operative support at home. Our nurses bring hospital-quality care to your doorstep.",
                },
                {
                  title: "Elderly Care",
                  description:
                    "Dignified, respectful care for seniors including assistance with daily activities, companionship, medication reminders, and mobility support. We treat every elder as we would our own family.",
                },
                {
                  title: "Emergency & 24×7 Care",
                  description:
                    "Round-the-clock availability for urgent care needs, critical patient monitoring, and emergency support. We're just a phone call away, any time of day or night.",
                },
                {
                  title: "Manpower Solutions",
                  description:
                    "Reliable housekeepers, domestic helpers, labour staff, and office manpower for homes, organizations, and healthcare facilities. Background-verified and professionally trained staff.",
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-blue-200 hover:shadow-xl transition-shadow duration-300"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              Need Care Services? We're Here to Help
            </h2>
            <p className="text-white/90 text-lg">
              Available 24×7 for emergency care and immediate support
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="text-lg bg-white text-blue-700 hover:bg-white/90 shadow-lg hover:shadow-blue-500/30 px-8"
                asChild
              >
                <a
                  href="tel:9123810337"
                  className="flex items-center justify-center"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now: 9123810337
                </a>
              </Button>
              <Button
                size="lg"
                className="text-lg bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-green-500/30 px-8"
                asChild
              >
                <a
                  href="tel:8910543334"
                  className="flex items-center justify-center"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now: 8910543334
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
