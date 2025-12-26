# Requirements Document

## Introduction

The PDF Toolkit SaaS is a production-grade full-stack web application that provides a comprehensive suite of 12 PDF manipulation and conversion tools. The system enables users to perform operations including merge, split, compress, format conversions (PDF↔Word/PowerPoint/Excel/JPG), and editing capabilities. The application features a modern, minimal aesthetic with a strict brand system, robust authentication, job processing architecture, and enterprise-grade security and observability.

## Glossary

- **PDF Toolkit**: The complete web application system providing PDF manipulation services
- **Tool Page**: An individual page dedicated to one of the 12 PDF operations
- **Workspace**: The authenticated user dashboard showing job history and status
- **Job**: A single PDF processing task with states: queued, processing, done, or failed
- **Magic Link**: A passwordless authentication method using email-delivered login links
- **Capsule Rail Header**: A unique pill-shaped navigation component with floating aesthetic
- **Pill Button**: A rounded button component with full border-radius creating a capsule shape
- **Pill Tab**: A segmented control component using pill-shaped selectors
- **Bento Layout**: A grid-based layout pattern with varied cell sizes
- **Dropzone**: An interactive file upload area supporting drag-and-drop
- **Background Job Model**: An asynchronous processing architecture where tasks are queued and processed separately from the request cycle
- **Signed Download Link**: A time-limited, cryptographically signed URL for secure file downloads
- **File Type Sniffing**: Validation of file content by examining file headers rather than trusting extensions
- **Rate Limit**: A restriction on the number of requests a user or IP can make within a time window
- **Core Web Vitals**: Google's metrics for page performance (LCP, FID, CLS)

## Requirements

### Requirement 1

**User Story:** As a user, I want to upload PDF files through drag-and-drop or click-to-upload, so that I can easily provide files for processing.

#### Acceptance Criteria

1. WHEN a user drags a file over the dropzone THEN the PDF Toolkit SHALL highlight the dropzone with visual feedback
2. WHEN a user drops a valid PDF file onto the dropzone THEN the PDF Toolkit SHALL accept the file and display it in the file list
3. WHEN a user clicks the upload area THEN the PDF Toolkit SHALL open a native file picker dialog
4. WHEN a user selects a file through the file picker THEN the PDF Toolkit SHALL validate the file type and size before acceptance
5. WHEN a user attempts to upload an invalid file type THEN the PDF Toolkit SHALL reject the file and display a clear error message

### Requirement 2

**User Story:** As a user, I want to see validation feedback on my uploaded files, so that I know if my files are acceptable before processing.

#### Acceptance Criteria

1. WHEN a file is uploaded THEN the PDF Toolkit SHALL perform file type sniffing by examining file headers
2. WHEN a file exceeds the size limit THEN the PDF Toolkit SHALL reject the file and display the maximum allowed size
3. WHEN a file has an unsupported format THEN the PDF Toolkit SHALL display which formats are supported for the current tool
4. WHEN validation completes successfully THEN the PDF Toolkit SHALL display a success indicator on the file item
5. WHEN multiple files are uploaded THEN the PDF Toolkit SHALL validate each file independently and display per-file status

### Requirement 3

**User Story:** As a user, I want to configure conversion settings before processing, so that I can control the output quality and format.

#### Acceptance Criteria

1. WHEN using the compress tool THEN the PDF Toolkit SHALL provide preset options for Balanced, Smallest, and Best Quality
2. WHEN using conversion tools THEN the PDF Toolkit SHALL display available output format options
3. WHEN using the split tool THEN the PDF Toolkit SHALL provide page range selection controls
4. WHEN using the PDF to JPG tool THEN the PDF Toolkit SHALL provide quality and page selection controls
5. WHERE the tool supports multiple output formats THEN the PDF Toolkit SHALL display format-specific fidelity notes

### Requirement 4

**User Story:** As a user, I want to see real-time progress when my files are being processed, so that I understand the system is working and can estimate completion time.

#### Acceptance Criteria

