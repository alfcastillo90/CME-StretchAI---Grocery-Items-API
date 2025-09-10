import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'CME StretchAI Grocery API',
      version: '1.0.0',
      description: 'A RESTful API for managing grocery items with user authentication. Developed for CME\'s client StretchAI.',
      contact: {
        name: 'CME Development Team',
        email: 'dev@cme-stretchai.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'User ID'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address'
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'User creation timestamp'
            }
          }
        },
        GroceryItem: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'Item ID'
            },
            user_id: {
              type: 'integer',
              description: 'User ID who owns this item'
            },
            name: {
              type: 'string',
              description: 'Item name'
            },
            quantity: {
              type: 'integer',
              minimum: 1,
              description: 'Item quantity'
            },
            store: {
              type: 'string',
              description: 'Store where the item is purchased'
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Item creation timestamp'
            },
            updated_at: {
              type: 'string',
              format: 'date-time',
              description: 'Item last update timestamp'
            }
          }
        },
        RegisterRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address'
            },
            password: {
              type: 'string',
              minLength: 6,
              description: 'User password (minimum 6 characters)'
            }
          }
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address'
            },
            password: {
              type: 'string',
              description: 'User password'
            }
          }
        },
        CreateItemRequest: {
          type: 'object',
          required: ['name', 'quantity', 'store'],
          properties: {
            name: {
              type: 'string',
              minLength: 1,
              maxLength: 100,
              description: 'Item name'
            },
            quantity: {
              type: 'integer',
              minimum: 1,
              description: 'Item quantity'
            },
            store: {
              type: 'string',
              minLength: 1,
              maxLength: 100,
              description: 'Store name'
            }
          }
        },
        UpdateItemRequest: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              minLength: 1,
              maxLength: 100,
              description: 'Item name'
            },
            quantity: {
              type: 'integer',
              minimum: 1,
              description: 'Item quantity'
            },
            store: {
              type: 'string',
              minLength: 1,
              maxLength: 100,
              description: 'Store name'
            }
          }
        },
        AuthResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Response message'
            },
            token: {
              type: 'string',
              description: 'JWT authentication token'
            },
            user: {
              $ref: '#/components/schemas/User'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message'
            }
          }
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Success message'
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts']
};

const specs = swaggerJsdoc(options);

export const setupSwagger = (app: Express) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
    explorer: true,
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'CME StretchAI API Documentation'
  }));
};

export default specs;
