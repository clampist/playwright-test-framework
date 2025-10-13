import { DebugTestArgsSchema } from '../types.js';
import { playwrightRunner } from '../utils/playwright-runner.js';

export const debugTestTool = {
  name: 'debug_test',
  description: 'Debug a specific test with Playwright Inspector',
  inputSchema: {
    type: 'object',
    properties: {
      testPath: {
        type: 'string',
        description: 'Path to test file to debug (relative to specs/)',
      },
      grep: {
        type: 'string',
        description: 'Pattern to match specific test names',
      },
    },
    required: ['testPath'],
  },
};

export async function handleDebugTest(args: unknown) {
  try {
    // Validate arguments
    const validatedArgs = DebugTestArgsSchema.parse(args);

    // Run test in debug mode
    const result = await playwrightRunner.runTests({
      testPath: validatedArgs.testPath,
      grep: validatedArgs.grep,
      debug: true,
      workers: 1,
    });

    const output = `Debug session for: ${validatedArgs.testPath}\n\nPlaywright Inspector opened.\n\nUse the Inspector to:\n- Step through test execution\n- Inspect page elements\n- View console logs\n- Edit locators in real-time\n\n${result.stdout}`;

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
          text: `Error debugging test: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
}