1. WHEN a job starts processing THEN the PDF Toolkit SHALL display a step indicator showing the current processing stage
2. WHILE a job is processing THEN the PDF Toolkit SHALL update the progress percentage at least every 2 seconds
3. WHEN a job is processing THEN the PDF Toolkit SHALL provide a cancel button that terminates the job
4. WHEN a user cancels a job THEN the PDF Toolkit SHALL stop processing and remove temporary files within 5 seconds
5. WHEN a job completes THEN the PDF Toolkit SHALL transition to the result view within 1 second

### Requirement 5

**User Story:** As a user, I want to download my processed files and optionally process another file, so that I can retrieve my results and continue working efficiently.

#### Acceptance Criteria

1. WHEN a job completes successfully THEN the PDF Toolkit SHALL display a download button with the output filename
2. WHEN a user clicks the download button THEN the PDF Toolkit SHALL provide a signed download link valid for 24 hours
3. WHEN a job completes THEN the PDF Toolkit SHALL display a "copy link" button that copies the download URL to clipboard
4. WHEN a job completes THEN the PDF Toolkit SHALL display a "process another" button that resets the tool to initial state
5. WHEN a user clicks "process another" THEN the PDF Toolkit SHALL clear the previous job state and focus the dropzone

### Requirement 6

**User Story:** As a user, I want clear error messages when processing fails, so that I understand what went wrong and how to fix it.

#### Acceptance Criteria

1. WHEN a conversion fails due to unsupported file content THEN the PDF Toolkit SHALL display the specific incompatibility reason
2. WHEN a file is too large for processing THEN the PDF Toolkit SHALL display the file size and the maximum allowed size
3. WHEN a conversion fails due to corrupted file data THEN the PDF Toolkit SHALL suggest the user verify the source file
4. WHEN a server error occurs THEN the PDF Toolkit SHALL display a retry button with exponential backoff
5. WHEN network connectivity is lost THEN the PDF Toolkit SHALL display an offline indicator and queue the job for retry

### Requirement 7

**User Story:** As a user, I want to merge multiple PDF files in a specific order, so that I can combine documents into a single file.

#### Acceptance Criteria

1. WHEN using the merge tool THEN the PDF Toolkit SHALL accept multiple PDF file uploads
2. WHEN multiple files are uploaded THEN the PDF Toolkit SHALL display page thumbnails for each file
3. WHEN files are displayed THEN the PDF Toolkit SHALL provide drag handles to reorder files
4. WHEN a user reorders files THEN the PDF Toolkit SHALL update the merge sequence immediately
5. WHEN the merge completes THEN the PDF Toolkit SHALL provide a single output PDF containing all pages in the specified order

### Requirement 8

**User Story:** As a user, I want to split a PDF into separate files or extract specific pages, so that I can work with portions of a document.

#### Acceptance Criteria

1. WHEN using the split tool THEN the PDF Toolkit SHALL display thumbnails of all pages in the uploaded PDF
2. WHEN page thumbnails are displayed THEN the PDF Toolkit SHALL provide page range selection controls
3. WHEN a user selects page ranges THEN the PDF Toolkit SHALL highlight the selected pages visually
4. WHEN a user selects "split by range" THEN the PDF Toolkit SHALL create separate PDFs for each specified range
5. WHEN a user selects "extract pages" THEN the PDF Toolkit SHALL create a single PDF containing only the selected pages

### Requirement 9

**User Story:** As a user, I want to compress PDF files with quality presets, so that I can reduce file size while controlling quality trade-offs.

#### Acceptance Criteria

1. WHEN using the compress tool THEN the PDF Toolkit SHALL display three preset options: Balanced, Smallest, and Best Quality
2. WHEN a preset is selected THEN the PDF Toolkit SHALL display the estimated compression ratio for that preset
3. WHEN compression completes THEN the PDF Toolkit SHALL display the original size, compressed size, and percentage reduction
4. WHEN using the Smallest preset THEN the PDF Toolkit SHALL achieve at least 50% size reduction for typical documents
5. WHEN using the Best Quality preset THEN the PDF Toolkit SHALL preserve visual fidelity with minimal perceptible quality loss

### Requirement 10

**User Story:** As a user, I want to convert between PDF and Microsoft Office formats, so that I can work with documents in my preferred format.

#### Acceptance Criteria

