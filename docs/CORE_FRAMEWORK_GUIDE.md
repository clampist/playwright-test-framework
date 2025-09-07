# Core Framework Usage Guide

## Overview

The core framework provides a centralized, reusable foundation for Playwright test automation across multiple teams. It encapsulates common functionality, provides type-safe interfaces, and follows best practices for maintainable test automation.

## Architecture

The core framework follows a layered architecture:

```
core/
├── BasePage.ts           # Base page class with Playwright API encapsulation
├── helpers.ts            # Generic utility functions
├── test-data-factory.ts  # Dynamic test data generation
├── environment.ts        # Environment configuration management
└── index.ts             # Unified exports
```

## Core Components

### 1. BasePage Class

The `BasePage` class encapsulates Playwright's core API and provides unified element operations, waiting strategies, and validation methods.

#### Key Features

- **Element Operations**: Click, fill, select, hover, drag & drop
- **Wait Operations**: Smart waiting for elements, network, and conditions
- **Validation Operations**: Element visibility, text content, attributes
- **Information Retrieval**: Get text, attributes, page info
- **Screenshot & Debug**: Page and element screenshots
- **Keyboard & Mouse**: Key combinations and mouse operations

#### Usage Example

```typescript
import { BasePage } from '@your-org/playwright-test-core';

export class LoginPage extends BasePage {
  private get usernameInput(): Locator {
    return this.page.locator('#username');
  }

  private get passwordInput(): Locator {
    return this.page.locator('#password');
  }

  private get loginButton(): Locator {
    return this.page.locator('#login-btn');
  }

  async login(username: string, password: string): Promise<void> {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
    await this.waitForNetworkIdle();
  }
}
```

### 2. Helper Functions

Generic utility functions for common test operations:

#### Wait Functions
```typescript
import { waitForElement, waitForElementToDisappear, waitForNetworkIdle } from '@your-org/playwright-test-core';

// Wait for element to be visible
await waitForElement(page, '#loading-spinner');

// Wait for element to disappear
await waitForElementToDisappear(page, '#loading-spinner');

// Wait for network requests to complete
await waitForNetworkIdle(page);
```

#### Validation Functions
```typescript
import { expectElementVisible, expectElementText, expectPageURL } from '@your-org/playwright-test-core';

// Verify element is visible
await expectElementVisible(page.locator('#success-message'));

// Verify element text
await expectElementText(page.locator('#title'), 'Welcome');

// Verify page URL
await expectPageURL(page, /dashboard/);
```

#### Utility Functions
```typescript
import { 
  generateRandomString, 
  generateRandomEmail, 
  retryOperation, 
  takeScreenshot 
} from '@your-org/playwright-test-core';

// Generate test data
const randomString = generateRandomString(10);
const randomEmail = generateRandomEmail();

// Retry operation with backoff
await retryOperation(async () => {
  await page.click('#unreliable-button');
}, 3, 1000);

// Take screenshot for debugging
await takeScreenshot(page, 'test-failure');
```

### 3. Test Data Factory

Dynamic test data generation with Faker.js integration:

#### Basic Data Generation
```typescript
import { TestDataFactory } from '@your-org/playwright-test-core';

// Generate basic data
const randomString = TestDataFactory.createString(10);
const randomNumber = TestDataFactory.createNumber(1, 100);
const randomEmail = TestDataFactory.createEmail();
const randomDate = TestDataFactory.createDate();
```

#### User Data Generation
```typescript
// Generate user data
const user = TestDataFactory.createUser({
  username: 'testuser',
  email: 'test@example.com'
});

// Generate admin user
const admin = TestDataFactory.createAdminUser();

// Generate multiple users
const users = TestDataFactory.createUsers(5);
```

#### Form Data Generation
```typescript
// Generate login form data
const loginData = TestDataFactory.createLoginFormData({
  username: 'testuser'
});

// Generate registration form data
const registrationData = TestDataFactory.createRegistrationFormData();

// Generate password change form data
const passwordChangeData = TestDataFactory.createPasswordChangeFormData();
```

#### Boundary Value Testing
```typescript
// Generate boundary test data
const boundaryData = TestDataFactory.createBoundaryTestData();

// Test with boundary values
await page.fill('#email', boundaryData.emails.empty);
await page.fill('#password', boundaryData.passwords.minLength);
```

### 4. Environment Configuration

Centralized environment configuration management:

#### Basic Usage
```typescript
import { getBaseURL, getApiURL, getTimeout, getRetries } from '@your-org/playwright-test-core';

// Get configuration values
const baseURL = getBaseURL();
const apiURL = getApiURL();
const timeout = getTimeout();
const retries = getRetries();
```

