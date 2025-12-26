# Implementation Plan

- [x] 1. Initialize Next.js 15 project with core dependencies




  - Create Next.js 15 app with App Router and TypeScript
  - Install and configure Tailwind CSS with custom theme
  - Set up Google Fonts (DM Sans, Nunito Sans, Saira, Bebas Neue)
  - Configure ESLint and Prettier
  - Set up project structure (app/, components/, lib/, types/)
  - _Requirements: 31.1, 34.1, 34.2, 34.3, 35.1, 35.2, 35.3, 35.4_

- [x] 2. Set up database and ORM


  - Install and configure Prisma ORM
  - Create database schema (Users, Jobs, Files, Sessions, RateLimits tables)
  - Set up PostgreSQL connection
  - Create initial migration
  - _Requirements: 32.1, 32.3, 32.4_

- [x] 3. Implement design system components



  - [x] 3.1 Create Pill Button component with variants (primary, secondary, ghost)


    - Implement button with full border-radius
    - Add size variants (sm, md, lg)
    - Add loading and disabled states
    - Add hover transitions (150-250ms)
    - _Requirements: 34.5, 35.2, 35.3, 35.4_
  
  - [x] 3.2 Create Pill Tab component for segmented controls


    - Implement tab container with pill shape
    - Add active state highlighting
    - Add keyboard navigation support
    - Add smooth transitions
    - _Requirements: 25.4, 25.5_
  
  - [x] 3.3 Create Capsule Rail Header component


    - Implement slim pill-shaped header with border
    - Add wordmark, navigation tabs, and CTA buttons
    - Implement sticky scroll behavior
    - Add mobile collapse to menu button
    - _Requirements: 23.1, 23.2, 23.3, 23.4, 23.5_
  

  - [x] 3.4 Create Stacked Utility Footer component

    - Implement horizontal capabilities line
    - Create bento grid for links
    - Add bottom row with language selector and copyright
    - Make responsive for mobile
    - _Requirements: 30.1, 30.2, 30.3, 30.4, 30.5_

- [ ] 4. Implement file upload system
  - [ ] 4.1 Create File Upload component with drag-and-drop
    - Implement dropzone with visual feedback
    - Add click-to-upload fallback
    - Add file list display
    - _Requirements: 1.1, 1.2, 1.3_
  
  - [ ] 4.2 Implement file validation service
    - Add MIME type sniffing (examine file headers)
    - Add file size validation
    - Add format validation per tool
    - Display validation errors
    - _Requirements: 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5_
  
  - [ ] 4.3 Implement virus scanning integration
    - Set up ClamAV or cloud scanning service
    - Add scan before file acceptance
    - Handle scan failures with security warnings
    - Log virus detection incidents
    - _Requirements: 19.1, 19.2, 19.3, 19.4, 19.5_
  
  - [ ] 4.4 Implement file storage service
    - Set up S3-compatible storage
    - Implement file upload to storage
    - Add expiration timestamps (24 hours)
    - Create storage key generation
    - _Requirements: 17.1_

- [ ] 5. Implement authentication system
  - [ ] 5.1 Set up NextAuth.js with email provider
    - Configure NextAuth.js
    - Add email provider configuration
    - Set up session management
    - _Requirements: 13.1_
  
  - [ ] 5.2 Implement magic link authentication
    - Create magic link email template
    - Implement token generation (15-minute expiration)
    - Add magic link verification
    - Handle expired tokens
    - _Requirements: 13.2, 13.3, 13.4_
  
  - [ ] 5.3 Implement password authentication
    - Add bcrypt password hashing (12 rounds minimum)
    - Create sign-up flow
    - Create sign-in flow
    - _Requirements: 13.5_
  
  - [ ] 5.4 Create authentication pages
    - Create sign-in page
    - Create sign-up page
    - Add authentication method options
    - _Requirements: 13.1_

