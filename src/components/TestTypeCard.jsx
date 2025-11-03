import { Link } from 'react-router-dom'
import { slugify } from '../utils/testTypes.js'

export default function TestTypeCard({ name }) {
  return (
    <Link to={`/type/${slugify(name)}`} className="group border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:shadow-sm transition bg-white dark:bg-gray-950">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">{name}</h3>
          <p className="text-sm text-gray-500 mt-1">Start documenting {name.toLowerCase()}.</p>
        </div>
        <span className="text-brand-600 group-hover:translate-x-1 transition">→</span>
      </div>
    </Link>
  )
}

