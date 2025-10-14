import { reportParser } from '../utils/report-parser.js';

export const testResultsResource = {
  uri: 'e2e://test-results/latest',
  name: 'Latest Test Results',
  description: 'Most recent test execution results with summary and details',
  mimeType: 'application/json',
};

export async function getTestResults() {
  try {
    const testSuite = reportParser.parseJsonReport();

    if (!testSuite) {
      return {
        contents: [
          {
            uri: testResultsResource.uri,
            mimeType: testResultsResource.mimeType,
            text: JSON.stringify(
              {
                error: 'No test results available',
                message: 'Run tests first to generate results',
              },
              null,
              2
            ),
          },
        ],
      };
    }

    return {
      contents: [
        {
          uri: testResultsResource.uri,
          mimeType: testResultsResource.mimeType,
          text: JSON.stringify(testSuite, null, 2),
        },
      ],
    };
  } catch (error: any) {
    return {
      contents: [
        {
          uri: testResultsResource.uri,
          mimeType: testResultsResource.mimeType,
          text: JSON.stringify(
            {
              error: 'Failed to parse test results',
              message: error.message,
            },
            null,
            2
          ),
        },
      ],
    };
  }
}

