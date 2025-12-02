import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TrustBadge } from "@/components/TrustBadge";
import {
  Heart,
  Users,
  Clock,
  Shield,
  Phone,
  Mail,
  MapPin,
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
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    service: "",
    location: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, mobile, service, location, message } = formData;
    
    if (!name || !mobile || !service) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const whatsappMessage = `Hello, I want to enquire about your services.

*Name:* ${name}
*Mobile:* ${mobile}
*Service Required:* ${service}
*Location:* ${location}
*Message:* ${message}`;

    const whatsappUrl = `https://wa.me/919123810337?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank");
    
    toast({
      title: "Redirecting to WhatsApp",
      description: "Opening WhatsApp to send your enquiry...",
    });
  };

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
      location: "Hooghly",
      text: "When my father was hospitalized, we needed urgent patient care support. SHIVAYA MPC arranged an attendant within hours. Their quick response during our emergency was a blessing.",
      rating: 5,
    },
    {
      name: "Rajesh Kumar",
      location: "Uttarpara, Hooghly",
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

  const phoneNumbers = [
    "9123810337",
    "8910543334",
    "8910485825",
    "9883650397",
    "8100134006",
  ];

  return (
    <div className="min-h-screen bg-gradient-soft">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-soft">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary" />
            <div>
              <h2 className="text-lg font-bold text-foreground">SHIVAYA MPC</h2>
              <p className="text-xs text-muted-foreground">Govt. Regd. No.: 263036</p>
            </div>
          </div>
          <div className="hidden md:flex gap-4">
            <Button asChild variant="outline">
              <a href="tel:9123810337">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
            </Button>
            <Button asChild className="bg-gradient-primary">
              <a href="#contact">Book Service</a>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-hero overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
                <p className="text-sm font-medium text-primary">Trusted Care With Heart</p>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Best Aya & Nursing Services in Howrah & Hooghly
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
                  <a href="#contact">Book Aya / Nurse Now</a>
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
                description: "Serving Howrah, Hooghly & Kolkata with care and dedication",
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
            Need Urgent Aya or Nursing Support in Howrah or Hooghly?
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

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Get In Touch With Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Send us your requirements and we'll respond quickly to arrange the best care for your family
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* WhatsApp Form */}
            <div className="bg-card rounded-2xl p-8 shadow-card border border-border">
              <h3 className="text-2xl font-semibold text-card-foreground mb-6 flex items-center gap-2">
                <Phone className="w-6 h-6 text-primary" />
                Send Your Enquiry on WhatsApp
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Mobile Number *
                  </label>
                  <Input
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    required
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Service Required *
                  </label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData({ ...formData, service: value })}
                    required
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Aya">Aya for Mother & Baby Care</SelectItem>
                      <SelectItem value="Nurse">Home Nurse</SelectItem>
                      <SelectItem value="Patient Attendant">Patient Attendant</SelectItem>
                      <SelectItem value="Elderly Care">Elderly Care</SelectItem>
                      <SelectItem value="Housekeeper">Housekeeper</SelectItem>
                      <SelectItem value="Labour">Labour Staff</SelectItem>
                      <SelectItem value="Office Staff">Office Staff</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Location
                  </label>
                  <Input
                    type="text"
                    placeholder="Your area/city"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell us about your requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full min-h-[100px]"
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-primary text-lg py-6">
                  <Phone className="w-5 h-5 mr-2" />
                  Send Enquiry on WhatsApp
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-8 shadow-card border border-border">
                <h3 className="text-2xl font-semibold text-card-foreground mb-6">
                  Contact Us Directly
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-light-blue">
                        <Phone className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="font-semibold text-card-foreground">Phone</h4>
                    </div>
                    <div className="space-y-2 ml-11">
                      {phoneNumbers.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone}`}
                          className="block text-muted-foreground hover:text-primary transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-light-blue">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="font-semibold text-card-foreground">Email</h4>
                    </div>
                    <a
                      href="mailto:mpcspltdshivaya@gmail.com"
                      className="block text-muted-foreground hover:text-primary transition-colors ml-11"
                    >
                      mpcspltdshivaya@gmail.com
                    </a>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-light-blue">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="font-semibold text-card-foreground">Address</h4>
                    </div>
                    <p className="text-muted-foreground ml-11 leading-relaxed">
                      1 Ramkumar Bhattacharya Lane, Chakra Beriya,
                      <br />
                      Shibpur, Howrah, West Bengal – 711103
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20">
                <h4 className="font-semibold text-card-foreground mb-3">Office Hours</h4>
                <p className="text-muted-foreground">
                  We're available 24×7 for emergency support
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Office: Mon-Sat, 9:00 AM - 8:00 PM
                  <br />
                  Emergency: 24×7 Support Available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Visit Our Aya Centre in Shibpur, Howrah
            </h2>
            <p className="text-lg text-muted-foreground">
              Located conveniently in Howrah, serving families across West Bengal
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-elevated max-w-5xl mx-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.0929842166547!2d88.31157097516793!3d22.561789033967246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027745d6a5e5e5%3A0x8f7c8f7c8f7c8f7c!2sShivaya%20MPC%20PVT%20LTD%20Aya%20Centre!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="SHIVAYA MPC PVT LTD Aya Centre Location Map"
            />
          </div>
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
                caregiving and manpower services across Howrah, Hooghly & Kolkata.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-background/80">
                <li>
                  <a href="#services" className="hover:text-primary transition-colors">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-primary transition-colors">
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
