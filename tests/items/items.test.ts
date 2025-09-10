import request from 'supertest';
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createItem, getItems, updateItem, deleteItem } from '../../src/controllers/itemController';
import { authenticateToken } from '../../src/middleware/auth';
import { validateCreateItem, validateUpdateItem } from '../../src/middleware/validation';

// Mock the database connection
jest.mock('../../src/database/connection', () => {
  const mockQueryBuilder = {
    insert: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    first: jest.fn(),
    returning: jest.fn(),
    update: jest.fn().mockReturnThis(),
    del: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis()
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

describe('Grocery Items Controller - Unit Tests', () => {
  let app: express.Application;
  let authToken: string;
  let mockUser: any;
  let mockItem: any;

  beforeAll(() => {
    // Create Express app for testing
    app = express();
    app.use(express.json());
    
    // Mock user data
    mockUser = {
      id: 1,
      email: 'test@cme-stretchai.com',
      password: 'hashedpassword'
    };

    // Mock item data
    mockItem = {
      id: 1,
      user_id: 1,
      name: 'Apples',
      quantity: 5,
      store: 'Woolworths',
      created_at: new Date(),
      updated_at: new Date()
    };

    // Generate auth token
    const jwtSecret = process.env.JWT_SECRET || 'test-secret-key';
    const payload = { userId: mockUser.id, email: mockUser.email };
    authToken = jwt.sign(payload, jwtSecret, { expiresIn: 3600 });
  });

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
    
    // Reset mock implementations
    mockQueryBuilder.insert.mockReturnThis();
    mockQueryBuilder.where.mockReturnThis();
    mockQueryBuilder.update.mockReturnThis();
    mockQueryBuilder.del.mockReturnThis();
    mockQueryBuilder.select.mockReturnThis();
    mockQueryBuilder.orderBy.mockReturnThis();
    mockQueryBuilder.returning.mockReturnThis();
    mockQueryBuilder.first.mockReturnThis();
  });

  describe('createItem', () => {
    it('should create a new grocery item successfully', async () => {
      // Mock database response
      mockQueryBuilder.returning.mockResolvedValue([mockItem]);

      const req = {
        user: { userId: mockUser.id, email: mockUser.email },
        body: {
          name: 'Apples',
          quantity: 5,
          store: 'Woolworths'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await createItem(req, res);

      expect(mockDb).toHaveBeenCalledWith('grocery_items');
      expect(mockQueryBuilder.insert).toHaveBeenCalledWith({
        user_id: mockUser.id,
        name: 'Apples',
        quantity: 5,
        store: 'Woolworths'
      });
      expect(mockQueryBuilder.returning).toHaveBeenCalledWith('*');
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Item created successfully',
        item: mockItem
      });
    });

    it('should handle database error when creating item', async () => {
      // Mock database error
      mockQueryBuilder.returning.mockRejectedValue(new Error('Database error'));

      const req = {
        user: { userId: mockUser.id, email: mockUser.email },
        body: {
          name: 'Apples',
          quantity: 5,
          store: 'Woolworths'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await createItem(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Internal server error'
      });
    });
  });

  describe('getItems', () => {
    it('should get all grocery items for user', async () => {
      // Mock database response
      mockQueryBuilder.orderBy.mockResolvedValue([mockItem]);

      const req = {
        user: { userId: mockUser.id, email: mockUser.email }
      } as any;

      const res = {
        json: jest.fn()
      } as any;

      await getItems(req, res);

      expect(mockDb).toHaveBeenCalledWith('grocery_items');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ user_id: mockUser.id });
      expect(mockQueryBuilder.orderBy).toHaveBeenCalledWith('created_at', 'desc');
      expect(res.json).toHaveBeenCalledWith({
        message: 'Items retrieved successfully',
        items: [mockItem]
      });
    });

    it('should handle database error when getting items', async () => {
      // Mock database error
      mockQueryBuilder.orderBy.mockRejectedValue(new Error('Database error'));

      const req = {
        user: { userId: mockUser.id, email: mockUser.email }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await getItems(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Internal server error'
      });
    });
  });

  describe('updateItem', () => {
    it('should update grocery item successfully', async () => {
      const updatedItem = { ...mockItem, name: 'Green Apples', quantity: 10 };
      
      // Mock database responses
      mockQueryBuilder.first.mockResolvedValue(mockItem); // Item exists
      mockQueryBuilder.returning.mockResolvedValue([updatedItem]); // Return array for destructuring

      const req = {
        user: { userId: mockUser.id, email: mockUser.email },
        params: { id: '1' },
        body: {
          name: 'Green Apples',
          quantity: 10
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await updateItem(req, res);

      expect(mockDb).toHaveBeenCalledWith('grocery_items');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ id: '1', user_id: mockUser.id });
      expect(mockQueryBuilder.update).toHaveBeenCalledWith({
        name: 'Green Apples',
        quantity: 10
      });
      expect(res.json).toHaveBeenCalledWith({
        message: 'Item updated successfully',
        item: updatedItem
      });
    });

    it('should return 404 when item not found', async () => {
      // Mock database response - item not found
      mockQueryBuilder.first.mockResolvedValue(null);

      const req = {
        user: { userId: mockUser.id, email: mockUser.email },
        params: { id: '999' },
        body: {
          name: 'Green Apples'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await updateItem(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Item not found'
      });
    });

    it('should return 403 when user tries to update another user\'s item', async () => {
      // Mock database response - item exists but belongs to different user
      mockQueryBuilder.first.mockResolvedValue({ ...mockItem, user_id: 999 });

      const req = {
        user: { userId: mockUser.id, email: mockUser.email },
        params: { id: '1' },
        body: {
          name: 'Green Apples'
        }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await updateItem(req, res);

      expect(mockDb).toHaveBeenCalledWith('grocery_items');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ id: '1' });
      expect(res.status).toHaveBeenCalledWith(403);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Access denied'
      });
    });
  });

  describe('deleteItem', () => {
    it('should delete grocery item successfully', async () => {
      // Mock database responses
      mockQueryBuilder.first.mockResolvedValue(mockItem);
      mockQueryBuilder.del.mockResolvedValue(1);

      const req = {
        user: { userId: mockUser.id, email: mockUser.email },
        params: { id: '1' }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await deleteItem(req, res);

      expect(mockDb).toHaveBeenCalledWith('grocery_items');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ id: '1', user_id: mockUser.id });
      expect(mockQueryBuilder.del).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith({
        message: 'Item deleted successfully'
      });
    });

    it('should return 404 when item not found for deletion', async () => {
      // Mock database response - item not found
      mockQueryBuilder.first.mockResolvedValue(null);

      const req = {
        user: { userId: mockUser.id, email: mockUser.email },
        params: { id: '999' }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await deleteItem(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Item not found'
      });
    });

    it('should return 403 when user tries to delete another user\'s item', async () => {
      // Mock database response - item exists but belongs to different user
      mockQueryBuilder.first.mockResolvedValue({ ...mockItem, user_id: 999 });

      const req = {
        user: { userId: mockUser.id, email: mockUser.email },
        params: { id: '1' }
      } as any;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as any;

      await deleteItem(req, res);

      expect(mockDb).toHaveBeenCalledWith('grocery_items');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith({ id: '1' });
      expect(res.status).toHaveBeenCalledWith(403);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Access denied'
      });
    });
  });

  describe('Integration with Express routes', () => {
    beforeEach(() => {
      // Setup routes for integration testing
      app.use('/items', authenticateToken);
      app.post('/items', validateCreateItem, createItem);
      app.get('/items', getItems);
      app.put('/items/:id', validateUpdateItem, updateItem);
      app.delete('/items/:id', deleteItem);
    });

    it('should return 401 without authentication token', async () => {
      const response = await request(app)
        .post('/items')
        .send({
          name: 'Apples',
          quantity: 5,
          store: 'Woolworths'
        });

      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Access token required');
    });

    it('should return 400 for invalid item data', async () => {
      const response = await request(app)
        .post('/items')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: '', // Invalid: empty name
          quantity: -1, // Invalid: negative quantity
          store: '' // Invalid: empty store
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('is not allowed to be empty');
    });
  });
});