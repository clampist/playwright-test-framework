import { ViewReportArgsSchema } from '../types.js';
import { playwrightRunner } from '../utils/playwright-runner.js';
import { reportParser } from '../utils/report-parser.js';
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { mcpConfig } from '../../../config/mcp-server.config.js';

export const viewReportTool = {
  name: 'view_report',
  description: 'View test execution reports in different formats',
  inputSchema: {
    type: 'object',
    properties: {
      format: {
        type: 'string',
        enum: ['html', 'json', 'junit'],
        description: 'Report format to view',
        default: 'html',
      },
      open: {
        type: 'boolean',
        description: 'Open HTML report in browser',
        default: true,
      },
    },
  },
};

export async function handleViewReport(args: unknown) {
  try {
    // Validate arguments
    const validatedArgs = ViewReportArgsSchema.parse(args);

    if (validatedArgs.format === 'html') {
      // Open HTML report
      const result = await playwrightRunner.showReport(validatedArgs.open);
      return {
        content: [
          {
            type: 'text',
            text: result.message,
          },
        ],
        isError: !result.success,
      };
    }

    // For JSON/JUnit, read and return the content
    const reportPath = resolve(
      mcpConfig.paths.reportsRoot,
      validatedArgs.format === 'json' ? 'results.json' : 'junit.xml'
    );

    if (!existsSync(reportPath)) {
      return {
        content: [
          {
            type: 'text',
            text: `Report file not found: ${reportPath}\n\nRun tests first to generate reports.`,
          },
        ],
        isError: true,
      };
    }

    if (validatedArgs.format === 'json') {
      const summary = reportParser.getTestSummary();
      const details = reportParser.getTestDetails();

      return {
        content: [
          {
            type: 'text',
            text: `${summary}\n\n${'='.repeat(50)}\n\nTest Details:\n\n${details}`,
          },
        ],
      };
    }

    // Return JUnit XML
    const content = readFileSync(reportPath, 'utf-8');
    return {
      content: [
        {
          type: 'text',
          text: `JUnit Report:\n\n${content}`,
        },
      ],
    };
  } catch (error: any) {
    return {
      content: [
        {
          type: 'text',
          text: `Error viewing report: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
}

