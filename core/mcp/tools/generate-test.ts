import { GenerateTestArgsSchema } from '../types.js';
import { playwrightRunner } from '../utils/playwright-runner.js';
import { resolve } from 'path';
import { mcpConfig } from '../../../config/mcp-server.config.js';

export const generateTestTool = {
  name: 'generate_test',
  description: 'Generate Playwright test code using Codegen tool',
  inputSchema: {
    type: 'object',
    properties: {
      url: {
        type: 'string',
        description: 'URL to generate test from (e.g., http://localhost:3000)',
      },
      outputPath: {
        type: 'string',
        description: 'Output file path relative to specs/ directory (e.g., auth/new-test.spec.ts)',
      },
      testName: {
        type: 'string',
        description: 'Optional test name/description',
      },
    },
    required: ['url', 'outputPath'],
  },
};

export async function handleGenerateTest(args: unknown) {
  try {
    // Validate arguments
    const validatedArgs = GenerateTestArgsSchema.parse(args);

    // Resolve output path
    const fullOutputPath = resolve(
      mcpConfig.playwright.testDir,
      validatedArgs.outputPath
    );

    // Generate test
    const result = await playwrightRunner.generateTest(
      validatedArgs.url,
      fullOutputPath
    );

    const output = result.success
      ? `✓ Test generated successfully!\n\n${result.message}\n\nNext steps:\n1. Review and edit the generated test\n2. Add assertions and validations\n3. Run the test: npm test ${validatedArgs.outputPath}`
      : `✗ Failed to generate test\n\n${result.message}`;

    return {
      content: [
        {
          type: 'text',
          text: output,
        },
      ],
      isError: !result.success,
    };
  } catch (error: any) {
    return {
      content: [
        {
          type: 'text',
          text: `Error generating test: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
}

