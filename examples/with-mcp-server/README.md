# Example: Playwright Testing with MCP Server

This example demonstrates how to integrate the MCP Server with a Playwright testing project, enabling AI-powered test automation through Cursor IDE.

## What You'll Learn

- How to set up MCP Server for your Playwright project
- How to configure Cursor IDE to use MCP Server
- How to interact with tests using natural language
- How to leverage AI for test generation and debugging

## Project Structure

```
with-mcp-server/
├── README.md                 # This file
├── .env.example              # Environment variables template
├── mcp-config.example.json   # Cursor MCP configuration
├── playwright.config.ts      # Playwright configuration
├── package.json              # Dependencies
└── tests/
    └── example.spec.ts       # Example test
```

## Quick Start (5 Minutes)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Install Playwright Browsers

```bash
npx playwright install
```

### Step 3: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your application URLs:
```
BASE_URL=http://localhost:3000
API_URL=http://localhost:8080
```

### Step 4: Configure Cursor IDE

1. Open or create `~/.cursor/mcp.json`
2. Copy content from `mcp-config.example.json`
3. Update paths to your project location
4. Restart Cursor IDE

### Step 5: Start Using Natural Language!

Open Cursor and try these commands:

```
"Run all tests"
"Run tests in headed mode"
"Show me the test results"
"Generate a test for the login page"
```

## Detailed Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- Cursor IDE (or compatible MCP client)
- A running application to test (optional for demo)

### Installation

1. **Clone or copy this example:**
   ```bash
   cp -r examples/with-mcp-server my-project
   cd my-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install --with-deps
   ```

### Configuration

#### 1. Environment Variables

Create `.env` file:

```bash
# Application URLs
BASE_URL=http://localhost:3000
API_URL=http://localhost:8080

# Test Configuration
HEADLESS=false
SLOW_MO=0

# Node Environment
NODE_ENV=development
```

#### 2. Cursor MCP Configuration

Edit `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "playwright-e2e": {
      "command": "node",
      "args": [
        "--loader",
        "ts-node/esm",
        "/absolute/path/to/your-project/node_modules/playwright-test-framework/core/mcp/server.ts"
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

#### 3. Playwright Configuration

The example includes a basic `playwright.config.ts`:

```typescript
import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [
    ['html', { outputFolder: './test-results/html' }],
    ['json', { outputFile: './test-results/results.json' }],
    ['list']
  ],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
});
```

## Usage Examples

### Example 1: Running Tests

**You ask:**
```
"Run all tests"
```

**AI executes:**
```typescript
// Calls run_tests tool
{
  // No parameters = run all tests
}
```

**Result:**
```
Test execution completed.

✓ 3 tests passed
Duration: 2.5s

All tests passed! ✅
```

---

**You ask:**
```
"Run tests in headed mode so I can see what's happening"
```

**AI executes:**
```typescript
{
  headed: true
}
```

**Result:**
Browser windows open and you see tests executing in real-time.

---

### Example 2: Debugging Failed Tests

**You ask:**
```
"The login test is failing. Can you help me debug it?"
```

**AI does:**
1. Reads latest test results
2. Identifies the failed test
3. Reads error message and screenshot
4. Analyzes the issue
5. Suggests fixes

**Result:**
```
I found the issue in your login test:

Failed Test: "should login successfully"
Error: Timeout waiting for element 'button[type="submit"]'

Looking at the screenshot, the submit button is present but has 
a different selector. Try changing to:
  await page.click('button:has-text("Sign In")')

Would you like me to debug the test in interactive mode?
```

---

### Example 3: Generating Tests

**You ask:**
```
"Generate a test for the dashboard page"
```

**AI executes:**
```typescript
{
  url: "http://localhost:3000/dashboard",
  outputPath: "dashboard/dashboard.spec.ts",
  testName: "Dashboard Tests"
}
```

**Result:**
```
Test generated successfully!

File: tests/dashboard/dashboard.spec.ts

Generated test includes:
- Navigation to dashboard
- Basic element interactions recorded
- Page object suggestions

Next steps:
1. Review the generated code
2. Add assertions for your use cases
3. Run the test to verify: npm test dashboard
```

---

### Example 4: Analyzing Test Results

**You ask:**
```
"Show me a summary of the latest test run"
```

**AI reads resource:**
```
e2e://test-reports/summary
```

**Result:**
```
Test Execution Summary
======================
Executed: 45 tests
✓ Passed: 42 (93.3%)
✗ Failed: 3 (6.7%)
Duration: 1m 23s