1. WHEN using PDF to Word THEN the PDF Toolkit SHALL preserve text formatting, images, and basic layout structure
2. WHEN using Word to PDF THEN the PDF Toolkit SHALL maintain document styling, fonts, and embedded images
3. WHEN using PDF to PowerPoint THEN the PDF Toolkit SHALL convert each page to a slide with preserved layout
4. WHEN using PDF to Excel THEN the PDF Toolkit SHALL extract tables and preserve cell structure where detected
5. WHERE conversion fidelity is limited THEN the PDF Toolkit SHALL display fidelity notes explaining potential layout differences

### Requirement 11

**User Story:** As a user, I want to convert between PDF and JPG formats, so that I can work with image representations of documents.

#### Acceptance Criteria

1. WHEN using PDF to JPG THEN the PDF Toolkit SHALL provide quality settings from 60 to 100
2. WHEN using PDF to JPG THEN the PDF Toolkit SHALL provide page selection to convert specific pages or all pages
3. WHEN converting multiple pages to JPG THEN the PDF Toolkit SHALL create separate JPG files for each page
4. WHEN using JPG to PDF THEN the PDF Toolkit SHALL accept multiple JPG files and create a multi-page PDF
5. WHEN using JPG to PDF THEN the PDF Toolkit SHALL preserve the original image resolution and aspect ratio

### Requirement 12

**User Story:** As a user, I want to edit PDF files with basic operations, so that I can make simple modifications without external software.

#### Acceptance Criteria

1. WHEN using the edit tool THEN the PDF Toolkit SHALL display page thumbnails with reorder capability
2. WHEN editing a PDF THEN the PDF Toolkit SHALL provide rotate controls for 90-degree increments per page
3. WHEN editing a PDF THEN the PDF Toolkit SHALL provide delete buttons to remove specific pages
4. WHEN editing a PDF THEN the PDF Toolkit SHALL provide text overlay tools to add text at specified positions
5. WHEN editing a PDF THEN the PDF Toolkit SHALL provide basic shape tools to add rectangles and circles
6. WHEN editing a PDF THEN the PDF Toolkit SHALL provide watermark functionality with opacity and position controls
7. WHEN editing a PDF THEN the PDF Toolkit SHALL provide metadata editing for title, author, and subject fields

### Requirement 13

**User Story:** As a user, I want to authenticate using email, so that I can access higher usage limits and view my job history.

#### Acceptance Criteria

1. WHEN a user visits the sign-in page THEN the PDF Toolkit SHALL display email input and authentication method options
2. WHEN a user enters an email and requests magic link THEN the PDF Toolkit SHALL send a time-limited login link to that email
3. WHEN a user clicks a magic link THEN the PDF Toolkit SHALL authenticate the user and redirect to the workspace
4. WHEN a magic link expires THEN the PDF Toolkit SHALL reject the authentication and prompt the user to request a new link
5. WHERE email and password authentication is used THEN the PDF Toolkit SHALL hash passwords using bcrypt with minimum 12 rounds

### Requirement 14

**User Story:** As a logged-out user, I want to try conversions with limits, so that I can evaluate the service before creating an account.

#### Acceptance Criteria

1. WHEN a logged-out user accesses a tool THEN the PDF Toolkit SHALL allow up to 2 conversions per session
2. WHEN a logged-out user reaches the conversion limit THEN the PDF Toolkit SHALL display a sign-in prompt with benefits
3. WHEN a logged-out user uploads a file THEN the PDF Toolkit SHALL enforce a 10MB file size limit
4. WHEN a logged-in user uploads a file THEN the PDF Toolkit SHALL enforce file size limits based on their subscription tier
5. WHEN a logged-out user completes a conversion THEN the PDF Toolkit SHALL display the remaining conversion count

### Requirement 15

**User Story:** As an authenticated user, I want to view my recent jobs in a workspace, so that I can track processing status and access previous results.

#### Acceptance Criteria

1. WHEN a user accesses the workspace THEN the PDF Toolkit SHALL display a list of recent jobs sorted by timestamp descending
2. WHEN displaying a job THEN the PDF Toolkit SHALL show the tool name, input filename, status, and timestamp
3. WHEN a user clicks a job THEN the PDF Toolkit SHALL open a details drawer showing inputs, outputs, and full timestamps
4. WHEN a job is in queued or processing state THEN the PDF Toolkit SHALL display real-time status updates without page refresh
5. WHEN a job is in done state THEN the PDF Toolkit SHALL provide download and re-run actions in the details drawer

