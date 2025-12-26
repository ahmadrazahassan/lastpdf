import os
import subprocess
import asyncio
import shutil
import zipfile
from pathlib import Path
from datetime import datetime, timedelta
from typing import List, Dict, Optional
from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import redis.asyncio as redis
import json
import pikepdf
from PIL import Image

app = FastAPI(title="PDF Compression Service")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Redis connection
redis_client: Optional[redis.Redis] = None

# Directories - Use /app paths inside Docker container
BASE_DIR = Path("/app")
UPLOAD_DIR = BASE_DIR / "uploads"
OUTPUT_DIR = BASE_DIR / "outputs"

# Models
class FileInfo(BaseModel):
    originalName: str
    filename: str
    size: int

class CompressionRequest(BaseModel):
    jobId: str
    files: List[FileInfo]
    quality: str
    settings: Dict

class MergeRequest(BaseModel):
    jobId: str
    files: List[FileInfo]

class JobStatus(BaseModel):
    jobId: str
    status: str
    progress: int
    message: str
    originalSize: Optional[int] = None
    compressedSize: Optional[int] = None
    compressionRatio: Optional[float] = None
    downloadUrl: Optional[str] = None
    originalFilename: Optional[str] = None
    fileCount: Optional[int] = None


@app.on_event("startup")
async def startup():
    global redis_client
    # Use environment variable for Redis URL (set in docker-compose.yml)
    redis_url = os.getenv("REDIS_URL", "redis://localhost:6379")
    redis_client = await redis.from_url(redis_url, decode_responses=True)
    
    # Ensure directories exist
    UPLOAD_DIR.mkdir(exist_ok=True)
    OUTPUT_DIR.mkdir(exist_ok=True)
    
    # Start cleanup task
    asyncio.create_task(cleanup_old_files())


@app.on_event("shutdown")
async def shutdown():
    if redis_client:
        await redis_client.close()


async def cleanup_old_files():
    """Delete files older than 24 hours"""
    while True:
        try:
            cutoff_time = datetime.now() - timedelta(hours=24)
            
            for directory in [UPLOAD_DIR, OUTPUT_DIR]:
                for item in directory.iterdir():
                    if item.is_dir():
                        item_time = datetime.fromtimestamp(item.stat().st_mtime)
                        if item_time < cutoff_time:
                            shutil.rmtree(item, ignore_errors=True)
                            print(f"Cleaned up: {item}")
            
            await asyncio.sleep(3600)  # Run every hour
        except Exception as e:
            print(f"Cleanup error: {e}")
            await asyncio.sleep(3600)


def compress_with_ghostscript(input_path: Path, output_path: Path, quality: str) -> bool:
    """
    Compress PDF using Ghostscript (industry standard)
    Used by Adobe, Google, and major PDF tools
    """
    # Ghostscript quality settings - more aggressive compression
    gs_settings = {
        'best-quality': '/printer',      # 300 DPI, good quality
        'balanced': '/ebook',             # 150 DPI, balanced
        'smallest': '/screen',            # 72 DPI, smallest size
    }
    
    gs_quality = gs_settings.get(quality, '/ebook')
    
    try:
        # Ghostscript command with aggressive compression
        cmd = [
            'gs',
            '-sDEVICE=pdfwrite',
            '-dCompatibilityLevel=1.4',
            f'-dPDFSETTINGS={gs_quality}',
            '-dNOPAUSE',
            '-dQUIET',
            '-dBATCH',
            '-dDetectDuplicateImages=true',
            '-dCompressFonts=true',
            '-dSubsetFonts=true',
            '-dEmbedAllFonts=false',
            '-dColorImageDownsampleType=/Bicubic',
            '-dColorImageResolution=150',
            '-dGrayImageDownsampleType=/Bicubic', 
            '-dGrayImageResolution=150',
            '-dMonoImageDownsampleType=/Bicubic',
            '-dMonoImageResolution=150',
            '-dDownsampleColorImages=true',
            '-dDownsampleGrayImages=true',
            '-dDownsampleMonoImages=true',
            '-dColorConversionStrategy=/sRGB',
            '-dConvertCMYKImagesToRGB=true',
            '-dAutoRotatePages=/None',
            '-dOptimize=true',
            f'-sOutputFile={output_path}',
            str(input_path)
        ]
        
        # Adjust resolution based on quality
        if quality == 'smallest':
            cmd[cmd.index('-dColorImageResolution=150')] = '-dColorImageResolution=72'
            cmd[cmd.index('-dGrayImageResolution=150')] = '-dGrayImageResolution=72'
            cmd[cmd.index('-dMonoImageResolution=150')] = '-dMonoImageResolution=72'
        elif quality == 'best-quality':
            cmd[cmd.index('-dColorImageResolution=150')] = '-dColorImageResolution=200'
            cmd[cmd.index('-dGrayImageResolution=150')] = '-dGrayImageResolution=200'
            cmd[cmd.index('-dMonoImageResolution=150')] = '-dMonoImageResolution=200'
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
        
        if result.returncode == 0 and output_path.exists():
            # Check if output is actually smaller
            input_size = input_path.stat().st_size
            output_size = output_path.stat().st_size
            
            if output_size >= input_size:
                # Ghostscript made it bigger - try more aggressive settings
                print(f"First pass increased size, trying more aggressive compression...")
                output_path.unlink()  # Delete the larger file
                
                # Try with screen quality (most aggressive)
                cmd_aggressive = [
                    'gs',
                    '-sDEVICE=pdfwrite',
                    '-dCompatibilityLevel=1.4',
                    '-dPDFSETTINGS=/screen',
                    '-dNOPAUSE',
                    '-dQUIET',
                    '-dBATCH',
                    '-dDetectDuplicateImages=true',
                    '-dCompressFonts=true',
                    '-dSubsetFonts=true',
                    '-dColorImageResolution=72',
                    '-dGrayImageResolution=72',
                    '-dMonoImageResolution=72',
                    '-dDownsampleColorImages=true',
                    '-dDownsampleGrayImages=true',
                    '-dDownsampleMonoImages=true',
                    '-dOptimize=true',
                    f'-sOutputFile={output_path}',
                    str(input_path)
                ]
                
                result2 = subprocess.run(cmd_aggressive, capture_output=True, text=True, timeout=300)
                
                if result2.returncode == 0 and output_path.exists():
                    output_size = output_path.stat().st_size
                    if output_size >= input_size:
                        # Still bigger - just copy original (already optimized)
                        print(f"PDF already optimized, copying original")
                        output_path.unlink()
                        import shutil
                        shutil.copy(input_path, output_path)
                    return True
                return False
            
            return True
        else:
            print(f"Ghostscript error: {result.stderr}")
            return False
            
    except subprocess.TimeoutExpired:
        print("Ghostscript timeout")
        return False
    except FileNotFoundError:
        print("Ghostscript not installed")
        return False
    except Exception as e:
        print(f"Ghostscript error: {e}")
        return False


