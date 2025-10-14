import { z } from 'zod';

// Tool Input Schemas
export const RunTestsArgsSchema = z.object({
  project: z.string().optional().describe('Project name (e.g., chromium, firefox)'),
  testPath: z.string().optional().describe('Specific test file or directory path'),
  grep: z.string().optional().describe('Only run tests matching this pattern'),
  headed: z.boolean().optional().default(false).describe('Run tests in headed mode'),
  debug: z.boolean().optional().default(false).describe('Run tests in debug mode'),
  workers: z.number().optional().describe('Number of parallel workers'),
  retries: z.number().optional().describe('Number of retries for failed tests'),
});

export const GenerateTestArgsSchema = z.object({
  url: z.string().describe('URL to generate test from'),
  outputPath: z.string().describe('Output file path for generated test'),
  testName: z.string().optional().describe('Name of the test'),
});

export const ViewReportArgsSchema = z.object({
  format: z.enum(['html', 'json', 'junit']).default('html').describe('Report format'),
  open: z.boolean().optional().default(true).describe('Open report in browser'),
});

export const AnalyzeCoverageArgsSchema = z.object({
  threshold: z.number().optional().default(80).describe('Coverage threshold percentage'),
  detailed: z.boolean().optional().default(false).describe('Show detailed coverage report'),
});

export const DebugTestArgsSchema = z.object({
  testPath: z.string().describe('Path to test file to debug'),
  grep: z.string().optional().describe('Pattern to match test names'),
});

// Export types
export type RunTestsArgs = z.infer<typeof RunTestsArgsSchema>;
export type GenerateTestArgs = z.infer<typeof GenerateTestArgsSchema>;
export type ViewReportArgs = z.infer<typeof ViewReportArgsSchema>;
export type AnalyzeCoverageArgs = z.infer<typeof AnalyzeCoverageArgsSchema>;
export type DebugTestArgs = z.infer<typeof DebugTestArgsSchema>;

// Test Result Types
export interface TestResult {
  status: 'passed' | 'failed' | 'skipped' | 'timedout';
  duration: number;
  error?: string;
  stdout?: string;
  stderr?: string;
}

export interface TestSuite {
  name: string;
  tests: TestCase[];
  duration: number;
  stats: TestStats;
}

export interface TestCase {
  title: string;
  file: string;
  line: number;
  column: number;
  result: TestResult;
}

export interface TestStats {
  total: number;
  passed: number;
  failed: number;
  skipped: number;
  duration: number;
}

// Resource Types
export interface TestReportResource {
  uri: string;
  name: string;
  mimeType: string;
  description: string;
}

