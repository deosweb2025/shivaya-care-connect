import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  location: string;
  text: string;
  rating: number;
}

export const TestimonialCard = ({ name, location, text, rating }: TestimonialCardProps) => {
  return (
    <Card className="p-6 shadow-card bg-card border-border h-full">
      <div className="flex flex-col space-y-4">
        <div className="flex gap-1">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-primary text-primary" />
          ))}
        </div>
        <p className="text-card-foreground italic leading-relaxed">"{text}"</p>
        <div className="pt-4 border-t border-border">
          <p className="font-semibold text-card-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{location}</p>
        </div>
      </div>
    </Card>
  );
};
