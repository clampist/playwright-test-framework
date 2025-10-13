import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { mcpConfig } from '../../../config/mcp-server.config.js';
import { TestSuite, TestCase, TestStats } from '../types.js';

export class ReportParser {
  private getReportPath(format: 'json' | 'junit' = 'json'): string {
    if (format === 'json') {
      return resolve(mcpConfig.paths.reportsRoot, 'results.json');
    }
    return resolve(mcpConfig.paths.reportsRoot, 'junit.xml');
  }

  parseJsonReport(): TestSuite | null {
    const reportPath = this.getReportPath('json');

    if (!existsSync(reportPath)) {
      console.warn(`Report file not found: ${reportPath}`);
      return null;
    }

    try {
      const reportContent = readFileSync(reportPath, 'utf-8');
      const report = JSON.parse(reportContent);

      return this.transformPlaywrightReport(report);
    } catch (error: any) {
      console.error(`Failed to parse report: ${error.message}`);
      return null;
    }
  }

  private transformPlaywrightReport(report: any): TestSuite {
    const tests: TestCase[] = [];
    let totalDuration = 0;
    const stats: TestStats = {
      total: 0,
      passed: 0,
      failed: 0,
      skipped: 0,
      duration: 0,
    };

    // Parse suites and specs
    for (const suite of report.suites || []) {
      for (const spec of suite.specs || []) {
        for (const test of spec.tests || []) {
          const result = test.results?.[0];
          const status = result?.status || 'skipped';
          const duration = result?.duration || 0;

          tests.push({
            title: spec.title,
            file: spec.file,
            line: spec.line || 0,
            column: spec.column || 0,
            result: {
              status,
              duration,
              error: result?.error?.message,
              stdout: result?.stdout
                ?.map((s: any) => s.text)
                .join('\n'),
              stderr: result?.stderr
                ?.map((s: any) => s.text)
                .join('\n'),
            },
          });

          stats.total++;
          if (status === 'passed') stats.passed++;
          else if (status === 'failed') stats.failed++;
          else if (status === 'skipped') stats.skipped++;

          totalDuration += duration;
        }
      }
    }

    stats.duration = totalDuration;

    return {
      name: 'Test Suite',
      tests,
      duration: totalDuration,
      stats,
    };
  }

  getTestSummary(): string {
    const testSuite = this.parseJsonReport();

    if (!testSuite) {
      return 'No test results available. Run tests first.';
    }

    const { stats } = testSuite;
    const passRate = stats.total > 0
      ? ((stats.passed / stats.total) * 100).toFixed(2)
      : '0.00';

    return `
Test Summary:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Tests: ${stats.total}
✓ Passed:    ${stats.passed}
✗ Failed:    ${stats.failed}
⊘ Skipped:   ${stats.skipped}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Pass Rate:   ${passRate}%
Duration:    ${(stats.duration / 1000).toFixed(2)}s
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();
  }

  getFailedTests(): TestCase[] {
    const testSuite = this.parseJsonReport();
    if (!testSuite) return [];

    return testSuite.tests.filter(test => test.result.status === 'failed');
  }

  getTestDetails(testPath?: string): string {
    const testSuite = this.parseJsonReport();
    if (!testSuite) {
      return 'No test results available.';
    }

    let tests = testSuite.tests;
    if (testPath) {
      tests = tests.filter(test => test.file.includes(testPath));
    }

    const details = tests.map(test => {
      const icon =
        test.result.status === 'passed' ? '✓' :
        test.result.status === 'failed' ? '✗' :
        '⊘';
      const duration = (test.result.duration / 1000).toFixed(2);

      let output = `${icon} ${test.title} (${duration}s)\n  File: ${test.file}:${test.line}`;

      if (test.result.error) {
        output += `\n  Error: ${test.result.error}`;
      }

      return output;
    });

    return details.join('\n\n');
  }
}

export const reportParser = new ReportParser();

