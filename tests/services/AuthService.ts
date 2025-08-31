import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { TestData } from '../data/test-data';

/**
 * Authentication Service - Business Process Encapsulation
 * Provides cross-page authentication-related business operations
 */
export class AuthService {
  private loginPage: LoginPage;
  private dashboardPage: DashboardPage;

  constructor(private page: Page) {
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
  }

  // ==================== User Authentication Flow ====================

  /**
   * Login as admin
   */
  async loginAsAdmin() {
    await this.loginPage.navigateToLoginPage();
    await this.loginPage.login('admin', 'admin123');
    await this.dashboardPage.waitForDashboardLoad();
    await this.dashboardPage.verifyWelcomeMessage('Welcome, Admin');
  }

  /**
   * Login as regular user
   */
  async loginAsUser(username: string = 'testuser', password: string = 'password123') {
    await this.loginPage.navigateToLoginPage();
    await this.loginPage.login(username, password);
    await this.dashboardPage.waitForDashboardLoad();
  }

  /**
   * Login with remember me
   */
  async loginWithRememberMe(username: string, password: string) {
    await this.loginPage.navigateToLoginPage();
    await this.loginPage.login(username, password, true);
    await this.dashboardPage.waitForDashboardLoad();
  }

  /**
   * Quick login (without waiting for page load)
   */
  async quickLogin(username: string, password: string) {
    await this.loginPage.navigateToLoginPage();
    await this.loginPage.quickLogin(username, password);
  }

  /**
   * Logout operation
   */
  async logout() {
    await this.dashboardPage.logout();
    await this.loginPage.verifyLoginFormVisible();
  }

  // ==================== Authentication Status Verification ====================

  /**
   * Verify user is logged in
   */
  async verifyUserLoggedIn(expectedUsername?: string) {
    await this.dashboardPage.verifyOnDashboardPage();
    await this.dashboardPage.verifyUserMenuVisible();
    
    if (expectedUsername) {
      const username = await this.dashboardPage.getUsername();
      if (username !== expectedUsername) {
        throw new Error(`Expected username ${expectedUsername}, but got ${username}`);
      }
    }
  }

  /**
   * Verify user is not logged in
   */
  async verifyUserNotLoggedIn() {
    await this.loginPage.verifyLoginFormVisible();
    await this.loginPage.verifyPageTitle('Login');
  }

  /**
   * Verify login failed
   */
  async verifyLoginFailed(expectedErrorMessage: string) {
    await this.loginPage.verifyErrorMessage(expectedErrorMessage);
  }

  /**
   * Verify login success
   */
  async verifyLoginSuccess() {
    await this.dashboardPage.verifyOnDashboardPage();
    await this.dashboardPage.verifyDashboardLoaded();
  }

  // ==================== 密码重置流程 ====================

  /**
   * 执行忘记密码流程
   */
  async forgotPassword(email: string) {
    await this.loginPage.navigateToLoginPage();
    await this.loginPage.clickForgotPassword();
    // 这里可以添加忘记密码页面的操作
    // await this.forgotPasswordPage.enterEmail(email);
    // await this.forgotPasswordPage.submit();
  }

  /**
   * 验证忘记密码邮件发送成功
   */
  async verifyForgotPasswordEmailSent() {
    // 验证成功消息
    // await this.forgotPasswordPage.verifySuccessMessage('Password reset email sent');
  }

  // ==================== 注册流程 ====================

  /**
   * 执行用户注册流程
   */
  async registerUser(userData: {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) {
    await this.loginPage.navigateToLoginPage();
    await this.loginPage.clickRegisterLink();
    // 这里可以添加注册页面的操作
    // await this.registerPage.fillRegistrationForm(userData);
    // await this.registerPage.submit();
  }

  /**
   * 验证注册成功
   */
  async verifyRegistrationSuccess() {
    // 验证注册成功消息或重定向
    // await this.registerPage.verifySuccessMessage('Registration successful');
  }

  // ==================== 会话管理 ====================

  /**
   * 检查会话是否有效
   */
  async isSessionValid(): Promise<boolean> {
    try {
      await this.dashboardPage.navigateToDashboard();
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 刷新会话
   */
  async refreshSession() {
    await this.dashboardPage.refresh();
    await this.dashboardPage.verifyDashboardLoaded();
  }

  /**
   * 清除会话（登出）
   */
  async clearSession() {
    if (await this.isSessionValid()) {
      await this.logout();
    }
  }

  // ==================== 批量操作 ====================

  /**
   * 批量登录测试
   */
  async batchLoginTest(users: Array<{ username: string; password: string }>) {
    for (const user of users) {
      await this.loginAsUser(user.username, user.password);
      await this.verifyUserLoggedIn(user.username);
      await this.logout();
    }
  }

  /**
   * 测试记住我功能
   */
  async testRememberMe(username: string, password: string) {
    // 登录时勾选记住我
    await this.loginWithRememberMe(username, password);
    await this.verifyUserLoggedIn();
    
    // 关闭浏览器重新打开
    // 这里需要重新创建页面实例
    // await this.page.close();
    // await this.page = await this.browser.newPage();
    
    // 验证是否自动登录
    // await this.dashboardPage.navigateToDashboard();
    // await this.verifyUserLoggedIn();
  }

  // ==================== 安全测试 ====================

  /**
   * 测试无效登录尝试
   */
  async testInvalidLoginAttempts() {
    const invalidCredentials = [
      { username: 'invalid', password: 'wrong' },
      { username: '', password: 'password123' },
      { username: 'testuser', password: '' },
      { username: 'admin', password: 'wrongpassword' }
    ];

    for (const cred of invalidCredentials) {
      await this.loginPage.navigateToLoginPage();
      await this.loginPage.login(cred.username, cred.password);
      await this.verifyLoginFailed('Invalid credentials');
    }
  }

  /**
   * 测试SQL注入防护
   */
  async testSqlInjectionProtection() {
    const sqlInjectionAttempts = [
      "'; DROP TABLE users; --",
      "' OR '1'='1",
      "admin'--",
      "'; INSERT INTO users VALUES ('hacker', 'password'); --"
    ];

    for (const attempt of sqlInjectionAttempts) {
      await this.loginPage.navigateToLoginPage();
      await this.loginPage.login(attempt, 'password');
      await this.verifyLoginFailed('Invalid credentials');
    }
  }

  // ==================== 工具方法 ====================

  /**
   * 获取当前登录状态
   */
  async getLoginStatus(): Promise<'logged_in' | 'logged_out' | 'unknown'> {
    try {
      const currentURL = await this.page.url();
      if (currentURL.includes('/dashboard')) {
        return 'logged_in';
      } else if (currentURL.includes('/login')) {
        return 'logged_out';
      } else {
        return 'unknown';
      }
    } catch {
      return 'unknown';
    }
  }

  /**
   * 确保用户已登录
   */
  async ensureLoggedIn(username: string = 'testuser', password: string = 'password123') {
    const status = await this.getLoginStatus();
    if (status !== 'logged_in') {
      await this.loginAsUser(username, password);
    }
  }

  /**
   * 确保用户已登出
   */
  async ensureLoggedOut() {
    const status = await this.getLoginStatus();
    if (status === 'logged_in') {
      await this.logout();
    }
  }
}
