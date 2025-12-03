import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  ExternalLink,
  Map,
  Calendar,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    service: "",
    location: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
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

    setIsSubmitting(true);

    try {
      const whatsappMessage = `Hello, I want to enquire about your services.

*Name:* ${name}
*Mobile:* ${mobile}
*Service Required:* ${service}
*Location:* ${location}
*Message:* ${message}

Thank you!`;

      const whatsappUrl = `https://wa.me/918910543334?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      setTimeout(() => {
        window.open(whatsappUrl, "_blank");
        toast({
          title: "Redirecting to WhatsApp",
          description: "Opening WhatsApp to send your enquiry...",
        });
        setIsSubmitting(false);

        // Reset form
        setFormData({
          name: "",
          mobile: "",
          service: "",
          location: "",
          message: "",
        });
      }, 1000);
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  };

  const phoneNumbers = [
    "8910543334",
    "9123810337",
    "8910485825",
    "9883650397",
    "8100134006",
  ];

  const services = [
    "Aya for Mother & Baby Care",
    "Home Nurse",
    "Patient Attendant",
    "Elderly Care",
    "Housekeeper",
    "Labour Staff",
    "Office Staff",
    "Other",
  ];

  const handleDirections = () => {
    const mapUrl = "https://maps.app.goo.gl/1QMHkLVkKCgwtks9A";
    window.open(mapUrl, "_blank");
  };

  const handleBookAppointment = () => {
    const message = `Hello, I would like to book an appointment to visit your office.`;
    const whatsappUrl = `https://wa.me/918910543334?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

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
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-100 rounded-full border border-blue-200"
            >
              <MessageCircle className="w-4 h-4 text-blue-600" />
              <p className="text-sm font-medium text-blue-700">Get In Touch</p>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Connect With{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                SHIVAYA MPC
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Reach out for compassionate care solutions. We're here to listen,
              understand, and arrange the perfect support for your family's
              needs.
            </p>

            {/* Hero CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg px-8 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-blue-500/30"
                onClick={handleBookAppointment}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Appointment
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                onClick={handleDirections}
              >
                <Map className="w-5 h-5 mr-2" />
                Get Directions
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/20" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* WhatsApp Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-white to-blue-50 rounded-3xl p-8 shadow-xl border border-blue-200"
            >
              <div className="space-y-2 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-blue-100 border border-blue-200">
                    <MessageCircle className="w-6 h-6 text-blue-700" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">
                    Send Your Enquiry
                  </h3>
                </div>
                <p className="text-sm text-gray-600">
                  Fill the form below and we'll contact you on WhatsApp
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-900">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-900">
                    Mobile Number *
                  </label>
                  <Input
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({ ...formData, mobile: e.target.value })
                    }
                    required
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-900">
                    Service Required *
                  </label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) =>
                      setFormData({ ...formData, service: value })
                    }
                    required
                  >
                    <SelectTrigger className="w-full border-blue-300 focus:ring-blue-500 focus:border-blue-500">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-900">
                    Location
                  </label>
                  <Input
                    type="text"
                    placeholder="Your area/city"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-900">
                    Message
                  </label>
                  <Textarea
                    placeholder="Additional details or requirements"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full min-h-32"
                  />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg py-6 shadow-lg hover:shadow-blue-500/30"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Send className="w-5 h-5 mr-2" />
                        Send Enquiry on WhatsApp
                      </span>
                    )}
                  </Button>
                </motion.div>
              </form>
            </motion.div>

            {/* Contact Information */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-white to-blue-50 rounded-3xl p-8 shadow-xl border border-blue-200"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-8">
                  Contact Information
                </h3>
                <div className="space-y-8">
                  {/* Phone Numbers */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-blue-100 border border-blue-200">
                        <Phone className="w-6 h-6 text-blue-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          Phone Numbers
                        </h4>
                        <p className="text-sm text-gray-600">
                          Call us for immediate assistance
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 ml-14">
                      {phoneNumbers.map((number) => (
                        <motion.a
                          key={number}
                          href={`tel:${number}`}
                          whileHover={{ scale: 1.05 }}
                          className={`block p-3 rounded-lg font-medium text-center transition-colors border ${
                            number === "9123810337" || number === "8910543334"
                              ? "bg-blue-200 hover:bg-blue-300 text-blue-800 border-blue-300"
                              : "bg-blue-100 hover:bg-blue-200 text-blue-700 border-blue-200"
                          }`}
                        >
                          {number}
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  {/* Call Now Buttons */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-blue-100 border border-blue-200">
                        <Phone className="w-6 h-6 text-blue-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          Emergency Support
                        </h4>
                        <p className="text-sm text-gray-600">
                          Available 24×7 for urgent care
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 ml-14">
                      <motion.a
                        href="tel:9123810337"
                        whileHover={{ scale: 1.05 }}
                        className="block p-4 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-center transition-colors shadow-lg hover:shadow-blue-500/30"
                      >
                        <Phone className="w-5 h-5 inline mr-2" />
                        9123810337
                      </motion.a>
                      <motion.a
                        href="tel:8910543334"
                        whileHover={{ scale: 1.05 }}
                        className="block p-4 rounded-lg bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold text-center transition-colors shadow-lg hover:shadow-green-500/30"
                      >
                        <Phone className="w-5 h-5 inline mr-2" />
                        8910543334
                      </motion.a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-blue-100 border border-blue-200">
                        <Mail className="w-6 h-6 text-blue-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Email</h4>
                        <p className="text-sm text-gray-600">
                          Send us your queries via email
                        </p>
                      </div>
                    </div>
                    <motion.a
                      href="mailto:mpcspltdshivaya@gmail.com"
                      whileHover={{ scale: 1.05 }}
                      className="ml-14 block p-3 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium transition-colors border border-blue-200"
                    >
                      mpcspltdshivaya@gmail.com
                    </motion.a>
                  </div>

                  {/* Address */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-blue-100 border border-blue-200">
                        <MapPin className="w-6 h-6 text-blue-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Address</h4>
                        <p className="text-sm text-gray-600">
                          Visit our Aya Centre
                        </p>
                      </div>
                    </div>
                    <div className="ml-14 p-4 rounded-lg bg-blue-100 border border-blue-200">
                      <p className="text-gray-900">
                        5/11, Kasundia Lane, Howrah – 711104 (Near Dalalpukur)
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl"
              >
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-white/20">
                      <Clock className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold">24×7 Availability</h3>
                  </div>
                  <p className="text-white/90">
                    We're available round the clock for emergency care and
                    immediate support. Call us anytime, day or night.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50 relative">
        <div
          className={`absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%233b82f6" fill-opacity="0.03"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visit Our Aya Centre in Shibpur, Howrah
            </h2>
            <p className="text-lg text-gray-600">
              Come visit us at our office for in-person consultation
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            <div className="rounded-3xl overflow-hidden shadow-xl border border-blue-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7367.933167436161!2d88.3087707!3d22.5803531!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277db612d216d%3A0x5fd13e55a77fc677!2sShiva%20aya%20Centre%20Howrah!5e0!3m2!1sen!2sin!4v1764762390527!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Easy to Find",
                  description: "Located in the heart of Shibpur, Howrah",
                },
                {
                  title: "Parking Available",
                  description: "Convenient parking space for visitors",
                },
                {
                  title: "Accessible",
                  description: "Wheelchair friendly premises",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-white border border-blue-200 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Contact Banner */}
      <section className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(217,91%,60%,0.2)_0%,transparent_70%)]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Need Immediate Assistance?
                </h3>
                <p className="text-white/90">
                  Don't wait - call us now for urgent care support
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.a
                  href="tel:9123810337"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-white/90 transition-colors flex items-center gap-2 shadow-lg hover:shadow-blue-500/30 whitespace-nowrap"
                >
                  <Phone className="w-5 h-5" />
                  9123810337
                </motion.a>
                <motion.a
                  href="tel:8910543334"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center gap-2 shadow-lg hover:shadow-green-500/30 whitespace-nowrap"
                >
                  <Phone className="w-5 h-5" />
                  8910543334
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
