import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  name: string;
  location: string;
  text: string;
  rating: number;
  delay?: number;
}

export const TestimonialCard = ({ name, location, text, rating, delay = 0 }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="p-8 shadow-card hover:shadow-elevated transition-all duration-300 bg-card border-border h-full group relative overflow-hidden">
        {/* Background decorative quote */}
        <Quote className="absolute -top-6 -right-6 w-32 h-32 text-primary/5" />
        
        <div className="relative space-y-6">
          {/* Rating */}
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < rating
                    ? "fill-primary text-primary"
                    : "fill-muted/20 text-muted/30"
                }`}
              />
            ))}
          </div>
          
          {/* Testimonial text */}
          <div className="relative">
            <Quote className="absolute -top-2 -left-2 w-6 h-6 text-primary/20" />
            <p className="text-card-foreground italic leading-relaxed pl-4">
              "{text}"
            </p>
          </div>
          
          {/* Client info */}
          <div className="pt-6 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                {name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-card-foreground">{name}</p>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-primary rounded-full" />
                  <p className="text-sm text-muted-foreground">{location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};