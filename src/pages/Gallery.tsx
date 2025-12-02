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
    <div className="min-h-screen bg-gradient-soft">
      {/* Hero Section */}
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
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full">
              <Camera className="w-4 h-4 text-primary" />
              <p className="text-sm font-medium text-primary">Our Gallery</p>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground">
              Moments of <span className="text-gradient">Care</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              A visual journey through our compassionate caregiving services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Coming Soon */}
      <section className="py-20 md:py-28 bg-background relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent/20" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-12 shadow-elevated border border-border text-center relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-8"
              >
                <div className="p-6 rounded-2xl bg-primary/10">
                  <ImageIcon className="w-16 h-16 text-primary" />
                </div>
              </motion.div>

              <div className="space-y-6 relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-card-foreground">
                  Gallery Coming Soon
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  We're currently preparing a collection of images showcasing
                  our dedicated team, our care services, and the smiling faces
                  of satisfied families. Our gallery will give you a glimpse
                  into the compassionate care we provide.
                </p>

                {/* Upcoming Sections */}
                <div className="pt-8 border-t border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-6">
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
                        className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-white to-gray-50 border border-border hover:border-primary/20 transition-all duration-300 group"
                      >
                        <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                          <item.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="text-left">
                          <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {item.category}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Countdown or Progress */}
                <div className="pt-8">
                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full">
                    <Heart className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary">
                      Preparing Our Gallery
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">
                    Check back soon to see our work in action
                  </p>
                </div>

                {/* CTA */}
                <div className="pt-8">
                  <p className="text-muted-foreground mb-6">
                    Want to see more of our work? Contact us for a personal
                    consultation.
                  </p>
                  <Button asChild className="bg-gradient-primary">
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
