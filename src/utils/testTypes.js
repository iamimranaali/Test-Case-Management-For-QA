export const TEST_TYPES = [
  'Smoke Testing',
  'Sanity Testing',
  'Functional Testing',
  'Non-Functional Testing',
  'Integration Testing',
  'Regression Testing',
  'System Testing',
  'Acceptance Testing',
  'Black Box Testing',
  'White Box Testing',
  'API Testing',
  'UI Testing',
  'Performance Testing',
  'Security Testing',
  'Compatibility Testing',
  'Usability Testing',
]

export function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export const TYPE_FIELDS = {
  // 1. Smoke Testing
  'Smoke Testing': [
    'Test Case ID',
    'Test Scenario',
    'Precondition',
    'Steps to Execute',
    'Expected Result',
    'Actual Result',
    'Status (Pass/Fail)',
    'Remarks',
  ],
  // 2. Sanity Testing
  'Sanity Testing': [
    'Test Case ID',
    'Module Name',
    'Test Description',
    'Test Steps',
    'Expected Output',
    'Actual Output',
    'Status',
    'Comments',
  ],
  // 3. Functional Testing
  'Functional Testing': [
    'Test Case ID',
    'Requirement ID',
    'Functionality to be Tested',
    'Input Data',
    'Expected Output',
    'Actual Output',
    'Priority',
    'Tester Name',
    'Execution Date',
    'Status',
  ],
  // 4. Integration Testing
  'Integration Testing': [
    'Test Case ID',
    'Integrated Modules',
    'Test Scenario',
    'Test Data',
    'Steps to Execute',
    'Expected Result',
    'Actual Result',
    'Defect ID (if any)',
    'Status',
  ],
  // 5. Regression Testing
  'Regression Testing': [
    'Test Case ID',
    'Test Scenario/Feature',
    'Previous Build Status',
    'Current Build Status',
    'Steps to Execute',
    'Expected Result',
    'Actual Result',
    'Status',
    'Comments',
  ],
  // 6. System Testing
  'System Testing': [
    'Test Case ID',
    'Requirement Reference',
    'Test Scenario',
    'Test Steps',
    'Test Data',
    'Expected Result',
    'Actual Result',
    'Severity',
    'Status',
    'Remarks',
  ],
  // 7. Acceptance Testing
  'Acceptance Testing': [
    'Test Case ID',
    'Business Requirement ID',
    'Acceptance Criteria',
    'Steps to Validate',
    'Expected Outcome',
    'Actual Outcome',
    'Client Approval (Y/N)',
    'Status',
  ],
  // 8. Black Box Testing
  'Black Box Testing': [
    'Test Case ID',
    'Test Condition',
    'Input Data',
    'Expected Output',
    'Actual Output',
    'Result (Pass/Fail)',
    'Comments',
  ],
  // 9. White Box Testing
  'White Box Testing': [
    'Test Case ID',
    'Function/Method Name',
    'Input Values',
    'Logic to Validate',
    'Expected Output',
    'Actual Output',
    'Code Path Verified',
    'Status',
  ],
  // 10. API Testing
  'API Testing': [
    'Test Case ID',
    'API Name/Endpoint',
    'Request Method (GET/POST/PUT/DELETE)',
    'Request URL',
    'Headers',
    'Request Body',
    'Expected Response Code',
    'Expected Response Body',
    'Actual Response',
    'Status',
    'Remarks',
  ],
  // 11. UI Testing
  'UI Testing': [
    'Test Case ID',
    'Screen/Page Name',
    'UI Element Name',
    'Action Performed',
    'Expected UI Behavior',
    'Actual UI Behavior',
    'Status',
    'Comments',
  ],
  // 12. Performance Testing
  'Performance Testing': [
    'Test Case ID',
    'Scenario Name',
    'Load/Users',
    'Duration',
    'Response Time',
    'Throughput',
    'Errors (%)',
    'Expected Performance Criteria',
    'Status',
    'Remarks',
  ],
  // 13. Security Testing
  'Security Testing': [
    'Test Case ID',
    'Vulnerability Area',
    'Test Scenario',
    'Steps to Execute',
    'Expected Security Behavior',
    'Actual Behavior',
    'Risk Level',
    'Status',
    'Remarks',
  ],
  // 14. Usability Testing
  'Usability Testing': [
    'Test Case ID',
    'Scenario Description',
    'Steps to Perform',
    'Expected User Experience',
    'Actual User Experience',
    'Ease of Use Rating',
    'Tester Feedback',
    'Status',
  ],
  // 15. Compatibility Testing
  'Compatibility Testing': [
    'Test Case ID',
    'Application Version',
    'Platform/OS',
    'Browser/Device',
    'Steps to Execute',
    'Expected Result',
    'Actual Result',
    'Status',
    'Comments',
  ],
}

export function getFieldsForType(name) {
  return TYPE_FIELDS[name] || ['Test Case ID', 'Test Scenario', 'Expected Result', 'Actual Result', 'Status']
}

