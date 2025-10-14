# MCP Server Integration Guide

## Overview

This framework includes a built-in **MCP (Model Context Protocol) Server** that enables AI-powered test automation through IDE integrations like Cursor. The MCP Server exposes testing capabilities through a standardized protocol, allowing AI assistants to understand, execute, and analyze your tests using natural language.

## Table of Contents

- [Quick Start](#quick-start)
- [Installation](#installation)
- [Configuration](#configuration)
- [Available Tools](#available-tools)
- [Available Resources](#available-resources)
- [Integration with Cursor IDE](#integration-with-cursor-ide)
- [Usage Examples](#usage-examples)
- [Advanced Configuration](#advanced-configuration)
- [Troubleshooting](#troubleshooting)
- [Architecture](#architecture)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

The MCP Server requires:
- `@modelcontextprotocol/sdk` - MCP protocol implementation
- `zod` - Runtime type validation
- `@playwright/test` - Playwright testing framework

### 2. Start MCP Server

```bash
npm run mcp-server
```

The server will start and listen for MCP protocol messages on stdio.

### 3. Configure Your IDE

Add MCP Server configuration to your IDE (see [Cursor IDE Integration](#integration-with-cursor-ide) section).

### 4. Use Natural Language

Once configured, you can interact with your tests using natural language:

```
"Run all E2E tests"
"Run login tests in headed mode"
"Show me the latest test results"
"Generate a test for the dashboard page"
```

## 🎬 Demo

See the MCP integration in action:

### Using Cursor IDE to Run Tests

![Run tests in Cursor](assets/Run_tests_in_headed_mode_Cursor.gif)

*Simply ask in natural language: "Run tests in headed mode" and the AI assistant executes the command for you. The screenshot shows the complete workflow from request to execution.*

### Browser Test Execution

![Run tests in Browser](assets/Run_tests_in_headed_mode_Browser.gif)

*The tests run in the browser with full visibility of the test execution process. You can see all Playwright actions in real-time, including navigation, clicks, and assertions.*

**Key Benefits Demonstrated:**
- 🗣️ **Natural Language Interface** - No need to remember complex commands
- ⚡ **Instant Execution** - AI understands and runs tests immediately
- 👀 **Visual Feedback** - See tests running in real browsers
- 🎯 **Context-Aware** - AI understands your testing context and requirements

## Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Playwright testing framework

### Step-by-Step Setup

1. **Clone or install the framework:**
   ```bash
   git clone https://github.com/clampist/playwright-test-framework.git
   cd playwright-test-framework
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

4. **Verify MCP Server starts:**
   ```bash
   npm run mcp-server
   ```
   
   You should see output like:
   ```
   playwright-mcp-server v1.0.0 started
   Project root: /path/to/your/project
   Tests directory: /path/to/tests
   ```

## Configuration

### Environment Variables

Create a `.env` file in your project root:

```bash
# Application URLs
BASE_URL=http://localhost:3000
API_URL=http://localhost:8080

# MCP Server Settings (optional)
MCP_SERVER_NAME=playwright-mcp-server
MCP_SERVER_PORT=3100
MCP_SERVER_HOST=localhost

# Node Environment
NODE_ENV=development
```

### MCP Server Configuration

The MCP Server can be configured by creating a `config/mcp-server.config.ts` file:

```typescript
import { resolve } from 'path';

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
```

## Available Tools

MCP Tools are executable actions that AI can invoke. The framework provides the following tools:

### 1. run_tests

Execute Playwright tests with various options.

**Parameters:**
- `project` (string, optional): Browser project to use
  - Options: `chromium`, `firefox`, `webkit`, `mobile-chrome`, `mobile-safari`
- `testPath` (string, optional): Specific test file or directory path (relative to specs/)
- `grep` (string, optional): Run only tests matching this pattern (regex)
- `headed` (boolean, optional): Run tests in headed mode (show browser)
  - Default: `false`
- `debug` (boolean, optional): Run tests in debug mode with Playwright Inspector
  - Default: `false`
- `workers` (number, optional): Number of parallel workers
  - Default: Based on CPU cores
- `retries` (number, optional): Number of retries for failed tests
  - Default: `0`

**Example Usage:**
```
"Run all tests in headed mode"
"Run login tests with chromium"
"Run tests matching 'should display error' pattern"
```

**Return Value:**
- Test execution summary
- Failed test details (if any)
- Execution logs

### 2. generate_test

Generate test code scaffolding using Playwright's codegen.

**Parameters:**
- `url` (string, required): URL to generate test from
- `outputPath` (string, required): Output file path relative to specs/
- `testName` (string, optional): Name for the generated test

**Example Usage:**
```
"Generate a test for the login page at /login"
"Create a test template for the dashboard"
```

**Return Value:**
- Path to generated test file
- Generated code summary

### 3. view_report

View test reports in various formats.

**Parameters:**
- `format` (string, optional): Report format
  - Options: `html`, `json`, `junit`
  - Default: `html`
- `open` (boolean, optional): Open report in browser
  - Default: `true` for HTML, `false` for others

**Example Usage:**
```
"Show me the test report"
"View test results in JSON format"
```

**Return Value:**
- Report path
- Report summary

### 4. debug_test

Launch specific tests in debug mode with Playwright Inspector.

**Parameters:**
- `testPath` (string, required): Test file path
- `grep` (string, optional): Pattern to match test names

**Example Usage:**
```
"Debug the login test"
"Debug failing authentication tests"
```

**Return Value:**
- Debug session information

## Available Resources

MCP Resources provide read-only access to test data. The framework exposes:

### 1. e2e://test-results/latest

Returns the latest test execution results in structured JSON format.

**Data Structure:**
```json
{
  "testSuite": {
    "suites": [...],
    "tests": [
      {
        "title": "should login successfully",
        "status": "passed",
        "duration": 2100,
        "file": "auth/login.spec.ts",
        "line": 15
      }
    ],
    "stats": {
      "total": 9,
      "passed": 9,
      "failed": 0,
      "skipped": 0,
      "duration": 8900
    }
  }
}
```

**Use Cases:**
- Analyzing test results
- Identifying failure patterns
- Performance analysis

### 2. e2e://test-reports/summary

Returns a human-readable summary of test execution.

**Example Output:**
```
Test Execution Summary
======================
Total Tests: 9
✓ Passed: 9
✗ Failed: 0
⊘ Skipped: 0
Duration: 8.9s

All tests passed! ✅
```

**Use Cases:**
- Quick status check
- CI/CD reporting
- Team notifications

### 3. e2e://screenshots/list

Returns a list of failure screenshots with metadata.

**Data Structure:**
```json
{
  "screenshots": [
    {
      "test": "should login with invalid credentials",
      "path": "test-results/artifacts/login-failure-001.png",
      "timestamp": "2024-10-13T21:30:45.123Z",
      "size": 45678
    }
  ]
}
```

**Use Cases:**
- Visual debugging
- Failure investigation
- Test result documentation

## Integration with Cursor IDE

### Step 1: Open Cursor Settings

Open or create `~/.cursor/mcp.json`:

```bash
mkdir -p ~/.cursor
touch ~/.cursor/mcp.json
```

### Step 2: Add MCP Server Configuration

Add the following configuration to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "playwright-e2e": {
      "command": "node",
      "args": [
        "--loader",
        "ts-node/esm",
        "/absolute/path/to/your-project/core/mcp/server.ts"
      ],
      "cwd": "/absolute/path/to/your-project",
      "env": {
        "BASE_URL": "http://localhost:3000",
        "API_URL": "http://localhost:8080",
        "NODE_ENV": "development"
      }
    }
  }
}
```

**Important:** Replace `/absolute/path/to/your-project` with your actual project path.

### Step 3: Restart Cursor

Close and reopen Cursor IDE for the configuration to take effect.

### Step 4: Verify Connection

In Cursor's chat interface, try:
```
"List available E2E testing capabilities"
```

You should see the MCP Server respond with available tools and resources.

## Usage Examples

### Example 1: Running Tests

**Natural Language:**
```
"Run all login tests in headed mode"
```

**AI Action:**
```typescript
// AI calls run_tests tool
{
  testPath: "auth/login.spec.ts",
  headed: true
}
```

**Result:**
```
Test execution completed.

✓ 9 tests passed
Duration: 8.9s

All tests passed! ✅
```

### Example 2: Debugging Failures

**Natural Language:**
```
"The login test is failing. Help me debug it."
```

**AI Action:**
1. Reads `e2e://test-results/latest` to get failure details
2. Reads `e2e://screenshots/list` to find failure screenshots
3. Analyzes error messages
4. Suggests fixes

**Result:**
```
Found failing test: "should login with valid credentials"
Error: Timeout waiting for element 'button[type="submit"]'
Screenshot: test-results/artifacts/login-failure-001.png

Suggestion:
The submit button selector might have changed. 
Try using data-testid="login-submit" instead.
```

### Example 3: Generating Tests

**Natural Language:**
```
"Generate a test for the profile page"
```

**AI Action:**
```typescript
// AI calls generate_test tool
{
  url: "http://localhost:3000/profile",
  outputPath: "profile/profile.spec.ts",
  testName: "Profile Page Tests"
}
```

**Result:**
```
Test generated successfully!
File: tests/specs/profile/profile.spec.ts

Next steps:
1. Review the generated code
2. Add assertions
3. Run the test: npm test profile/profile.spec.ts
```

### Example 4: Viewing Reports

**Natural Language:**
```
"Show me the latest test results"
```

**AI Action:**
1. Reads `e2e://test-reports/summary`
2. Formats and presents the data

**Result:**
```
Test Execution Summary
======================
Total: 45 tests
✓ Passed: 42 (93%)
✗ Failed: 3 (7%)
⊘ Skipped: 0
Duration: 2m 15s

Failed Tests:
1. Auth Login › should handle network errors
2. Dashboard › should load user data
3. Profile › should update avatar

Would you like me to debug these failures?
```

## Advanced Configuration

### Custom Test Directory Structure

If your tests are in a custom location:

```typescript
// config/mcp-server.config.ts
export const mcpConfig = {
  // ...
  playwright: {
    testDir: resolve(__dirname, '../custom-tests-directory'),
    // ...
  },
};
```

### Multiple Environments

Configure different MCP servers for different environments:

```json
{
  "mcpServers": {
    "playwright-dev": {
      "command": "node",
      "args": ["--loader", "ts-node/esm", "/path/to/core/mcp/server.ts"],
      "env": {
        "BASE_URL": "http://localhost:3000",
        "NODE_ENV": "development"
      }
    },
    "playwright-staging": {
      "command": "node",
      "args": ["--loader", "ts-node/esm", "/path/to/core/mcp/server.ts"],
      "env": {
        "BASE_URL": "https://staging.example.com",
        "NODE_ENV": "staging"
      }
    }
  }
}
```

### Development Mode with Auto-Reload

For development with auto-reload on file changes:

```bash
npm run mcp-server:dev
```

This uses `nodemon` to watch for changes in the MCP server code.

## Troubleshooting

### MCP Server Won't Start

**Problem:** Server fails to start or crashes immediately.

**Solutions:**
1. Check Node.js version:
   ```bash
   node --version  # Should be 18+
   ```

2. Verify dependencies are installed:
   ```bash
   npm install
   ```

3. Check for syntax errors:
   ```bash
   npm run mcp-server 2>&1 | grep -i error
   ```

### Cursor Can't Connect to MCP Server

**Problem:** Cursor IDE doesn't recognize the MCP Server.

**Solutions:**
1. Verify configuration path in `~/.cursor/mcp.json` is absolute
2. Restart Cursor IDE completely
3. Check MCP Server logs:
   ```bash
   npm run mcp-server 2>&1 | tee mcp-server.log
   ```

### Tests Not Running

**Problem:** `run_tests` tool doesn't execute tests.

**Solutions:**
1. Verify Playwright is installed:
   ```bash
   npx playwright --version
   ```

2. Check test directory path in configuration
3. Ensure tests exist in the specified location

### No Test Results Available

**Problem:** Resources return "No test results available".

**Solutions:**
1. Run tests first to generate results:
   ```bash
   npm test
   ```

2. Check that `test-results/results.json` exists
3. Verify report directory path in configuration

## Architecture

### MCP Server Components

```
core/mcp/
├── server.ts              # MCP Server entry point
├── types.ts               # TypeScript type definitions
├── tools/                 # Executable actions
│   ├── run-tests.ts       # Execute tests
│   ├── generate-test.ts   # Generate test code
│   ├── view-report.ts     # View reports
│   └── debug-test.ts      # Debug tests
├── resources/             # Readable data
│   ├── test-results.ts    # Test execution results
│   ├── test-reports.ts    # Human-readable summaries
│   └── screenshots.ts     # Failure screenshots
└── utils/                 # Utilities
    ├── playwright-runner.ts  # Test execution
    └── report-parser.ts      # Result parsing
```

### Data Flow

```
┌─────────────┐
│ Cursor IDE  │
│  (User)     │
└──────┬──────┘
       │ Natural Language
       ▼
┌─────────────┐
│  AI Model   │
│  (Claude)   │
└──────┬──────┘
       │ MCP Protocol
       ▼
┌─────────────┐
│ MCP Server  │
├─────────────┤
│ Tools       │◄──── Execute actions
│ Resources   │◄──── Read data
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Playwright  │
│   Tests     │
└─────────────┘
```

## Best Practices

### 1. Use Descriptive Natural Language

**Good:**
```
"Run all authentication tests in headed mode with retry"
```

**Bad:**
```
"run tests"
```

### 2. Leverage Resources for Context

Ask AI to check results before debugging:
```
"Check the test results, then help me fix any failures"
```

### 3. Iterate on Test Generation

Generate, review, refine:
```
"Generate a test for login"
→ Review generated code
→ "Add validation for error messages"
→ "Add test for password visibility toggle"
```

### 4. Use Debug Mode for Complex Issues

```
"Debug the failing checkout test step by step"
```

## References

- [MCP Protocol Specification](https://modelcontextprotocol.io)
- [Playwright Documentation](https://playwright.dev)
- [MCP vs Direct Commands](MCP_VS_DIRECT_COMMANDS.md) - Detailed comparison
- [Example Project](../examples/with-mcp-server/) - Working example

## Support

For issues or questions:
1. Check [Troubleshooting](#troubleshooting) section
2. Review [example project](../examples/with-mcp-server/)
3. Open an issue on GitHub
4. Consult [MCP Protocol docs](https://modelcontextprotocol.io)

---

**Happy testing with AI! 🤖✨**

