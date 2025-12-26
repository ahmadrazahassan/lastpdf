@echo off
echo Checking backend services...
echo.

echo 1. Checking Docker containers...
docker ps --filter "name=pdf" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
echo.

echo 2. Waiting for services to be ready...
timeout /t 5 /nobreak >nul

echo 3. Checking backend health...
curl -s http://localhost:8000/health
echo.
echo.

echo 4. Checking Redis...
docker exec pdf-redis-1 redis-cli ping 2>nul
if errorlevel 1 (
    echo Redis: Not responding
) else (
    echo Redis: OK
)
echo.

echo Backend status check complete!
echo.
echo If services are running, start the frontend with: npm run dev
echo Then open: http://localhost:3000/tools?tool=compress