#### Advanced Usage
```typescript
import { environmentManager } from '@your-org/playwright-test-core';

// Get full configuration
const config = environmentManager.getConfig();

// Get specific configurations
const auth = environmentManager.getAuthCredentials();
const db = environmentManager.getDatabaseConfig();
const email = environmentManager.getEmailConfig();
```

#### In Playwright Config
```typescript
import { defineConfig } from '@playwright/test';
import { getBaseURL, getRetries, isCI } from '@your-org/playwright-test-core';

export default defineConfig({
  use: {
    baseURL: getBaseURL(),
  },
  retries: getRetries(),
  workers: isCI() ? 1 : undefined,
});
```

## Environment Variables

### Required Variables
- `BASE_URL`: The base URL for your application
- `NODE_ENV`: Environment name (development, staging, production)

### Optional Variables
- `API_URL`: API endpoint URL (defaults to `${BASE_URL}/api`)
- `API_TIMEOUT`: Request timeout in milliseconds (default: 10000)
- `TEST_RETRIES`: Number of test retries (default: 2)
- `HEADLESS`: Run browser in headless mode (default: false)
- `SLOW_MO`: Slow down operations by specified milliseconds (default: 0)
- `CI`: Whether running in CI environment (default: false)

### Authentication Variables
- `TEST_USERNAME`: Test user username
- `TEST_PASSWORD`: Test user password
- `ADMIN_USERNAME`: Admin user username
- `ADMIN_PASSWORD`: Admin user password
- `API_TOKEN`: API authentication token

### Database Variables (if needed)
- `DB_HOST`: Database host
- `DB_PORT`: Database port
- `DB_NAME`: Database name
- `DB_USER`: Database user
- `DB_PASSWORD`: Database password

### Email Variables (if needed)
- `SMTP_HOST`: SMTP server host
- `SMTP_PORT`: SMTP server port
- `SMTP_USER`: SMTP username
- `SMTP_PASSWORD`: SMTP password

## Setup Instructions

### 1. Install Dependencies
```bash
npm install @your-org/playwright-test-core
```

### 2. Configure Environment
```bash
# Copy environment template
cp env.example .env

# Edit .env file with your configuration
BASE_URL=https://your-app.com
NODE_ENV=development
TEST_USERNAME=testuser
TEST_PASSWORD=password123
```

### 3. Import in Your Tests
```typescript
import { BasePage, TestDataFactory, getBaseURL } from '@your-org/playwright-test-core';
```

## Best Practices

### 1. **Extend BasePage**
Always extend `BasePage` for your page objects to inherit common functionality:

```typescript
export class MyPage extends BasePage {
  // Your page-specific methods
}
```

### 2. **Use Helper Functions**
Leverage helper functions for common operations instead of direct Playwright API:

```typescript
// Good
await waitForElement(page, '#loading');
await expectElementVisible(page.locator('#success'));

// Avoid
await page.locator('#loading').waitFor({ state: 'visible' });
await expect(page.locator('#success')).toBeVisible();
```

### 3. **Generate Test Data**
Use `TestDataFactory` for dynamic test data:

```typescript
// Good
const user = TestDataFactory.createUser();

// Avoid
const user = {
  username: 'testuser123',
  email: 'test@example.com'
};
```

### 4. **Centralize Configuration**
Use environment configuration instead of hardcoded values:

```typescript
// Good
const baseURL = getBaseURL();

// Avoid
const baseURL = 'https://hardcoded-url.com';
```

### 5. **Error Handling**
Use retry mechanisms for unreliable operations:

```typescript
await retryOperation(async () => {
  await page.click('#unreliable-button');
}, 3, 1000);
```

## Multi-Team Usage

### Team Project Structure
```
team-project/
├── tests/
│   ├── pages/              # Team-specific page objects
│   ├── services/           # Team business logic
│   ├── dsl/               # Team domain-specific language
│   ├── data/              # Team test data
│   ├── config/            # Team configuration
│   └── specs/             # Team test specifications
├── package.json           # Dependencies including core framework
└── playwright.config.ts   # Team configuration
```

### Package.json Configuration
```json
{
  "dependencies": {
    "@your-org/playwright-test-core": "^1.0.0",
    "@playwright/test": "^1.40.0"
  }
}
```

### Team-Specific Configuration
```typescript
// In your team's config file
import { environmentManager } from '@your-org/playwright-test-core';

export function getTeamSpecificConfig() {
  const globalConfig = environmentManager.getConfig();
  const teamConfig = {
    // Your team-specific settings
    customSetting: 'value',
    // Override global settings if needed
    baseURL: 'https://your-team-specific-url.com'
  };
  
  return { ...globalConfig, ...teamConfig };
}
```

