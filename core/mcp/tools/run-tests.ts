import { RunTestsArgsSchema, RunTestsArgs } from '../types.js';
import { playwrightRunner } from '../utils/playwright-runner.js';
import { reportParser } from '../utils/report-parser.js';

export const runTestsTool = {
  name: 'run_tests',
  description: 'Run Playwright E2E tests with various options',
  inputSchema: {
    type: 'object',
    properties: {
      project: {
        type: 'string',
        description: 'Browser project (chromium, firefox, webkit, mobile-chrome, mobile-safari)',
      },
      testPath: {
        type: 'string',
        description: 'Specific test file or directory path (relative to specs/)',
      },
      grep: {
        type: 'string',
        description: 'Only run tests matching this pattern (regex)',
      },
      headed: {
        type: 'boolean',
        description: 'Run tests in headed mode (show browser)',
        default: false,
      },
      debug: {
        type: 'boolean',
        description: 'Run tests in debug mode with Playwright Inspector',
        default: false,
      },
      workers: {
        type: 'number',
        description: 'Number of parallel workers (default: based on CPU cores)',
      },
      retries: {
        type: 'number',
        description: 'Number of retries for failed tests (default: 0)',
      },
    },
  },
};

export async function handleRunTests(args: unknown) {
  try {
    // Validate arguments
    const validatedArgs = RunTestsArgsSchema.parse(args);

    // Run tests
    const result = await playwrightRunner.runTests(validatedArgs);

    // Parse and format results
    const summary = reportParser.getTestSummary();
    const failedTests = reportParser.getFailedTests();

    let output = `Test execution completed.\n\n${summary}`;

    if (failedTests.length > 0) {
      output += '\n\nFailed Tests:\n';
      failedTests.forEach(test => {
        output += `\n✗ ${test.title}\n`;
        output += `  File: ${test.file}:${test.line}\n`;
        if (test.result.error) {
          output += `  Error: ${test.result.error}\n`;
        }
      });
    }

    if (result.stderr) {
      output += `\n\nStderr:\n${result.stderr}`;
    }

    return {
      content: [
        {
          type: 'text',
          text: output,
        },
      ],
    };
  } catch (error: any) {
    return {
      content: [
        {
          type: 'text',
          text: `Error running tests: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
}

