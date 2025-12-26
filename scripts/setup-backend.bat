@echo off
echo Setting up PDF Compression Backend...

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo Docker is not installed. Please install Docker Desktop first.
    exit /b 1
)

REM Create necessary directories
echo Creating directories...
if not exist "uploads" mkdir uploads
if not exist "outputs" mkdir outputs

REM Build and start services
echo Building Docker containers...
docker-compose build

echo Starting services...
docker-compose up -d

REM Wait for services
echo Waiting for services to be ready...
timeout /t 5 /nobreak >nul

REM Check health
echo Checking service health...
curl -f http://localhost:8000/health

echo.
echo Backend setup complete!
echo.
echo Services running:
echo   - Redis: localhost:6379
echo   - PDF Processor: localhost:8000
echo.
echo To view logs: docker-compose logs -f
echo To stop: docker-compose down