## Benefits

1. **Centralized Configuration**: All environment settings in one place
2. **Environment-Specific**: Easy to switch between development, staging, and production
3. **Security**: Sensitive data in `.env` files (not committed to git)
4. **Flexibility**: Teams can extend global config with their own settings
5. **Consistency**: Same configuration system across all teams
6. **CI/CD Friendly**: Easy to override with environment variables in CI
7. **Type Safety**: TypeScript interfaces for all configuration objects
8. **Maintainability**: Single source of truth for common functionality
9. **Reusability**: Shared components across multiple teams
10. **Best Practices**: Built-in patterns for reliable test automation

## Configuration Architecture

### Configuration Flow Diagram

```
.env file
├── BASE_URL=https://ads.tiktok.com
├── NODE_ENV=development
├── AADVID=your_account_id
└── Other environment variables...

    │
    ▼
┌─────────────────────────────────────┐
│        Core Framework Layer        │
│  ┌─────────────────────────────┐   │
│  │    EnvironmentManager       │   │
│  │  - Reads .env file          │   │
│  │  - Provides global config   │   │
│  │  - Exports utility functions │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │   CoreEnvironmentConfig     │   │
│  │  - Defines base config types│   │
│  │  - Provides default values  │   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────┐
│        Team Business Layer         │
│  ┌─────────────────────────────┐   │
│  │    Team Environment         │   │
│  │  - Hardcoded team URLs      │   │
│  │  - Extends Core config      │   │
│  │  - Provides mixed config    │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │    Team TestConfig          │   │
│  │  - Team-specific test config│   │
│  │  - Browser, execution,      │   │
│  │    reporting config         │   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────┐
│        Test Files Layer             │
│  - Uses getTeamConfig()             │
│  - Uses getCurrentEnvironment()     │
│  - Uses getMixedEnvironmentConfig() │
└─────────────────────────────────────┘
```

### Configuration Priority

```
1. Team hardcoded config (highest priority)
   └── baseURL: 'https://team-specific-url.com'
   
2. Core environment variable config (medium priority)
   └── BASE_URL from .env file
   
3. Core default config (lowest priority)
   └── baseURL: 'http://localhost:3000'
```

### Configuration Extension Mechanism

#### Type Extension
```typescript
// Team extends Core types
interface TeamEnvironmentConfig extends CoreEnvironmentConfig {
  apiURL: string;  // New field
  teamSpecificSetting: string;
}
```

#### Configuration Merging
```typescript
// Merge Core and Team config
function getMixedEnvironmentConfig() {
  return {
    ...globalConfig,  // Core config
    ...teamConfig,    // Team config (overrides)
  };
}
```

### Key Configuration Mapping

| Configuration Item | Source | Purpose |
|-------------------|--------|---------|
| BASE_URL | .env file | Application base URL |
| NODE_ENV | .env file | Environment identifier (dev/staging/prod) |
| HEADLESS | .env file | Browser headless mode |
| SLOW_MO | .env file | Operation delay |
| API_TIMEOUT | .env file | API timeout duration |
| TEST_RETRIES | .env file | Test retry count |
| Team-specific settings | Team hardcoded | Team business logic |

### Summary

- **Core Layer**: Provides generic configuration management, reads from .env
- **Team Layer**: Extends Core config, adds team-specific configuration
- **Configuration Priority**: Team hardcoded > .env variables > Core defaults
- **Usage Pattern**: Access config through utility functions, avoid direct process.env access

## Migration from Direct Playwright Usage

If you're migrating from direct Playwright API usage:

1. **Replace Direct API Calls**:
   ```typescript
   // Before
   await page.locator('#button').click();
   await page.waitForLoadState('networkidle');
   
   // After
   await this.click('#button');
   await this.waitForNetworkIdle();
   ```

2. **Use Helper Functions**:
   ```typescript
   // Before
   await page.locator('#element').waitFor({ state: 'visible' });
   
   // After
   await waitForElement(page, '#element');
   ```

3. **Generate Test Data**:
   ```typescript
   // Before
   const user = { username: 'test', email: 'test@example.com' };
   
   // After
   const user = TestDataFactory.createUser();
   ```

4. **Centralize Configuration**:
   ```typescript
   // Before
   const baseURL = 'https://hardcoded-url.com';
   
   // After
   const baseURL = getBaseURL();
   ```

This core framework provides a solid foundation for scalable, maintainable test automation across multiple teams while ensuring consistency and best practices.
