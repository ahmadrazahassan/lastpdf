# Design Document

## Overview

The PDF Toolkit SaaS is a production-grade full-stack web application built with Next.js 15, React 18, TypeScript, and Tailwind CSS. The system provides 12 PDF manipulation tools through a modern, minimal interface with a strict brand system. The architecture follows a background job processing model where file uploads create asynchronous jobs that are processed independently from HTTP requests. The application features passwordless authentication, tiered access control, automatic file cleanup, and comprehensive observability.

The design emphasizes performance (Core Web Vitals), accessibility (WCAG AA), and security (virus scanning, rate limiting, signed downloads). The UI uses a unique aesthetic with pill-shaped buttons and tabs, a capsule rail header, and a stacked utility footer, all rendered in a carefully controlled color palette without gradients or flashy effects.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Client Layer                         │
│  Next.js 15 App Router (React 18 + TypeScript + Tailwind)  │
│                                                              │
│  Pages: Home, 12 Tool Pages, Workspace, Auth, Pricing, etc. │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   │ HTTP/Server Actions
                   │
┌──────────────────▼──────────────────────────────────────────┐
│                      Application Layer                       │
│                                                              │
│  ┌────────────┐  ┌──────────────┐  ┌───────────────┐      │
│  │   Auth     │  │  File Upload │  │  Job Manager  │      │
│  │  Service   │  │   Service    │  │   Service     │      │
│  └────────────┘  └──────────────┘  └───────────────┘      │
│                                                              │
│  ┌────────────┐  ┌──────────────┐  ┌───────────────┐      │
│  │  Rate      │  │   Virus      │  │   Download    │      │
│  │  Limiter   │  │   Scanner    │  │   Service     │      │
│  └────────────┘  └──────────────┘  └───────────────┘      │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   │
┌──────────────────▼──────────────────────────────────────────┐
│                     Processing Layer                         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Job Queue (In-Process/Redis)          │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────┐  ┌──────────────┐  ┌───────────────┐      │
│  │   PDF      │  │  Conversion  │  │   Image       │      │
│  │ Processor  │  │   Engine     │  │  Processor    │      │
│  └────────────┘  └──────────────┘  └───────────────┘      │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   │
┌──────────────────▼──────────────────────────────────────────┐
│                       Storage Layer                          │
│                                                              │
│  ┌────────────┐  ┌──────────────┐  ┌───────────────┐      │
│  │ Database   │  │  File        │  │   Cache       │      │
│  │ (Postgres) │  │  Storage     │  │   (Redis)     │      │
│  │            │  │  (S3/Local)  │  │               │      │
│  └────────────┘  └──────────────┘  └───────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

### Technology Stack

- **Frontend Framework**: Next.js 15 with App Router
- **UI Library**: React 18
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with custom configuration
- **Fonts**: Google Fonts (DM Sans, Nunito Sans, Saira, Bebas Neue, Geom with fallback)
- **Database**: PostgreSQL with Prisma ORM
- **File Storage**: S3-compatible storage (AWS S3 or local filesystem in dev)
- **Cache/Queue**: Redis (or in-memory for development)
- **PDF Processing**: pdf-lib for merge/split/edit, sharp for image operations
- **Office Conversions**: LibreOffice headless or cloud conversion API
- **Authentication**: NextAuth.js with email provider
- **Virus Scanning**: ClamAV or cloud scanning service
- **Logging**: Pino for structured logging
- **Event Tracking**: Custom event emitter with pluggable backends

### Deployment Architecture

- **Hosting**: Vercel or self-hosted Node.js
- **Database**: Managed PostgreSQL (Vercel Postgres, Supabase, or RDS)
- **File Storage**: AWS S3 or Cloudflare R2
- **Cache/Queue**: Managed Redis (Upstash, Redis Cloud)
- **Background Jobs**: Separate worker process or serverless functions
- **CDN**: Vercel Edge Network or CloudFront

## Components and Interfaces

### Core Components

#### 1. File Upload Component

**Purpose**: Handles drag-and-drop and click-to-upload file selection with validation.

