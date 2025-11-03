import { useEffect, useMemo, useState } from 'react'
import { loadDSR, saveDSR } from '../utils/dsr.js'
import { downloadCSV } from '../utils/export.js'

function emptyRow() {
  return {
    Date: new Date().toISOString().slice(0, 10),
    Tester: '',
    Module: '',
    TotalCases: 0,
    Executed: 0,
    Passed: 0,
    Failed: 0,
    Blocked: 0,
    Notes: '',
  }
}

export default function DSR() {
  const [rows, setRows] = useState(() => {
    const saved = loadDSR()
    return saved.length ? saved : [emptyRow()]
  })

  useEffect(() => {
    saveDSR(rows)
  }, [rows])

  function addRow() {
    setRows(r => [...r, emptyRow()])
  }
  function removeRow(i) {
    setRows(r => r.length > 1 ? r.filter((_, idx) => idx !== i) : r)
  }
  function update(i, key, value) {
    setRows(r => r.map((row, idx) => idx === i ? { ...row, [key]: coerce(key, value) } : row))
  }

  const totals = useMemo(() => {
    const sum = (k) => rows.reduce((acc, r) => acc + Number(r[k] || 0), 0)
    const total = sum('TotalCases')
    const executed = sum('Executed')
    const passed = sum('Passed')
    const failed = sum('Failed')
    const blocked = sum('Blocked')
    const remaining = Math.max(total - executed, 0)
    const completion = total ? Math.round((executed / total) * 100) : 0
    return { total, executed, passed, failed, blocked, remaining, completion }
  }, [rows])

  function exportCSV() {
    const printable = rows.map(r => ({
      Date: r.Date,
      Tester: r.Tester,
      Module: r.Module,
      TotalCases: r.TotalCases,
      Executed: r.Executed,
      Passed: r.Passed,
      Failed: r.Failed,
      Blocked: r.Blocked,
      Remaining: Math.max(r.TotalCases - r.Executed, 0),
      CompletionPct: r.TotalCases ? Math.round((r.Executed / r.TotalCases) * 100) + '%' : '0% ',
      Notes: r.Notes,
    }))
    downloadCSV('dsr.csv', printable)
  }

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Daily Status Report (DSR)</h1>
          <p className="text-sm text-gray-500">Track daily execution and outcomes by module.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={addRow} className="px-3 py-2 text-sm rounded-md bg-brand-600 text-white hover:bg-brand-700">Add Entry</button>
          <button onClick={exportCSV} className="px-3 py-2 text-sm rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">Download CSV</button>
        </div>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <Stat label="Total" value={totals.total} />
        <Stat label="Executed" value={totals.executed} />
        <Stat label="Passed" value={totals.passed} />
        <Stat label="Failed" value={totals.failed} />
        <Stat label="Blocked" value={totals.blocked} />
        <Stat label="Remaining" value={totals.remaining} />
      </div>
      <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
        <div className="bg-brand-600 h-2 rounded-full" style={{ width: `${totals.completion}%` }} />
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400">Completion: {totals.completion}%</div>

      <div className="overflow-x-auto border border-gray-200 dark:border-gray-800 rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              {['Date','Tester','Module','TotalCases','Executed','Passed','Failed','Blocked','Notes'].map(h => (
                <th key={h} className="text-left font-semibold px-3 py-2 whitespace-nowrap">{h}</th>
              ))}
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx} className="border-t border-gray-100 dark:border-gray-800">
                <td className="px-3 py-2"><input type="date" value={r.Date} onChange={e => update(idx,'Date', e.target.value)} className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900" /></td>
                <td className="px-3 py-2"><input value={r.Tester} onChange={e => update(idx,'Tester', e.target.value)} className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900" /></td>
                <td className="px-3 py-2"><input value={r.Module} onChange={e => update(idx,'Module', e.target.value)} className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900" /></td>
                <td className="px-3 py-2"><input type="number" min="0" value={r.TotalCases} onChange={e => update(idx,'TotalCases', e.target.value)} className="w-24 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900" /></td>
                <td className="px-3 py-2"><input type="number" min="0" value={r.Executed} onChange={e => update(idx,'Executed', e.target.value)} className="w-24 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900" /></td>
                <td className="px-3 py-2"><input type="number" min="0" value={r.Passed} onChange={e => update(idx,'Passed', e.target.value)} className="w-24 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900" /></td>
                <td className="px-3 py-2"><input type="number" min="0" value={r.Failed} onChange={e => update(idx,'Failed', e.target.value)} className="w-24 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900" /></td>
                <td className="px-3 py-2"><input type="number" min="0" value={r.Blocked} onChange={e => update(idx,'Blocked', e.target.value)} className="w-24 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900" /></td>
                <td className="px-3 py-2"><textarea value={r.Notes} onChange={e => update(idx,'Notes', e.target.value)} rows={2} className="w-64 sm:w-80 lg:w-96 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900" /></td>
                <td className="px-3 py-2"><button onClick={() => removeRow(idx)} className="text-red-600 hover:underline">Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-3 bg-white dark:bg-gray-950">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  )
}

function coerce(key, value) {
  const numeric = ['TotalCases','Executed','Passed','Failed','Blocked']
  if (numeric.includes(key)) return Math.max(0, Number(value || 0))
  return value
}

