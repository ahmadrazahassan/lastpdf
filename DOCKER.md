# Docker Setup Guide

## Overview

The PDF Toolkit backend runs in Docker containers for consistent, isolated execution across all environments.

## Services

### 1. Redis
- **Image**: `redis:7-alpine`
- **Port**: 6379
- **Purpose**: Job queue and status tracking
- **Data**: Persisted in Docker volume
- **TTL**: 24 hours (auto-cleanup)

### 2. PDF Processor
- **Base**: `python:3.11-slim`
- **Port**: 8000
- **Components**:
  - FastAPI web server
  - Ghostscript (PDF compression)
  - pikepdf (fallback compression)
  - Python dependencies
- **Volumes**:
  - `./uploads` → `/app/uploads` (input files)
  - `./outputs` → `/app/outputs` (compressed files)

## Quick Start

### Start Services

```bash
docker-compose up -d
```

### Stop Services

```bash
docker-compose down
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f pdf-processor
docker-compose logs -f redis
```

### Restart Services

```bash
docker-compose restart
```

### Rebuild After Code Changes

```bash
docker-compose build pdf-processor
docker-compose restart pdf-processor
```

## Health Checks

### Backend Health

```bash
curl http://localhost:8000/health
```

**Expected Response:**
```json
{
  "status": "healthy",
  "ghostscript": true,
  "redis": true
}
```

### Redis Health

```bash
docker exec pdf-redis-1 redis-cli ping
```

**Expected Response:**
```
PONG
```

### Container Status

```bash
docker ps
```

**Expected Output:**
```
CONTAINER ID   IMAGE              STATUS
abc123         redis:7-alpine     Up 5 minutes (healthy)
def456         pdf-pdf-processor  Up 5 minutes (healthy)
```

## Configuration

### Environment Variables

Set in `docker-compose.yml`:

```yaml
environment:
  - REDIS_URL=redis://redis:6379
```

### Resource Limits

Add to `docker-compose.yml`:

```yaml
services:
  pdf-processor:
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 2G
```

### Port Changes

Modify in `docker-compose.yml`:

```yaml
ports:
  - "8001:8000"  # Change host port to 8001
```

## Volumes

### Data Persistence

```bash
# List volumes
docker volume ls

# Inspect volume
docker volume inspect pdf_redis_data

# Remove volume (deletes data)
docker volume rm pdf_redis_data
```

### File Storage

- **Uploads**: `./uploads/{jobId}/` - Input PDFs
- **Outputs**: `./outputs/{jobId}/` - Compressed PDFs
- **Auto-cleanup**: Files deleted after 24 hours

## Troubleshooting

### Container Won't Start

```bash
# Check logs
docker-compose logs pdf-processor

# Rebuild
docker-compose build --no-cache pdf-processor
docker-compose up -d
```

### Port Already in Use

```bash
# Find process using port
netstat -ano | findstr :8000

# Kill process or change port in docker-compose.yml
```

### Redis Connection Failed

```bash
# Restart Redis
docker-compose restart redis

# Check Redis logs
docker-compose logs redis
```

### Ghostscript Not Available

```bash
# Check if Ghostscript is installed in container
docker exec pdf-pdf-processor-1 gs --version

# Rebuild if missing
docker-compose build --no-cache pdf-processor
```

### Out of Disk Space

```bash
# Clean up old containers and images
docker system prune -a

# Remove unused volumes
docker volume prune
```

## Production Deployment

### Docker Compose Production

```yaml
version: '3.8'

services:
  redis:
    image: redis:7-alpine
    restart: always
    volumes:
      - redis_data:/data
    networks:
      - pdf-network

  pdf-processor:
    build: ./services/pdf-processor
    restart: always
    environment:
      - REDIS_URL=redis://redis:6379
    volumes:
      - ./uploads:/app/uploads
      - ./outputs:/app/outputs
    networks:
      - pdf-network
    depends_on:
      - redis

  nginx:
    image: nginx:alpine
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    networks:
      - pdf-network
    depends_on:
      - pdf-processor

networks:
  pdf-network:
    driver: bridge

volumes:
  redis_data:
```

### Scaling

```bash
# Run multiple PDF processor instances
docker-compose up -d --scale pdf-processor=3
```

### Monitoring

```bash
# Container stats
docker stats

# Resource usage
docker-compose top
```

## Security

### Best Practices

1. **Don't expose Redis** - Keep it internal to Docker network
2. **Use secrets** - Store sensitive data in Docker secrets
3. **Update regularly** - Keep base images updated
4. **Limit resources** - Set CPU and memory limits
5. **Network isolation** - Use Docker networks

### Example with Secrets

```yaml
services:
  pdf-processor:
    secrets:
      - redis_password
    environment:
      - REDIS_PASSWORD_FILE=/run/secrets/redis_password

secrets:
  redis_password:
    file: ./secrets/redis_password.txt
```

## Backup

### Redis Data

```bash
# Backup
docker exec pdf-redis-1 redis-cli SAVE
docker cp pdf-redis-1:/data/dump.rdb ./backup/

# Restore
docker cp ./backup/dump.rdb pdf-redis-1:/data/
docker-compose restart redis
```

### Volumes

```bash
# Backup volume
docker run --rm -v pdf_redis_data:/data -v $(pwd):/backup alpine tar czf /backup/redis-backup.tar.gz /data

# Restore volume
docker run --rm -v pdf_redis_data:/data -v $(pwd):/backup alpine tar xzf /backup/redis-backup.tar.gz -C /
```

## Performance Tuning

### Redis

```yaml
redis:
  command: redis-server --maxmemory 256mb --maxmemory-policy allkeys-lru
```

### PDF Processor

```yaml
pdf-processor:
  environment:
    - WORKERS=4  # Number of Uvicorn workers
```

## Development vs Production

### Development

```bash
# Use docker-compose.yml
docker-compose up -d
```

### Production

```bash
# Use docker-compose.prod.yml
docker-compose -f docker-compose.prod.yml up -d
```

## Useful Commands

```bash
# Remove all stopped containers
docker container prune

# Remove all unused images
docker image prune -a

# Remove all unused volumes
docker volume prune

# Complete cleanup
docker system prune -a --volumes

# Export container as image
docker commit pdf-pdf-processor-1 my-pdf-processor:v1

# Save image to file
docker save my-pdf-processor:v1 > pdf-processor.tar

# Load image from file
docker load < pdf-processor.tar
```

---

For more information, see the [official Docker documentation](https://docs.docker.com/).
