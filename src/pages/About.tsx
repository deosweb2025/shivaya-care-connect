import { Navbar } from "@/components/Navbar";
import { Heart, Shield, Clock, Award, Users, Star } from "lucide-react";
import { TrustBadge } from "@/components/TrustBadge";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-soft">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              About SHIVAYA MPC PVT LTD
            </h1>
            <p className="text-xl text-muted-foreground">
              Your Trusted Partner in Compassionate Caregiving Since Inception
            </p>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-background py-8 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <TrustBadge icon={Shield} text="Govt. Registered" />
            <TrustBadge icon={Users} text="Verified Staff" />
            <TrustBadge icon={Clock} text="24×7 Support" />
            <TrustBadge icon={Star} text="Trusted by Families" />
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Who We Are
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                SHIVAYA MANPOWER & PLACEMENT CONSULTING SERVICES PVT. LTD. (SHIVAYA MPC PVT LTD AYA CENTRE) is a Government-registered manpower and caregiving service provider dedicated to delivering compassionate and trusted home-care and staffing support across Howrah, Kolkata, and nearby regions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We understand that caring for your loved ones requires not just skill, but heart. That's why every member of our team is carefully selected, thoroughly trained, and deeply committed to providing care with dignity, respect, and genuine compassion.
              </p>
            </div>

            {/* Our Mission */}
            <div className="bg-card rounded-2xl p-8 shadow-card border border-border">
              <h3 className="text-2xl font-bold text-card-foreground mb-4 flex items-center gap-2">
                <Heart className="w-6 h-6 text-primary" />
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide reliable, affordable, and compassionate caregiving services that bring peace of mind to families. We believe every individual deserves to be cared for with dignity, and every family deserves support they can trust.
              </p>
            </div>

            {/* Why Choose Us */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Why Families Trust Us
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: Shield,
                    title: "Government Registered",
                    description: "Officially licensed and registered with government authorities for your safety and peace of mind.",
                  },
                  {
                    icon: Users,
                    title: "Verified & Trained Staff",
                    description: "All our caregivers undergo thorough background checks and professional training before deployment.",
                  },
                  {
                    icon: Clock,
                    title: "24×7 Availability",
                    description: "Round-the-clock support for emergency care and immediate assistance whenever you need it.",
                  },
                  {
                    icon: Award,
                    title: "Affordable & Transparent",
                    description: "Honest pricing with no hidden charges, ensuring quality care remains accessible to all families.",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-4 p-6 rounded-2xl bg-card border border-border shadow-card"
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

            {/* Our Commitment */}
            <div className="bg-gradient-hero rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Our Commitment to You
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Safety and dignity of your loved ones is our top priority</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Professional, trained, and compassionate caregivers</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Quick response to emergency and urgent care requirements</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Transparent communication and affordable pricing</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Personalized care plans tailored to individual needs</span>
                </li>
              </ul>
            </div>
          </div>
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

export default About;