- [ ] 6. Implement job processing system
  - [ ] 6.1 Create job manager service
    - Implement createJob function
    - Implement getJob function
    - Implement listJobs function
    - Implement cancelJob function
    - Implement deleteJob function
    - Implement rerunJob function
    - _Requirements: 32.1, 32.2, 16.1, 16.2, 16.3, 16.4, 16.5_
  
  - [ ] 6.2 Set up job queue system
    - Configure Redis or in-memory queue
    - Implement job enqueue logic
    - Implement job dequeue logic
    - Handle concurrent job processing
    - _Requirements: 32.2, 32.5_
  
  - [ ] 6.3 Implement job state machine
    - Define valid state transitions
    - Implement state update logic
    - Add state validation
    - _Requirements: 32.3, 32.4_
  
  - [ ] 6.4 Implement idempotency handling
    - Create idempotency key generation
    - Check for duplicate submissions
    - Return existing job for duplicates
    - _Requirements: 33.2, 33.3_
  
  - [ ] 6.5 Create Job Progress component
    - Implement polling (every 2 seconds)
    - Display step indicator
    - Show percentage progress
    - Add cancel button
    - Handle job completion transition
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ] 7. Implement PDF processing tools
  - [ ] 7.1 Set up pdf-lib library
    - Install pdf-lib
    - Create PDF processor service
    - Add error handling
    - _Requirements: 32.4_
  
  - [ ] 7.2 Implement PDF merge functionality
    - Create mergePDFs function
    - Handle file ordering
    - Generate page thumbnails
    - Add drag-and-drop reordering
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_
  
  - [ ] 7.3 Implement PDF split functionality
    - Create splitPDF function
    - Add page range selection
    - Implement "split by range" mode
    - Implement "extract pages" mode
    - Display page thumbnails
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_
  
  - [ ] 7.4 Implement PDF compression
    - Create compressPDF function
    - Add three presets (Balanced, Smallest, Best Quality)
    - Display estimated compression ratio
    - Show size reduction statistics
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_
  
  - [ ] 7.5 Implement PDF edit functionality
    - Create editPDF function
    - Add page reordering
    - Add page rotation (90° increments)
    - Add page deletion
    - Add text overlay tool
    - Add shape tools (rectangle, circle)
    - Add watermark functionality
    - Add metadata editing
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7_

- [ ] 8. Implement Office conversion tools
  - [ ] 8.1 Set up LibreOffice headless or cloud conversion API
    - Install/configure conversion engine
    - Create conversion engine service
    - Add error handling and fallbacks
    - _Requirements: 10.1, 10.2, 10.3, 10.4_
  
  - [ ] 8.2 Implement PDF to Word conversion
    - Create pdfToWord function
    - Preserve text formatting and images
    - Display fidelity notes
    - _Requirements: 10.1, 10.5_
  
  - [ ] 8.3 Implement Word to PDF conversion
    - Create wordToPDF function
    - Maintain styling and fonts
    - _Requirements: 10.2_
  
  - [ ] 8.4 Implement PDF to PowerPoint conversion
    - Create pdfToPowerPoint function
    - Convert pages to slides
    - _Requirements: 10.3_
  
  - [ ] 8.5 Implement PowerPoint to PDF conversion
    - Create powerPointToPDF function
    - Preserve slide layouts
    - _Requirements: 10.3_
  
  - [ ] 8.6 Implement PDF to Excel conversion
    - Create pdfToExcel function
    - Extract and preserve tables
    - _Requirements: 10.4_
  
  - [ ] 8.7 Implement Excel to PDF conversion
    - Create excelToPDF function
    - Maintain cell structure
    - _Requirements: 10.4_

- [ ] 9. Implement image conversion tools
  - [ ] 9.1 Set up sharp library for image processing
    - Install sharp
    - Create image processor service
    - _Requirements: 11.1, 11.2_
  
  - [ ] 9.2 Implement PDF to JPG conversion
    - Create pdfToJPG function
    - Add quality settings (60-100)
    - Add page selection
    - Create separate JPG per page
    - _Requirements: 11.1, 11.2, 11.3_
  
  - [ ] 9.3 Implement JPG to PDF conversion
    - Create jpgToPDF function
    - Accept multiple JPG files
    - Preserve resolution and aspect ratio
    - Create multi-page PDF
    - _Requirements: 11.4, 11.5_

- [ ] 10. Implement download system
  - [ ] 10.1 Create download service
    - Implement signed URL generation
    - Add cryptographic signing
    - Set 24-hour expiration
    - _Requirements: 5.2, 18.1, 18.4_
  
  - [ ] 10.2 Implement download verification
    - Verify signature before serving
    - Check expiration
    - Return 403 for expired/invalid URLs
    - _Requirements: 18.2, 18.3_
  
  - [ ] 10.3 Create download UI components
    - Add download button with filename
    - Add "copy link" button
    - Implement clipboard copy
    - _Requirements: 5.1, 5.3_
  
  - [ ] 10.4 Implement download logging
    - Log download events
    - Include user ID and timestamp
    - _Requirements: 18.5_