### Requirement 16

**User Story:** As an authenticated user, I want to re-run or delete previous jobs, so that I can repeat operations or clean up my history.

#### Acceptance Criteria

1. WHEN a user clicks re-run on a completed job THEN the PDF Toolkit SHALL create a new job with the same input file and settings
2. WHEN a user clicks delete on a job THEN the PDF Toolkit SHALL prompt for confirmation before deletion
3. WHEN a user confirms job deletion THEN the PDF Toolkit SHALL remove the job record and associated files within 5 seconds
4. WHEN a user re-runs a job THEN the PDF Toolkit SHALL navigate to the appropriate tool page with pre-filled settings
5. WHEN a job's input file has been deleted due to retention policy THEN the PDF Toolkit SHALL disable the re-run action

### Requirement 17

**User Story:** As a system administrator, I want automatic file cleanup, so that storage costs are controlled and user privacy is maintained.

#### Acceptance Criteria

1. WHEN a file is uploaded THEN the PDF Toolkit SHALL mark the file for deletion after 24 hours
2. WHEN a cleanup job runs THEN the PDF Toolkit SHALL delete all files marked for deletion that have exceeded retention time
3. WHEN a file is deleted THEN the PDF Toolkit SHALL remove both the file and all associated metadata records
4. WHEN a user downloads a file THEN the PDF Toolkit SHALL not extend the deletion timer
5. WHEN a job fails THEN the PDF Toolkit SHALL delete associated files within 1 hour

### Requirement 18

**User Story:** As a user, I want secure file downloads, so that only I can access my processed files.

#### Acceptance Criteria

1. WHEN a download link is generated THEN the PDF Toolkit SHALL create a cryptographically signed URL
2. WHEN a signed URL is accessed THEN the PDF Toolkit SHALL verify the signature before serving the file
3. WHEN a signed URL expires THEN the PDF Toolkit SHALL return a 403 error with an expiration message
4. WHEN a signed URL is generated THEN the PDF Toolkit SHALL set the expiration time to 24 hours from creation
5. WHEN a download is initiated THEN the PDF Toolkit SHALL log the download event with user ID and timestamp

### Requirement 19

**User Story:** As a system operator, I want virus scanning on uploaded files, so that malicious files are blocked from processing.

#### Acceptance Criteria

1. WHEN a file is uploaded THEN the PDF Toolkit SHALL scan the file for malware before accepting it
2. WHEN a virus is detected THEN the PDF Toolkit SHALL reject the file and display a security warning
3. WHEN a virus is detected THEN the PDF Toolkit SHALL log the incident with IP address and timestamp
4. WHEN a file passes virus scanning THEN the PDF Toolkit SHALL proceed with file type validation
5. WHERE virus scanning service is unavailable THEN the PDF Toolkit SHALL fail safely by rejecting the upload with a service error

### Requirement 20

**User Story:** As a system operator, I want rate limiting per IP and user, so that abuse and resource exhaustion are prevented.

#### Acceptance Criteria

1. WHEN requests are received THEN the PDF Toolkit SHALL track request counts per IP address in a sliding window
2. WHEN an IP exceeds 100 requests per hour THEN the PDF Toolkit SHALL return a 429 status with retry-after header
3. WHEN an authenticated user exceeds their tier limit THEN the PDF Toolkit SHALL return a 429 status with upgrade prompt
4. WHEN a rate limit is exceeded THEN the PDF Toolkit SHALL log the event with IP, user ID, and endpoint
5. WHEN a rate-limited request is retried after the window THEN the PDF Toolkit SHALL accept the request normally

### Requirement 21

**User Story:** As a system operator, I want comprehensive logging of job failures, so that I can diagnose and resolve processing issues.

#### Acceptance Criteria

