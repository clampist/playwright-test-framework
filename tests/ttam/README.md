# TTAM Test Automation Framework

> TikTok Ads Management (TTAM) Test Automation using Playwright

## Overview

This is the TTAM team's implementation of the Playwright test automation framework. It provides a comprehensive solution for testing TikTok Ads Management workflows, including campaign creation, ad group configuration, and creative management.

## 🎥 Demo Video

Watch the TTAM test automation framework in action:

<div align="center">
  <video width="100%" height="auto" controls preload="metadata" style="max-width: 800px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    <source src="https://krevy.me/assets/qa/ttam-playwright-example.mp4" type="video/mp4">
    <p>Your browser doesn't support HTML5 video. <a href="https://krevy.me/assets/qa/ttam-playwright-example.mp4">Click here to download the video</a>.</p>
  </video>
</div>

<br>

> 💡 **Tip**: If you don't see the video player above, you can [**watch it directly here**](https://krevy.me/assets/qa/ttam-playwright-example.mp4).

**What you'll see in the demo:**
- 🎯 Complete campaign creation workflow from start to finish
- 📄 Page Object Model in action
- 🔧 Business Service layer demonstration
- 📝 DSL (Domain Specific Language) usage examples
- 🐛 Real-time test execution and debugging

## ✨ Features

- 🎯 **Layered Architecture** - Page Objects, Services, and DSL layers for clean code organization
- 🔧 **Type-Safe Configuration** - Centralized test data and environment configuration
- 🚀 **Business Services** - High-level business process encapsulation
- 📝 **Custom DSL** - Business-oriented test methods for improved readability
- 🔄 **Test Fixtures** - Reusable test setup and teardown
- 🌐 **Multi-Environment** - Support for dev, staging, and production environments
- 🐛 **Debug Mode** - CDP connection and debugging utilities
- 📊 **Comprehensive Reporting** - HTML, JSON, and JUnit reports

## 🚀 Quick Start

### 1. Environment Setup

```bash
# Copy environment configuration template
cp env.ttam.example .env.ttam

# Edit the file and add your TikTok Ads account ID
# AADVID=your_tiktok_ads_account_id_here
```

### 2. Install Dependencies

```bash
# From project root
npm install
npm run install:browsers
```

### 3. Run Tests

```bash
# Run all TTAM tests
npm test -- tests/ttam/

# Run with browser visible
npm run test:headed -- tests/ttam/

# Run in UI mode (recommended for development)
npm run test:ui -- tests/ttam/

# Run specific test file
npm test -- tests/ttam/specs/ttam-video-views.spec.ts
```

## 📁 Project Structure

```
tests/ttam/
├── pages/              # Page Object Models
│   ├── CampaignPage.ts # Campaign creation page
│   ├── AdGroupPage.ts  # Ad group configuration page
│   └── CreativePage.ts # Creative management page
├── services/           # Business Services
│   └── CampaignService.ts # Complete campaign workflow service
├── dsl/                # Domain Specific Language
│   └── TTAMDSL.ts      # High-level business operations
├── data/               # Test Data & Configuration
│   ├── test-ids.ts     # Centralized test IDs
│   ├── api-endpoints.ts # API endpoint definitions
│   ├── paths.ts        # URL paths and builders
│   └── debug-config.ts # Debug configuration
├── config/             # Test Configuration
│   ├── env.ts          # Environment settings
│   └── test-config.ts  # Test execution settings
├── fixtures/           # Test Fixtures
│   ├── ttam.fixture.ts # TTAM-specific fixtures
│   ├── dsl.fixture.ts  # DSL fixtures
│   └── cdp.fixture.ts  # CDP debug fixtures
├── utils/              # Utilities
│   └── ttam-helpers.ts # TTAM helper functions
└── specs/              # Test Specifications
    ├── ttam-video-views.spec.ts    # Video views campaign tests
    └── ttam-dsl-example.spec.ts    # DSL usage examples
```

