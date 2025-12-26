# PDF Toolkit

A modern, production-ready PDF manipulation web application built with Next.js 15, React 18, and Ghostscript.

## Features

- **PDF Compression** - Reduce file size with 3 quality levels (Ghostscript-powered)
- **Real-time Progress** - Live compression status with smooth animations
- **Smart Downloads** - Single PDF or ZIP for multiple files
- **Compression Stats** - Shows original size, compressed size, and savings percentage
- **Modern UI** - Clean, professional design with Montserrat typography
- **No Database** - Stateless architecture, files auto-delete after 24 hours

## Tech Stack

**Frontend:**
- Next.js 15 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion

**Backend:**
- FastAPI (Python)
- Ghostscript (industry-standard PDF compression)
- pikepdf (fallback compression)
- Redis (job queue)
- Docker

## Quick Start

### Prerequisites

- Node.js 18+
- Docker Desktop

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start backend (Docker)
docker-compose up -d

# 3. Start frontend
npm run dev

# 4. Open browser
open http://localhost:3000
```

### Verify Backend

```bash
curl http://localhost:8000/health
# Should return: {"status":"healthy","ghostscript":true,"redis":true}
```

## Usage

1. Navigate to http://localhost:3000/tools?tool=compress
2. Upload a PDF file
3. Select quality level:
   - **Best Quality** (300 DPI) - 20-30% compression
   - **Balanced** (150 DPI) - 40-60% compression
   - **Smallest** (72 DPI) - 70-85% compression
4. Click "Process Files"
5. Download compressed PDF

## Project Structure

```
pdf-toolkit/
├── app/
│   ├── api/
│   │   ├── compress/route.ts      # Upload & compress endpoint
│   │   └── download/[jobId]/route.ts  # Download endpoint
│   ├── tools/                     # Tool pages
│   └── page.tsx                   # Homepage
├── components/
│   ├── tools/                     # Tool components
│   ├── home/                      # Homepage sections
│   └── ui/                        # Reusable UI components
├── services/
│   └── pdf-processor/             # Python backend
│       ├── main.py                # FastAPI application
│       ├── requirements.txt       # Python dependencies
│       └── Dockerfile             # Container config
├── hooks/                         # React hooks
├── lib/                           # Utilities
├── docker-compose.yml             # Service orchestration
└── package.json                   # Node dependencies
```

## Development

### Commands

```bash
# Frontend
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run type-check       # TypeScript check

# Backend
docker-compose up -d     # Start services
docker-compose down      # Stop services
docker-compose logs -f   # View logs
docker-compose restart   # Restart services
```

### Environment Variables

Copy `.env.example` to `.env` (optional - not required for basic usage):

```bash
cp .env.example .env
```

## Architecture

```
User Browser
    ↓
Next.js Frontend (React + Tailwind)
    ↓
API Routes (/api/compress, /api/download)
    ↓
Python Backend (FastAPI + Ghostscript)
    ↓
Redis (Job Queue)
    ↓
Temporary File Storage (24h auto-delete)
```

## Compression Quality

| Quality | DPI | Compression | Use Case |
|---------|-----|-------------|----------|
| Best Quality | 300 | 20-30% | Professional documents, printing |
| Balanced | 150 | 40-60% | Web viewing, digital sharing |
| Smallest | 72 | 70-85% | Email attachments, previews |

## API Endpoints

### POST /api/compress
Upload and compress PDF files

**Request:**
```typescript
FormData {
  files: File[]
  quality: 'best-quality' | 'balanced' | 'smallest'
}
```

**Response:**
```json
{
  "success": true,
  "jobId": "uuid",
  "message": "Compression started"
}
```

### GET /api/compress?jobId={id}
Check compression status

**Response:**
```json
{
  "jobId": "uuid",
  "status": "complete",
  "progress": 100,
  "originalSize": 5242880,
  "compressedSize": 1048576,
  "compressionRatio": 80.0,
  "downloadUrl": "/api/download/uuid"
}
```

### GET /api/download/{jobId}
Download compressed file(s)

## Deployment

See [DOCKER.md](./DOCKER.md) for Docker deployment details.

## Performance

- **Compression Speed**: 1-3 seconds per MB
- **Concurrent Jobs**: Unlimited (async processing)
- **Max File Size**: 100MB (configurable)
- **File Retention**: 24 hours (auto-delete)

## Security

- Files processed locally and auto-deleted after 24 hours
- No user data stored or tracked
- No database - completely stateless
- Privacy-first architecture

## License

MIT

## Support

For issues and questions, please open a GitHub issue.

---

Built with ❤️ using enterprise-grade open source tools
