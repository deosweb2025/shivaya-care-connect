import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const ServiceCard = ({ icon: Icon, title, description }: ServiceCardProps) => {
  return (
    <Card className="p-6 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 bg-card border-border group">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="p-4 rounded-2xl bg-light-blue group-hover:bg-primary/10 transition-colors duration-300">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-card-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </Card>
  );
};
