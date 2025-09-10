# CME StretchAI - Grocery Items API

A RESTful API built with Node.js, TypeScript, Express, and PostgreSQL for managing grocery items with user authentication. Developed for CME's client StretchAI.

![CME StretchAI Analysis](cme_stretchai_analysis.png)
*Data analysis visualization showing top grocery items frequency*

## 🚀 Features

- **User Authentication**: Register and login with JWT tokens
- **Grocery Items Management**: Full CRUD operations for grocery items
- **Data Analysis**: Python script for analyzing grocery item frequency
- **Input Validation**: Comprehensive request validation using Joi
- **Security**: Password hashing with bcrypt, JWT authentication, and security headers

## 📋 API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user and get JWT token

### Grocery Items (Protected Routes)
- `POST /items` - Add a new grocery item
- `GET /items` - List all grocery items for the logged-in user
- `PUT /items/:id` - Update a grocery item
- `DELETE /items/:id` - Delete a grocery item

### Health Check
- `GET /health` - API health status

### API Documentation
- `GET /api-docs` - Interactive Swagger UI documentation

## 🛠️ Tech Stack

- **Backend**: Node.js, TypeScript, Express
- **Database**: PostgreSQL (Port 5435)
- **Authentication**: JWT, bcrypt
- **Validation**: Joi
- **Query Builder**: Knex.js
- **API Documentation**: Swagger/OpenAPI
- **Testing**: Jest, Supertest
- **Analysis**: Python, pandas, matplotlib

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (running on port 5435)
- Python 3.8+ (for data analysis)

### 1. Clone and Install Dependencies

```bash
# Install Node.js dependencies
npm install

# Install Python dependencies (for data analysis)
pip install -r requirements.txt
```

### 2. Database Setup

Create a PostgreSQL database named `cme_stretchai_grocery` on port 5435:

```sql
CREATE DATABASE cme_stretchai_grocery;
```

### 3. Environment Configuration

Copy the environment example file and configure your settings:

```bash
cp env.example .env
```

Edit `.env` with your database credentials:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5435
DB_NAME=cme_stretchai_grocery
DB_USER=postgres
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=3000
NODE_ENV=development
```

### 4. Run Database Migrations

```bash
npm run migrate
```

### 5. Start the Application

```bash
# Development mode (with hot reload)
npm run dev

# Production mode
npm run build
npm start
```

The API will be available at `http://localhost:3000`

### 6. Access API Documentation

Once the server is running, you can access the interactive API documentation:

- **Swagger UI**: `http://localhost:3000/api-docs`
- **Health Check**: `http://localhost:3000/health`

## 📖 API Usage Examples

### 1. Register a User

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### 3. Add a Grocery Item

```bash
curl -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Apples",
    "quantity": 5,
    "store": "Woolworths"
  }'
```

### 4. Get All Items

```bash
curl -X GET http://localhost:3000/items \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Update an Item

```bash
curl -X PUT http://localhost:3000/items/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "quantity": 10
  }'
```

### 6. Delete an Item

```bash
curl -X DELETE http://localhost:3000/items/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 📊 Data Analysis

The project includes a Python script for analyzing grocery item data:

### Run the Analysis

```bash
python analyze_data.py
```

This script will:
- Connect to the PostgreSQL database
- Query the most frequently added grocery items across all users
- Generate a bar chart showing the top 5 items
- Save the chart as `grocery_items_analysis.png`
- Display analysis summary in the terminal

### Analysis Results

![Grocery Items Analysis](grocery_items_analysis.png)
*Bar chart showing the most frequently added grocery items across all users*

### Interactive Jupyter Notebook

For a more interactive and professional analysis experience, use the Jupyter Notebook:

```bash
jupyter notebook CME_StretchAI_Data_Analysis.ipynb
```

The notebook provides:
- Interactive widgets to customize analysis parameters
- Real-time chart updates
- Professional visualizations
- Executive summary generation

### Analysis Features

