# Frontend Playwright Test Project

This is a complete project structure for frontend UI testing using Playwright, including best practices and common configurations.

## Project Structure

```
├── core/                   # Generic Logic Layer - No business logic
│   ├── BasePage.ts         # Base page class, encapsulates Playwright core API
│   ├── helpers.ts          # Generic utility functions
│   └── test-data-factory.ts # Generic test data factory
├── tests/                  # Business Logic Layer - Contains business-related code
│   ├── pages/              # Page Layer - Page Object Model (POM)
│   │   ├── LoginPage.ts    # Login page object model
│   │   ├── DashboardPage.ts # Dashboard page object model
│   │   └── HomePage.ts     # Home page object model
│   ├── services/           # Business Layer - Business process encapsulation
│   │   ├── AuthService.ts  # Authentication service
│   │   └── UserService.ts  # User service
│   ├── dsl/                # DSL Layer - Custom test DSL
│   │   └── UserDSL.ts      # User domain-specific language
│   ├── data/               # Test Data Layer
│   │   └── test-data.ts    # Business-related test data
│   ├── config/             # Configuration Management Layer
│   │   ├── environment.ts  # Environment configuration
│   │   ├── test-config.ts  # Test configuration
│   │   └── index.ts        # Configuration unified export
│   ├── fixtures/           # Test fixtures
│   │   └── auth.fixture.ts # Authentication-related fixtures
│   ├── api/                # API testing
│   │   └── api.spec.ts     # API test examples
│   ├── examples/           # Test examples
│   │   ├── dsl-example.spec.ts      # DSL test examples
│   │   └── data-driven-example.spec.ts # Data-driven test examples
│   ├── example.spec.ts     # Basic test examples
│   └── auth.spec.ts        # Authentication test examples
├── playwright.config.ts    # Playwright configuration
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript configuration
├── .eslintrc.js          # ESLint configuration
├── .prettierrc           # Prettier configuration
├── .gitignore            # Git ignore file
├── env.example           # Environment variables example
└── README.md             # Project documentation
```

## Features

- ✅ **Layered Architecture** - Base layer, page layer, business layer, DSL layer
- ✅ **TypeScript Support** - Complete type safety
- ✅ **Page Object Model** - Page Object Model pattern
- ✅ **Business Process Encapsulation** - Cross-page business operation encapsulation
- ✅ **Custom DSL** - Business-oriented test methods
- ✅ **Data-Driven Testing** - Test data factory and parameterized testing
- ✅ **Test Fixtures** - Reusable test setup
- ✅ **Multi-Browser Support** - Chrome, Firefox, Safari
- ✅ **Mobile Testing** - Mobile device viewport testing
- ✅ **API Testing** - HTTP request testing
- ✅ **Environment Configuration** - Multi-environment support
- ✅ **Code Quality** - ESLint + Prettier
- ✅ **Test Reporting** - HTML, JSON, JUnit reports

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Browsers

```bash
npm run install:browsers
```

### 3. Configure Environment Variables

```bash
cp env.example .env
# Edit .env file to set your application URL
```

### 4. Run Tests

```bash
# Run all tests
npm test

# Run tests with browser visible
npm run test:headed

# Run tests in UI mode
npm run test:ui

# Debug mode
npm run test:debug

# Generate test reports
npm run test:report
```

## 测试命令

| 命令 | 描述 |
|------|------|
| `npm test` | 运行所有测试 |
| `npm run test:headed` | 运行测试并显示浏览器 |
| `npm run test:ui` | 运行 Playwright UI 模式 |
| `npm run test:debug` | 调试模式运行测试 |
| `npm run test:report` | 显示测试报告 |
| `npm run test:codegen` | 生成测试代码 |
| `npm run install:browsers` | 安装浏览器 |

## 编写测试

### Architecture Overview

Our test framework adopts a clear layered architecture designed for multi-team collaboration:

#### Core Layer (core/)
- **BasePage.ts** - Encapsulates Playwright core API, provides unified element operations, waiting, and validation methods
- **helpers.ts** - Generic utility functions with no business logic
- **test-data-factory.ts** - Generic test data factory for dynamic data generation

#### Business Logic Layer (tests/)
- **Page Layer (pages/)** - Page Object Model pattern, encapsulates page elements and operations
- **Service Layer (services/)** - Business process encapsulation, provides cross-page business operations
- **DSL Layer (dsl/)** - Custom domain-specific language, business-oriented test methods
- **Data Layer (data/)** - Business-related test data
- **Config Layer (config/)** - Test environment and test configuration management

## Multi-Team Collaboration

This framework is designed to support multiple teams using the same core functionality:

### Core Framework Distribution
- Core layer is published as an npm package: `@your-org/playwright-test-core`
- Teams install the core framework as a dependency
- Core updates are automatically available to all teams

### Team Project Structure
Each team maintains their own test project with:
- Team-specific page objects
- Team-specific business services
- Team-specific test data
- Team-specific configuration
- Team-specific test specifications