**Props**:
```typescript
interface FileUploadProps {
  accept: string[];              // Accepted MIME types
  maxSize: number;               // Max file size in bytes
  maxFiles?: number;             // Max number of files (default: 1)
  onFilesSelected: (files: File[]) => void;
  onError: (error: FileUploadError) => void;
  disabled?: boolean;
}

interface FileUploadError {
  type: 'invalid-type' | 'too-large' | 'too-many' | 'scan-failed';
  message: string;
  filename?: string;
}
```

**Behavior**:
- Highlights dropzone on drag-over
- Validates file type using MIME type sniffing (not just extension)
- Validates file size before acceptance
- Triggers virus scan before calling onFilesSelected
- Displays clear error messages for validation failures

#### 2. Job Progress Component

**Purpose**: Displays real-time progress for processing jobs.

**Props**:
```typescript
interface JobProgressProps {
  jobId: string;
  onComplete: (result: JobResult) => void;
  onError: (error: JobError) => void;
  onCancel?: () => void;
}

interface JobResult {
  jobId: string;
  outputFiles: OutputFile[];
  metadata: Record<string, any>;
}

interface OutputFile {
  filename: string;
  downloadUrl: string;
  size: number;
  expiresAt: Date;
}
```

**Behavior**:
- Polls job status every 2 seconds
- Displays step indicator (uploading → processing → finalizing)
- Shows percentage progress when available
- Provides cancel button that terminates the job
- Transitions to result view on completion

#### 3. Tool Settings Panel Component

**Purpose**: Displays tool-specific configuration options.

**Props**:
```typescript
interface ToolSettingsPanelProps {
  tool: ToolType;
  settings: ToolSettings;
  onSettingsChange: (settings: ToolSettings) => void;
}

type ToolType = 'merge' | 'split' | 'compress' | 'pdf-to-word' | 
                'word-to-pdf' | 'pdf-to-ppt' | 'ppt-to-pdf' | 
                'pdf-to-excel' | 'excel-to-pdf' | 'edit' | 
                'pdf-to-jpg' | 'jpg-to-pdf';

type ToolSettings = 
  | CompressSettings 
  | SplitSettings 
  | MergeSettings 
  | ConversionSettings 
  | EditSettings 
  | ImageSettings;
```

**Behavior**:
- Renders tool-specific controls
- Validates settings before allowing submission
- Displays fidelity notes for conversions
- Provides preset options where applicable

#### 4. Workspace Job List Component

**Purpose**: Displays user's job history with status and actions.

**Props**:
```typescript
interface WorkspaceJobListProps {
  userId: string;
  onJobClick: (jobId: string) => void;
}

interface JobListItem {
  id: string;
  tool: ToolType;
  inputFilename: string;
  status: 'queued' | 'processing' | 'done' | 'failed';
  createdAt: Date;
  completedAt?: Date;
}
```

**Behavior**:
- Fetches jobs sorted by createdAt descending
- Updates status in real-time for active jobs
- Opens details drawer on click
- Provides re-run and delete actions

#### 5. Capsule Rail Header Component

**Purpose**: Unique pill-shaped navigation header with scroll behavior.

**Props**:
```typescript
interface CapsuleRailHeaderProps {
  isAuthenticated: boolean;
  userName?: string;
}
```

**Behavior**:
- Displays slim pill container with border
- Shows wordmark (left), pill tabs (middle), CTA buttons (right)
- Becomes sticky on scroll with tighter appearance
- Collapses to menu button on mobile
- Maintains #F0E491 background without blur

#### 6. Pill Button Component

**Purpose**: Reusable pill-shaped button following brand system.

**Props**:
```typescript
interface PillButtonProps {
  variant: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}
```

**Styling**:
- Primary: #BBC863 background, white text
- Secondary: #658C58 background, white text
- Ghost: transparent background, #31694E text with border
- Full border-radius for capsule shape
- Hover states with subtle transitions (150-250ms)

#### 7. Pill Tab Component

**Purpose**: Segmented control for filtering and navigation.

