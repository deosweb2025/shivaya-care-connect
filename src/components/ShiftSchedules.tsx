import { Sun, Moon, Home, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { SHIFT_TIERS } from "@/data/company";
import { cn } from "@/lib/utils";
import elderlyCareImg from "@/assets/service-elderly-care.jpg";
import patientCareImg from "@/assets/service-patient-care.jpg";
import babyCareImg from "@/assets/service-baby-care.jpg";

const ICON_MAP = {
  day: Sun,
  night: Moon,
  "live-in": Home,
};

const SHIFT_IMAGES = {
  day: { src: elderlyCareImg, alt: "Daytime Indian Aya assisting senior citizens at home" },
  night: { src: patientCareImg, alt: "Night shift Indian nurse monitoring patient vitals" },
  "live-in": { src: babyCareImg, alt: "24-hour live-in Indian Aya caring for newborn baby" },
};

export const ShiftSchedules = () => {
  return (
    <section className="py-16 md:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
            FLEXIBLE CARE SCHEDULES
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Choose the Exact Care Schedule Your Family Needs
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Whether you need daytime supervision, alert overnight monitoring, or
            24-hour live-in caregiving, we tailor shifts around your routine.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {SHIFT_TIERS.map((tier) => {
            const Icon = ICON_MAP[tier.id as keyof typeof ICON_MAP] || Sun;
            const shiftPhoto = SHIFT_IMAGES[tier.id as keyof typeof SHIFT_IMAGES];
            const isDark = tier.variant === "dark";
            const isEmerald = tier.variant === "emerald";

            return (
              <div
                key={tier.id}
                className={cn(
                  "rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-200 border",
                  isDark
                    ? "bg-slate-900 text-white border-slate-800 shadow-elevated md:-translate-y-1"
                    : isEmerald
                    ? "bg-emerald-50/70 text-slate-900 border-emerald-200 shadow-card"
                    : "bg-white text-slate-900 border-slate-200 shadow-card"
                )}
              >
                <div>
                  {shiftPhoto && (
                    <div className="relative aspect-[16/9] overflow-hidden bg-slate-200">
                      <img
                        src={shiftPhoto.src}
                        alt={shiftPhoto.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={cn(
                          "absolute top-3 right-3 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm",
                          isDark
                            ? "bg-slate-900/90 text-brand-300 border border-brand-400/30"
                            : isEmerald
                            ? "bg-emerald-600 text-white"
                            : "bg-white/95 text-slate-800"
                        )}
                      >
                        {tier.badge}
                      </span>
                    </div>
                  )}

                  <div className="p-7 sm:p-8 pb-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={cn(
                          "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0",
                          isDark
                            ? "bg-indigo-500/20 text-indigo-300 border border-indigo-400/30"
                            : isEmerald
                            ? "bg-emerald-600 text-white"
                            : "bg-brand-50 text-brand-600 border border-brand-100"
                        )}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-extrabold tracking-tight">
                          {tier.name}
                        </h3>
                        <p
                          className={cn(
                            "text-xs font-bold",
                            isDark
                              ? "text-brand-300"
                              : isEmerald
                              ? "text-emerald-700"
                              : "text-brand-600"
                          )}
                        >
                          {tier.timing}
                        </p>
                      </div>
                    </div>

                    <p
                      className={cn(
                        "mt-2 text-sm leading-relaxed",
                        isDark ? "text-slate-300" : "text-slate-600"
                      )}
                    >
                      {tier.description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t pt-5 border-current/10">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={cn(
                              "w-4 h-4 shrink-0 mt-0.5",
                              isDark
                                ? "text-emerald-400"
                                : isEmerald
                                ? "text-emerald-600"
                                : "text-brand-600"
                            )}
                          />
                          <span className={isDark ? "text-slate-200" : "text-slate-700"}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-7 sm:p-8 pt-7">
                  <a
                    href={tier.ctaHref}
                    target={tier.isExternal ? "_blank" : undefined}
                    rel={tier.isExternal ? "noopener noreferrer" : undefined}
                    className={cn(
                      "w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-bold transition-colors shadow-sm",
                      isEmerald
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                        : "bg-brand-600 hover:bg-brand-700 text-white"
                    )}
                  >
                    {tier.isExternal ? (
                      <MessageCircle className="w-4 h-4" />
                    ) : (
                      <Phone className="w-4 h-4" />
                    )}
                    <span>{tier.ctaLabel}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
