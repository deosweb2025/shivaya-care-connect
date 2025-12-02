import { Navbar } from "@/components/Navbar";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Users,
      title: "Patient Attendants",
      description: "Professional male & female caregivers for home and hospital patient care",
    },
    {
      icon: Baby,
      title: "Trained Ayas for Mother & Baby",
      description: "Experienced Ayas for newborn care and postnatal mother support at home",
    },
    {
      icon: Stethoscope,
      title: "Qualified Nurses",
      description: "Certified nurses for home nursing, medical support & post-surgery care",
    },
    {
      icon: Clock,
      title: "24×7 Patient Care",
      description: "Round-the-clock emergency care, bedridden support & critical patient monitoring",
    },
    {
      icon: Heart,
      title: "Elderly Home Care",
      description: "Compassionate care for seniors with dignity, safety & personalized attention",
    },
    {
      icon: Home,
      title: "Housekeepers & Helpers",
      description: "Trusted domestic helpers, housekeepers & labour staff for home management",
    },
    {
      icon: Briefcase,
      title: "Office Manpower",
      description: "Professional staff for offices, organizations & administrative roles",
    },
    {
      icon: UserCheck,
      title: "Clinical Support Staff",
      description: "Hospital and clinic manpower for healthcare facility support services",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-soft">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Our Comprehensive Care Services
            </h1>
            <p className="text-xl text-muted-foreground">
              Professional healthcare and manpower services tailored to your family's needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-background">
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
      <section className="py-16 md:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                What We Offer
              </h2>
              <p className="text-lg text-muted-foreground">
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
                  className="bg-card rounded-2xl p-8 shadow-card border border-border"
                >
                  <h3 className="text-xl font-bold text-card-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Need Care Services? We're Here to Help
          </h2>
          <p className="text-white/90 mb-6 text-lg">
            Available 24×7 for emergency care and immediate support
          </p>
          <Button size="lg" variant="secondary" className="text-lg" asChild>
            <a href="tel:9123810337">
              <Phone className="w-5 h-5 mr-2" />
              Call Now: 9123810337
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Heart className="w-6 h-6 text-primary" />
              <span className="font-bold text-foreground">SHIVAYA MPC PVT LTD</span>
            </div>
            <p className="text-sm text-muted-foreground">
              1 Ramkumar Bhattacharya Lane, Chakra Beriya, Shibpur, Howrah, West Bengal – 711103
            </p>
            <p className="text-sm text-muted-foreground">
              © 2025 SHIVAYA MANPOWER & PLACEMENT CONSULTING SERVICES PVT. LTD. All Rights Reserved | Govt. Regd. No.: 263036
            </p>
            <p className="text-xs text-muted-foreground">
              Developed & Maintained by Digital Exposure Online Services
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Services;