**Props**:
```typescript
interface PillTabProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

interface TabItem {
  id: string;
  label: string;
  count?: number;
}
```

**Behavior**:
- Renders tabs in pill-shaped container
- Highlights active tab with background color
- Smooth transition between tabs
- Keyboard navigation support

### Service Interfaces

#### File Upload Service

```typescript
interface FileUploadService {
  uploadFile(file: File, userId?: string): Promise<UploadResult>;
  validateFile(file: File): Promise<ValidationResult>;
  scanFile(fileId: string): Promise<ScanResult>;
}

interface UploadResult {
  fileId: string;
  filename: string;
  size: number;
  mimeType: string;
  uploadedAt: Date;
}

interface ValidationResult {
  valid: boolean;
  error?: FileUploadError;
}

interface ScanResult {
  clean: boolean;
  threats?: string[];
}
```

#### Job Manager Service

```typescript
interface JobManagerService {
  createJob(params: CreateJobParams): Promise<Job>;
  getJob(jobId: string): Promise<Job>;
  cancelJob(jobId: string): Promise<void>;
  listJobs(userId: string, limit?: number): Promise<Job[]>;
  deleteJob(jobId: string, userId: string): Promise<void>;
  rerunJob(jobId: string, userId: string): Promise<Job>;
}

interface CreateJobParams {
  tool: ToolType;
  inputFileIds: string[];
  settings: ToolSettings;
  userId?: string;
  sessionId?: string;
}

interface Job {
  id: string;
  tool: ToolType;
  status: JobStatus;
  inputFiles: FileReference[];
  outputFiles: FileReference[];
  settings: ToolSettings;
  progress: number;
  error?: string;
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  userId?: string;
}

type JobStatus = 'queued' | 'processing' | 'done' | 'failed' | 'cancelled';
```

#### PDF Processor Service

```typescript
interface PDFProcessorService {
  mergePDFs(fileIds: string[], settings: MergeSettings): Promise<string>;
  splitPDF(fileId: string, settings: SplitSettings): Promise<string[]>;
  compressPDF(fileId: string, settings: CompressSettings): Promise<string>;
  editPDF(fileId: string, operations: EditOperation[]): Promise<string>;
}

interface MergeSettings {
  order: string[];  // Array of fileIds in desired order
}

interface SplitSettings {
  mode: 'by-range' | 'extract-pages';
  ranges?: PageRange[];
  pages?: number[];
}

interface PageRange {
  start: number;
  end: number;
}

interface CompressSettings {
  preset: 'balanced' | 'smallest' | 'best-quality';
}

type EditOperation = 
  | { type: 'reorder'; pages: number[] }
  | { type: 'rotate'; page: number; degrees: 90 | 180 | 270 }
  | { type: 'delete'; pages: number[] }
  | { type: 'add-text'; page: number; text: string; x: number; y: number; fontSize: number }
  | { type: 'add-shape'; page: number; shape: 'rectangle' | 'circle'; x: number; y: number; width: number; height: number }
  | { type: 'watermark'; text: string; opacity: number; position: 'center' | 'top-right' | 'bottom-right' }
  | { type: 'metadata'; title?: string; author?: string; subject?: string };
```

#### Conversion Engine Service

```typescript
interface ConversionEngineService {
  pdfToWord(fileId: string): Promise<string>;
  wordToPDF(fileId: string): Promise<string>;
  pdfToPowerPoint(fileId: string): Promise<string>;
  powerPointToPDF(fileId: string): Promise<string>;
  pdfToExcel(fileId: string): Promise<string>;
  excelToPDF(fileId: string): Promise<string>;
}
```

#### Image Processor Service

```typescript
interface ImageProcessorService {
  pdfToJPG(fileId: string, settings: PDFToJPGSettings): Promise<string[]>;
  jpgToPDF(fileIds: string[], settings: JPGToPDFSettings): Promise<string>;
}

interface PDFToJPGSettings {
  quality: number;  // 60-100
  pages?: number[]; // Specific pages or all
}

interface JPGToPDFSettings {
  preserveAspectRatio: boolean;
  pageSize?: 'A4' | 'letter' | 'original';
}
```

