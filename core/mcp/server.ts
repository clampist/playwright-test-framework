#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { mcpConfig } from '../../config/mcp-server.config.js';

// Import tools
import {
  runTestsTool,
  handleRunTests,
  generateTestTool,
  handleGenerateTest,
  viewReportTool,
  handleViewReport,
  debugTestTool,
  handleDebugTest,
} from './tools/index.js';

// Import resources
import {
  testResultsResource,
  getTestResults,
  testReportsResource,
  getTestReports,
  screenshotsResource,
  getScreenshots,
} from './resources/index.js';

class PlaywrightMCPServer {
  private server: Server;

  constructor() {
    this.server = new Server(
      {
        name: mcpConfig.server.name,
        version: mcpConfig.server.version,
      },
      {
        capabilities: {
          tools: {},
          resources: {},
        },
      }
    );

    this.setupHandlers();
    this.setupErrorHandling();
  }

  private setupHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        runTestsTool,
        generateTestTool,
        viewReportTool,
        debugTestTool,
      ],
    }));

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      console.error(`Tool called: ${name}`);
      console.error(`Arguments: ${JSON.stringify(args, null, 2)}`);

      switch (name) {
        case 'run_tests':
          return await handleRunTests(args);
        case 'generate_test':
          return await handleGenerateTest(args);
        case 'view_report':
          return await handleViewReport(args);
        case 'debug_test':
          return await handleDebugTest(args);
        default:
          throw new Error(`Unknown tool: ${name}`);
      }
    });

    // List available resources
    this.server.setRequestHandler(ListResourcesRequestSchema, async () => ({
      resources: [
        testResultsResource,
        testReportsResource,
        screenshotsResource,
      ],
    }));

    // Read resource content
    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      const { uri } = request.params;

      console.error(`Resource requested: ${uri}`);

      switch (uri) {
        case testResultsResource.uri:
          return await getTestResults();
        case testReportsResource.uri:
          return await getTestReports();
        case screenshotsResource.uri:
          return await getScreenshots();
        default:
          throw new Error(`Unknown resource: ${uri}`);
      }
    });
  }

  private setupErrorHandling() {
    this.server.onerror = (error) => {
      console.error('[MCP Error]', error);
    };

    process.on('SIGINT', async () => {
      await this.server.close();
      process.exit(0);
    });
  }

  async start() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);

    console.error(
      `${mcpConfig.server.name} v${mcpConfig.server.version} started`
    );
    console.error(`Project root: ${mcpConfig.paths.projectRoot}`);
    console.error(`Tests directory: ${mcpConfig.playwright.testDir}`);
  }
}

// Start the server
const server = new PlaywrightMCPServer();
server.start().catch(console.error);

