import { reportParser } from '../utils/report-parser.js';

export const testReportsResource = {
  uri: 'e2e://test-reports/summary',
  name: 'Test Reports Summary',
  description: 'Human-readable test execution summary',
  mimeType: 'text/plain',
};

export async function getTestReports() {
  try {
    const summary = reportParser.getTestSummary();
    const failedTests = reportParser.getFailedTests();

    let content = summary;

    if (failedTests.length > 0) {
      content += '\n\n' + '='.repeat(50);
      content += '\n\nFailed Tests:\n\n';
      failedTests.forEach(test => {
        content += `✗ ${test.title}\n`;
        content += `  File: ${test.file}:${test.line}\n`;
        if (test.result.error) {
          content += `  Error: ${test.result.error}\n`;
        }
        content += '\n';
      });
    }

    return {
      contents: [
        {
          uri: testReportsResource.uri,
          mimeType: testReportsResource.mimeType,
          text: content,
        },
      ],
    };
  } catch (error: any) {
    return {
      contents: [
        {
          uri: testReportsResource.uri,
          mimeType: testReportsResource.mimeType,
          text: `Error generating test report: ${error.message}`,
        },
      ],
    };
  }
}

