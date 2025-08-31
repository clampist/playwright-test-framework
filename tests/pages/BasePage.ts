import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly baseURL: string;

  constructor(page: Page, baseURL: string = 'http://localhost:3000') {
    this.page = page;
    this.baseURL = baseURL;
  }

  /**
   * 导航到指定路径
   */
  async goto(path: string = '/') {
    await this.page.goto(`${this.baseURL}${path}`);
  }

  /**
   * 等待页面加载完成
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * 获取页面标题
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * 验证页面标题
   */
  async expectTitle(title: string | RegExp) {
    await expect(this.page).toHaveTitle(title);
  }

  /**
   * 截图
   */
  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  /**
   * 等待元素可见
   */
  async waitForElement(locator: Locator, timeout: number = 5000) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * 点击元素
   */
  async clickElement(locator: Locator) {
    await this.waitForElement(locator);
    await locator.click();
  }

  /**
   * 填写表单
   */
  async fillInput(locator: Locator, value: string) {
    await this.waitForElement(locator);
    await locator.fill(value);
  }

  /**
   * 选择下拉选项
   */
  async selectOption(locator: Locator, value: string) {
    await this.waitForElement(locator);
    await locator.selectOption(value);
  }
}
