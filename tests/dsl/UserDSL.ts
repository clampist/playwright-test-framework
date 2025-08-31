import { Page } from '@playwright/test';
import { AuthService } from '../services/AuthService';
import { UserService } from '../services/UserService';

/**
 * User DSL (Domain Specific Language) - Custom Test DSL
 * Provides business-oriented test methods to make test code more readable
 */
export class UserDSL {
  private authService: AuthService;
  private userService: UserService;

  constructor(private page: Page) {
    this.authService = new AuthService(page);
    this.userService = new UserService(page);
  }

  // ==================== 用户认证 DSL ====================

  /**
   * 用户登录
   */
  async loginAs(username: string, password: string = 'password123') {
    await this.authService.loginAsUser(username, password);
  }

  /**
   * 管理员登录
   */
  async loginAsAdmin() {
    await this.authService.loginAsAdmin();
  }

  /**
   * 用户登出
   */
  async logout() {
    await this.authService.logout();
  }

  /**
   * 确保用户已登录
   */
  async ensureLoggedIn(username: string = 'testuser') {
    await this.authService.ensureLoggedIn(username);
  }

  /**
   * 确保用户已登出
   */
  async ensureLoggedOut() {
    await this.authService.ensureLoggedOut();
  }

  // ==================== 用户资料 DSL ====================

  /**
   * 更新用户资料
   */
  async updateProfile(data: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    bio?: string;
  }) {
    await this.userService.updateProfile(data);
  }

  /**
   * 验证用户资料
   */
  async verifyProfile(data: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    bio?: string;
  }) {
    await this.userService.verifyProfile(data);
  }

  /**
   * 上传头像
   */
  async uploadAvatar(filePath: string) {
    await this.userService.uploadAvatar(filePath);
  }

  // ==================== 用户设置 DSL ====================

  /**
   * 更新用户设置
   */
  async updateSettings(settings: {
    language?: string;
    timezone?: string;
    notifications?: {
      email?: boolean;
      push?: boolean;
      sms?: boolean;
    };
    privacy?: {
      profileVisibility?: 'public' | 'private' | 'friends';
      showEmail?: boolean;
      showPhone?: boolean;
    };
  }) {
    await this.userService.updateSettings(settings);
  }

  /**
   * 验证用户设置
   */
  async verifySettings(settings: {
    language?: string;
    timezone?: string;
    notifications?: {
      email?: boolean;
      push?: boolean;
      sms?: boolean;
    };
    privacy?: {
      profileVisibility?: 'public' | 'private' | 'friends';
      showEmail?: boolean;
      showPhone?: boolean;
    };
  }) {
    await this.userService.verifySettings(settings);
  }

  /**
   * 修改密码
   */
  async changePassword(currentPassword: string, newPassword: string) {
    await this.userService.changePassword(currentPassword, newPassword);
  }

  // ==================== 通知管理 DSL ====================

  /**
   * 查看通知
   */
  async viewNotifications() {
    await this.userService.viewNotifications();
  }

  /**
   * 标记通知为已读
   */
  async markNotificationAsRead(notificationId: string) {
    await this.userService.markNotificationAsRead(notificationId);
  }

  /**
   * 删除通知
   */
  async deleteNotification(notificationId: string) {
    await this.userService.deleteNotification(notificationId);
  }

  /**
   * 获取未读通知数量
   */
  async getUnreadNotificationCount(): Promise<number> {
    return await this.userService.getUnreadNotificationCount();
  }

  // ==================== 搜索功能 DSL ====================

  /**
   * 搜索用户
   */
  async searchUsers(query: string) {
    await this.userService.searchUsers(query);
  }

  /**
   * 验证搜索结果
   */
  async verifySearchResults(results: Array<{
    username: string;
    name: string;
    email?: string;
  }>) {
    await this.userService.verifySearchResults(results);
  }

  /**
   * 验证搜索无结果
   */
  async verifyNoSearchResults(query: string) {
    await this.userService.verifyNoSearchResults(query);
  }

  // ==================== 用户状态 DSL ====================

  /**
   * 设置用户状态为在线
   */
  async setOnlineStatus() {
    await this.userService.setOnlineStatus();
  }

  /**
   * 设置用户状态为离线
   */
  async setOfflineStatus() {
    await this.userService.setOfflineStatus();
  }

  /**
   * 设置用户状态为忙碌
   */
  async setBusyStatus() {
    await this.userService.setBusyStatus();
  }

  // ==================== 权限验证 DSL ====================

  /**
   * 验证管理员权限
   */
  async verifyAdminPermissions() {
    await this.userService.verifyAdminPermissions();
  }

  /**
   * 验证普通用户权限
   */
  async verifyRegularUserPermissions() {
    await this.userService.verifyRegularUserPermissions();
  }

  /**
   * 验证用户权限
   */
  async verifyPermissions(permissions: string[]) {
    await this.userService.verifyUserPermissions(permissions);
  }

  // ==================== 复合操作 DSL ====================

  /**
   * 用户注册并登录
   */
  async registerAndLogin(userData: {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) {
    await this.authService.registerUser(userData);
    await this.authService.verifyRegistrationSuccess();
    await this.loginAs(userData.username, userData.password);
  }

  /**
   * 完整用户设置流程
   */
  async completeUserSetup(userData: {
    username: string;
    password: string;
    profile: {
      firstName: string;
      lastName: string;
      email: string;
      bio?: string;
    };
    settings: {
      language: string;
      timezone: string;
      notifications: {
        email: boolean;
        push: boolean;
      };
    };
  }) {
    // 登录用户
    await this.loginAs(userData.username, userData.password);
    
    // 更新资料
    await this.updateProfile(userData.profile);
    await this.verifyProfile(userData.profile);
    
    // 更新设置
    await this.updateSettings(userData.settings);
    await this.verifySettings(userData.settings);
    
    // 验证权限
    await this.verifyRegularUserPermissions();
  }

  /**
   * 用户资料完整性检查
   */
  async verifyUserDataIntegrity(username: string) {
    await this.userService.verifyUserDataIntegrity(username);
  }

  /**
   * 用户数据一致性检查
   */
  async verifyUserDataConsistency(username: string, expectedData: any) {
    await this.userService.verifyUserDataConsistency(username, expectedData);
  }

  // ==================== 批量操作 DSL ====================

  /**
   * 批量用户登录测试
   */
  async batchLoginTest(users: Array<{ username: string; password: string }>) {
    await this.authService.batchLoginTest(users);
  }

  /**
   * 批量用户操作测试
   */
  async batchUserOperations(users: Array<{
    username: string;
    password: string;
    profileData?: any;
    settings?: any;
  }>) {
    await this.userService.batchTestUserOperations(users);
  }

  // ==================== 安全测试 DSL ====================

  /**
   * 测试无效登录尝试
   */
  async testInvalidLoginAttempts() {
    await this.authService.testInvalidLoginAttempts();
  }

  /**
   * 测试SQL注入防护
   */
  async testSqlInjectionProtection() {
    await this.authService.testSqlInjectionProtection();
  }

  /**
   * 测试密码修改失败
   */
  async testPasswordChangeFailure(wrongCurrentPassword: string, newPassword: string) {
    await this.userService.verifyPasswordChangeFailed(wrongCurrentPassword, newPassword);
  }

  // ==================== 会话管理 DSL ====================

  /**
   * 检查会话有效性
   */
  async isSessionValid(): Promise<boolean> {
    return await this.authService.isSessionValid();
  }

  /**
   * 刷新会话
   */
  async refreshSession() {
    await this.authService.refreshSession();
  }

  /**
   * 清除会话
   */
  async clearSession() {
    await this.authService.clearSession();
  }

  // ==================== 工具方法 DSL ====================

  /**
   * 获取当前登录状态
   */
  async getLoginStatus(): Promise<'logged_in' | 'logged_out' | 'unknown'> {
    return await this.authService.getLoginStatus();
  }

  /**
   * 等待用户操作完成
   */
  async waitForUserOperation(operation: () => Promise<void>, timeout: number = 10000) {
    const startTime = Date.now();
    try {
      await operation();
    } catch (error) {
      if (Date.now() - startTime < timeout) {
        // 如果超时，重试一次
        await operation();
      } else {
        throw error;
      }
    }
  }

  /**
   * 重试用户操作
   */
  async retryUserOperation(operation: () => Promise<void>, maxRetries: number = 3) {
    let lastError: Error;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        await operation();
        return; // 成功则返回
      } catch (error) {
        lastError = error as Error;
        if (i < maxRetries - 1) {
          // 等待一段时间后重试
          await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
        }
      }
    }
    
    throw lastError!;
  }
}