## 📖 Usage Examples

### 1. Basic Test Using Page Objects

```typescript
import { test, expect } from '@playwright/test';
import { CampaignPage } from '../pages/CampaignPage';

test('create video views campaign', async ({ page }) => {
  const campaignPage = new CampaignPage(page);
  
  await campaignPage.navigateToCampaignCreation(process.env.AADVID || '');
  await campaignPage.selectObjective('video_views');
  await campaignPage.setDailyBudget('5000');
  await campaignPage.clickContinue();
  
  await expect(page).toHaveURL(/adgroup/);
});
```

### 2. Test Using Business Service

```typescript
import { test, expect } from '@playwright/test';
import { CampaignService } from '../services/CampaignService';

test('create campaign with cleanup', async ({ page }) => {
  const campaignService = new CampaignService(page);
  
  await campaignService.createCampaignWithCleanup(
    '5000',
    process.env.AADVID || ''
  );
  
  await expect(page).toHaveURL(/dashboard/);
});
```

### 3. Test Using DSL (Recommended)

```typescript
import { test } from '../fixtures';

test('complete campaign workflow using DSL', async ({ ttam }) => {
  const aadvid = process.env.AADVID || '';
  
  // High-level, readable test code
  await ttam.completeCampaignWorkflow('5000', aadvid);
});
```

### 4. Data-Driven Test

```typescript
import { test } from '../fixtures';
import { TestDataFactory } from '../../../core/test-data-factory';

test('data-driven campaign creation', async ({ ttam }) => {
  const budgets = ['1000', '3000', '5000'];
  
  for (const budget of budgets) {
    await ttam.createVideoViewsCampaign({
      budget,
      objective: 'video_views'
    });
  }
});
```

## 🔧 Configuration

### Environment Variables

Create a `.env.ttam` file in the project root:

```bash
# Required: TikTok Ads Account ID
AADVID=your_tiktok_ads_account_id_here

# Base URLs
TTAM_BASE_URL=https://ads.tiktok.com
TTAM_STAGING_URL=https://ads-staging.tiktok.com

# Test Settings
TTAM_TIMEOUT=15000
TTAM_RETRIES=3
TTAM_HEADLESS=false
TTAM_SLOW_MO=1000

# Debug Settings
TTAM_DEBUG=true
TTAM_VERBOSE_LOGGING=true
TTAM_SCREENSHOT=true
TTAM_VIDEO=true
```

### Centralized Test Data

All test IDs, API endpoints, and URLs are centralized in the `data/` directory:

```typescript
import { testIds, apiEndpoints, urlBuilders } from '../data';

// Use test IDs
await page.getByTestId(testIds.Campaign.continue_button).click();

// Use API endpoints
await page.waitForResponse(resp => 
  resp.url().includes(apiEndpoints.campaign_save)
);

// Use URL builders
const url = urlBuilders.campaignCreation(aadvid);
await page.goto(url);
```

## 🐛 Debugging

### Browser Debug Mode

```bash
# Run with browser visible and slow motion
npm run test:headed -- tests/ttam/

# Run in Playwright UI mode
npm run test:ui -- tests/ttam/

# Run with Playwright Inspector
npm run test:debug -- tests/ttam/
```

### CDP Connection (Advanced)

Connect to an existing Chrome browser instance for debugging:

```typescript
import { test } from '../fixtures';

test('debug with CDP', async ({ cdpPage }) => {
  // cdpPage is already connected to Chrome on port 9222
  await cdpPage.goto('https://ads.tiktok.com');
  // ... your test code
});
```

To start Chrome with debugging enabled:
```bash
# macOS
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222

# Windows
chrome.exe --remote-debugging-port=9222

# Linux
google-chrome --remote-debugging-port=9222
```

## 📊 Test Reports

### View HTML Report

```bash
npm run test:report
```

### Generate Different Report Formats

