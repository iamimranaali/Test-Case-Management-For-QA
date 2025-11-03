import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { applyTheme, getInitialTheme, storeTheme } from "../utils/theme.js";

export default function TopBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const initial = getInitialTheme();
    setTheme(initial);
    applyTheme(initial);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    storeTheme(next);
  }
  const onBack = () => {
    if (location.pathname !== "/") navigate(-1);
  };
  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <div className="container-narrow flex items-center justify-between h-14">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="px-3.5 py-1.5 text-sm font-semibold rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 shadow-sm"
          >
            Back
          </button>
          {/* <Link to="/" className="flex items-center gap-2 font-semibold">
            <img
              src="/favicon.svg"
              alt="QA Test Case Hub"
              className="h-8 w-8 rounded-full"
            />
            <span className="hidden sm:inline">QA Test Case Hub</span>
          </Link> */}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex items-center justify-center h-9 w-9 rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {theme === "dark" ? (
              // Sun icon for switching to light
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5 text-yellow-500"
              >
                <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
                <path
                  fillRule="evenodd"
                  d="M12 2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75Zm0 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V18a.75.75 0 0 1 .75-.75Zm9-6a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5H20.25a.75.75 0 0 1 .75.75Zm-15 0a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h1.5a.75.75 0 0 1 .75.75Zm11.78 7.78a.75.75 0 0 1-1.06 0l-1.06-1.06a.75.75 0 0 1 1.06-1.06l1.06 1.06a.75.75 0 0 1 0 1.06Zm-10.5-10.5a.75.75 0 0 1-1.06 0L4.66 6.47A.75.75 0 1 1 5.72 5.4l1.06 1.06a.75.75 0 0 1 0 1.06Zm10.5-1.06a.75.75 0 0 1 0 1.06L16.72 7.5a.75.75 0 1 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Zm-10.5 10.5a.75.75 0 0 1 0 1.06L5.72 18.6a.75.75 0 1 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              // Moon icon for switching to dark
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5 text-gray-700"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              </svg>
            )}
          </button>
          <div className="text-sm text-gray-500">Build better tests faster</div>
        </div>
      </div>
    </header>
  );
}