def compress_with_pikepdf(input_path: Path, output_path: Path, quality: str) -> bool:
    """
    Fallback compression using pikepdf (pure Python)
    Fast and reliable for basic compression
    """
    try:
        with pikepdf.open(input_path) as pdf:
            # Compression settings based on quality
            if quality == 'smallest':
                pdf.save(
                    output_path,
                    compress_streams=True,
                    stream_decode_level=pikepdf.StreamDecodeLevel.generalized,
                    object_stream_mode=pikepdf.ObjectStreamMode.generate,
                    recompress_flate=True,
                )
            elif quality == 'balanced':
                pdf.save(
                    output_path,
                    compress_streams=True,
                    object_stream_mode=pikepdf.ObjectStreamMode.generate,
                )
            else:  # best-quality
                pdf.save(
                    output_path,
                    compress_streams=True,
                )
        
        return output_path.exists()
    except Exception as e:
        print(f"Pikepdf error: {e}")
        return False


async def update_job_status(job_id: str, status: JobStatus):
    """Update job status in Redis"""
    if redis_client:
        await redis_client.setex(
            f"job:{job_id}",
            86400,  # 24 hours TTL
            json.dumps(status.dict())
        )


async def compress_files(request: CompressionRequest):
    """Background task to compress PDF files"""
    job_id = request.jobId
    job_dir = UPLOAD_DIR / job_id
    output_dir = OUTPUT_DIR / job_id
    output_dir.mkdir(exist_ok=True)
    
    try:
        # Update status: processing
        await update_job_status(job_id, JobStatus(
            jobId=job_id,
            status="processing",
            progress=10,
            message="Starting compression..."
        ))
        
        compressed_files = []
        total_original_size = 0
        total_compressed_size = 0
        
        for idx, file_info in enumerate(request.files):
            input_path = job_dir / file_info.filename
            output_filename = f"compressed_{idx}.pdf"
            output_path = output_dir / output_filename
            
            # Get original size
            original_size = input_path.stat().st_size
            total_original_size += original_size
            
            # Try Ghostscript first (best quality)
            success = compress_with_ghostscript(input_path, output_path, request.quality)
            
            # Fallback to pikepdf if Ghostscript fails
            if not success:
                print(f"Falling back to pikepdf for {file_info.filename}")
                success = compress_with_pikepdf(input_path, output_path, request.quality)
            
            if not success:
                raise Exception(f"Failed to compress {file_info.filename}")
            
            # Get compressed size
            compressed_size = output_path.stat().st_size
            total_compressed_size += compressed_size
            
            compressed_files.append({
                'original': file_info.originalName,
                'compressed': output_filename,
                'originalSize': original_size,
                'compressedSize': compressed_size,
                'ratio': round((1 - compressed_size / original_size) * 100, 1)
            })
            
            # Update progress
            progress = 10 + int((idx + 1) / len(request.files) * 70)
            await update_job_status(job_id, JobStatus(
                jobId=job_id,
                status="processing",
                progress=progress,
                message=f"Compressed {idx + 1}/{len(request.files)} files"
            ))
        
        # For single file: return PDF directly, for multiple: return ZIP
        if len(request.files) == 1:
            # Single file - return the PDF directly
            compressed_file = compressed_files[0]
            output_file = output_dir / compressed_file['compressed']
            original_name = request.files[0].originalName
            
            await update_job_status(job_id, JobStatus(
                jobId=job_id,
                status="complete",
                progress=100,
                message="Compression complete!",
                originalSize=total_original_size,
                compressedSize=total_compressed_size,
                compressionRatio=round((1 - total_compressed_size / total_original_size) * 100, 1),
                downloadUrl=f"/api/download/{job_id}",
                originalFilename=original_name,
                fileCount=1
            ))
        else:
            # Multiple files - create ZIP
            await update_job_status(job_id, JobStatus(
                jobId=job_id,
                status="processing",
                progress=85,
                message="Creating archive..."
            ))
            
            zip_path = output_dir / "compressed.zip"
            with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
                for file_data in compressed_files:
                    file_path = output_dir / file_data['compressed']
                    zipf.write(file_path, file_data['original'])
            
            # Calculate compression ratio
            compression_ratio = round((1 - total_compressed_size / total_original_size) * 100, 1)
            
            # Update status: complete
            await update_job_status(job_id, JobStatus(
                jobId=job_id,
                status="complete",
                progress=100,
                message="Compression complete!",
                originalSize=total_original_size,
                compressedSize=total_compressed_size,
                compressionRatio=compression_ratio,
                downloadUrl=f"/api/download/{job_id}",
                fileCount=len(request.files)
            ))
        
    except Exception as e:
        print(f"Compression error: {e}")
        await update_job_status(job_id, JobStatus(
            jobId=job_id,
            status="error",
            progress=0,
            message=f"Compression failed: {str(e)}"
        ))


