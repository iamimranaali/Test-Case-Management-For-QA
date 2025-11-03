import { COPYRIGHT_NAME, COPYRIGHT_YEAR } from '../utils/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 mt-8">
      <div className="container-narrow py-6 text-sm text-gray-600 dark:text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>
          © {COPYRIGHT_YEAR} {COPYRIGHT_NAME}. All rights reserved.
        </div>
        <div className="flex items-center gap-3">
          <a href="/" className="hover:underline">Home</a>
          <span className="hidden sm:inline">·</span>
          <a href="#top" className="hover:underline">Back to top</a>
        </div>
      </div>
    </footer>
  )
}

