import { exec } from 'child_process';
import { promisify } from 'util';
import { RunTestsArgs } from '../types.js';
import { mcpConfig } from '../../../config/mcp-server.config.js';

const execAsync = promisify(exec);

export class PlaywrightRunner {
  private buildCommand(args: RunTestsArgs): string {
    const parts = ['npx playwright test'];

    // Add test path if specified
    if (args.testPath) {
      parts.push(args.testPath);
    }

    // Add project filter
    if (args.project) {
      parts.push(`--project=${args.project}`);
    }

    // Add grep pattern
    if (args.grep) {
      parts.push(`--grep="${args.grep}"`);
    }

    // Add headed mode
    if (args.headed) {
      parts.push('--headed');
    }

    // Add debug mode
    if (args.debug) {
      parts.push('--debug');
    }

    // Add workers
    if (args.workers) {
      parts.push(`--workers=${args.workers}`);
    }

    // Add retries
    if (args.retries !== undefined) {
      parts.push(`--retries=${args.retries}`);
    }

    // Add config path
    parts.push(`--config=${mcpConfig.playwright.configPath}`);

    return parts.join(' ');
  }

  async runTests(args: RunTestsArgs): Promise<{
    exitCode: number;
    stdout: string;
    stderr: string;
  }> {
    const command = this.buildCommand(args);
    console.log(`Executing: ${command}`);

    try {
      const { stdout, stderr } = await execAsync(command, {
        cwd: mcpConfig.paths.projectRoot,
        maxBuffer: 10 * 1024 * 1024, // 10MB
      });

      return {
        exitCode: 0,
        stdout,
        stderr,
      };
    } catch (error: any) {
      return {
        exitCode: error.code || 1,
        stdout: error.stdout || '',
        stderr: error.stderr || error.message,
      };
    }
  }

  async generateTest(url: string, outputPath: string): Promise<{
    success: boolean;
    message: string;
  }> {
    const command = `npx playwright codegen ${url} --output ${outputPath}`;
    console.log(`Executing: ${command}`);

    try {
      const { stdout, stderr } = await execAsync(command, {
        cwd: mcpConfig.paths.projectRoot,
      });

      return {
        success: true,
        message: `Test generated successfully at ${outputPath}\n${stdout}`,
      };
    } catch (error: any) {
      return {
        success: false,
        message: `Failed to generate test: ${error.message}\n${error.stderr || ''}`,
      };
    }
  }

  async showReport(open: boolean = true): Promise<{
    success: boolean;
    message: string;
  }> {
    const command = open
      ? 'npx playwright show-report'
      : 'npx playwright show-report --host=127.0.0.1 --port=0';

    try {
      const { stdout } = await execAsync(command, {
        cwd: mcpConfig.paths.projectRoot,
      });

      return {
        success: true,
        message: `Report opened successfully\n${stdout}`,
      };
    } catch (error: any) {
      return {
        success: false,
        message: `Failed to open report: ${error.message}`,
      };
    }
  }
}

export const playwrightRunner = new PlaywrightRunner();

