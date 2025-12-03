import { Navbar } from "@/components/Navbar";
import { Heart, Camera, Image as ImageIcon, Users, Home } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const Gallery = () => {
  const upcomingImages = [
    {
      category: "Our Care Team",
      description: "Professional caregivers at work",
      icon: Users,
    },
    {
      category: "Home Care Services",
      description: "Care in comfortable home settings",
      icon: Home,
    },
    {
      category: "Training Sessions",
      description: "Staff development and training",
      icon: Heart,
    },
    {
      category: "Client Testimonials",
      description: "Happy families we've served",
      icon: Heart,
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
              <Camera className="w-4 h-4 text-blue-600" />
              <p className="text-sm font-medium text-blue-700">Our Gallery</p>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900">
              Moments of{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Care
              </span>
            </h1>
            <p className="text-xl text-gray-600">
              A visual journey through our compassionate caregiving services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Coming Soon */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/20" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl p-12 shadow-xl border border-blue-200 text-center relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-200/30 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-200/30 rounded-full blur-2xl" />

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-8"
              >
                <div className="p-6 rounded-2xl bg-blue-100 border border-blue-200">
                  <ImageIcon className="w-16 h-16 text-blue-700" />
                </div>
              </motion.div>

              <div className="space-y-6 relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Gallery Coming Soon
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                  We're currently preparing a collection of images showcasing
                  our dedicated team, our care services, and the smiling faces
                  of satisfied families. Our gallery will give you a glimpse
                  into the compassionate care we provide.
                </p>

                {/* Upcoming Sections */}
                <div className="pt-8 border-t border-blue-200">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">
                    What to Expect
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {upcomingImages.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-white to-blue-50 border border-blue-200 hover:border-blue-300 transition-all duration-300 group hover:shadow-md"
                      >
                        <div className="p-3 rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors duration-300 border border-blue-200">
                          <item.icon className="w-6 h-6 text-blue-700" />
                        </div>
                        <div className="text-left">
                          <h4 className="font-medium text-gray-900 group-hover:text-blue-700 transition-colors">
                            {item.category}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Countdown or Progress */}
                <div className="pt-8">
                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-blue-100 rounded-full border border-blue-200">
                    <Heart className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">
                      Preparing Our Gallery
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-3">
                    Check back soon to see our work in action
                  </p>
                </div>

                {/* CTA */}
                <div className="pt-8">
                  <p className="text-gray-600 mb-6">
                    Want to see more of our work? Contact us for a personal
                    consultation.
                  </p>
                  <Button
                    asChild
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-blue-500/30"
                  >
                    <a href="/contact">Request Gallery Access</a>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
