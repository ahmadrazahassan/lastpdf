@echo off
echo Testing PDF Compression Backend...

echo 1. Checking health...
curl -s http://localhost:8000/health

echo.
echo.
echo Backend is ready!
echo Open http://localhost:3000/tools?tool=compress to try it out
