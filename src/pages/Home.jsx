import TestTypeCard from '../components/TestTypeCard.jsx'
import { TEST_TYPES } from '../utils/testTypes.js'

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold">Test Case Generator & Manager</h1>
        <p className="text-gray-500 mt-2">Choose a testing type to get a tailored test case template.</p>
      </header>

      <section>
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Test Types</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEST_TYPES.map((t) => (
            <TestTypeCard key={t} name={t} />
          ))}
        </div>
      </section>
    </div>
  )
}

