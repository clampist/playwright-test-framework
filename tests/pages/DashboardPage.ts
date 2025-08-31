import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../core/BasePage';

/**
 * Dashboard Page Object Model
 */
export class DashboardPage extends BasePage {
  // ==================== 页面元素定位器 ====================
  
  get userMenu(): Locator {
    return this.page.locator('[data-testid="user-menu"]');
  }

  get logoutButton(): Locator {
    return this.page.locator('[data-testid="logout-button"]');
  }

  get profileLink(): Locator {
    return this.page.locator('[data-testid="profile-link"]');
  }

  get settingsLink(): Locator {
    return this.page.locator('[data-testid="settings-link"]');
  }

  get welcomeMessage(): Locator {
    return this.page.locator('[data-testid="welcome-message"]');
  }

  get dashboardContent(): Locator {
    return this.page.locator('[data-testid="dashboard-content"]');
  }

  get navigationMenu(): Locator {
    return this.page.locator('[data-testid="navigation-menu"]');
  }

  get searchInput(): Locator {
    return this.page.locator('[data-testid="search-input"]');
  }

  get searchButton(): Locator {
    return this.page.locator('[data-testid="search-button"]');
  }

  get notificationsIcon(): Locator {
    return this.page.locator('[data-testid="notifications-icon"]');
  }

  get notificationsPanel(): Locator {
    return this.page.locator('[data-testid="notifications-panel"]');
  }

  constructor(page: Page) {
    super(page);
  }

  // ==================== 页面操作 ====================

  /**
   * 导航到仪表板
   */
  async navigateToDashboard() {
    await this.navigateTo('/dashboard');
    await this.waitForDashboardLoad();
  }

  /**
   * 等待仪表板加载
   */
  async waitForDashboardLoad() {
    await this.waitForElement(this.dashboardContent);
    await this.waitForElement(this.userMenu);
  }

  /**
   * 点击用户菜单
   */
  async clickUserMenu() {
    await this.click(this.userMenu);
  }

  /**
   * 点击登出按钮
   */
  async clickLogout() {
    await this.click(this.logoutButton);
  }

  /**
   * 点击个人资料链接
   */
  async clickProfile() {
    await this.click(this.profileLink);
  }

  /**
   * 点击设置链接
   */
  async clickSettings() {
    await this.click(this.settingsLink);
  }

  /**
   * 执行搜索
   */
  async search(query: string) {
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
  }

  /**
   * 点击通知图标
   */
  async clickNotifications() {
    await this.click(this.notificationsIcon);
  }

  /**
   * 导航到指定菜单项
   */
  async navigateToMenuItem(menuText: string) {
    const menuItem = this.page.locator(`[data-testid="navigation-menu"] a:has-text("${menuText}")`);
    await this.click(menuItem);
  }

  // ==================== 业务操作 ====================

  /**
   * 执行登出操作
   */
  async logout() {
    await this.clickUserMenu();
    await this.clickLogout();
    // 等待重定向到登录页面
    await this.expectURL(/\/login/);
  }

  /**
   * 导航到个人资料页面
   */
  async goToProfile() {
    await this.clickUserMenu();
    await this.clickProfile();
    await this.expectURL(/\/profile/);
  }

  /**
   * 导航到设置页面
   */
  async goToSettings() {
    await this.clickUserMenu();
    await this.clickSettings();
    await this.expectURL(/\/settings/);
  }

  /**
   * 查看通知
   */
  async viewNotifications() {
    await this.clickNotifications();
    await this.waitForElement(this.notificationsPanel);
  }

  // ==================== 验证操作 ====================

  /**
   * 验证仪表板已加载
   */
  async verifyDashboardLoaded() {
    await this.expectVisible(this.dashboardContent);
    await this.expectVisible(this.userMenu);
    await this.expectVisible(this.navigationMenu);
  }

  /**
   * 验证欢迎消息
   */
  async verifyWelcomeMessage(expectedMessage: string) {
    await this.expectContainsText(this.welcomeMessage, expectedMessage);
  }

  /**
   * 验证用户菜单可见
   */
  async verifyUserMenuVisible() {
    await this.expectVisible(this.userMenu);
  }

  /**
   * 验证搜索功能可用
   */
  async verifySearchAvailable() {
    await this.expectVisible(this.searchInput);
    await this.expectVisible(this.searchButton);
  }

  /**
   * 验证通知图标可见
   */
  async verifyNotificationsIconVisible() {
    await this.expectVisible(this.notificationsIcon);
  }

  /**
   * 验证在仪表板页面
   */
  async verifyOnDashboardPage() {
    await this.expectURL(/\/dashboard/);
    await this.verifyDashboardLoaded();
  }

  // ==================== 获取信息 ====================

  /**
   * 获取欢迎消息
   */
  async getWelcomeMessage(): Promise<string> {
    return await this.getText(this.welcomeMessage);
  }

  /**
   * 获取用户名
   */
  async getUsername(): Promise<string> {
    await this.clickUserMenu();
    const usernameElement = this.page.locator('[data-testid="username"]');
    const username = await this.getText(usernameElement);
    await this.clickUserMenu(); // 关闭菜单
    return username;
  }

  /**
   * 获取通知数量
   */
  async getNotificationCount(): Promise<number> {
    const badge = this.page.locator('[data-testid="notification-badge"]');
    if (await this.elementExists(badge)) {
      const countText = await this.getText(badge);
      return parseInt(countText) || 0;
    }
    return 0;
  }

  /**
   * 检查是否有未读通知
   */
  async hasUnreadNotifications(): Promise<boolean> {
    const count = await this.getNotificationCount();
    return count > 0;
  }

  // ==================== 调试和截图 ====================

  /**
   * 仪表板截图
   */
  async takeDashboardScreenshot(name: string = 'dashboard') {
    await this.takeScreenshot(name);
  }

  /**
   * 用户菜单截图
   */
  async takeUserMenuScreenshot(name: string = 'user-menu') {
    await this.clickUserMenu();
    await this.takeElementScreenshot(this.userMenu, name);
    await this.clickUserMenu(); // 关闭菜单
  }
}
