@echo off
REM CivicReport Setup Script for Windows
REM This script sets up the development environment for the CivicReport project

echo 🚀 Setting up CivicReport Development Environment
echo ================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    echo    Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js detected

REM Navigate to frontend directory
cd frontend

REM Install dependencies
echo 📦 Installing frontend dependencies...
npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully

REM Create environment file if it doesn't exist
if not exist .env.local (
    echo 📝 Creating environment file...
    (
        echo # CivicReport Environment Variables
        echo NEXT_PUBLIC_APP_URL=http://localhost:3000
        echo NEXT_PUBLIC_API_URL=http://localhost:8000/api
        echo.
        echo # Development settings
        echo NODE_ENV=development
    ) > .env.local
    echo ✅ Environment file created
)

REM Go back to root
cd ..

echo.
echo 🎉 Setup completed successfully!
echo.
echo 📋 Next steps:
echo 1. Navigate to the frontend directory: cd frontend
echo 2. Start the development server: npm run dev
echo 3. Open your browser: http://localhost:3000
echo.
echo 👥 Demo accounts:
echo    Admin: admin@city.gov / demo123
echo    Government: gov.staff@city.gov / demo123
echo    Citizen: john.citizen@email.com / demo123
echo    Repair Worker: repair.worker@city.gov / demo123
echo.
echo 📚 Documentation:
echo    README.md - Project overview and setup
echo    CONTRIBUTING.md - How to contribute
echo    SECURITY.md - Security policies
echo.
echo Happy coding! 🚀
pause
