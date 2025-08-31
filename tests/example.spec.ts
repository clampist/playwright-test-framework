import { test, expect } from '@playwright/test';

test.describe('Example Test Suite', () => {
  test.beforeEach(async ({ page }) => {
    // 在每个测试前导航到首页
    await page.goto('/');
  });

  test('should have correct page title', async ({ page }) => {
    // 验证页面标题
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('should display main content', async ({ page }) => {
    // 验证主要内容区域存在
    await expect(page.locator('main')).toBeVisible();
  });

  test('should have working navigation', async ({ page }) => {
    // 测试导航功能
    const navLink = page.locator('nav a').first();
    await expect(navLink).toBeVisible();
    
    // 点击导航链接
    await navLink.click();
    
    // 验证页面发生了变化
    await expect(page).not.toHaveURL('/');
  });
});
