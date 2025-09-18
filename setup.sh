#!/bin/bash

# CivicReport Setup Script
# This script sets up the development environment for the CivicReport project

echo "🚀 Setting up CivicReport Development Environment"
echo "================================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Navigate to frontend directory
cd frontend

# Install dependencies
echo "📦 Installing frontend dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Create environment file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating environment file..."
    cat > .env.local << EOF
# CivicReport Environment Variables
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Development settings
NODE_ENV=development
EOF
    echo "✅ Environment file created"
fi

# Go back to root
cd ..

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Navigate to the frontend directory: cd frontend"
echo "2. Start the development server: npm run dev"
echo "3. Open your browser: http://localhost:3000"
echo ""
echo "👥 Demo accounts:"
echo "   Admin: admin@city.gov / demo123"
echo "   Government: gov.staff@city.gov / demo123"
echo "   Citizen: john.citizen@email.com / demo123"
echo "   Repair Worker: repair.worker@city.gov / demo123"
echo ""
echo "📚 Documentation:"
echo "   README.md - Project overview and setup"
echo "   CONTRIBUTING.md - How to contribute"
echo "   SECURITY.md - Security policies"
echo ""
echo "Happy coding! 🚀"