1. WHEN a job fails THEN the PDF Toolkit SHALL log the error message, stack trace, job ID, and user ID
2. WHEN a job fails THEN the PDF Toolkit SHALL log the input file metadata including size, type, and hash
3. WHEN a job fails THEN the PDF Toolkit SHALL log the processing stage where the failure occurred
4. WHEN a conversion library throws an error THEN the PDF Toolkit SHALL capture and log the library-specific error details
5. WHEN logging errors THEN the PDF Toolkit SHALL not log file contents or sensitive user data

### Requirement 22

**User Story:** As a product manager, I want event tracking for key user actions, so that I can understand usage patterns and optimize the product.

#### Acceptance Criteria

1. WHEN a user views a page THEN the PDF Toolkit SHALL emit a page view event with page name and timestamp
2. WHEN a user starts a job THEN the PDF Toolkit SHALL emit a job started event with tool name and user tier
3. WHEN a job completes THEN the PDF Toolkit SHALL emit a job completed event with tool name, duration, and file size
4. WHEN a job fails THEN the PDF Toolkit SHALL emit a job failed event with tool name and error category
5. WHEN a user signs up THEN the PDF Toolkit SHALL emit a user registration event with authentication method

### Requirement 23

**User Story:** As a user, I want a unique capsule rail header that remains accessible while scrolling, so that I can navigate the site efficiently.

#### Acceptance Criteria

1. WHEN the page loads THEN the PDF Toolkit SHALL display a slim pill-shaped header with subtle border
2. WHEN the header is displayed THEN the PDF Toolkit SHALL show the wordmark on the left, pill tabs in the middle, and CTA buttons on the right
3. WHEN the user scrolls down THEN the PDF Toolkit SHALL make the header sticky with a tighter pill bar appearance
4. WHEN the header becomes sticky THEN the PDF Toolkit SHALL maintain the background color #F0E491 without blur effects
5. WHEN viewed on mobile THEN the PDF Toolkit SHALL collapse the header into a pill menu button that opens a sheet

### Requirement 24

**User Story:** As a user, I want a hero section with clear value proposition and tool launcher, so that I immediately understand the product and can start using it.

#### Acceptance Criteria

1. WHEN the home page loads THEN the PDF Toolkit SHALL display the value proposition "PDF tools that feel like a product, not a website"
2. WHEN the hero section is displayed THEN the PDF Toolkit SHALL show a primary CTA "Choose a tool" and secondary CTA "See how it works"
3. WHEN the hero section is displayed THEN the PDF Toolkit SHALL include a mini grid of 3 to 6 top tools
4. WHEN the hero section is displayed THEN the PDF Toolkit SHALL show trust microcopy about privacy, auto-delete, and fast processing
5. WHEN a user clicks a tool in the mini grid THEN the PDF Toolkit SHALL navigate to that tool's page

### Requirement 25

**User Story:** As a user, I want to browse all 12 tools in a structured grid with filters, so that I can find the tool I need quickly.

#### Acceptance Criteria

1. WHEN the tools grid section loads THEN the PDF Toolkit SHALL display all 12 tools in a structured grid layout
2. WHEN a tool card is displayed THEN the PDF Toolkit SHALL show the tool name, one-line benefit, and a simple line icon
3. WHEN a user hovers over a tool card THEN the PDF Toolkit SHALL apply a subtle border and slight lift effect
4. WHEN the tools grid is displayed THEN the PDF Toolkit SHALL provide pill tab filters for Convert, Organize, Optimize, Edit, and Images
5. WHEN a user selects a filter THEN the PDF Toolkit SHALL display only tools matching that category

### Requirement 26

**User Story:** As a user, I want to understand the processing workflow, so that I know what to expect when using the tools.

#### Acceptance Criteria

1. WHEN the "How it works" section loads THEN the PDF Toolkit SHALL display a 3-step timeline with Upload, Choose settings, and Download
2. WHEN each step is displayed THEN the PDF Toolkit SHALL use consistent typography and spacing
3. WHEN the section is displayed THEN the PDF Toolkit SHALL include small preview blocks showing processing states
4. WHEN a user views the timeline THEN the PDF Toolkit SHALL present the information without flashy animations
5. WHEN viewed on mobile THEN the PDF Toolkit SHALL stack the timeline vertically with maintained readability

### Requirement 27

**User Story:** As a user, I want to see security and privacy commitments, so that I trust the service with my documents.

