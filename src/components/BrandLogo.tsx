import logo from "@/assets/logo.jpeg";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "navbar" | "footer";
  className?: string;
}

/**
 * Renders the circular SMPC brand emblem with outer whitespace cropped
 * and contrast boosted so the metallic monogram stays bold and legible.
 */
export const BrandLogo = ({ variant = "navbar", className }: BrandLogoProps) => {
  const isFooter = variant === "footer";

  return (
    <div
      className={cn(
        "relative shrink-0 rounded-full overflow-hidden bg-white select-none transition-all duration-200",
        isFooter
          ? "h-16 w-16 border-2 border-brand-400 ring-2 ring-brand-400/25 shadow-lg"
          : "h-12 w-12 sm:h-14 sm:w-14 border-2 border-brand-600/35 ring-2 ring-brand-100/80 shadow-md group-hover:border-brand-600 group-hover:ring-brand-200",
        className
      )}
    >
      <img
        src={logo}
        alt="Shiva Aya Centre & MPC PVT. LTD SMPC Logo"
        className="h-full w-full object-cover scale-[1.16] brightness-[0.94] contrast-[1.35] saturate-[1.1]"
      />
    </div>
  );
};
