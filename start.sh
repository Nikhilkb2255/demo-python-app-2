#!/bin/bash

# Master Runner for Frontend and Backend

echo "🚀 Starting Full Stack Application..."

# Start Backend in background
echo "📦 Starting Backend..."
cd backend
./run.sh &
BACKEND_PID=$!
cd ..

# Start Frontend
echo "💻 Starting Frontend..."
cd frontend
npm install
npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT
