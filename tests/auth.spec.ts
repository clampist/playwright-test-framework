import { test, expect } from './fixtures/auth.fixture';
import { HomePage } from './pages/HomePage';

test.describe('Authentication Tests', () => {
  test('should login successfully with valid credentials', async ({ page }) => {
    const homePage = new HomePage(page);
    
    // 导航到登录页面
    await page.goto('/login');
    
    // 填写登录表单
    await page.fill('[data-testid="username-input"]', 'testuser');
    await page.fill('[data-testid="password-input"]', 'password123');
    await page.click('[data-testid="login-button"]');
    
    // 验证登录成功
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('[data-testid="user-menu"]')).toBeVisible();
  });

  test('should show error with invalid credentials', async ({ page }) => {
    // 导航到登录页面
    await page.goto('/login');
    
    // 填写错误的登录信息
    await page.fill('[data-testid="username-input"]', 'invalid');
    await page.fill('[data-testid="password-input"]', 'wrongpassword');
    await page.click('[data-testid="login-button"]');
    
    // 验证错误信息显示
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible();
    await expect(page.locator('[data-testid="error-message"]')).toHaveText(/Invalid credentials/);
  });

  test('should access protected page when authenticated', async ({ authenticatedPage }) => {
    // 使用认证夹具，页面已经登录
    await authenticatedPage.goto('/profile');
    
    // 验证可以访问受保护的页面
    await expect(authenticatedPage).toHaveURL('/profile');
    await expect(authenticatedPage.locator('[data-testid="profile-content"]')).toBeVisible();
  });

  test('should redirect to login when accessing protected page without auth', async ({ page }) => {
    // 未登录状态下访问受保护页面
    await page.goto('/profile');
    
    // 验证被重定向到登录页面
    await expect(page).toHaveURL('/login');
  });

  test('should logout successfully', async ({ authenticatedPage }) => {
    // 使用认证夹具
    await authenticatedPage.goto('/dashboard');
    
    // 点击登出按钮
    await authenticatedPage.click('[data-testid="logout-button"]');
    
    // 验证登出成功
    await expect(authenticatedPage).toHaveURL('/');
    await expect(authenticatedPage.locator('[data-testid="login-link"]')).toBeVisible();
  });
});
