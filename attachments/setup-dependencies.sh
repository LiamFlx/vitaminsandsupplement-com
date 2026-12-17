#!/bin/bash

echo "📦 Installing all dependencies..."

# Frontend dependencies
echo "🎨 Installing frontend dependencies..."
cd frontend && npm install && cd ..

# Backend dependencies
echo "🔧 Installing backend dependencies..."
cd backend && npm install && cd ..

# AI Engine dependencies
echo "🤖 Setting up AI Engine..."
cd ai-engine
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ..

echo "✅ All dependencies installed!"
