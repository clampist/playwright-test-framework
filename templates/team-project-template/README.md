# Team Project Test Automation

This is a test automation project for Team Project using the core Playwright test framework.

## Project Structure

```
tests/
├── pages/              # Page Object Models
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # Dashboard pages
│   └── user/           # User management pages
├── services/           # Business Services
│   ├── auth/           # Authentication services
│   └── user/           # User management services
├── dsl/                # Domain Specific Language
├── data/               # Test Data
├── config/             # Configuration
├── fixtures/           # Test Fixtures
├── specs/              # Test Specifications
│   ├── smoke/          # Smoke tests
│   ├── regression/     # Regression tests
│   ├── e2e/            # End-to-end tests
│   └── api/            # API tests
└── utils/              # Team-specific utilities
```

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install browsers:
   ```bash
   npm run install:browsers
   ```

3. Run tests:
   ```bash
   npm test
   ```

## Available Scripts

- `npm test` - Run all tests
- `npm run test:headed` - Run tests with browser visible
- `npm run test:ui` - Run tests in UI mode
- `npm run test:smoke` - Run smoke tests only
- `npm run test:regression` - Run regression tests only
- `npm run test:e2e` - Run end-to-end tests only
- `npm run test:api` - Run API tests only

## Configuration

Team-specific configuration is located in `tests/config/`:
- `environment.ts` - Environment-specific settings
- `test-config.ts` - Test execution settings

## Core Framework

This project uses the core Playwright test framework:
```typescript
import { BasePage, TestDataFactory } from '@your-org/playwright-test-core';
```

## Team Conventions

- Use team prefix for page objects: `TeamLoginPage`
- Use team prefix for services: `TeamUserService`
- Use team prefix for DSL: `TeamUserDSL`
- Group related functionality in subdirectories
- Use index.ts files for clean imports

## Contributing

1. Follow the team's coding conventions
2. Write tests for new features
3. Update documentation as needed
4. Run linting before committing: `npm run lint`