- [ ] 11. Implement rate limiting system
  - [ ] 11.1 Create rate limiter service
    - Implement sliding window counter
    - Track per IP and per user
    - Store in Redis
    - _Requirements: 20.1_
  
  - [ ] 11.2 Add rate limit middleware
    - Check limits before processing
    - Return 429 with retry-after header
    - Log rate limit events
    - _Requirements: 20.2, 20.3, 20.4, 20.5_
  
  - [ ] 11.3 Implement tier-based limits
    - Configure limits per tier (free, pro, team)
    - Display upgrade prompt for exceeded limits
    - _Requirements: 20.3_

- [ ] 12. Implement session management for anonymous users
  - [ ] 12.1 Create session tracking
    - Generate session IDs
    - Track IP and user agent
    - Store in database
    - _Requirements: 14.1_
  
  - [ ] 12.2 Implement conversion limits
    - Track conversion count per session
    - Enforce 2-conversion limit
    - Display remaining count
    - Show sign-in prompt at limit
    - _Requirements: 14.1, 14.2, 14.5_
  
  - [ ] 12.3 Implement file size limits
    - Enforce 10MB for logged-out users
    - Enforce tier-based limits for logged-in users
    - _Requirements: 14.3, 14.4_

- [ ] 13. Implement automatic file cleanup
  - [ ] 13.1 Create cleanup job scheduler
    - Set up cron job or scheduled task
    - Run cleanup periodically
    - _Requirements: 17.2_
  
  - [ ] 13.2 Implement file deletion logic
    - Delete files past expiration
    - Remove metadata records
    - Delete failed job files within 1 hour
    - _Requirements: 17.2, 17.3, 17.5_
  
  - [ ] 13.3 Implement job cancellation cleanup
    - Delete temporary files within 5 seconds
    - _Requirements: 4.4, 16.3_

- [ ] 14. Create tool pages
  - [ ] 14.1 Create tool page layout template
    - Implement consistent page shell
    - Add header and footer
    - Create centered workspace panel
    - _Requirements: 3.1, 3.2_
  
  - [ ] 14.2 Create Merge PDF tool page
    - Add multi-file upload
    - Display page thumbnails
    - Add drag-and-drop reordering
    - Add settings panel
    - _Requirements: 7.1, 7.2, 7.3, 7.4_
  
  - [ ] 14.3 Create Split PDF tool page
    - Add single file upload
    - Display page thumbnails
    - Add page range selection
    - Add mode selection (split by range / extract pages)
    - _Requirements: 8.1, 8.2, 8.3_
  
  - [ ] 14.4 Create Compress PDF tool page
    - Add single file upload
    - Display preset options
    - Show estimated compression ratio
    - _Requirements: 9.1, 9.2_
  
  - [ ] 14.5 Create PDF to Word tool page
    - Add single file upload
    - Display fidelity notes
    - _Requirements: 10.1, 10.5_
  
  - [ ] 14.6 Create Word to PDF tool page
    - Add single file upload
    - _Requirements: 10.2_
  
  - [ ] 14.7 Create PDF to PowerPoint tool page
    - Add single file upload
    - Display fidelity notes
    - _Requirements: 10.3, 10.5_
  
  - [ ] 14.8 Create PowerPoint to PDF tool page
    - Add single file upload
    - _Requirements: 10.3_
  
  - [ ] 14.9 Create PDF to Excel tool page
    - Add single file upload
    - Display fidelity notes
    - _Requirements: 10.4, 10.5_
  
  - [ ] 14.10 Create Excel to PDF tool page
    - Add single file upload
    - _Requirements: 10.4_
  
  - [ ] 14.11 Create Edit PDF tool page
    - Add single file upload
    - Display page thumbnails
    - Add editing tools panel
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7_
  
  - [ ] 14.12 Create PDF to JPG tool page
    - Add single file upload
    - Add quality slider
    - Add page selection
    - _Requirements: 11.1, 11.2_
  
  - [ ] 14.13 Create JPG to PDF tool page
    - Add multi-file upload
    - _Requirements: 11.4_

