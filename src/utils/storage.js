const KEY_PREFIX = "qa_test_case_hub__";

export function loadCases(typeSlug) {
  try {
    const raw = localStorage.getItem(KEY_PREFIX + typeSlug);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCases(typeSlug, rows) {
  try {
    localStorage.setItem(KEY_PREFIX + typeSlug, JSON.stringify(rows));
  } catch {
    // ignore
  }
}

const HEADERS_KEY_PREFIX = "qa_test_case_hub_headers__";

export function loadHeaders(typeSlug) {
  try {
    const raw = localStorage.getItem(HEADERS_KEY_PREFIX + typeSlug);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveHeaders(typeSlug, headers) {
  try {
    localStorage.setItem(
      HEADERS_KEY_PREFIX + typeSlug,
      JSON.stringify(headers)
    );
  } catch {
    // ignore
  }
}
