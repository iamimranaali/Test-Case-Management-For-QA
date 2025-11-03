const KEY = 'qa_test_case_hub__dsr'

export function loadDSR() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveDSR(rows) {
  try {
    localStorage.setItem(KEY, JSON.stringify(rows))
  } catch {
    // ignore
  }
}

