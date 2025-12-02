import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface TrustBadgeProps {
  icon: LucideIcon;
  text: string;
  description?: string;
  delay?: number;
}

export const TrustBadge = ({ icon: Icon, text, description, delay = 0 }: TrustBadgeProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-primary/10 hover:border-primary/30 transition-all duration-300 shadow-card hover:shadow-elevated group">
        <div className="flex-shrink-0">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300">
              <Icon className="w-6 h-6 text-primary" />
            </div>
          </motion.div>
        </div>
        <div className="space-y-1">
          <span className="text-base font-semibold text-card-foreground group-hover:text-primary transition-colors">
            {text}
          </span>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};