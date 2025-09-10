import request from 'supertest';
import express from 'express';
import bcrypt from 'bcryptjs';
import { register, login } from '../../src/controllers/authController';
import { validateRegister, validateLogin } from '../../src/middleware/validation';

// Mock the database connection
jest.mock('../../src/database/connection', () => {
  const mockQueryBuilder = {
    where: jest.fn().mockReturnThis(),
    first: jest.fn(),
    insert: jest.fn().mockReturnThis(),
    returning: jest.fn()
  };

  const mockDb = jest.fn(() => mockQueryBuilder);
  
  return {
    db: mockDb
  };
});

import { db } from '../../src/database/connection';

// Get the mocked functions
const mockDb = db as jest.MockedFunction<typeof db>;
const mockQueryBuilder = mockDb() as any;

describe('Authentication Controller - Unit Tests', () => {
  let app: express.Application;
  let mockUser: any;

  beforeAll(() => {
    // Create Express app for testing
    app = express();
    app.use(express.json());
    
    // Mock user data
    mockUser = {
      id: 1,
      email: 'test@cme-stretchai.com',
      password: 'hashedpassword',
      created_at: new Date(),
      updated_at: new Date()
    };
  });

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
    
    // Reset mock implementations
    mockQueryBuilder.where.mockReturnThis();
    mockQueryBuilder.insert.mockReturnThis();
    mockQueryBuilder.returning.mockReturnThis();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      // Mock database responses
      mockQueryBuilder.first.mockResolvedValue(null); // User doesn't exist
      mockQueryBuilder.returning.mockResolvedValue([mockUser]);

      const req = {
        body: {
          email: 'test@cme-stretchai.com',
          password: 'password123'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await register(req, res);

      expect(mockDb).toHaveBeenCalledWith('users');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ email: 'test@cme-stretchai.com' });
      expect(mockQueryBuilder.insert).toHaveBeenCalledWith({
        email: 'test@cme-stretchai.com',
        password: expect.any(String) // Hashed password
      });
      expect(mockQueryBuilder.returning).toHaveBeenCalledWith(['id', 'email', 'created_at']);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        message: 'User registered successfully',
        user: {
          id: mockUser.id,
          email: mockUser.email,
          created_at: mockUser.created_at
        }
      });
    });

    it('should return 409 when user already exists', async () => {
      // Mock database response - user exists
      mockQueryBuilder.first.mockResolvedValue(mockUser);

      const req = {
        body: {
          email: 'test@cme-stretchai.com',
          password: 'password123'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await register(req, res);

      expect(mockDb).toHaveBeenCalledWith('users');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ email: 'test@cme-stretchai.com' });
      expect(res.status).toHaveBeenCalledWith(409);
      expect(res.json).toHaveBeenCalledWith({
        error: 'User already exists'
      });
    });

    it('should handle database error during registration', async () => {
      // Mock database error
      mockQueryBuilder.first.mockRejectedValue(new Error('Database error'));

      const req = {
        body: {
          email: 'test@cme-stretchai.com',
          password: 'password123'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await register(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Internal server error'
      });
    });
  });

  describe('login', () => {
    it('should login user successfully', async () => {
      // Mock database response
      mockQueryBuilder.first.mockResolvedValue(mockUser);

      const req = {
        body: {
          email: 'test@cme-stretchai.com',
          password: 'password123'
        }
      } as any;

      const res = {
        json: jest.fn()
      } as any;

      // Mock bcrypt.compare to return true
      jest.spyOn(bcrypt, 'compare').mockImplementation(() => Promise.resolve(true));

      await login(req, res);

      expect(mockDb).toHaveBeenCalledWith('users');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ email: 'test@cme-stretchai.com' });
      expect(bcrypt.compare).toHaveBeenCalledWith('password123', mockUser.password);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Login successful',
        token: expect.any(String),
        user: {
          id: mockUser.id,
          email: mockUser.email
        }
      });
    });

    it('should return 401 when user not found', async () => {
      // Mock database response - user not found
      mockQueryBuilder.first.mockResolvedValue(null);

      const req = {
        body: {
          email: 'nonexistent@cme-stretchai.com',
          password: 'password123'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await login(req, res);

      expect(mockDb).toHaveBeenCalledWith('users');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ email: 'nonexistent@cme-stretchai.com' });
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Invalid credentials'
      });
    });

    it('should return 401 when password is incorrect', async () => {
      // Mock database response
      mockQueryBuilder.first.mockResolvedValue(mockUser);

      const req = {
        body: {
          email: 'test@cme-stretchai.com',
          password: 'wrongpassword'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      // Mock bcrypt.compare to return false
      jest.spyOn(bcrypt, 'compare').mockImplementation(() => Promise.resolve(false));

      await login(req, res);

      expect(mockDb).toHaveBeenCalledWith('users');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ email: 'test@cme-stretchai.com' });
      expect(bcrypt.compare).toHaveBeenCalledWith('wrongpassword', mockUser.password);
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Invalid credentials'
      });
    });

    it('should handle database error during login', async () => {
      // Mock database error
      mockQueryBuilder.first.mockRejectedValue(new Error('Database error'));

      const req = {
        body: {
          email: 'test@cme-stretchai.com',
          password: 'password123'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await login(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Internal server error'
      });
    });
  });

  describe('Integration with Express routes', () => {
    beforeEach(() => {
      // Setup routes for integration testing
      app.post('/auth/register', validateRegister, register);
      app.post('/auth/login', validateLogin, login);
    });

    it('should return 400 for invalid registration data', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({
          email: 'invalid-email', // Invalid email format
          password: '123' // Too short password
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('must be a valid email');
    });

    it('should return 400 for invalid login data', async () => {
      const response = await request(app)
        .post('/auth/login')
        .send({
          email: 'invalid-email', // Invalid email format
          password: '' // Empty password
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('must be a valid email');
    });
  });
});