#### Download Service

```typescript
interface DownloadService {
  generateSignedUrl(fileId: string, expiresIn: number): Promise<string>;
  verifySignedUrl(url: string): Promise<boolean>;
  serveFile(fileId: string, signature: string): Promise<ReadableStream>;
}
```

#### Auth Service

```typescript
interface AuthService {
  sendMagicLink(email: string): Promise<void>;
  verifyMagicLink(token: string): Promise<User>;
  signInWithPassword(email: string, password: string): Promise<User>;
  signUp(email: string, password: string): Promise<User>;
  signOut(userId: string): Promise<void>;
}

interface User {
  id: string;
  email: string;
  tier: 'free' | 'pro' | 'team';
  createdAt: Date;
}
```

#### Rate Limiter Service

```typescript
interface RateLimiterService {
  checkLimit(key: string, limit: number, window: number): Promise<RateLimitResult>;
  incrementCounter(key: string, window: number): Promise<void>;
}

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: Date;
}
```

## Data Models

### Database Schema

#### Users Table

```typescript
interface UserModel {
  id: string;                    // UUID
  email: string;                 // Unique
  passwordHash?: string;         // Nullable for magic link only
  tier: 'free' | 'pro' | 'team';
  createdAt: Date;
  updatedAt: Date;
}
```

#### Jobs Table

```typescript
interface JobModel {
  id: string;                    // UUID
  userId?: string;               // Nullable for anonymous users
  sessionId?: string;            // For anonymous tracking
  tool: ToolType;
  status: JobStatus;
  inputFileIds: string[];        // JSON array
  outputFileIds: string[];       // JSON array
  settings: any;                 // JSON
  progress: number;              // 0-100
  error?: string;
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  expiresAt: Date;               // For automatic cleanup
}
```

#### Files Table

```typescript
interface FileModel {
  id: string;                    // UUID
  filename: string;
  originalFilename: string;
  mimeType: string;
  size: number;
  storageKey: string;            // S3 key or filesystem path
  userId?: string;
  sessionId?: string;
  scanStatus: 'pending' | 'clean' | 'infected';
  scanResult?: string;
  createdAt: Date;
  expiresAt: Date;               // For automatic cleanup
}
```

#### Sessions Table (for anonymous users)

```typescript
interface SessionModel {
  id: string;                    // UUID
  ipAddress: string;
  userAgent: string;
  conversionCount: number;       // Track usage limits
  createdAt: Date;
  expiresAt: Date;
}
```

#### Rate Limits Table

```typescript
interface RateLimitModel {
  key: string;                   // IP or userId
  counter: number;
  windowStart: Date;
  expiresAt: Date;
}
```

### File System Structure

