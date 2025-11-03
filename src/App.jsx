import { Outlet, Link, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import TopBar from './components/TopBar.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const location = useLocation()
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:block border-r border-gray-200 dark:border-gray-800"><Sidebar /></aside>
      <div className="flex flex-col">
        <TopBar />
        <main className="flex-1 container-narrow py-6">
          {/* Breadcrumbs */}
          <nav className="text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-gray-900 dark:hover:text-white">Home</Link>
            {location.pathname !== '/' && <span> / </span>}
            {location.pathname !== '/' && (
              <span className="capitalize">{location.pathname.replace('/type/', '').replaceAll('-', ' ')}</span>
            )}
          </nav>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}

