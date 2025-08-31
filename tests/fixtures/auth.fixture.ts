import { test as base, Page } from '@playwright/test';
import { TestData } from '../data/test-data';

// 扩展测试类型，添加认证状态
type AuthFixtures = {
  authenticatedPage: Page;
  adminPage: Page;
};

// 创建带有认证夹具的测试
export const test = base.extend<AuthFixtures>({
  // 已认证用户页面
  authenticatedPage: async ({ page }, use) => {
    // 执行登录流程
    await page.goto('/login');
    await page.fill('[data-testid="username-input"]', TestData.users.validUser.username);
    await page.fill('[data-testid="password-input"]', TestData.users.validUser.password);
    await page.click('[data-testid="login-button"]');
    
    // 等待登录完成
    await page.waitForURL('/dashboard');
    
    await use(page);
  },

  // 管理员用户页面
  adminPage: async ({ page }, use) => {
    // 执行管理员登录流程
    await page.goto('/login');
    await page.fill('[data-testid="username-input"]', 'admin');
    await page.fill('[data-testid="password-input"]', 'admin123');
    await page.click('[data-testid="login-button"]');
    
    // 等待登录完成
    await page.waitForURL('/admin');
    
    await use(page);
  },
});

export { expect } from '@playwright/test';
