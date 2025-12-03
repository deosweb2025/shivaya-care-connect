import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface TrustBadgeProps {
  icon: LucideIcon;
  text: string;
  description?: string;
  delay?: number;
}

export const TrustBadge = ({
  icon: Icon,
  text,
  description,
  delay = 0,
}: TrustBadgeProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-white to-blue-50 border border-blue-200 hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl group">
        <div className="flex-shrink-0">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <div className="p-4 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 group-hover:from-blue-200 group-hover:to-blue-100 transition-all duration-300 border border-blue-200">
              <Icon className="w-6 h-6 text-blue-700" />
            </div>
          </motion.div>
        </div>
        <div className="space-y-1">
          <span className="text-base font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
            {text}
          </span>
          {description && (
            <p className="text-xs text-gray-600">{description}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