Reports are automatically generated in the following formats:
- **HTML** - `playwright-report/index.html` (interactive, with screenshots)
- **JSON** - `test-results/results.json` (for CI/CD integration)
- **JUnit** - `test-results/junit.xml` (for Jenkins, etc.)

## 🎯 Architecture Layers

### 1. Page Layer (`pages/`)
Encapsulates UI elements and basic page operations using Page Object Model pattern.

### 2. Service Layer (`services/`)
Encapsulates complete business workflows that span multiple pages.

### 3. DSL Layer (`dsl/`)
Provides high-level, business-oriented test methods for maximum readability.

### 4. Data Layer (`data/`)
Centralizes all test data, IDs, URLs, and API endpoints.

### 5. Fixture Layer (`fixtures/`)
Provides reusable test setup and teardown logic.

## 📚 Documentation

For more detailed information, see:
- **[TTAM Team Guide](../../docs/TTAM_TEAM_GUIDE.md)** - Comprehensive team guide
- **[Core Framework Guide](../../docs/CORE_FRAMEWORK_GUIDE.md)** - Core framework documentation
- **[MCP Server Guide](../../docs/MCP_SERVER_GUIDE.md)** - AI-powered test automation

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm test -- tests/ttam/` | Run all TTAM tests |
| `npm run test:headed -- tests/ttam/` | Run with browser visible |
| `npm run test:ui -- tests/ttam/` | Run in Playwright UI mode |
| `npm run test:debug -- tests/ttam/` | Run in debug mode |
| `npm run test:report` | View test reports |

## 🔍 Best Practices

### 1. Use Centralized Configuration
```typescript
// ✅ Good
import { testIds } from '../data';
await page.getByTestId(testIds.Campaign.continue_button).click();

// ❌ Avoid
await page.getByTestId('common_next_button').click();
```

### 2. Leverage Business Services
```typescript
// ✅ Good - Complete workflow in one call
const service = new CampaignService(page);
await service.createCampaignWithCleanup('5000', aadvid);

// ❌ Avoid - Multiple low-level calls
await campaignPage.selectObjective('video_views');
await campaignPage.setDailyBudget('5000');
// ... many more lines
```

### 3. Use DSL for Readability
```typescript
// ✅ Good - Business-oriented, readable
await ttam.completeCampaignWorkflow('5000', aadvid);

// ❌ Avoid - Too technical, hard to read
const service = new CampaignService(page);
await service.createVideoViewsCampaign('5000');
await service.exitCampaignCreation();
```

### 4. Environment Configuration
```typescript
// ✅ Good - Use environment variables
const aadvid = process.env.AADVID || '';

// ❌ Avoid - Hardcoded values
const aadvid = '1234567890';
```

## 🤝 Contributing

1. Follow TTAM team coding conventions
2. Update centralized test data when UI changes
3. Write tests at the appropriate layer (Page/Service/DSL)
4. Add JSDoc comments for complex methods
5. Run linting before committing: `npm run lint`
6. Update documentation for new features

## 📝 Troubleshooting

### Common Issues

**Authentication Failures**
- Verify `AADVID` in `.env.ttam`
- Check TikTok Ads account permissions
- Ensure you're logged in to TikTok Ads

**Test Timeouts**
- Increase `TTAM_TIMEOUT` in `.env.ttam`
- Check network connectivity
- Verify TikTok Ads service availability

**Element Not Found**
- Update test IDs in `data/test-ids.ts`
- Check for TikTok Ads UI changes
- Use Playwright Inspector to debug: `npm run test:debug`

**Configuration Issues**
- Ensure `.env.ttam` file exists in project root
- Verify all required environment variables are set
- Restart test runner after configuration changes

## 📞 Support

For questions or issues:
- Check the [TTAM Team Guide](../../docs/TTAM_TEAM_GUIDE.md)
- Review existing test examples in `specs/`
- Contact TTAM QA team

## 📄 License

MIT License - See project root LICENSE file

