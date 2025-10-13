import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const mcpConfig = {
  server: {
    name: process.env.MCP_SERVER_NAME || 'playwright-mcp-server',
    version: '1.0.0',
  },
  paths: {
    projectRoot: resolve(__dirname, '..'),
  },
  playwright: {
    configPath: resolve(__dirname, '../playwright.config.ts'),
    testDir: resolve(__dirname, '../tests'),
    reportDir: resolve(__dirname, '../test-results/html'),
    screenshotDir: resolve(__dirname, '../test-results/artifacts'),
  },
};

