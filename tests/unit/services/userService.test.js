/**
 * Unit Tests for UserService
 * Tests user management, default user creation, and database integration
 */

// Mock sqliteClient to avoid database dependencies in tests
const mockSQLiteClient = {
  addUser: jest.fn(),
  getUserByUid: jest.fn(),
  db: {
    prepare: jest.fn(() => ({
      get: jest.fn(),
      run: jest.fn(),
      all: jest.fn()
    }))
  }
};

jest.mock('../../../src/features/common/services/sqliteClient', () => mockSQLiteClient);

const userService = require('../../../src/features/common/services/userService');

describe('UserService Unit Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    // Reset the default user cache
    userService.defaultUser = null;
  });

  describe('Default User Management', () => {
    test('should create default user when none exists', async () => {
      // Mock database responses
      mockSQLiteClient.db.prepare().get.mockReturnValue(null); // No existing user
      mockSQLiteClient.addUser.mockReturnValue({ changes: 1 });

      const user = await userService.getDefaultUser();

      expect(user).toBeDefined();
      expect(user.uid).toBeDefined();
      expect(user.display_name).toBe('Default User');
      expect(user.email).toBe('default@digital-mind-extension.local');
      expect(mockSQLiteClient.addUser).toHaveBeenCalledWith(user);
    });

    test('should return existing default user from cache', async () => {
      // Set up cached user
      const cachedUser = {
        uid: 'cached-user-id',
        display_name: 'Cached User',
        email: 'cached@example.com'
      };
      userService.defaultUser = cachedUser;

      const user = await userService.getDefaultUser();

      expect(user).toBe(cachedUser);
      expect(mockSQLiteClient.addUser).not.toHaveBeenCalled();
    });

    test('should return existing default user from database', async () => {
      const existingUser = {
        uid: 'existing-user-id',
        display_name: 'Existing User',
        email: 'default@digital-mind-extension.local'
      };

      const mockStmt = { get: jest.fn().mockReturnValue(existingUser) };
      mockSQLiteClient.db.prepare.mockReturnValue(mockStmt);

      const user = await userService.getDefaultUser();

      expect(user).toEqual(existingUser);
      expect(userService.defaultUser).toEqual(existingUser);
      expect(mockSQLiteClient.addUser).not.toHaveBeenCalled();
    });

    test('should create temporary user when database fails', async () => {
      // Mock database failure for getUserByEmail
      const mockStmt = { get: jest.fn().mockImplementation(() => {
        throw new Error('Database error');
      }) };
      mockSQLiteClient.db.prepare.mockReturnValue(mockStmt);
      
      // Mock addUser to also fail
      mockSQLiteClient.addUser.mockImplementation(() => {
        throw new Error('Database error');
      });

      const user = await userService.getDefaultUser();

      expect(user).toBeDefined();
      expect(user.uid).toMatch(/^temp-/);
      expect(user.display_name).toBe('Temporary User');
      expect(user.email).toBe('temp@digital-mind-extension.local');
    });

    test('should handle database creation failure gracefully', async () => {
      mockSQLiteClient.db.prepare().get.mockReturnValue(null); // No existing user
      mockSQLiteClient.addUser.mockReturnValue({ changes: 0 }); // Creation failed

      const user = await userService.getDefaultUser();

      expect(user).toBeDefined();
      expect(user.uid).toMatch(/^temp-/);
      expect(user.display_name).toBe('Temporary User');
    });
  });

  describe('User Retrieval', () => {
    test('should get user by email successfully', async () => {
      const expectedUser = {
        uid: 'user-123',
        display_name: 'Test User',
        email: 'test@example.com'
      };

      // Mock the prepare method to return a statement with get method
      const mockStmt = { get: jest.fn().mockReturnValue(expectedUser) };
      mockSQLiteClient.db.prepare.mockReturnValue(mockStmt);

      const user = await userService.getUserByEmail('test@example.com');

      expect(user).toBe(expectedUser);
      expect(mockSQLiteClient.db.prepare).toHaveBeenCalledWith('SELECT * FROM users WHERE email = ?');
      expect(mockStmt.get).toHaveBeenCalledWith('test@example.com');
    });

    test('should return null when user not found by email', async () => {
      const mockStmt = { get: jest.fn().mockReturnValue(null) };
      mockSQLiteClient.db.prepare.mockReturnValue(mockStmt);

      const user = await userService.getUserByEmail('nonexistent@example.com');

      expect(user).toBeNull();
    });

    test('should handle database error when getting user by email', async () => {
      const mockStmt = { get: jest.fn().mockImplementation(() => {
        throw new Error('Database error');
      }) };
      mockSQLiteClient.db.prepare.mockReturnValue(mockStmt);

      const user = await userService.getUserByEmail('test@example.com');

      expect(user).toBeNull();
    });

    test('should get user by UID successfully', async () => {
      const expectedUser = {
        uid: 'user-123',
        display_name: 'Test User',
        email: 'test@example.com'
      };

      mockSQLiteClient.getUserByUid.mockReturnValue(expectedUser);

      const user = await userService.getUserByUid('user-123');

      expect(user).toBe(expectedUser);
      expect(mockSQLiteClient.getUserByUid).toHaveBeenCalledWith('user-123');
    });

    test('should return null when user not found by UID', async () => {
      mockSQLiteClient.getUserByUid.mockReturnValue(null);

      const user = await userService.getUserByUid('nonexistent-uid');

      expect(user).toBeNull();
    });

    test('should handle database error when getting user by UID', async () => {
      mockSQLiteClient.getUserByUid.mockImplementation(() => {
        throw new Error('Database error');
      });

      const user = await userService.getUserByUid('user-123');

      expect(user).toBeNull();
    });
  });

  describe('Current User Management', () => {
    test('should return current user when set', () => {
      const currentUser = {
        uid: 'current-user-id',
        display_name: 'Current User',
        email: 'current@example.com'
      };

      userService.defaultUser = currentUser;

      const user = userService.getCurrentUser();

      expect(user).toBe(currentUser);
    });

    test('should return null when no current user', () => {
      userService.defaultUser = null;

      const user = userService.getCurrentUser();

      expect(user).toBeNull();
    });
  });

  describe('UUID Generation', () => {
    test('should generate valid UUIDs', async () => {
      // Mock database to return no existing user
      const mockStmt = { get: jest.fn().mockReturnValue(null) };
      mockSQLiteClient.db.prepare.mockReturnValue(mockStmt);
      mockSQLiteClient.addUser.mockReturnValue({ changes: 1 });

      // Create a user to test UUID generation
      const user = await userService.getDefaultUser();

      // Test that the UID matches UUID format
      expect(user.uid).toMatch(/^[a-f0-9-]{36}$/);
      expect(user.uid).toBeDefined();
    });
  });

  describe('Error Handling and Edge Cases', () => {
    test('should handle null email input', async () => {
      const mockStmt = { get: jest.fn().mockReturnValue(null) };
      mockSQLiteClient.db.prepare.mockReturnValue(mockStmt);

      const user = await userService.getUserByEmail(null);

      expect(user).toBeNull();
    });

    test('should handle undefined email input', async () => {
      const mockStmt = { get: jest.fn().mockReturnValue(null) };
      mockSQLiteClient.db.prepare.mockReturnValue(mockStmt);

      const user = await userService.getUserByEmail(undefined);

      expect(user).toBeNull();
    });

    test('should handle empty string email input', async () => {
      const mockStmt = { get: jest.fn().mockReturnValue(null) };
      mockSQLiteClient.db.prepare.mockReturnValue(mockStmt);

      const user = await userService.getUserByEmail('');

      expect(user).toBeNull();
    });

    test('should handle null UID input', async () => {
      const user = await userService.getUserByUid(null);

      expect(user).toBeNull();
    });

    test('should handle undefined UID input', async () => {
      const user = await userService.getUserByUid(undefined);

      expect(user).toBeNull();
    });
  });

  describe('Database Integration', () => {
    test('should use correct SQL queries for user operations', async () => {
      const testEmail = 'test@example.com';
      const testUid = 'test-uid';

      await userService.getUserByEmail(testEmail);
      await userService.getUserByUid(testUid);

      expect(mockSQLiteClient.db.prepare).toHaveBeenCalledWith('SELECT * FROM users WHERE email = ?');
      expect(mockSQLiteClient.getUserByUid).toHaveBeenCalledWith(testUid);
    });

    test('should handle database connection issues', async () => {
      // Mock database connection failure
      mockSQLiteClient.db.prepare.mockImplementation(() => {
        throw new Error('Database connection failed');
      });

      const user = await userService.getUserByEmail('test@example.com');

      expect(user).toBeNull();
    });
  });
});
