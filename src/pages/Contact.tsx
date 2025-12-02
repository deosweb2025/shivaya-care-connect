import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Phone, Mail, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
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

  const phoneNumbers = [
    "9123810337",
    "8910543334",
    "8910485825",
    "9883650397",
    "8100134006",
  ];

  return (
    <div className="min-h-screen bg-gradient-soft">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Get In Touch With Us
            </h1>
            <p className="text-xl text-muted-foreground">
              Send us your requirements and we'll respond quickly to arrange the best care for your family
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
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
                    placeholder="Additional details or requirements"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full min-h-24"
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-primary">
                  <Phone className="w-4 h-4 mr-2" />
                  Send Enquiry on WhatsApp
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-8 shadow-card border border-border">
                <h3 className="text-2xl font-semibold text-card-foreground mb-6">
                  Contact Us Directly
                </h3>
                <div className="space-y-6">
                  {/* Phone Numbers */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-card-foreground font-medium">
                      <Phone className="w-5 h-5 text-primary" />
                      <span>Phone Numbers</span>
                    </div>
                    <div className="ml-8 space-y-2">
                      {phoneNumbers.map((number) => (
                        <a
                          key={number}
                          href={`tel:${number}`}
                          className="block text-primary hover:underline"
                        >
                          {number}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-card-foreground font-medium">
                      <Mail className="w-5 h-5 text-primary" />
                      <span>Email</span>
                    </div>
                    <a
                      href="mailto:mpcspltdshivaya@gmail.com"
                      className="ml-8 text-primary hover:underline block"
                    >
                      mpcspltdshivaya@gmail.com
                    </a>
                  </div>

                  {/* Address */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-card-foreground font-medium">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>Address</span>
                    </div>
                    <p className="ml-8 text-muted-foreground">
                      1 Ramkumar Bhattacharya Lane, Chakra Beriya, Shibpur, Howrah, West Bengal – 711103
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-gradient-primary rounded-2xl p-8 text-white">
                <h3 className="text-xl font-semibold mb-4">
                  24×7 Availability
                </h3>
                <p className="text-white/90">
                  We're available round the clock for emergency care and immediate support. 
                  Call us anytime, day or night.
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
            <p className="text-muted-foreground">
              Come visit us at our office for in-person consultation
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-elevated border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.0537234567893!2d88.30567!3d22.565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDMzJzU0LjAiTiA4OMKwMTgnMjAuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SHIVAYA MPC PVT LTD Location"
              />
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

export default Contact;
