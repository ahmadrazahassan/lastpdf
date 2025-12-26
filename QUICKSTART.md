# Quick Start Guide

Get the PDF Toolkit running in 5 minutes.

## Prerequisites

- **Node.js 18+** - [Download](https://nodejs.org/)
- **Docker Desktop** - [Download](https://www.docker.com/products/docker-desktop/)

## Installation

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd pdf-toolkit
npm install
```

### 2. Start Backend

```bash
docker-compose up -d
```

Wait ~30 seconds for services to start.

### 3. Verify Backend

```bash
curl http://localhost:8000/health
```

**Expected response:**
```json
{
  "status": "healthy",
  "ghostscript": true,
  "redis": true
}
```

### 4. Start Frontend

```bash
npm run dev
```

### 5. Open Browser

Navigate to: http://localhost:3000/tools?tool=compress

## First Compression

1. **Upload** a PDF file (drag & drop or click)
2. **Select quality**:
   - Best Quality (minimal compression)
   - Balanced (recommended)
   - Smallest (maximum compression)
3. **Click** "Process Files"
4. **Watch** real-time progress (0-100%)
5. **Download** compressed PDF

## Expected Results

| Original Size | Quality | Compressed Size | Savings |
|--------------|---------|-----------------|---------|
| 5 MB | Best | ~3.5 MB | 30% |
| 5 MB | Balanced | ~2 MB | 60% |
| 5 MB | Smallest | ~0.75 MB | 85% |

## Troubleshooting

### Backend Not Starting

```bash
# Check Docker is running
docker --version

# View logs
docker-compose logs -f

# Restart
docker-compose restart
```

### Port Already in Use

```bash
# Check what's using port 8000
netstat -ano | findstr :8000

# Change port in docker-compose.yml or kill the process
```

### Frontend Not Starting

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run dev
```

### Compression Fails

```bash
# Check backend health
curl http://localhost:8000/health

# Check logs
docker-compose logs pdf-processor

# Restart backend
docker-compose restart pdf-processor
```

## Next Steps

- Read [README.md](./README.md) for full documentation
- Read [DOCKER.md](./DOCKER.md) for Docker details
- Read [DEVELOPMENT.md](./DEVELOPMENT.md) for development guide

## Common Commands

```bash
# Backend
docker-compose up -d        # Start
docker-compose down         # Stop
docker-compose logs -f      # View logs
docker-compose restart      # Restart

# Frontend
npm run dev                 # Development
npm run build               # Production build
npm run start               # Production server
npm run lint                # Lint code
```

## File Structure

```
pdf-toolkit/
├── app/                    # Next.js pages and API
├── components/             # React components
├── services/               # Backend services
│   └── pdf-processor/     # Python compression service
├── docker-compose.yml      # Docker configuration
└── package.json           # Node dependencies
```

## What's Running

After successful setup:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Redis**: localhost:6379 (internal)

## Success Indicators

✅ `docker ps` shows 2 running containers
✅ `curl http://localhost:8000/health` returns "healthy"
✅ Frontend loads at http://localhost:3000
✅ Can upload and compress PDFs
✅ Download works with original filename + "_compressed"

## Getting Help

1. Check logs: `docker-compose logs -f`
2. Verify health: `curl http://localhost:8000/health`
3. Restart services: `docker-compose restart`
4. Read full docs: [README.md](./README.md)

---

**Setup time: ~5 minutes**
**No database required**
**No configuration needed**
