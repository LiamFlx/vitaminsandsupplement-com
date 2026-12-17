#!/bin/bash

echo "🎧 Starting DJ EngageSense Development Environment..."

# Kill existing processes
lsof -ti:3001 2>/dev/null | xargs kill -9 2>/dev/null || true
lsof -ti:5173 2>/dev/null | xargs kill -9 2>/dev/null || true
lsof -ti:8000 2>/dev/null | xargs kill -9 2>/dev/null || true

sleep 2

# Start AI Engine
echo "🤖 Starting AI Engine on port 8000..."
cd ai-engine
if [ ! -d "venv" ]; then
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
else
    source venv/bin/activate
fi
python main.py &
AI_PID=$!
cd ..

sleep 3

# Start Backend
echo "🔧 Starting Backend on port 3001..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
fi
npm run dev &
BACKEND_PID=$!
cd ..

sleep 3

# Start Frontend
echo "🎨 Starting Frontend on port 5173..."
cd frontend
if [ ! -d "node_modules" ]; then
    npm install
fi
npm run dev &
FRONTEND_PID=$!
cd ..

# Cleanup function
cleanup() {
    echo "🛑 Shutting down services..."
    kill $AI_PID $BACKEND_PID $FRONTEND_PID 2>/dev/null
    lsof -ti:3001 2>/dev/null | xargs kill -9 2>/dev/null || true
    lsof -ti:5173 2>/dev/null | xargs kill -9 2>/dev/null || true
    lsof -ti:8000 2>/dev/null | xargs kill -9 2>/dev/null || true
    exit 0
}

trap cleanup SIGINT SIGTERM

echo ""
echo "✅ DJ EngageSense is starting up!"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "🔧 Backend: http://localhost:3001"
echo "🤖 AI Engine: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

wait $AI_PID $BACKEND_PID $FRONTEND_PID
