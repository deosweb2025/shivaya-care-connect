import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: Route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-[75vh] bg-[#fcfdfd] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-6">
        <p className="text-7xl font-extrabold text-brand-100 select-none">404</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          The page you are looking for might have moved. Use the links below to
          explore our services or reach our 24×7 helpline.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold"
          >
            <Home className="w-4 h-4" />
            <span>Go to Homepage</span>
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 hover:border-brand-300 text-slate-800 text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>
        </div>

        <div className="pt-6 border-t border-slate-200">
          <a
            href={`tel:${COMPANY.primaryPhone}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700"
          >
            <Phone className="w-4 h-4" />
            <span>Need Urgent Support? Call {COMPANY.primaryPhoneFormatted}</span>
          </a>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
