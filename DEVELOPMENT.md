# Development Guide

## Development Setup

### Prerequisites

- Node.js 18+
- Docker Desktop
- Git
- Code editor (VS Code recommended)

### Initial Setup

```bash
# Clone repository
git clone <repo-url>
cd pdf-toolkit

# Install dependencies
npm install

# Start backend
docker-compose up -d

# Start frontend
npm run dev
```

## Project Structure

```
pdf-toolkit/
├── app/
│   ├── api/                    # API routes
│   │   ├── compress/          # Compression endpoint
│   │   └── download/          # Download endpoint
│   ├── tools/                 # Tool pages
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Homepage
├── components/
│   ├── tools/                 # Tool components
│   │   ├── unified-tools-workspace.tsx  # Main workspace
│   │   └── file-upload.tsx    # Upload component
│   ├── home/                  # Homepage sections
│   └── ui/                    # Reusable components
├── services/
│   └── pdf-processor/         # Python backend
│       ├── main.py            # FastAPI app
│       ├── requirements.txt   # Python deps
│       └── Dockerfile         # Container
├── hooks/                     # React hooks
├── lib/                       # Utilities
│   ├── constants.tsx          # App constants
│   └── utils.ts               # Helper functions
├── types/                     # TypeScript types
├── docker-compose.yml         # Docker config
└── package.json              # Node deps
```

## Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations

### Backend
- **FastAPI** - Python web framework
- **Ghostscript** - PDF compression engine
- **pikepdf** - Fallback compression
- **Redis** - Job queue
- **Docker** - Containerization

## Development Workflow

### 1. Frontend Development

```bash
# Start dev server with hot reload
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Build for production
npm run build
```

### 2. Backend Development

```bash
# View logs
docker-compose logs -f pdf-processor

# Restart after changes
docker-compose build pdf-processor
docker-compose restart pdf-processor

# Access container shell
docker exec -it pdf-pdf-processor-1 /bin/bash

# Run Python directly (for testing)
cd services/pdf-processor
pip install -r requirements.txt
python main.py
```

### 3. Making Changes

#### Frontend Changes
- Edit files in `app/`, `components/`, `hooks/`, `lib/`
- Hot reload automatically updates browser
- No restart needed

#### Backend Changes
- Edit `services/pdf-processor/main.py`
- Rebuild container: `docker-compose build pdf-processor`
- Restart: `docker-compose restart pdf-processor`

## Adding New Features

### Add New PDF Tool

1. **Create API Route**
```typescript
// app/api/[tool-name]/route.ts
export async function POST(request: NextRequest) {
  // Handle upload and processing
}
```

2. **Add Tool Config**
```typescript
// lib/constants.tsx
export const TOOLS = [
  {
    id: 'new-tool',
    name: 'New Tool',
    description: 'Tool description',
    category: 'convert',
  },
]
```

3. **Update Workspace**
```typescript
// components/tools/unified-tools-workspace.tsx
const toolConfigs: Record<ToolType, ToolConfig> = {
  'new-tool': {
    accept: ['.pdf'],
    maxFiles: 5,
    settingsPanel: <YourSettings />
  }
}
```

4. **Add Backend Logic**
```python
# services/pdf-processor/main.py
@app.post("/new-tool")
async def new_tool_endpoint(request: ToolRequest):
    # Process files
    pass
```

## Code Style

### TypeScript

```typescript
// Use explicit types
interface Props {
  files: File[]
  onComplete: (result: Result) => void
}

// Use async/await
async function processFiles(files: File[]) {
  const result = await fetch('/api/compress')
  return result.json()
}

// Use functional components
export function Component({ files }: Props) {
  return <div>{files.length} files</div>
}
```

### Python

```python
# Use type hints
def compress_pdf(input_path: Path, output_path: Path) -> bool:
    pass

# Use async for I/O
async def process_job(job_id: str) -> JobStatus:
    pass

# Use Pydantic models
class JobRequest(BaseModel):
    job_id: str
    files: List[FileInfo]
```

## Testing

### Manual Testing

```bash
# 1. Start services
docker-compose up -d
npm run dev

# 2. Test compression
# - Upload PDF at http://localhost:3000/tools?tool=compress
# - Verify progress updates
# - Check download works
# - Verify filename is correct

# 3. Check logs
docker-compose logs -f pdf-processor
```

### API Testing

```bash
# Health check
curl http://localhost:8000/health

# Upload file
curl -X POST http://localhost:3000/api/compress \
  -F "files=@test.pdf" \
  -F "quality=balanced"

# Check status
curl http://localhost:3000/api/compress?jobId=<job-id>

# Download
curl http://localhost:3000/api/download/<job-id> -o compressed.pdf
```

## Debugging

### Frontend Debugging

```typescript
// Add console logs
console.log('📤 Uploading files:', files)

// Use React DevTools
// Install: https://react.dev/learn/react-developer-tools

// Check Network tab in browser DevTools
// - Verify API calls
// - Check request/response
```

### Backend Debugging

```python
# Add print statements
print(f"Processing job: {job_id}")

# Check logs
docker-compose logs -f pdf-processor

# Access container
docker exec -it pdf-pdf-processor-1 /bin/bash

# Check Redis
docker exec -it pdf-redis-1 redis-cli
> KEYS job:*
> GET job:<job-id>
```

## Environment Variables

### Development

```bash
# .env.local (optional)
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Production

```bash
# .env.production
NEXT_PUBLIC_API_URL=https://your-domain.com
```

## Performance Optimization

### Frontend

```typescript
// Use React.memo for expensive components
export const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{data}</div>
})

// Use useCallback for functions
const handleUpload = useCallback((files: File[]) => {
  // Process files
}, [])

// Use useMemo for expensive calculations
const stats = useMemo(() => {
  return calculateStats(data)
}, [data])
```

### Backend

```python
# Use async for I/O operations
async def compress_files(files: List[Path]):
    tasks = [compress_file(f) for f in files]
    return await asyncio.gather(*tasks)

# Use background tasks
@app.post("/compress")
async def compress(request: Request, background_tasks: BackgroundTasks):
    background_tasks.add_task(process_compression, request)
    return {"status": "queued"}
```

## Common Issues

### TypeScript Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Check types
npm run type-check
```

### Docker Issues

```bash
# Rebuild containers
docker-compose build --no-cache

# Remove all containers and volumes
docker-compose down -v

# Clean Docker system
docker system prune -a
```

### Redis Issues

```bash
# Check Redis connection
docker exec pdf-redis-1 redis-cli ping

# Clear Redis data
docker exec pdf-redis-1 redis-cli FLUSHALL

# Restart Redis
docker-compose restart redis
```

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-tool

# Make changes and commit
git add .
git commit -m "feat: add new PDF tool"

# Push to remote
git push origin feature/new-tool

# Create pull request
```

## Deployment

### Build for Production

```bash
# Build frontend
npm run build

# Test production build
npm run start

# Build backend
docker-compose build
```

### Deploy to Cloud

See [DOCKER.md](./DOCKER.md) for deployment options.

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev/)
- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [Ghostscript Docs](https://ghostscript.com/docs/)
- [Docker Docs](https://docs.docker.com/)

---

Happy coding! 🚀