### Benefits
- **Shared Core**: All teams benefit from core framework improvements
- **Independent Development**: Teams can work independently on their business logic
- **Consistent Standards**: All teams follow the same patterns and conventions
- **Easy Updates**: Core framework updates are automatically available
- **Reduced Duplication**: Common functionality is shared across teams

### 基础测试示例

```typescript
import { test, expect } from '@playwright/test';

test('should display correct title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/My App/);
});
```

### 使用页面对象模型

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login('testuser', 'password123');
  await loginPage.verifyLoginSuccess();
});
```

### 使用业务流程封装

```typescript
import { test, expect } from '@playwright/test';
import { AuthService } from './services/AuthService';

test('should login as admin', async ({ page }) => {
  const authService = new AuthService(page);
  await authService.loginAsAdmin();
  await authService.verifyUserLoggedIn('admin');
});
```

### 使用自定义DSL

```typescript
import { test, expect } from '@playwright/test';
import { UserDSL } from './dsl/UserDSL';

test('用户登录并更新资料', async ({ page }) => {
  const user = new UserDSL(page);
  await user.loginAs('testuser');
  await user.updateProfile({
    firstName: '张',
    lastName: '三',
    email: 'zhangsan@example.com'
  });
  await user.verifyProfile({
    firstName: '张',
    lastName: '三',
    email: 'zhangsan@example.com'
  });
});
```

### 使用数据驱动测试

```typescript
import { test, expect } from '@playwright/test';
import { UserDSL } from './dsl/UserDSL';
import { TestDataFactory } from '../../core/test-data-factory';

test('数据驱动用户注册测试', async ({ page }) => {
  const user = new UserDSL(page);
  const registrationData = TestDataFactory.createRegistrationFormData({
    username: 'newuser',
    email: 'newuser@example.com'
  });
  
  await user.registerAndLogin(registrationData);
  await user.verifyProfile({
    firstName: registrationData.firstName,
    lastName: registrationData.lastName,
    email: registrationData.email
  });
});
```

### 使用测试夹具

```typescript
import { test, expect } from './fixtures/auth.fixture';

test('should access protected page', async ({ authenticatedPage }) => {
  await authenticatedPage.goto('/profile');
  await expect(authenticatedPage).toHaveURL('/profile');
});
```

## 配置说明

### Playwright 配置

- **多浏览器支持**: Chrome, Firefox, Safari
- **移动端测试**: Pixel 5, iPhone 12
- **并行执行**: 支持并行测试
- **重试机制**: CI 环境下自动重试
- **报告生成**: HTML, JSON, JUnit 格式

### 环境配置

支持多环境配置：
- `development` - 开发环境
- `staging` - 预发布环境  
- `production` - 生产环境

## Best Practices

### Layered Architecture Best Practices

#### Core Layer (core/)
1. **BasePage.ts** - Encapsulate Playwright core API, provide unified element operations, waiting, and validation methods
2. **helpers.ts** - Provide generic utility functions with no business logic
3. **test-data-factory.ts** - Provide generic data generation capabilities for various data types

#### Business Logic Layer (tests/)
1. **Page Layer (pages/)** - Use Page Object Model to encapsulate page elements and operations in classes
2. **Service Layer (services/)** - Encapsulate cross-page business processes, provide high-level business operations
3. **DSL Layer (dsl/)** - Create business-oriented test methods to make test code more readable
4. **Data Layer (data/)** - Include business-related test data
5. **Config Layer (config/)** - Manage test environment configuration and test configuration parameters

### Multi-Team Best Practices

#### Core Framework Management
1. **Version Control**: Use semantic versioning for core framework releases
2. **Backward Compatibility**: Maintain backward compatibility when possible
3. **Migration Guides**: Provide clear migration guides for breaking changes
4. **Testing**: Thoroughly test core framework changes before release

#### Team Project Organization
1. **Naming Conventions**: Use team prefixes for page objects, services, and DSL
2. **Module Organization**: Group related functionality in subdirectories
3. **Configuration**: Each team maintains their own environment configuration
4. **Documentation**: Each team maintains their own README and documentation

### 测试编写最佳实践

1. **统一 Locator 封装** - 使用语义化的 getter 方法，避免硬编码选择器
2. **测试夹具** - 使用夹具来设置测试环境，减少重复代码
3. **数据驱动** - 使用测试数据工厂，将测试数据与测试逻辑分离
4. **等待策略** - 使用智能等待机制，避免硬编码等待时间
5. **错误处理** - 添加适当的错误处理和重试机制
6. **测试隔离** - 确保测试之间相互独立
7. **业务语言** - 使用贴近业务语言的测试方法名和注释

## 常见问题

### Q: 如何添加新的浏览器？
A: 在 `playwright.config.ts` 的 `projects` 数组中添加新的浏览器配置。

### Q: 如何设置不同的测试环境？
A: 使用环境变量 `NODE_ENV` 和 `BASE_URL` 来配置不同环境。

### Q: 如何生成测试代码？
A: 运行 `npm run test:codegen` 启动 Playwright 代码生成器。

## 贡献

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 许可证

MIT License
