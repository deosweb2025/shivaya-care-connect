import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Heart, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-soft flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Animated 404 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative"
          >
            <div className="text-9xl md:text-[200px] font-bold text-primary/20">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-4xl md:text-6xl font-bold text-foreground">
                Page Not Found
              </div>
            </div>
          </motion.div>

          {/* Message */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Heart className="w-16 h-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Oops! The page you're looking for isn't here.
              </h2>
              <p className="text-lg text-muted-foreground">
                The page might have been moved, deleted, or perhaps you entered the wrong URL.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
            >
              <Button size="lg" className="bg-gradient-primary" asChild>
                <a href="/" className="flex items-center gap-2">
                  <Home className="w-5 h-5" />
                  Go Home
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <button onClick={() => window.history.back()} className="flex items-center gap-2">
                  <ArrowLeft className="w-5 h-5" />
                  Go Back
                </button>
              </Button>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="pt-8 border-t border-border mt-8"
            >
              <p className="text-sm text-muted-foreground mb-4">
                Quick navigation to our main pages:
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {[
                  { href: "/", label: "Home" },
                  { href: "/services", label: "Services" },
                  { href: "/about", label: "About" },
                  { href: "/contact", label: "Contact" },
                  { href: "/gallery", label: "Gallery" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="px-4 py-2 bg-accent hover:bg-primary/10 text-foreground hover:text-primary rounded-lg transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Contact Support */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-card rounded-xl p-6 mt-8 border border-border"
            >
              <p className="text-sm text-muted-foreground mb-3">
                Need help finding what you're looking for?
              </p>
              <Button variant="outline" asChild>
                <a href="/contact" className="flex items-center gap-2">
                  Contact Support
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;