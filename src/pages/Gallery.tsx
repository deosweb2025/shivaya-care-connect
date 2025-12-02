import { Navbar } from "@/components/Navbar";
import { Heart } from "lucide-react";

const Gallery = () => {
  return (
    <div className="min-h-screen bg-gradient-soft">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Our Gallery
            </h1>
            <p className="text-xl text-muted-foreground">
              Moments of care, compassion, and dedication
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-12 shadow-card border border-border text-center">
              <Heart className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-card-foreground mb-4">
                Gallery Coming Soon
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We're currently preparing a collection of images showcasing our dedicated team, 
                our care services, and the smiling faces of satisfied families. Check back soon 
                to see our work in action.
              </p>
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

export default Gallery;