- [ ] 15. Create home page
  - [ ] 15.1 Create Hero section
    - Add value proposition text
    - Add primary and secondary CTAs
    - Add mini tool launcher grid (3-6 tools)
    - Add trust microcopy
    - _Requirements: 24.1, 24.2, 24.3, 24.4, 24.5_
  
  - [ ] 15.2 Create Tools Grid section
    - Display all 12 tools in grid
    - Add tool cards with name, benefit, icon
    - Add hover effects
    - Add pill tab filters
    - Implement filter functionality
    - _Requirements: 25.1, 25.2, 25.3, 25.4, 25.5_
  
  - [ ] 15.3 Create How It Works section
    - Display 3-step timeline
    - Add processing state previews
    - Make responsive for mobile
    - _Requirements: 26.1, 26.2, 26.3, 26.4, 26.5_
  
  - [ ] 15.4 Create Security & Privacy section
    - Display security commitments
    - Use bento layout
    - Specify deletion timeframe
    - _Requirements: 27.1, 27.2, 27.3, 27.4, 27.5_
  
  - [ ] 15.5 Create Pricing section
    - Display three tier cards
    - Add monthly/yearly toggle
    - Show limits per tier
    - Add CTA buttons
    - _Requirements: 28.1, 28.2, 28.3, 28.4, 28.5_
  
  - [ ] 15.6 Create FAQ section
    - Display questions in accordion
    - Cover key topics
    - Add expand/collapse functionality
    - Make touch-friendly for mobile
    - _Requirements: 29.1, 29.2, 29.3, 29.4, 29.5_

- [ ] 16. Create workspace page
  - [ ] 16.1 Create job list component
    - Fetch and display recent jobs
    - Sort by timestamp descending
    - Show tool, filename, status, timestamp
    - _Requirements: 15.1, 15.2_
  
  - [ ] 16.2 Implement real-time status updates
    - Poll for active job updates
    - Update UI without page refresh
    - _Requirements: 15.4_
  
  - [ ] 16.3 Create job details drawer
    - Display inputs, outputs, timestamps
    - Add download action
    - Add re-run action
    - Add delete action
    - _Requirements: 15.3, 15.5, 16.1, 16.2_
  
  - [ ] 16.4 Implement job actions
    - Handle re-run with pre-filled settings
    - Handle delete with confirmation
    - Disable re-run for expired files
    - _Requirements: 16.1, 16.2, 16.3, 16.4, 16.5_

- [ ] 17. Implement error handling
  - [ ] 17.1 Create error boundary components
    - Wrap pages in error boundaries
    - Display user-friendly error messages
    - Add recovery options
    - _Requirements: 37.1, 37.2_
  
  - [ ] 17.2 Implement loading states
    - Add skeleton loaders
    - Add loading indicators
    - _Requirements: 37.3_
  
  - [ ] 17.3 Add retry mechanisms
    - Implement exponential backoff
    - Add retry buttons
    - Handle network failures
    - _Requirements: 6.4, 6.5, 37.4_
  
  - [ ] 17.4 Create error display components
    - Show validation errors
    - Show processing errors
    - Show system errors
    - Display offline indicators
    - _Requirements: 6.1, 6.2, 6.3, 6.5_

- [ ] 18. Implement logging and observability
  - [ ] 18.1 Set up Pino structured logging
    - Install and configure Pino
    - Create logger utility
    - _Requirements: 21.1_
  
  - [ ] 18.2 Implement job failure logging
    - Log error message and stack trace
    - Log file metadata
    - Log processing stage
    - Log library errors
    - Exclude sensitive data
    - _Requirements: 21.1, 21.2, 21.3, 21.4, 21.5_
  
  - [ ] 18.3 Implement event tracking
    - Create event emitter
    - Track page views
    - Track job lifecycle events
    - Track user registration
    - _Requirements: 22.1, 22.2, 22.3, 22.4, 22.5_

- [ ] 19. Implement accessibility features
  - [ ] 19.1 Add semantic HTML
    - Use proper heading hierarchy
    - Use semantic elements
    - _Requirements: 36.1_
  
  - [ ] 19.2 Ensure color contrast
    - Verify WCAG AA ratios
    - Test with contrast checker
    - _Requirements: 36.2_
  
  - [ ] 19.3 Add focus indicators
    - Style focus states
    - Make visible on all interactive elements
    - _Requirements: 36.3_
  
  - [ ] 19.4 Implement keyboard navigation
    - Test tab navigation
    - Add keyboard shortcuts
    - _Requirements: 36.4_
  
  - [ ] 19.5 Add ARIA labels
    - Label complex interactions
    - Add live regions for dynamic content
    - _Requirements: 36.5_

