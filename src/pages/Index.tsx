import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TrustBadge } from "@/components/TrustBadge";
import { Navbar } from "@/components/Navbar";
import {
  Heart,
  Users,
  Clock,
  Shield,
  Phone,
  Baby,
  Stethoscope,
  Home,
  Briefcase,
  UserCheck,
  Award,
  CheckCircle2,
  DollarSign,
  Headphones,
  Star,
} from "lucide-react";
import heroImage from "@/assets/hero-care.jpg";

const Index = () => {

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

  const testimonials = [
    {
      name: "Sanjay Banerjee",
      location: "Shibpur, Howrah",
      text: "They took care of my elderly mother with such love and respect. The Aya was patient, punctual, and treated her like family. I am truly grateful for their service.",
      rating: 5,
    },
    {
      name: "Priya Das",
      location: "Howrah",
      text: "When my father was hospitalized, we needed urgent patient care support. SHIVAYA MPC arranged an attendant within hours. Their quick response during our emergency was a blessing.",
      rating: 5,
    },
    {
      name: "Rajesh Kumar",
      location: "Howrah",
      text: "The trained Aya they provided for my newborn and wife was excellent. She was knowledgeable, caring, and made the postpartum period so much easier for our family.",
      rating: 5,
    },
    {
      name: "Anita Ghosh",
      location: "Kolkata",
      text: "Reliable, trustworthy, and affordable. The home nursing service for my father's post-surgery care was professional. The nurse was skilled and very caring.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-soft">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-hero overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
                <p className="text-sm font-medium text-primary">Trusted Care With Heart</p>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Best Aya & Nursing Services in Howrah
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Delivering compassionate, professional care for your loved ones with verified & trained staff
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>24×7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Govt. Registered</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Affordable Care</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-gradient-primary text-lg" asChild>
                  <a href="/contact">Book Aya / Nurse Now</a>
                </Button>
                <Button size="lg" variant="outline" className="text-lg" asChild>
                  <a href="tel:9123810337">
                    <Phone className="w-5 h-5 mr-2" />
                    Call For Support
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="relative rounded-3xl overflow-hidden shadow-elevated">
                <img
                  src={heroImage}
                  alt="Professional caregiver providing compassionate elderly care at home in Howrah"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-background py-8 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <TrustBadge icon={Shield} text="Govt. Registered" />
            <TrustBadge icon={UserCheck} text="Verified Staff" />
            <TrustBadge icon={Clock} text="24×7 Support" />
            <TrustBadge icon={Star} text="Trusted by Families" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Our Compassionate Care Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional healthcare and manpower services tailored to your family's needs
            </p>
          </div>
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

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Why Families Trust SHIVAYA MPC
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Committed to providing reliable, compassionate care with dignity and respect
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Award,
                title: "Govt. Registered Agency",
                description: "Licensed and verified by government authorities for your safety",
              },
              {
                icon: UserCheck,
                title: "Verified & Trained Staff",
                description: "Background-checked professionals with proper training certifications",
              },
              {
                icon: DollarSign,
                title: "Affordable & Transparent",
                description: "Honest pricing with no hidden charges, quality care within budget",
              },
              {
                icon: Headphones,
                title: "24×7 Support Available",
                description: "Round-the-clock assistance for emergency and regular care needs",
              },
              {
                icon: Heart,
                title: "Trusted by Families",
                description: "Serving Howrah & Kolkata with care and dedication",
              },
              {
                icon: Clock,
                title: "Quick Response Time",
                description: "Fast arrangement of caregivers when you need them most",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-2xl bg-background shadow-card animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0">
                  <div className="p-3 rounded-xl bg-light-blue">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              What Families Say About Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real stories from families who trusted us with their loved ones' care
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-12 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Need Urgent Aya or Nursing Support in Howrah?
          </h2>
          <p className="text-white/90 mb-6 text-lg">
            We're available 24×7 for emergency care and immediate support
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
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold">SHIVAYA MPC</h3>
                  <p className="text-sm text-background/80">Govt. Regd. No.: 263036</p>
                </div>
              </div>
              <p className="text-background/80 text-sm leading-relaxed">
                SHIVAYA MANPOWER & PLACEMENT CONSULTING SERVICES PVT. LTD. - Providing trusted
                caregiving and manpower services across Howrah & Kolkata.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-background/80">
                <li>
                  <a href="/services" className="hover:text-primary transition-colors">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-primary transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="tel:9123810337" className="hover:text-primary transition-colors">
                    Emergency Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Information</h4>
              <div className="space-y-3 text-sm text-background/80">
                <p>1 Ramkumar Bhattacharya Lane, Shibpur, Howrah - 711103</p>
                <p>
                  <a href="tel:9123810337" className="hover:text-primary transition-colors">
                    9123810337
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:mpcspltdshivaya@gmail.com"
                    className="hover:text-primary transition-colors"
                  >
                    mpcspltdshivaya@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm text-background/80">
            <p className="mb-2">
              © 2025 SHIVAYA MANPOWER & PLACEMENT CONSULTING SERVICES PVT. LTD. All Rights
              Reserved | Govt. Regd. No.: 263036
            </p>
            <p className="text-xs">Developed & Maintained by Digital Exposure Online Services</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