Failed Tests:
1. Auth › Login › should handle network errors
   Error: Network timeout
   
2. Dashboard › should load user data
   Error: API returned 500
   
3. Profile › should update avatar
   Error: File upload failed

Would you like me to help debug these failures?
```

---

### Example 5: Complex Workflow

**You ask:**
```
"I need to test the user registration flow. Can you help me create 
a comprehensive test that covers happy path and error cases?"
```

**AI does:**
1. Generates initial test structure
2. Asks clarifying questions about your registration flow
3. Creates test with multiple scenarios:
   - Successful registration
   - Duplicate email
   - Weak password
   - Missing required fields
4. Adds appropriate assertions
5. Runs the test to verify it works
6. Provides suggestions for improvements

---

## Natural Language Commands Reference

### Running Tests

```
"Run all tests"
"Run tests in headed mode"
"Run login tests"
"Run tests matching 'should display error'"
"Run tests with Firefox"
"Run tests with 4 workers"
"Run tests and retry failures twice"
```

### Viewing Results

```
"Show me test results"
"Show me the HTML report"
"What tests failed?"
"Show me the test execution summary"
"List all failure screenshots"
```

### Debugging

```
"Debug the login test"
"Debug all authentication tests"
"Help me debug the failing checkout test"
"Open the test inspector for profile tests"
```

### Generating Tests

```
"Generate a test for the homepage"
"Create a test for the search functionality"
"Generate a test that verifies the navigation menu"
```

### Analysis

```
"Analyze test stability over time"
"Which tests are the slowest?"
"Show me all tests that interact with the API"
"Find all tests that use the login flow"
```

## Best Practices

### 1. Be Specific in Your Requests

**Good:**
```
"Run the authentication tests in headed mode with Chrome"
```

**Less Good:**
```
"run tests"
```

### 2. Iterate with AI

Start simple, then refine:

```
You: "Generate a test for login"
AI: [generates basic test]
You: "Add validation for error messages"
AI: [adds error validations]
You: "Add test for password visibility toggle"
AI: [adds additional test case]
```

### 3. Use AI for Analysis

```
"Look at the test results and tell me what's causing the failures"
"Which tests are flaky?"
"What's the coverage of our authentication flows?"
```

### 4. Let AI Help with Maintenance

```
"Update all tests to use the new data-testid selectors"
"Refactor the login tests to use a Page Object Model"
"Add proper waits to all navigation actions"
```

## Troubleshooting

### MCP Server Not Responding

**Solution 1:** Verify server is running
```bash
npm run mcp-server
# Should see: "playwright-mcp-server v1.0.0 started"
```

**Solution 2:** Check Cursor configuration
- Verify paths in `~/.cursor/mcp.json` are absolute
- Restart Cursor IDE

### Tests Not Running via MCP

**Solution 1:** Run manually first
```bash
npm test
# Verify tests work without MCP
```

**Solution 2:** Check test directory configuration
- Ensure `testDir` in playwright.config.ts matches your structure

### No Test Results Available

**Solution:** Generate results first
```bash
npm test
# This creates test-results/results.json
```

## Next Steps

After getting familiar with this example:

1. **Integrate with your project:**
   - Copy MCP Server setup to your project
   - Configure for your test structure
   - Update environment variables

2. **Explore advanced features:**
   - Custom test data generation
   - Complex test workflows
   - CI/CD integration

3. **Contribute improvements:**
   - Share your use cases
   - Suggest new MCP tools
   - Improve documentation

## Resources

- [MCP Server Guide](../../docs/MCP_SERVER_GUIDE.md) - Complete documentation
- [MCP vs Direct Commands](../../docs/MCP_VS_DIRECT_COMMANDS.md) - Why use MCP
- [Playwright Documentation](https://playwright.dev) - Playwright docs
- [MCP Protocol](https://modelcontextprotocol.io) - Protocol specification

## Support

Questions or issues?
1. Check the [MCP Server Guide](../../docs/MCP_SERVER_GUIDE.md)
2. Review [Troubleshooting](#troubleshooting) section
3. Open an issue on GitHub

---

**Happy testing with AI! 🚀🤖**

