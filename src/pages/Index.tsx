import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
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
  ArrowRight,
  Sparkles,
  ChevronRight,
  MapPin,
  MessageCircle,
} from "lucide-react";
import heroImage from "@/assets/hero-care.jpg";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

// AutoCounter Component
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

    if (countRef.current) observer.observe(countRef.current);

    return () => {
      if (countRef.current) observer.unobserve(countRef.current);
    };
  }, [end, duration]);

  return (
    <span ref={countRef} className="inline-block">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const Index = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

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

  const testimonials = [
    // {
    //   name: "Sanjay Banerjee",
    //   location: "Shibpur, Howrah",
    //   text: "They took care of my elderly mother with such love and respect. The Aya was patient, punctual, and treated her like family. I am truly grateful for their service.",
    //   rating: 5,
    // },
    // {
    //   name: "Priya Das",
    //   location: "Howrah",
    //   text: "When my father was hospitalized, we needed urgent patient care support. SHIVAYA MPC arranged an attendant within hours. Their quick response during our emergency was a blessing.",
    //   rating: 5,
    // },
    // {
    //   name: "Rajesh Kumar",
    //   location: "Baksara",
    //   text: "The trained Aya they provided for my newborn and wife was excellent. She was knowledgeable, caring, and made the postpartum period so much easier for our family.",
    //   rating: 5,
    // },
    // {
    //   name: "Anita Ghosh",
    //   location: "Kolkata",
    //   text: "Reliable, trustworthy, and affordable. The home nursing service for my father's post-surgery care was professional. The nurse was skilled and very caring.",
    //   rating: 5,
    // },
    {
      name: "Monoranjan Behara",
      location: "Salkia",
      text: "Genuinely good service..the manager got me a baby sitter in just one day shift..the aya was very professional yet helpful..recommended the service provider..thank you for your support",
      rating: 5,
    },
    {
      name: "Paromita Moitra",
      location: "Mouri",
      text: "One of the most reliable centres for domestic help, cook,etc. in Howrah.. Priya di is an excellent co-ordinator and we are quite satisfied with the service overall.",
      rating: 5,
    },
    {
      name: "Runu Prasad",
      location: "Jagadishpur",
      text: "I had a good experience with this center. The person in charge is polite and understanding. The nurses we were provided were neat. Clean. Reliable punctual. Cannot ask for anything more. Highly recommend shiva Aya center 👌 thank you so much …",
      rating: 5,
    },
    {
      name: "Biva Dalui",
      location: "Kolkata",
      text: "Recently we have taken the service for my new born.baby the service was excellent especially shiva aya center very  caring and motherly. The whole process was hassle free. I would recommend this center for baby sitting.",
      rating: 5,
    },
    {
      name: "Mitali Khanra",
      location: "Chamrail",
      text: "Very responsive and trained nurses and attendants. They have been associated with them for a Long time. They have been associated for attendants. The services are a value for money. Economic and budget friendly and  this centre is highghly recommended  By me.",
      rating: 5,
    },
    {
      name: "Shyamali Hansda",
      location: "Ramrajatala",
      text: "I got quite an appreciable service at this centre for the last 2 years as they are very customer friendly and very swift at addressing problems related to their employees and customers. One more additional benefit they offer is very quick replacement of their workers in times of emergency. So all in all, I would definitely recommend this centre.",
      rating: 5,
    },
    {
      name: "Nazbul Khan",
      location: "Santragachi",
      text: "We needed a reliable lady to take care of my mother round the clock. I am extremely thankful tohelped me during this providing an experienced, caring lady who took care of my mom really well is extremely helpful, transparent, very responsible and do understand the sensitivity and patiient requirements. I highly recommend their service. Thank you Shiva Aya centre.",
      rating: 5,
    },
    {
      name: "Abhyuday Bhattacharya",
      location: "Chatterjeehat",
      text: "We were very lucky to find this aya centre. We are extremely happy and satisfied with their service. I can not thank enough to the male nurse provided by the centre. He was always on time, very professional and polite.  Thank you Rajan. Super helpful people and easy to work with. I would recommend them to anyone who needs nursing and aya services. Thank you again.",
      rating: 5,
    },
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: "Govt. Registered Agency",
      description:
        "Licensed and verified by government authorities for your safety",
    },
    {
      icon: UserCheck,
      title: "Verified & Trained Staff",
      description:
        "Background-checked professionals with proper training certifications",
    },
    {
      icon: DollarSign,
      title: "Affordable & Transparent",
      description:
        "Honest pricing with no hidden charges, quality care within budget",
    },
    {
      icon: Headphones,
      title: "24×7 Support Available",
      description:
        "Round-the-clock assistance for emergency and regular care needs",
    },
    {
      icon: Heart,
      title: "Trusted by Families",
      description:
        "Serving Howrah & Kolkata with care and dedication since 2010",
    },
    {
      icon: Clock,
      title: "Quick Response Time",
      description: "Fast arrangement of caregivers when you need them most",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-white overflow-hidden">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-white via-blue-50 to-blue-100 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-20 w-60 h-60 bg-blue-200/20 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-8 md:py-24 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-3 bg-blue-100 rounded-full border border-blue-200"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <p className="text-sm font-medium text-blue-700">
                  Trusted Care With Heart Since 2010
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight"
              >
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Best Aya
                </span>{" "}
                & Nursing <br />
                <span className="text-gray-900">Services in Howrah</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-600 leading-relaxed"
              >
                Delivering compassionate, professional care for your loved ones
                with verified & trained staff. Government registered and trusted
                by 13000+ families across West Bengal.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 gap-4 py-4"
              >
                {[
                  { icon: CheckCircle2, text: "24×7 Emergency Support" },
                  { icon: CheckCircle2, text: "Govt. Registered Agency" },
                  { icon: CheckCircle2, text: "Verified & Trained Staff" },
                  { icon: CheckCircle2, text: "Affordable Care Plans" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">
                      {item.text}
                    </span>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg px-8 hover:shadow-blue-500/30"
                  asChild
                >
                  <a href="/contact" className="flex items-center">
                    <MessageCircle className="w-5 h-5 mr-2" /> Book Aya / Nurse
                    Now <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <div className="aspect-square overflow-hidden">
                  <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1 }}
                    src={heroImage}
                    alt="Professional caregiver providing compassionate elderly care at home"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg max-w-xs border border-blue-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Heart className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        <AutoCounter end={13000} suffix="+" /> Happy Families
                      </p>
                      <p className="text-sm text-gray-600">
                        Trusted since 2010
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="bg-white py-12 border-y border-blue-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Shield, text: "Govt. Registered", raw: "263036" },
              {
                icon: UserCheck,
                text: "Verified Staff",
                count: 3000,
                suffix: "+",
              },
              {
                icon: Clock,
                text: "24×7 Support",
                count: 365,
                suffix: " Days",
              },
              {
                icon: Star,
                text: "Trusted by Families",
                count: 13000,
                suffix: "+",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl shadow-lg border border-blue-200 text-center">
                  <div className="inline-flex p-4 rounded-2xl bg-blue-100 mb-4">
                    <item.icon className="w-8 h-8 text-blue-700" />
                  </div>
                  <p className="text-sm font-medium text-gray-800 mb-2">
                    {item.text}
                  </p>
                  <p className="text-2xl font-bold text-blue-700">
                    {item.raw ? (
                      item.raw
                    ) : (
                      <AutoCounter
                        end={item.count}
                        duration={2.5}
                        suffix={item.suffix}
                      />
                    )}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 md:py-28 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/30" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16 space-y-6"
          >
            <motion.div className="inline-block px-6 py-2 bg-blue-100 rounded-full border border-blue-200">
              <p className="text-sm font-medium text-blue-700">Our Services</p>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Compassionate Care Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional healthcare and manpower services tailored to your
              family's needs across Howrah & Kolkata
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.1} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <Button
              size="lg"
              variant="outline"
              className="text-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
              asChild
            >
              <a href="/services" className="flex items-center gap-2">
                View All Services <ChevronRight className="w-5 h-5" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-white to-blue-50 relative">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-blue-100 rounded-full border border-blue-200">
              <Award className="w-4 h-4 text-blue-600" />
              <p className="text-sm font-medium text-blue-700">Why Choose Us</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Why Families Trust SHIVAYA MPC PVT. LTD.
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Committed to providing reliable, compassionate care with dignity
              and respect
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex gap-4 p-6 rounded-2xl bg-white border border-blue-200 shadow-lg hover:shadow-xl"
              >
                <div className="flex-shrink-0">
                  <div className="p-3 rounded-xl bg-blue-100">
                    <item.icon className="w-6 h-6 text-blue-700" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-blue-100 rounded-full border border-blue-200">
              <Star className="w-4 h-4 text-blue-600" />
              <p className="text-sm font-medium text-blue-700">
                Client Stories
              </p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              What Families Say About Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from families who trusted us with their loved ones'
              care
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            <div className="flex justify-center gap-2 mb-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all duration-300",
                    currentTestimonial === index
                      ? "bg-blue-600 w-8"
                      : "bg-blue-200"
                  )}
                />
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: currentTestimonial === index ? 1 : 0.7,
                    scale: currentTestimonial === index ? 1 : 0.95,
                  }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "transition-all duration-300",
                    currentTestimonial === index ? "lg:col-span-2" : ""
                  )}
                >
                  <TestimonialCard {...testimonial} delay={index * 0.1} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Service Areas
            </h3>
            <p className="text-lg text-gray-600">
              Serving families across Howrah, Kolkata & surrounding regions
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              "Howrah",
              "Kolkata",
              "Shibpur",
              "Bally",
              "Salap",
              "Kona",
              "Jagadishpur",
              "Chamrail",
              "Dankuni",
              "Santragachi",
              "Mouri",
              "Andul",
              "B.Garden",
              "Shalimar",
              "Salkia",
              "Kadamtala",
              "Dasnagar",
              "Ramrajatala",
              "Chatterjeehat",
              "Nabanna",
              "Carry Road",
              "Baksara",
            ].map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-2 p-4 bg-white rounded-xl border border-blue-200 hover:border-blue-300 hover:shadow-md transition-all"
              >
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-gray-800">{area}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(217,91%,60%,0.1)_0%,transparent_70%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                Need Urgent Aya or Nursing Support in Howrah?
              </h2>
              <p className="text-xl text-white/90">
                We're available 24×7 for emergency care and immediate support
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button
                  size="lg"
                  className="bg-white text-blue-700 hover:bg-white/90 text-lg px-8 hover:shadow-xl"
                  asChild
                >
                  <a href="tel:9123810337" className="flex items-center">
                    <Phone className="w-5 h-5 mr-2" /> Call Now: 9123810337
                  </a>
                </Button>

                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 hover:shadow-xl"
                  asChild
                >
                  <a href="tel:8910543334" className="flex items-center">
                    <Phone className="w-5 h-5 mr-2" /> Call Now: 8910543334
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="text-blue-700 border-white hover:bg-white/10 text-lg"
                  asChild
                >
                  <a href="/contact" className="flex items-center">
                    <MessageCircle className="w-5 h-5 mr-2" /> Send WhatsApp
                    Enquiry
                  </a>
                </Button>
              </div>

              <p className="text-white/70 text-sm mt-4">
                Available 24×7 • Emergency Response • Same-day Service
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
