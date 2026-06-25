#!/bin/bash

echo "🚀 Setting up AI Quiz Generator..."

# Backend setup
echo "📦 Setting up backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

echo "✅ Backend setup complete!"
echo ""
echo "⚙️  Please configure AWS credentials:"
echo "   1. Copy .env.example to .env"
echo "   2. Add your AWS credentials to .env"
echo ""
echo "Run 'cd backend && source venv/bin/activate && python main.py' to start backend"

# Frontend setup
cd ../frontend
echo "📦 Setting up frontend..."
npm install

echo "✅ Frontend setup complete!"
echo ""
echo "Run 'cd frontend && npm start' to start frontend"
