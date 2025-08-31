import { test, expect } from '@playwright/test';
import { UserDSL } from '../dsl/UserDSL';

/**
 * DSL 测试示例 - 展示贴近业务语言的测试代码
 * 这些测试代码几乎就是业务脚本，非技术人员也能看懂
 */
test.describe('User DSL Examples', () => {
  let user: UserDSL;

  test.beforeEach(async ({ page }) => {
    user = new UserDSL(page);
  });

  test('用户登录并更新资料', async () => {
    // 业务语言：用户登录并更新个人资料
    await user.loginAs('testuser');
    await user.updateProfile({
      firstName: '张',
      lastName: '三',
      email: 'zhangsan@example.com',
      bio: '我是一名测试工程师'
    });
    await user.verifyProfile({
      firstName: '张',
      lastName: '三',
      email: 'zhangsan@example.com',
      bio: '我是一名测试工程师'
    });
  });

  test('管理员登录并验证权限', async () => {
    // 业务语言：管理员登录并验证管理员权限
    await user.loginAsAdmin();
    await user.verifyAdminPermissions();
  });

  test('用户完整设置流程', async () => {
    // 业务语言：用户完成完整的个人设置流程
    await user.completeUserSetup({
      username: 'newuser',
      password: 'password123',
      profile: {
        firstName: '李',
        lastName: '四',
        email: 'lisi@example.com',
        bio: '新用户'
      },
      settings: {
        language: 'zh-CN',
        timezone: 'Asia/Shanghai',
        notifications: {
          email: true,
          push: false
        }
      }
    });
  });

  test('用户搜索功能', async () => {
    // 业务语言：用户搜索其他用户并验证结果
    await user.loginAs('testuser');
    await user.searchUsers('张');
    await user.verifySearchResults([
      { username: 'zhangsan', name: '张三', email: 'zhangsan@example.com' },
      { username: 'zhangwu', name: '张五', email: 'zhangwu@example.com' }
    ]);
  });

  test('用户通知管理', async () => {
    // 业务语言：用户查看和管理通知
    await user.loginAs('testuser');
    await user.viewNotifications();
    await user.markNotificationAsRead('notification-123');
    await user.deleteNotification('notification-456');
  });

  test('用户密码修改', async () => {
    // 业务语言：用户修改密码
    await user.loginAs('testuser');
    await user.changePassword('password123', 'newpassword456');
  });

  test('用户状态设置', async () => {
    // 业务语言：用户设置在线状态
    await user.loginAs('testuser');
    await user.setOnlineStatus();
    await user.setBusyStatus();
    await user.setOfflineStatus();
  });

  test('批量用户操作测试', async () => {
    // 业务语言：批量测试多个用户的操作
    const users = [
      {
        username: 'user1',
        password: 'password123',
        profileData: { firstName: '用户1', lastName: '测试' }
      },
      {
        username: 'user2',
        password: 'password123',
        profileData: { firstName: '用户2', lastName: '测试' }
      }
    ];

    await user.batchUserOperations(users);
  });

  test('安全测试 - 无效登录尝试', async () => {
    // 业务语言：测试系统对无效登录的安全防护
    await user.testInvalidLoginAttempts();
  });

  test('安全测试 - SQL注入防护', async () => {
    // 业务语言：测试系统对SQL注入的安全防护
    await user.testSqlInjectionProtection();
  });

  test('会话管理测试', async () => {
    // 业务语言：测试用户会话管理
    await user.loginAs('testuser');
    
    // 验证会话有效
    expect(await user.isSessionValid()).toBe(true);
    
    // 刷新会话
    await user.refreshSession();
    
    // 清除会话
    await user.clearSession();
    expect(await user.isSessionValid()).toBe(false);
  });

  test('用户注册并登录流程', async () => {
    // 业务语言：新用户注册并登录
    await user.registerAndLogin({
      username: 'newuser',
      email: 'newuser@example.com',
      password: 'password123',
      confirmPassword: 'password123'
    });
  });

  test('用户数据完整性检查', async () => {
    // 业务语言：检查用户数据的完整性
    await user.verifyUserDataIntegrity('testuser');
  });

  test('用户数据一致性检查', async () => {
    // 业务语言：检查用户数据的一致性
    const expectedData = {
      profile: {
        firstName: '张',
        lastName: '三',
        email: 'zhangsan@example.com'
      },
      settings: {
        language: 'zh-CN',
        timezone: 'Asia/Shanghai'
      }
    };

    await user.verifyUserDataConsistency('testuser', expectedData);
  });

  test('重试机制测试', async () => {
    // 业务语言：测试操作重试机制
    await user.loginAs('testuser');
    
    // 使用重试机制执行可能失败的操作
    await user.retryUserOperation(async () => {
      await user.updateProfile({
        firstName: '重试测试',
        lastName: '用户'
      });
    });
  });

  test('等待操作完成测试', async () => {
    // 业务语言：等待用户操作完成
    await user.loginAs('testuser');
    
    // 等待可能耗时的操作完成
    await user.waitForUserOperation(async () => {
      await user.uploadAvatar('./test-files/avatar.jpg');
    }, 15000);
  });

  test('用户权限验证', async () => {
    // 业务语言：验证不同用户的权限
    const adminPermissions = ['User Management', 'System Settings', 'Reports'];
    const userPermissions = ['Profile', 'Settings', 'Notifications'];

    // 验证管理员权限
    await user.loginAsAdmin();
    await user.verifyPermissions(adminPermissions);

    // 验证普通用户权限
    await user.logout();
    await user.loginAs('testuser');
    await user.verifyPermissions(userPermissions);
  });

  test('搜索无结果测试', async () => {
    // 业务语言：测试搜索无结果的情况
    await user.loginAs('testuser');
    await user.verifyNoSearchResults('不存在的用户');
  });

  test('密码修改失败测试', async () => {
    // 业务语言：测试密码修改失败的情况
    await user.loginAs('testuser');
    await user.testPasswordChangeFailure('wrongpassword', 'newpassword');
  });
});
