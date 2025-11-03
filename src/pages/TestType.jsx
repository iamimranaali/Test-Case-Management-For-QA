import { useMemo, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { TEST_TYPES, slugify, getFieldsForType } from "../utils/testTypes.js";
import {
  loadCases,
  saveCases,
  loadHeaders,
  saveHeaders,
} from "../utils/storage.js";
import TestCaseForm from "../components/TestCaseForm.jsx";

export default function TestType() {
  const { slug } = useParams();
  const typeName = useMemo(
    () => TEST_TYPES.find((t) => slugify(t) === slug) || "Custom Testing",
    [slug]
  );
  const defaultFields = useMemo(() => getFieldsForType(typeName), [typeName]);
  const [fields, setFields] = useState(
    () => loadHeaders(slug) || defaultFields
  );
  const [rows, setRows] = useState(() => {
    const saved = loadCases(slug);
    if (saved && saved.length) return saved;
    // seed with two demo rows matching per-type headers
    const makeRow = () => Object.fromEntries(fields.map((f) => [f, ""]));
    const demo1 = makeRow();
    const demo2 = makeRow();
    if (demo1["Test Case ID"] !== undefined) demo1["Test Case ID"] = "TC-001";
    if (demo2["Test Case ID"] !== undefined) demo2["Test Case ID"] = "TC-002";
    if (demo1["Test Scenario"] !== undefined)
      demo1["Test Scenario"] = "Sample scenario";
    if (demo1["Test Description"] !== undefined)
      demo1["Test Description"] = "Sanity check";
    if (demo1["Functionality to be Tested"] !== undefined)
      demo1["Functionality to be Tested"] = "Auth login";
    if (demo1["Steps to Execute"] !== undefined)
      demo1["Steps to Execute"] = "1) Step A 2) Step B";
    if (demo1["Test Steps"] !== undefined)
      demo1["Test Steps"] = "1) Step A 2) Step B";
    if (demo1["Expected Result"] !== undefined)
      demo1["Expected Result"] = "Expected behavior";
    if (demo1["Expected Output"] !== undefined)
      demo1["Expected Output"] = "Expected output";
    if (demo1["Expected Outcome"] !== undefined)
      demo1["Expected Outcome"] = "Expected outcome";
    if (demo1["Expected Response Code"] !== undefined)
      demo1["Expected Response Code"] = "200";
    if (demo1["Status"] !== undefined) demo1["Status"] = "Pass";
    if (demo1["Status (Pass/Fail)"] !== undefined)
      demo1["Status (Pass/Fail)"] = "Pass";
    return [demo1, demo2];
  });

  useEffect(() => {
    saveCases(slug, rows);
  }, [rows, slug]);

  useEffect(() => {
    // when type changes, refresh headers from storage or defaults
    const stored = loadHeaders(slug);
    setFields(stored || defaultFields);
  }, [slug, defaultFields]);

  // Provide callbacks for TestCaseForm to persist
  const onRowsChange = (newRows) => setRows(newRows);
  const onHeadersChange = (newHeaders) => {
    setFields(newHeaders);
    saveHeaders(slug, newHeaders);
    // ensure all rows align to new headers
    setRows((prev) =>
      prev.map((r) => {
        const next = {};
        newHeaders.forEach((h) => {
          next[h] = r[h] ?? "";
        });
        return next;
      })
    );
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">{typeName}</h1>
          <p className="text-sm text-gray-500">
            A tailored template for {typeName.toLowerCase()}.
          </p>
        </div>
      </header>

      <TestCaseForm
        typeName={typeName}
        typeSlug={slug}
        fields={fields}
        initialRows={rows}
        onHeadersChange={onHeadersChange}
      />
    </div>
  );
}