- [ ] 20. Implement responsive design
  - [ ] 20.1 Configure Tailwind breakpoints
    - Set up mobile, tablet, desktop breakpoints
    - Set max-width to 1280px
    - _Requirements: 38.3_
  
  - [ ] 20.2 Make header responsive
    - Collapse to menu on mobile
    - Adjust for tablet
    - _Requirements: 23.5, 38.1, 38.2_
  
  - [ ] 20.3 Make tool pages responsive
    - Stack vertically on mobile
    - Side-by-side on tablet
    - Three-column on desktop
    - _Requirements: 38.1, 38.2_
  
  - [ ] 20.4 Make footer responsive
    - Stack vertically on mobile
    - Maintain bento grid structure
    - _Requirements: 30.5, 38.1_
  
  - [ ] 20.5 Ensure touch targets
    - Minimum 44x44 pixels on mobile
    - _Requirements: 38.4_
  
  - [ ] 20.6 Prevent layout shifts
    - Test viewport changes
    - Add smooth transitions
    - _Requirements: 38.5_

- [ ] 21. Create additional pages
  - [ ] 21.1 Create Pricing page
    - Expand pricing section from home
    - Add detailed feature comparison
    - _Requirements: 28.1, 28.2, 28.3_
  
  - [ ] 21.2 Create Help/Docs page
    - Add documentation for each tool
    - Add troubleshooting guides
    - _Requirements: 29.1, 29.2_
  
  - [ ] 21.3 Create Privacy Policy page
    - Document data handling practices
    - Explain deletion policy
    - _Requirements: 27.1, 27.4_
  
  - [ ] 21.4 Create Terms of Service page
    - Define usage terms
    - Explain limitations
    - _Requirements: 27.1_

- [ ] 22. Optimize performance
  - [ ] 22.1 Implement code splitting
    - Use dynamic imports for tool pages
    - Lazy load heavy components
    - _Requirements: 31.5_
  
  - [ ] 22.2 Optimize images
    - Use Next.js Image component
    - Convert to WebP
    - _Requirements: 31.5_
  
  - [ ] 22.3 Optimize fonts
    - Use font-display: swap
    - Preload critical fonts
    - _Requirements: 34.5_
  
  - [ ] 22.4 Add database indexes
    - Index userId, jobId, status, createdAt
    - _Requirements: 32.5_
  
  - [ ] 22.5 Implement caching
    - Cache sessions in Redis
    - Cache rate limit counters
    - _Requirements: 20.1_

- [ ] 23. Set up deployment
  - [ ] 23.1 Configure environment variables
    - Set up .env files
    - Document required variables
    - _Requirements: 31.1_
  
  - [ ] 23.2 Set up CI/CD pipeline
    - Configure linting
    - Configure type checking
    - Configure build process
    - _Requirements: 31.1, 31.5_
  
  - [ ] 23.3 Deploy to production
    - Deploy to Vercel or self-hosted
    - Configure database connection
    - Configure file storage
    - Configure Redis
    - _Requirements: 31.1, 31.5_

- [ ] 24. Final testing and polish
  - [ ] 24.1 Test all 12 tools end-to-end
    - Test each tool with various files
    - Verify error handling
    - Test edge cases
    - _Requirements: All tool requirements_
  
  - [ ] 24.2 Test authentication flows
    - Test magic link
    - Test password auth
    - Test session management
    - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.5_
  
  - [ ] 24.3 Test workspace functionality
    - Test job list
    - Test real-time updates
    - Test job actions
    - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5, 16.1, 16.2, 16.3, 16.4, 16.5_
  
  - [ ] 24.4 Verify Core Web Vitals
    - Run Lighthouse audits
    - Ensure "Good" scores
    - _Requirements: 31.5_
  
  - [ ] 24.5 Verify accessibility
    - Run accessibility audits
    - Test with screen readers
    - Test keyboard navigation
    - _Requirements: 36.1, 36.2, 36.3, 36.4, 36.5_
  
  - [ ] 24.6 Verify responsive design
    - Test on mobile devices
    - Test on tablets
    - Test on desktop
    - _Requirements: 38.1, 38.2, 38.3, 38.4, 38.5_
