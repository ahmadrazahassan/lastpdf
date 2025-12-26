#!/bin/bash

echo "🧪 Testing PDF Compression Backend..."

# Check if services are running
echo "1️⃣ Checking health..."
HEALTH=$(curl -s http://localhost:8000/health)
echo $HEALTH

if [[ $HEALTH == *"healthy"* ]]; then
    echo "✅ Backend is healthy"
else
    echo "❌ Backend is not healthy"
    exit 1
fi

# Check Ghostscript
if [[ $HEALTH == *"\"ghostscript\":true"* ]]; then
    echo "✅ Ghostscript is available"
else
    echo "⚠️  Ghostscript not available (will use pikepdf fallback)"
fi

# Check Redis
if [[ $HEALTH == *"\"redis\":true"* ]]; then
    echo "✅ Redis is connected"
else
    echo "❌ Redis is not connected"
    exit 1
fi

echo ""
echo "✅ All tests passed!"
echo ""
echo "Backend is ready to compress PDFs!"
echo "Open http://localhost:3000/tools?tool=compress to try it out"
