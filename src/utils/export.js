import * as XLSX from 'xlsx'

export function downloadCSV(filename, rows) {
  if (!rows || rows.length === 0) return
  const headers = Object.keys(rows[0])
  const csv = [headers.join(','), ...rows.map(r => headers.map(h => escapeCSV(String(r[h] ?? ''))).join(','))].join('\n')
  triggerDownload(filename.endsWith('.csv') ? filename : filename + '.csv', 'text/csv;charset=utf-8;', csv)
}

export function downloadXLSX(filename, rows) {
  const ws = XLSX.utils.json_to_sheet(rows)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'TestCases')
  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' })
  const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
  triggerDownload(filename.endsWith('.xlsx') ? filename : filename + '.xlsx', blob.type, blob)
}

function escapeCSV(value) {
  if (value.includes(',') || value.includes('\n') || value.includes('"')) {
    return '"' + value.replaceAll('"', '""') + '"'
  }
  return value
}

function triggerDownload(filename, mime, data) {
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

