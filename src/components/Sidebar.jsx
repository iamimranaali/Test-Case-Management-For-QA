import { Link, useLocation } from "react-router-dom";
import { TEST_TYPES, slugify } from "../utils/testTypes.js";

export default function Sidebar() {
  const { pathname } = useLocation();
  return (
    <div className="h-full p-4 space-y-4">
      <Link
        to="/"
        className="flex items-center gap-2 px-2 py-2 rounded-md text-brand-600 font-semibold"
      >
        <img src="/favicon.svg" alt="Logo" className="h-8 w-8 rounded-full" />
        <span>Test Case Management</span>
      </Link>
      <div className="text-xs uppercase tracking-wide text-gray-500 px-2">
        Reports
      </div>
      <nav className="space-y-1 mb-6">
        <Link
          to="/dsr"
          className={`block px-3 py-2 rounded-md text-sm font-semibold ${
            pathname === "/dsr"
              ? "bg-brand-600 text-white hover:bg-brand-700"
              : "bg-brand-600/90 text-white hover:bg-brand-700"
          }`}
        >
          ✨ Daily Status Report (DSR)
        </Link>
      </nav>
      <div className="text-xs uppercase tracking-wide text-gray-500 px-2">
        Test Types
      </div>
      <nav className="space-y-1">
        {TEST_TYPES.map((t) => {
          const slug = slugify(t);
          const active = pathname.includes("/type/" + slug);
          return (
            <Link
              key={t}
              to={`/type/${slug}`}
              className={`block px-3 py-2 rounded-md text-sm ${
                active
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-200"
                  : "hover:bg-gray-50 dark:hover:bg-gray-900"
              }`}
            >
              {t}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