#### Acceptance Criteria

1. WHEN the security section loads THEN the PDF Toolkit SHALL display commitments for encryption in transit, automatic deletion, private processing, and no data selling
2. WHEN the security section is displayed THEN the PDF Toolkit SHALL use a minimal bento layout for policy highlights
3. WHEN security information is presented THEN the PDF Toolkit SHALL use big-company tone without marketing hype
4. WHEN a user views security details THEN the PDF Toolkit SHALL specify the automatic deletion timeframe
5. WHEN the section is displayed THEN the PDF Toolkit SHALL avoid gradients and maintain the minimal aesthetic

### Requirement 28

**User Story:** As a user, I want to compare pricing tiers, so that I can choose the plan that fits my needs.

#### Acceptance Criteria

1. WHEN the pricing section loads THEN the PDF Toolkit SHALL display three tier cards for Free, Pro, and Team
2. WHEN the pricing section is displayed THEN the PDF Toolkit SHALL provide a pill toggle for Monthly and Yearly billing
3. WHEN a tier card is displayed THEN the PDF Toolkit SHALL show file size limits, jobs per day, and retention period
4. WHEN a user toggles to Yearly billing THEN the PDF Toolkit SHALL update prices to reflect annual discount
5. WHEN a tier card is displayed THEN the PDF Toolkit SHALL include a pill-shaped CTA button

### Requirement 29

**User Story:** As a user, I want answers to common questions, so that I can resolve concerns without contacting support.

#### Acceptance Criteria

1. WHEN the FAQ section loads THEN the PDF Toolkit SHALL display questions in a minimal accordion format
2. WHEN the FAQ is displayed THEN the PDF Toolkit SHALL cover file limits, deletion policy, supported formats, failed conversions, refunds, and team billing
3. WHEN a user clicks a question THEN the PDF Toolkit SHALL expand the answer with smooth animation
4. WHEN an answer is expanded THEN the PDF Toolkit SHALL collapse other answers to maintain focus
5. WHEN viewed on mobile THEN the PDF Toolkit SHALL maintain accordion functionality with touch-friendly targets

### Requirement 30

**User Story:** As a user, I want a unique stacked utility footer, so that I can access links and information in a modern, organized way.

#### Acceptance Criteria

1. WHEN the footer loads THEN the PDF Toolkit SHALL display a slim horizontal line of capabilities at the top
2. WHEN the footer is displayed THEN the PDF Toolkit SHALL show a bento grid of links for Tools, Company, Legal, and Help with microcopy
3. WHEN the footer is displayed THEN the PDF Toolkit SHALL include a compact bottom row with language selector, status, and copyright
4. WHEN the footer is rendered THEN the PDF Toolkit SHALL use tasteful borders without gradients
5. WHEN viewed on mobile THEN the PDF Toolkit SHALL stack footer sections vertically while maintaining the bento grid structure

### Requirement 31

**User Story:** As a developer, I want the application to use Next.js 15 App Router with server actions, so that the architecture is modern and performant.

#### Acceptance Criteria

1. WHEN the application is built THEN the PDF Toolkit SHALL use Next.js 15 with App Router architecture
2. WHEN server-side operations are needed THEN the PDF Toolkit SHALL use server actions for data mutations
3. WHEN pages are rendered THEN the PDF Toolkit SHALL leverage server components for initial page loads
4. WHEN client interactivity is needed THEN the PDF Toolkit SHALL use client components with "use client" directive
5. WHEN the application is deployed THEN the PDF Toolkit SHALL achieve Core Web Vitals scores in the "Good" range

### Requirement 32

**User Story:** As a developer, I want a background job processing model, so that file processing does not block HTTP requests.

#### Acceptance Criteria

1. WHEN a user submits a file for processing THEN the PDF Toolkit SHALL create a job record and return immediately
2. WHEN a job is created THEN the PDF Toolkit SHALL enqueue the job for asynchronous processing
3. WHEN a job is processing THEN the PDF Toolkit SHALL update the job status in the database
4. WHEN a job completes THEN the PDF Toolkit SHALL store the output file and mark the job as done
5. WHEN multiple jobs are submitted concurrently THEN the PDF Toolkit SHALL process them without race conditions

