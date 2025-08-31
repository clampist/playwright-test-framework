import { Page, Locator, expect, ElementHandle } from '@playwright/test';

/**
 * Base Page Class - Encapsulates Playwright Core API
 * Provides unified element operations, waiting, validation methods, etc.
 * This is generic logic that contains no business-related code
 */
export class BasePage {
  protected page: Page;
  protected baseURL: string;

  constructor(page: Page, baseURL: string = 'http://localhost:3000') {
    this.page = page;
    this.baseURL = baseURL;
  }

  // ==================== Navigation Operations ====================
  
  /**
   * Navigate to specified path
   */
  async navigateTo(path: string = '/') {
    await this.page.goto(`${this.baseURL}${path}`);
    await this.waitForPageLoad();
  }

  /**
   * 等待页面加载完成
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * 刷新页面
   */
  async refresh() {
    await this.page.reload();
    await this.waitForPageLoad();
  }

  /**
   * 返回上一页
   */
  async goBack() {
    await this.page.goBack();
    await this.waitForPageLoad();
  }

  // ==================== 元素操作 ====================

  /**
   * 点击元素
   */
  async click(selector: string | Locator, options?: { timeout?: number }) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator, options?.timeout);
    await locator.click();
  }

  /**
   * 双击元素
   */
  async doubleClick(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.dblclick();
  }

  /**
   * 右键点击元素
   */
  async rightClick(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.click({ button: 'right' });
  }

  /**
   * 填写输入框
   */
  async fill(selector: string | Locator, value: string) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.fill(value);
  }

  /**
   * 模拟用户输入（带延迟）
   */
  async type(selector: string | Locator, text: string, delay: number = 100) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.click();
    await locator.clear();
    await locator.type(text, { delay });
  }

  /**
   * 选择下拉选项
   */
  async selectOption(selector: string | Locator, value: string | string[]) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.selectOption(value);
  }

  /**
   * 勾选复选框
   */
  async check(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.check();
  }

  /**
   * 取消勾选复选框
   */
  async uncheck(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.uncheck();
  }

  /**
   * 悬停元素
   */
  async hover(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.hover();
  }

  // ==================== 等待操作 ====================

  /**
   * 等待元素可见
   */
  async waitForElement(selector: string | Locator, timeout: number = 5000): Promise<Locator> {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await locator.waitFor({ state: 'visible', timeout });
    return locator;
  }

  /**
   * 等待元素消失
   */
  async waitForElementToDisappear(selector: string | Locator, timeout: number = 5000) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * 等待网络请求完成
   */
  async waitForNetworkIdle(timeout: number = 5000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * 智能等待 - 等待元素出现或消失
   */
  async smartWait(selector: string, action: 'appear' | 'disappear' = 'appear', timeout: number = 5000) {
    const locator = this.page.locator(selector);
    if (action === 'appear') {
      await this.waitForElement(locator, timeout);
    } else {
      await this.waitForElementToDisappear(locator, timeout);
    }
  }

  // ==================== 验证操作 ====================

  /**
   * 验证元素可见
   */
  async expectVisible(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toBeVisible();
  }

  /**
   * 验证元素不可见
   */
  async expectHidden(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toBeHidden();
  }

  /**
   * 验证元素文本
   */
  async expectText(selector: string | Locator, expectedText: string | RegExp) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toHaveText(expectedText);
  }

  /**
   * 验证元素包含文本
   */
  async expectContainsText(selector: string | Locator, expectedText: string) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toContainText(expectedText);
  }

  /**
   * 验证页面标题
   */
  async expectTitle(expectedTitle: string | RegExp) {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  /**
   * 验证页面URL
   */
  async expectURL(expectedURL: string | RegExp) {
    await expect(this.page).toHaveURL(expectedURL);
  }

  /**
   * 验证元素数量
   */
  async expectCount(selector: string | Locator, expectedCount: number) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toHaveCount(expectedCount);
  }

  /**
   * 验证元素属性
   */
  async expectAttribute(selector: string | Locator, attribute: string, value: string | RegExp) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toHaveAttribute(attribute, value);
  }

  // ==================== 获取信息 ====================

  /**
   * 获取元素文本
   */
  async getText(selector: string | Locator): Promise<string> {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    return await locator.textContent() || '';
  }

  /**
   * 获取元素属性
   */
  async getAttribute(selector: string | Locator, attribute: string): Promise<string | null> {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    return await locator.getAttribute(attribute);
  }

  /**
   * 获取页面标题
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * 获取当前URL
   */
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  /**
   * 检查元素是否存在
   */
  async elementExists(selector: string | Locator): Promise<boolean> {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    return await locator.count() > 0;
  }

  // ==================== 截图和调试 ====================

  /**
   * 截图
   */
  async takeScreenshot(name: string, fullPage: boolean = true) {
    await this.page.screenshot({ 
      path: `test-results/screenshots/${name}-${Date.now()}.png`,
      fullPage 
    });
  }

  /**
   * 元素截图
   */
  async takeElementScreenshot(selector: string | Locator, name: string) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await locator.screenshot({ 
      path: `test-results/screenshots/${name}-${Date.now()}.png` 
    });
  }

  // ==================== 键盘和鼠标操作 ====================

  /**
   * 按键操作
   */
  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  /**
   * 组合键操作
   */
  async pressKeys(...keys: string[]) {
    await this.page.keyboard.press(keys.join('+'));
  }

  /**
   * 拖拽操作
   */
  async dragAndDrop(source: string | Locator, target: string | Locator) {
    const sourceLocator = typeof source === 'string' ? this.page.locator(source) : source;
    const targetLocator = typeof target === 'string' ? this.page.locator(target) : target;
    
    await this.waitForElement(sourceLocator);
    await this.waitForElement(targetLocator);
    await sourceLocator.dragTo(targetLocator);
  }

  // ==================== 页面上下文 ====================

  /**
   * 获取页面实例
   */
  getPage(): Page {
    return this.page;
  }

  /**
   * 获取元素定位器
   */
  getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
