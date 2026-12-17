#!/bin/bash

echo "🚀 Deploying DJ EngageSense to Production..."

# Build production images
echo "🔨 Building production Docker images..."
docker-compose -f docker-compose.prod.yml build --no-cache

# Start production services
echo "▶️ Starting production services..."
docker-compose -f docker-compose.prod.yml up -d

# Wait for services to start
echo "⏳ Waiting for services to start..."
sleep 30

# Health checks
echo "🔍 Performing health checks..."

# Check frontend
curl -f http://localhost:80/health || echo "❌ Frontend health check failed"

# Check backend
curl -f http://localhost:3001/health || echo "❌ Backend health check failed"

# Check AI engine
curl -f http://localhost:8000/health || echo "❌ AI Engine health check failed"

echo "✅ DJ EngageSense deployed to production!"
echo ""
echo "🌐 Your system is now live at:"
echo "   Frontend: http://your-domain.com"
echo "   API: http://your-domain.com/api"
echo "   Monitoring: http://your-domain.com:3000"
echo ""
echo "🔒 Don't forget to:"
echo "   1. Set up SSL certificates"
echo "   2. Configure domain DNS"
echo "   3. Set secure passwords"
echo "   4. Enable monitoring alerts"