```
storage/
├── uploads/
│   └── {userId or sessionId}/
│       └── {fileId}.{ext}
└── outputs/
    └── {jobId}/
        └── {outputFileId}.{ext}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Core Correctness Properties

Based on the requirements analysis, the following properties must hold for the system to be considered correct:

**Property 1: File validation consistency**
*For any* uploaded file, if the file passes MIME type validation and size validation, then the system should accept the file for processing.
**Validates: Requirements 1.4, 2.1, 2.2**

**Property 2: Job state transitions**
*For any* job, the status transitions must follow the valid state machine: queued → processing → (done | failed | cancelled), and no other transitions are allowed.
**Validates: Requirements 32.2, 32.3, 32.4**

**Property 3: Signed URL expiration**
*For any* generated signed download URL, accessing the URL after the expiration time should result in a 403 error.
**Validates: Requirements 18.3, 18.4**

**Property 4: File cleanup timing**
*For any* uploaded file, if the file's expiresAt timestamp has passed, then the cleanup job should delete both the file and its metadata.
**Validates: Requirements 17.2, 17.3**

**Property 5: Rate limit enforcement**
*For any* IP address or user, if the request count exceeds the configured limit within the time window, then subsequent requests should receive a 429 status code.
**Validates: Requirements 20.2, 20.3**

**Property 6: Session conversion limits**
*For any* anonymous session, the total number of completed conversions should never exceed 2.
**Validates: Requirements 14.1, 14.2**

**Property 7: Job cancellation cleanup**
*For any* cancelled job, the system should remove all temporary files within 5 seconds of cancellation.
**Validates: Requirements 4.4**

**Property 8: Merge order preservation**
*For any* merge operation with files in a specified order, the output PDF should contain pages in exactly that order.
**Validates: Requirements 7.4, 7.5**

**Property 9: Split page extraction**
*For any* split operation with selected page ranges, the output PDFs should contain only the pages specified in those ranges.
**Validates: Requirements 8.4, 8.5**

**Property 10: Compression ratio achievement**
*For any* PDF compressed with the "Smallest" preset, the output file size should be at most 50% of the input file size for typical documents.
**Validates: Requirements 9.4**

**Property 11: Authentication token expiration**
*For any* magic link token, attempting to authenticate with an expired token should result in rejection and a prompt to request a new link.
**Validates: Requirements 13.4**

**Property 12: Idempotency key uniqueness**
*For any* job submission with an idempotency key, if a duplicate submission is detected, the system should return the existing job ID without creating a new job.
**Validates: Requirements 33.3**

**Property 13: Real-time status updates**
*For any* job in queued or processing state, the workspace should display status updates without requiring a page refresh.
**Validates: Requirements 15.4**

**Property 14: Download link validity period**
*For any* signed download link, the link should remain valid for exactly 24 hours from generation.
**Validates: Requirements 5.2, 18.4**

**Property 15: Virus scan blocking**
*For any* uploaded file that fails virus scanning, the system should reject the file and prevent it from entering the processing pipeline.
**Validates: Requirements 19.2, 19.4**

## Error Handling

### Error Categories

1. **Validation Errors**: File type mismatch, size exceeded, unsupported format
2. **Processing Errors**: Conversion failure, corrupted file, library errors
3. **System Errors**: Database connection, storage failure, queue unavailable
4. **Security Errors**: Virus detected, rate limit exceeded, invalid signature
5. **Network Errors**: Connection timeout, request aborted, offline

### Error Handling Strategy

**Client-Side**:
- Display user-friendly error messages with actionable guidance
- Provide retry buttons with exponential backoff for transient errors
- Show offline indicators when network connectivity is lost
- Validate inputs before submission to catch errors early

**Server-Side**:
- Wrap all async operations in try-catch blocks
- Use error boundaries in React components
- Log errors with sufficient context (job ID, user ID, file metadata)
- Return appropriate HTTP status codes (400, 403, 429, 500)
- Never expose sensitive data or stack traces to clients

**Retry Logic**:
- Implement exponential backoff: 1s, 2s, 4s, 8s, 16s
- Maximum 5 retry attempts for transient errors
- Do not retry validation or security errors
- Queue jobs for retry when services are temporarily unavailable

### Error Response Format

```typescript
interface ErrorResponse {
  error: {
    code: string;           // Machine-readable error code
    message: string;        // User-friendly message
    details?: any;          // Additional context
    retryable: boolean;     // Whether retry is recommended
    retryAfter?: number;    // Seconds to wait before retry
  };
}
```

## Testing Strategy

### Unit Testing

**Scope**: Individual functions, components, and services

**Tools**: Jest, React Testing Library

**Coverage**:
- File validation logic (MIME type sniffing, size checks)
- Job state machine transitions
- URL signing and verification
- Rate limiting calculations
- Date/time calculations for expiration
- Component rendering and user interactions
- Form validation and error display

**Examples**:
- Test that invalid MIME types are rejected
- Test that job status transitions follow the state machine
- Test that signed URLs expire correctly
- Test that rate limits are enforced per IP/user
- Test that pill buttons render with correct variants
- Test that dropzone highlights on drag-over

### Property-Based Testing

**Scope**: Universal properties that should hold across all inputs

**Tools**: fast-check (JavaScript property-based testing library)

**Configuration**: Minimum 100 iterations per property test

**Coverage**:
- Property 1: File validation consistency
- Property 2: Job state transitions
- Property 3: Signed URL expiration
- Property 4: File cleanup timing
- Property 5: Rate limit enforcement
- Property 6: Session conversion limits
- Property 7: Job cancellation cleanup
- Property 8: Merge order preservation
- Property 9: Split page extraction
- Property 10: Compression ratio achievement
- Property 11: Authentication token expiration
- Property 12: Idempotency key uniqueness
- Property 13: Real-time status updates
- Property 14: Download link validity period
- Property 15: Virus scan blocking

**Test Format**: Each property-based test must include a comment tag:
```typescript
// Feature: pdf-toolkit-saas, Property 1: File validation consistency
test('file validation accepts valid files', () => {
  fc.assert(
    fc.property(
      fc.record({
        content: fc.uint8Array({ minLength: 1, maxLength: 10485760 }),
        mimeType: fc.constantFrom('application/pdf', 'image/jpeg'),
        size: fc.integer({ min: 1, max: 10485760 })
      }),
      async (file) => {
        const result = await validateFile(file);
        expect(result.valid).toBe(true);
      }
    ),
    { numRuns: 100 }
  );
});
```

### Integration Testing

**Scope**: End-to-end workflows across multiple components

**Tools**: Playwright or Cypress

**Coverage**:
- Complete file upload → processing → download workflow
- Authentication flow (magic link and password)
- Job cancellation and cleanup
- Workspace job list with real-time updates
- Tool-specific workflows (merge, split, compress, convert, edit)
- Error scenarios (invalid files, network failures, rate limits)

### Performance Testing

**Scope**: Core Web Vitals and system performance

**Metrics**:
- Largest Contentful Paint (LCP) < 2.5s
- First Input Delay (FID) < 100ms
- Cumulative Layout Shift (CLS) < 0.1
- Time to Interactive (TTI) < 3.5s
- Job processing time per tool type
- Database query performance
- File upload/download speeds

**Tools**: Lighthouse, WebPageTest, custom performance monitoring

## Security Considerations

### File Upload Security

1. **MIME Type Sniffing**: Validate file content by examining headers, not just extensions
2. **Virus Scanning**: Scan all uploaded files before processing
3. **Size Limits**: Enforce strict file size limits based on user tier
4. **Temporary Storage**: Store uploaded files with expiration timestamps
5. **Isolated Processing**: Process files in isolated environments

### Authentication Security

1. **Password Hashing**: Use bcrypt with minimum 12 rounds
2. **Magic Link Expiration**: Time-limited tokens (15 minutes)
3. **Session Management**: Secure HTTP-only cookies
4. **CSRF Protection**: Built-in Next.js CSRF protection
5. **Rate Limiting**: Limit authentication attempts per IP

### Download Security

1. **Signed URLs**: Cryptographically signed download links
2. **Expiration**: 24-hour validity period
3. **User Verification**: Verify user ownership before serving files
4. **Logging**: Log all download events with user ID and timestamp
5. **No Directory Traversal**: Validate file paths to prevent traversal attacks

### API Security

1. **Rate Limiting**: Per-IP and per-user limits
2. **Input Validation**: Validate all inputs on server-side
3. **SQL Injection Prevention**: Use parameterized queries (Prisma ORM)
4. **XSS Prevention**: Sanitize user inputs, use React's built-in escaping
5. **CORS**: Configure appropriate CORS policies

### Data Privacy

1. **Automatic Deletion**: Delete files after 24 hours
2. **No Permanent Storage**: Don't store files without user consent
3. **Encryption in Transit**: HTTPS for all connections
4. **No Data Selling**: Never sell or share user documents
5. **Minimal Logging**: Don't log file contents or sensitive data

## Observability

### Logging

**Log Levels**: ERROR, WARN, INFO, DEBUG

**Structured Logging**: Use Pino for JSON-formatted logs

**Log Content**:
- Job lifecycle events (created, started, completed, failed)
- Authentication events (sign-in, sign-up, sign-out)
- File operations (upload, download, delete)
- Error details (message, stack trace, context)
- Performance metrics (processing time, file sizes)

**Sensitive Data**: Never log file contents, passwords, or tokens

### Event Tracking

**Events to Track**:
- Page views (page name, timestamp)
- Job started (tool name, user tier)
- Job completed (tool name, duration, file size)
- Job failed (tool name, error category)
- User registration (authentication method)
- Download initiated (file ID, user ID)
- Rate limit exceeded (IP, endpoint)

**Event Format**:
```typescript
interface Event {
  type: string;
  timestamp: Date;
  userId?: string;
  sessionId?: string;
  properties: Record<string, any>;
}
```

### Monitoring

**Metrics to Monitor**:
- Job queue length and processing rate
- Job success/failure rates per tool
- Average processing time per tool
- File storage usage
- Database connection pool utilization
- API response times
- Error rates by endpoint
- Rate limit hit rates

**Alerting**:
- Job queue backlog exceeds threshold
- Error rate exceeds 5% for any endpoint
- Database connection pool exhausted
- Storage usage exceeds 80% capacity
- Processing time exceeds SLA for any tool

## Deployment Strategy

### Development Environment

- Local PostgreSQL database
- Local filesystem for file storage
- In-memory queue for job processing
- Mock virus scanning service
- Hot reload with Next.js dev server

### Staging Environment

- Managed PostgreSQL (Vercel Postgres or Supabase)
- S3-compatible storage (MinIO or Cloudflare R2)
- Redis for queue and cache
- Real virus scanning service
- Deployed to Vercel preview environment

### Production Environment

- Managed PostgreSQL with read replicas
- AWS S3 or Cloudflare R2 for file storage
- Managed Redis (Upstash or Redis Cloud)
- ClamAV or cloud virus scanning
- Deployed to Vercel production or self-hosted
- CDN for static assets
- Separate worker processes for background jobs

### CI/CD Pipeline

1. **Lint**: ESLint, Prettier
2. **Type Check**: TypeScript strict mode
3. **Unit Tests**: Jest with coverage threshold (80%)
4. **Property Tests**: fast-check with 100 iterations
5. **Integration Tests**: Playwright on staging
6. **Build**: Next.js production build
7. **Deploy**: Vercel or custom deployment
8. **Smoke Tests**: Basic health checks on production

## Performance Optimization

### Frontend Optimization

1. **Code Splitting**: Dynamic imports for tool pages
2. **Image Optimization**: Next.js Image component with WebP
3. **Font Optimization**: Google Fonts with font-display: swap
4. **Lazy Loading**: Defer non-critical components
5. **Memoization**: React.memo for expensive components
6. **Bundle Size**: Keep JavaScript bundle < 200KB gzipped

### Backend Optimization

1. **Database Indexing**: Index on userId, jobId, status, createdAt
2. **Query Optimization**: Use Prisma's select to fetch only needed fields
3. **Caching**: Cache user sessions, rate limit counters in Redis
4. **Connection Pooling**: Configure appropriate pool sizes
5. **Async Processing**: Background jobs for all file operations
6. **Streaming**: Stream large files instead of loading into memory

### File Processing Optimization

1. **Parallel Processing**: Process multiple pages concurrently
2. **Compression**: Use efficient compression algorithms
3. **Thumbnail Generation**: Generate thumbnails asynchronously
4. **Resource Limits**: Set memory and CPU limits per job
5. **Timeout Handling**: Cancel jobs that exceed time limits

## Accessibility

### WCAG AA Compliance

1. **Color Contrast**: Ensure 4.5:1 ratio for normal text, 3:1 for large text
2. **Keyboard Navigation**: All interactive elements accessible via keyboard
3. **Focus Indicators**: Visible focus states on all interactive elements
4. **Semantic HTML**: Use proper heading hierarchy, landmarks, lists
5. **ARIA Labels**: Provide labels for complex interactions
6. **Alt Text**: Descriptive alt text for all images and icons
7. **Form Labels**: Associate labels with form inputs
8. **Error Messages**: Clear, descriptive error messages

### Keyboard Shortcuts

- Tab: Navigate between interactive elements
- Enter/Space: Activate buttons and links
- Escape: Close modals and drawers
- Arrow keys: Navigate pill tabs and lists

### Screen Reader Support

- Announce file upload status
- Announce job progress updates
- Announce error messages
- Provide descriptive labels for all controls
- Use live regions for dynamic content updates

## Responsive Design

### Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px
- Max width: 1280px

### Mobile Adaptations

1. **Header**: Collapse to pill menu button with sheet
2. **Tool Pages**: Stack dropzone and settings vertically
3. **Workspace**: Single-column job list
4. **Footer**: Stack sections vertically
5. **Touch Targets**: Minimum 44x44 pixels
6. **Typography**: Adjust font sizes for readability

### Tablet Adaptations

1. **Header**: Show condensed navigation
2. **Tool Pages**: Side-by-side layout with collapsible settings
3. **Workspace**: Two-column grid for job cards
4. **Footer**: Two-column bento grid

### Desktop Experience

1. **Header**: Full capsule rail with all navigation
2. **Tool Pages**: Three-column layout (files, settings, preview)
3. **Workspace**: Three-column grid with details drawer
4. **Footer**: Full bento grid layout

## Design System

### Color Palette

```css
:root {
  --color-background: #F0E491;
  --color-primary: #BBC863;
  --color-secondary: #658C58;
  --color-deep-green: #31694E;
  
  /* Derived neutrals from deep green */
  --color-text-primary: #1a3a2e;
  --color-text-secondary: #2d5246;
  --color-text-muted: #4a6b5e;
  --color-border: #658c5833;
  --color-border-hover: #658c5866;
}
```

### Typography Scale

```css
:root {
  --font-body: 'DM Sans', sans-serif;
  --font-ui: 'Nunito Sans', sans-serif;
  --font-heading: 'Saira', sans-serif;
  --font-display: 'Bebas Neue', sans-serif;
  
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 2rem;      /* 32px */
  --text-4xl: 2.5rem;    /* 40px */
  --text-5xl: 3.5rem;    /* 56px */
}
```

### Spacing System

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-24: 6rem;     /* 96px */
}
```