- **Frequency Analysis**: Shows how often each item is added
- **User Distribution**: Displays how many unique users added each item
- **Quantity Totals**: Shows total quantities across all items
- **Visualization**: Creates a professional bar chart with matplotlib

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Grocery Items Table
```sql
CREATE TABLE grocery_items (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  quantity INTEGER NOT NULL,
  store VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## 🔒 Security Features

- **Password Hashing**: Uses bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive request validation
- **Security Headers**: Helmet.js for security headers
- **CORS**: Configurable cross-origin resource sharing

## 📚 API Documentation

### Swagger UI

The API includes comprehensive interactive documentation powered by Swagger UI:

- **URL**: `http://localhost:3000/api-docs`
- **Features**:
  - Interactive endpoint testing
  - Request/response examples
  - Authentication testing
  - Schema validation
  - Downloadable OpenAPI specification

### Documentation Features

- **Complete API Reference**: All endpoints documented with examples
- **Authentication Testing**: Built-in JWT token testing
- **Request/Response Schemas**: Detailed data models
- **Error Handling**: Comprehensive error response documentation
- **Interactive Testing**: Test endpoints directly from the browser

## 🧪 Testing the API

You can test the API using tools like:
- **Swagger UI**: Interactive testing at `/api-docs`
- **Postman**: Import the endpoints and test with authentication
- **curl**: Use the examples provided above
- **Thunder Client**: VS Code extension for API testing

## 🧪 Testing

The project includes comprehensive unit and integration tests using Jest and Supertest.

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run specific test suites
npm run test:auth        # Authentication tests
npm run test:items       # Grocery items tests
npm run test:integration # Integration tests
```

### Test Coverage

The test suite covers:
- **Authentication**: User registration and login
- **Grocery Items**: CRUD operations
- **Integration**: Complete user flows
- **Error Handling**: Invalid requests and edge cases
- **Security**: JWT token validation

### Test Database

Tests use a separate test database (`cme_stretchai_grocery_test`) to ensure data isolation and prevent interference with development data.

## 📁 Project Structure

```
cme-stretchai-grocery-api/
├── src/
│   ├── controllers/          # Route controllers
│   ├── middleware/           # Authentication & validation
│   ├── routes/              # API routes
│   ├── database/            # Database config & migrations
│   ├── types/               # TypeScript type definitions
│   ├── config/              # Configuration files (Swagger)
│   └── index.ts             # Main application file
├── tests/
│   ├── auth/                # Authentication tests
│   ├── items/               # Grocery items tests
│   └── integration/         # Integration tests
├── analyze_data.py          # Python data analysis script
├── CME_StretchAI_Data_Analysis.ipynb  # Interactive Jupyter notebook
├── requirements.txt         # Python dependencies
├── knexfile.js             # Database configuration
├── package.json            # Node.js dependencies
├── cme_stretchai_analysis.png        # Analysis chart (generated)
├── grocery_items_analysis.png        # Analysis chart (generated)
└── README.md               # This file
```

### Generated Files

The following files are automatically generated when running the analysis:

- **`cme_stretchai_analysis.png`** - Professional analysis chart from Jupyter notebook
- **`grocery_items_analysis.png`** - Analysis chart from Python script

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running on port 5435
   - Check database credentials in `.env`
   - Verify database exists

2. **Migration Errors**
   - Run `npm run migrate:rollback` to undo migrations
   - Check database permissions

3. **Python Analysis Issues**
   - Ensure all Python dependencies are installed
   - Check database connection from Python script
   - Verify data exists in the database

## 📝 License

MIT License - feel free to use this project for learning and development purposes.

## 📸 Screenshots & Demos

### Data Analysis Results

The following images show the analysis results generated by the system:

![CME StretchAI Analysis Dashboard](cme_stretchai_analysis.png)
*Professional analysis dashboard showing frequency and quantity analysis*

![Grocery Items Frequency Chart](grocery_items_analysis.png)
*Detailed frequency analysis of grocery items across all users*

### Interactive Features

The Jupyter Notebook provides interactive widgets for real-time analysis customization:

- **Dynamic parameter adjustment** - Change number of items, colors, and display options
- **Real-time chart updates** - See changes instantly as you modify parameters
- **Professional visualizations** - High-quality charts suitable for executive presentations
- **Executive summaries** - Automatically generated business insights and recommendations

## 🤝 Contributing

This is a challenge project, but suggestions and improvements are welcome!

---

**Happy Coding! 🎉**
