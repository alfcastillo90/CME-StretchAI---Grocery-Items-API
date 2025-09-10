#!/bin/bash

# CME StretchAI Grocery API - Docker Management Scripts

case "$1" in
    "start")
        echo "🚀 Starting CME StretchAI PostgreSQL with Docker..."
        docker-compose up -d
        echo "⏳ Waiting for PostgreSQL to be ready..."
        sleep 10
        echo "✅ PostgreSQL is running on localhost:5435"
        echo "📊 Database: cme_stretchai_grocery"
        echo "👤 User: postgres"
        echo "🔑 Password: password"
        echo "🔗 Connect with your existing pgAdmin to localhost:5435"
        ;;
    "stop")
        echo "🛑 Stopping CME StretchAI services..."
        docker-compose down
        echo "✅ Services stopped"
        ;;
    "restart")
        echo "🔄 Restarting CME StretchAI PostgreSQL..."
        docker-compose down
        docker-compose up -d
        echo "✅ PostgreSQL restarted"
        ;;
    "logs")
        echo "📋 Showing CME StretchAI PostgreSQL logs..."
        docker-compose logs -f postgres
        ;;
    "status")
        echo "📊 CME StretchAI Services Status:"
        docker-compose ps
        ;;
    "clean")
        echo "🧹 Cleaning up CME StretchAI Docker resources..."
        docker-compose down -v
        docker system prune -f
        echo "✅ Cleanup completed"
        ;;
    "migrate")
        echo "🗄️ Running database migrations..."
        cp env.docker .env
        npm run migrate
        echo "✅ Migrations completed"
        ;;
    "seed")
        echo "🌱 Seeding database with sample data..."
        cp env.docker .env
        npm run seed
        echo "✅ Database seeded"
        ;;
    *)
        echo "CME StretchAI Grocery API - Docker Management"
        echo "=============================================="
        echo ""
        echo "Usage: $0 {start|stop|restart|logs|status|clean|migrate|seed}"
        echo ""
        echo "Commands:"
        echo "  start      - Start PostgreSQL container"
        echo "  stop       - Stop PostgreSQL container"
        echo "  restart    - Restart PostgreSQL container"
        echo "  logs       - Show PostgreSQL logs"
        echo "  status     - Show container status"
        echo "  clean      - Clean up all Docker resources"
        echo "  migrate    - Run database migrations"
        echo "  seed       - Seed database with sample data"
        echo ""
        echo "Examples:"
        echo "  $0 start      # Start PostgreSQL"
        echo "  $0 migrate    # Run migrations"
        echo "  $0 logs       # View logs"
        ;;
esac