### Border Radius

```css
:root {
  --radius-sm: 0.375rem;   /* 6px */
  --radius-md: 0.5rem;     /* 8px */
  --radius-lg: 0.75rem;    /* 12px */
  --radius-xl: 1rem;       /* 16px */
  --radius-2xl: 1.5rem;    /* 24px */
  --radius-full: 9999px;   /* Pill shape */
}
```

### Shadows

```css
:root {
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
}
```

### Transitions

```css
:root {
  --transition-fast: 150ms ease;
  --transition-base: 200ms ease;
  --transition-slow: 250ms ease;
}
```

## Future Enhancements

### Phase 2 Features

1. **Batch Processing**: Process multiple files in a single job
2. **OCR Support**: Extract text from scanned PDFs
3. **Advanced Editing**: More sophisticated PDF editing tools
4. **Collaboration**: Share jobs with team members
5. **API Access**: RESTful API for programmatic access
6. **Webhooks**: Notify external systems when jobs complete
7. **Custom Branding**: White-label options for enterprise customers

### Scalability Improvements

1. **Horizontal Scaling**: Multiple worker processes
2. **Load Balancing**: Distribute jobs across workers
3. **Database Sharding**: Partition data by user or date
4. **CDN Integration**: Serve files from edge locations
5. **Caching Layer**: Redis cache for frequently accessed data
6. **Queue Prioritization**: Priority queues for paid users

### Analytics Enhancements

1. **User Dashboards**: Detailed usage statistics
2. **Conversion Analytics**: Track conversion success rates
3. **Performance Metrics**: Monitor processing times
4. **Cost Analysis**: Track storage and processing costs
5. **A/B Testing**: Test UI variations
6. **Funnel Analysis**: Understand user conversion paths