async def merge_pdfs(request: MergeRequest):
    """Background task to merge PDF files"""
    job_id = request.jobId
    job_dir = UPLOAD_DIR / job_id
    output_dir = OUTPUT_DIR / job_id
    output_dir.mkdir(exist_ok=True)
    
    try:
        # Update status: processing
        await update_job_status(job_id, JobStatus(
            jobId=job_id,
            status="processing",
            progress=20,
            message="Merging PDFs..."
        ))
        
        # Merge PDFs using pikepdf (fast and reliable)
        output_path = output_dir / "merged.pdf"
        merged_pdf = pikepdf.Pdf.new()
        
        total_size = 0
        total_pages = 0
        
        for idx, file_info in enumerate(request.files):
            input_path = job_dir / file_info.filename
            
            # Get file size
            total_size += input_path.stat().st_size
            
            # Open and append pages
            with pikepdf.open(input_path) as pdf:
                total_pages += len(pdf.pages)
                merged_pdf.pages.extend(pdf.pages)
            
            # Update progress
            progress = 20 + int((idx + 1) / len(request.files) * 60)
            await update_job_status(job_id, JobStatus(
                jobId=job_id,
                status="processing",
                progress=progress,
                message=f"Merged {idx + 1}/{len(request.files)} files"
            ))
        
        # Save merged PDF
        merged_pdf.save(output_path)
        merged_size = output_path.stat().st_size
        
        # Update status: complete
        await update_job_status(job_id, JobStatus(
            jobId=job_id,
            status="complete",
            progress=100,
            message="Merge complete!",
            originalSize=total_size,
            compressedSize=merged_size,
            downloadUrl=f"/api/download/{job_id}",
            originalFilename="merged.pdf",
            fileCount=len(request.files)
        ))
        
        print(f"✅ Merged {len(request.files)} PDFs ({total_pages} pages) -> {merged_size} bytes")
        
    except Exception as e:
        print(f"Merge error: {e}")
        await update_job_status(job_id, JobStatus(
            jobId=job_id,
            status="error",
            progress=0,
            message=f"Merge failed: {str(e)}"
        ))


@app.post("/compress")
async def compress_endpoint(request: CompressionRequest, background_tasks: BackgroundTasks):
    """Start PDF compression job"""
    # Add to background tasks
    background_tasks.add_task(compress_files, request)
    
    return {
        "jobId": request.jobId,
        "status": "queued",
        "message": "Compression job started"
    }


@app.post("/merge")
async def merge_endpoint(request: MergeRequest, background_tasks: BackgroundTasks):
    """Start PDF merge job"""
    # Add to background tasks
    background_tasks.add_task(merge_pdfs, request)
    
    return {
        "jobId": request.jobId,
        "status": "queued",
        "message": "Merge job started"
    }


@app.get("/status/{job_id}")
async def get_status(job_id: str):
    """Get job status"""
    if not redis_client:
        raise HTTPException(status_code=503, detail="Redis unavailable")
    
    status_data = await redis_client.get(f"job:{job_id}")
    
    if not status_data:
        raise HTTPException(status_code=404, detail="Job not found")
    
    return json.loads(status_data)


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    # Check if Ghostscript is available
    gs_available = False
    try:
        result = subprocess.run(['gs', '--version'], capture_output=True, timeout=5)
        gs_available = result.returncode == 0
    except:
        pass
    
    return {
        "status": "healthy",
        "ghostscript": gs_available,
        "redis": redis_client is not None
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