### Requirement 33

**User Story:** As a developer, I want to prevent double submissions, so that users do not accidentally create duplicate jobs.

#### Acceptance Criteria

1. WHEN a user clicks the process button THEN the PDF Toolkit SHALL disable the button immediately
2. WHEN a job is submitted THEN the PDF Toolkit SHALL create a unique idempotency key for the request
3. WHEN a duplicate submission is detected THEN the PDF Toolkit SHALL return the existing job ID instead of creating a new job
4. WHEN a job completes or fails THEN the PDF Toolkit SHALL re-enable the process button
5. WHEN a user navigates away during processing THEN the PDF Toolkit SHALL maintain the job state for retrieval

### Requirement 34

**User Story:** As a developer, I want consistent typography and spacing, so that the UI feels cohesive across all pages.

#### Acceptance Criteria

1. WHEN text is rendered THEN the PDF Toolkit SHALL use DM Sans for body and UI default text
2. WHEN supporting UI text is rendered THEN the PDF Toolkit SHALL use Nunito Sans
3. WHEN feature headings are rendered THEN the PDF Toolkit SHALL use Saira selectively
4. WHEN the typography scale is applied THEN the PDF Toolkit SHALL use sizes from the set: 12, 14, 16, 18, 20, 24, 32, 40, 56
5. WHEN Saira or Bebas Neue is used THEN the PDF Toolkit SHALL apply strong letter-spacing control

### Requirement 35

**User Story:** As a developer, I want to use the specified color palette consistently, so that the brand identity is maintained throughout the application.

#### Acceptance Criteria

1. WHEN the site background is rendered THEN the PDF Toolkit SHALL use color #F0E491
2. WHEN primary accent elements are rendered THEN the PDF Toolkit SHALL use color #BBC863
3. WHEN secondary elements are rendered THEN the PDF Toolkit SHALL use color #658C58
4. WHEN deep green elements are rendered THEN the PDF Toolkit SHALL use color #31694E
5. WHEN neutral text is rendered THEN the PDF Toolkit SHALL derive tones from #31694E without using pure black

### Requirement 36

**User Story:** As a user with disabilities, I want the application to be accessible, so that I can use all features regardless of my abilities.

#### Acceptance Criteria

1. WHEN interactive elements are rendered THEN the PDF Toolkit SHALL use semantic HTML elements
2. WHEN colors are used THEN the PDF Toolkit SHALL ensure WCAG AA contrast ratios for text
3. WHEN interactive elements receive focus THEN the PDF Toolkit SHALL display visible focus indicators
4. WHEN the application is navigated THEN the PDF Toolkit SHALL support full keyboard navigation
5. WHERE complex interactions exist THEN the PDF Toolkit SHALL provide appropriate ARIA labels and roles

### Requirement 37

**User Story:** As a developer, I want robust error boundaries and loading states, so that the application handles failures gracefully.

#### Acceptance Criteria

1. WHEN a component throws an error THEN the PDF Toolkit SHALL catch the error with an error boundary
2. WHEN an error boundary catches an error THEN the PDF Toolkit SHALL display a user-friendly error message with recovery options
3. WHEN data is loading THEN the PDF Toolkit SHALL display skeleton loaders or loading indicators
4. WHEN a network request fails THEN the PDF Toolkit SHALL provide a retry mechanism with exponential backoff
5. WHEN an error is logged THEN the PDF Toolkit SHALL include sufficient context for debugging without exposing sensitive data

### Requirement 38

**User Story:** As a developer, I want the application to be fully responsive, so that users have a great experience on all device sizes.

#### Acceptance Criteria

1. WHEN the application is viewed on mobile THEN the PDF Toolkit SHALL adapt layouts to single-column where appropriate
2. WHEN the application is viewed on tablet THEN the PDF Toolkit SHALL use responsive grid layouts
3. WHEN the application is viewed on desktop THEN the PDF Toolkit SHALL utilize the full width up to 1280px max-width
4. WHEN touch targets are rendered on mobile THEN the PDF Toolkit SHALL ensure minimum 44x44 pixel touch areas
5. WHEN the viewport changes THEN the PDF Toolkit SHALL respond smoothly without layout s