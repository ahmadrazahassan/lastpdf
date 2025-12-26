@echo off
echo Rebuilding PDF Processor...
echo.

echo Stopping services...
docker-compose down

echo.
echo Rebuilding container...
docker-compose build pdf-processor

echo.
echo Starting services...
docker-compose up -d

echo.
echo Waiting for services...
timeout /t 10 /nobreak >nul

echo.
echo Checking health...
curl -s http://localhost:8000/health

echo.
echo.
echo Rebuild complete!
echo Backend should now be working at http://localhost:8000
