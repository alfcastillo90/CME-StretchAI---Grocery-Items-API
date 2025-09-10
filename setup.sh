#!/bin/bash

echo "🚀 Setting up CME StretchAI Grocery API..."
echo "========================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if PostgreSQL is running
if ! pg_isready -h localhost -p 5435 &> /dev/null; then
    echo "⚠️  PostgreSQL is not running on port 5435. Please start PostgreSQL first."
    echo "   You can start it with: sudo service postgresql start"
fi

# Install Node.js dependencies
echo "📦 Installing Node.js dependencies..."
npm install

# Install Python dependencies
echo "🐍 Installing Python dependencies..."
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "⚠️  Please edit .env file with your database credentials before running migrations."
fi

echo ""
echo "✅ Setup completed!"
echo ""
echo "Next steps:"
echo "1. Edit .env file with your database credentials"
echo "2. Create PostgreSQL database: createdb cme_stretchai_grocery"
echo "3. Run migrations: npm run migrate"
echo "4. Start the API: npm run dev"
echo ""
echo "📖 See README.md for detailed instructions"
