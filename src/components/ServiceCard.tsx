import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { ServiceDetailData } from "@/data/services";

interface ServiceCardProps {
  service: ServiceDetailData;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  const Icon = service.icon;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-soft hover:shadow-elevated hover:border-brand-200 transition-all duration-300 flex flex-col">
      <Link to={`/services/${service.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm shadow-sm flex items-center justify-center text-brand-600 border border-slate-100">
          <Icon className="w-5 h-5" />
        </div>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className={`text-[11px] font-extrabold uppercase tracking-wider ${service.eyebrowColor}`}>
            {service.eyebrow}
          </p>
          <h3 className="mt-1.5 text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-brand-600 transition-colors">
            <Link to={`/services/${service.slug}`} className="block">
              {service.title}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            {service.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors"
          >
            <span>Explore {service.shortTitle}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
};
