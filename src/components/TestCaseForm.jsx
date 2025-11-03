import { useMemo, useState, useEffect } from 'react'
import { downloadCSV, downloadXLSX } from '../utils/export.js'

export default function TestCaseForm({ typeName, typeSlug, fields, initialRows = [], onRowsChange, onHeadersChange }) {
  const headerKeys = useMemo(() => fields.map(f => f), [fields])
  const [rows, setRows] = useState(() => initialRows.length ? initialRows : [emptyRow(headerKeys)])
  const [newHeader, setNewHeader] = useState('')

  useEffect(() => {
    // ensure headers update when type changes
    setRows((prev) => prev.map(() => emptyRow(headerKeys)))
  }, [typeSlug])

  function emptyRow(keys) {
    const obj = {}
    keys.forEach(k => obj[k] = '')
    obj['Status'] = obj['Status'] || ''
    return obj
  }

  function addRow() {
    setRows((r) => [...r, emptyRow(headerKeys)])
  }

  function updateCell(index, key, value) {
    setRows((r) => r.map((row, i) => i === index ? { ...row, [key]: value } : row))
  }

  function removeRow(index) {
    setRows((r) => r.length > 1 ? r.filter((_, i) => i !== index) : r)
  }

  useEffect(() => {
    if (typeof onRowsChange === 'function') onRowsChange(rows)
  }, [rows])

  function addHeader() {
    const name = (newHeader || '').trim()
    if (!name) return
    if (headerKeys.includes(name)) return
    const nextHeaders = [...headerKeys, name]
    if (typeof onHeadersChange === 'function') onHeadersChange(nextHeaders)
    // expand current rows to include the new column
    setRows((prev) => prev.map((r) => ({ ...r, [name]: '' })))
    setNewHeader('')
  }

  function removeHeader(h) {
    if (headerKeys.length <= 1) return
    const nextHeaders = headerKeys.filter((x) => x !== h)
    if (typeof onHeadersChange === 'function') onHeadersChange(nextHeaders)
    // shrink rows by deleting the column
    setRows((prev) => prev.map(({ [h]: _removed, ...rest }) => rest))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={addRow} className="px-3 py-2 text-sm rounded-md bg-brand-600 text-white hover:bg-brand-700">Add Test Case</button>
        <button onClick={() => downloadCSV(`${typeSlug}-test-cases.csv`, rows)} className="px-3 py-2 text-sm rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">Download CSV</button>
        <button onClick={() => downloadXLSX(`${typeSlug}-test-cases.xlsx`, rows)} className="px-3 py-2 text-sm rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">Download Excel</button>
        <div className="flex items-center gap-2 ml-auto">
          <input value={newHeader} onChange={(e) => setNewHeader(e.target.value)} placeholder="Add column header"
                 className="px-2 py-2 text-sm rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500" />
          <button onClick={addHeader} className="px-3 py-2 text-sm rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">Add Column</button>
        </div>
      </div>

      <div className="overflow-x-auto border border-gray-200 dark:border-gray-800 rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              {headerKeys.map((h) => (
                <th key={h} className="text-left font-semibold px-3 py-2 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span>{h}</span>
                    <button onClick={() => removeHeader(h)} title="Remove column" className="text-xs text-gray-400 hover:text-red-600">✕</button>
                  </div>
                </th>
              ))}
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className="border-t border-gray-100 dark:border-gray-800">
                {headerKeys.map((h) => (
                  <td key={h} className="px-3 py-2 align-top">
                    {isStatusField(h) ? (
                      <select value={row[h] ?? ''} onChange={(e) => updateCell(idx, h, e.target.value)} className="w-40 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
                        <option value="">-</option>
                        <option value="Pass">Pass</option>
                        <option value="Fail">Fail</option>
                        <option value="Blocked">Blocked</option>
                        <option value="N/A">N/A</option>
                      </select>
                    ) : (
                      <textarea value={row[h] ?? ''} onChange={(e) => updateCell(idx, h, e.target.value)} rows={h.length > 10 ? 2 : 1} className="w-64 sm:w-80 lg:w-96 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500" placeholder={h}></textarea>
                    )}
                  </td>
                ))}
                <td className="px-3 py-2">
                  <button onClick={() => removeRow(idx)} className="text-red-600 hover:underline">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function isStatusField(header) {
  const h = String(header).toLowerCase()
  if (h.includes('status')) return true
  if (h.includes('result') && h.includes('pass') && h.includes('fail')) return true
  return false
}

