# Supabase Integration Setup

This document explains how to set up and use Supabase with the PDF Toolkit SaaS application.

## Prerequisites

- Supabase account (https://supabase.com)
- Project created in Supabase dashboard

## Setup Instructions

### 1. Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY="your-anon-key"
```

### 2. Database Schema

Run the SQL schema in your Supabase SQL Editor:

```bash
# Copy the contents of supabase/schema.sql
# Paste into Supabase Dashboard > SQL Editor > New Query
# Run the query
```

This will create:
- `users` table (extends auth.users)
- `pdf_jobs` table (tracks all PDF processing jobs)
- `usage_stats` table (tracks usage analytics)
- Row Level Security (RLS) policies
- Indexes for performance
- Triggers for automatic timestamps

### 3. Enable Authentication (Optional)

If you want user authentication:

1. Go to Supabase Dashboard > Authentication > Providers
2. Enable Email provider (or any OAuth provider)
3. Configure email templates if needed

### 4. Storage Setup (Optional)

For storing PDF files in Supabase Storage:

1. Go to Supabase Dashboard > Storage
2. Create a new bucket called `pdf-files`
3. Set appropriate policies for file access

## Database Schema

### Users Table
```sql
- id: UUID (references auth.users)
- email: TEXT
- full_name: TEXT
- avatar_url: TEXT
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

### PDF Jobs Table
```sql
- id: UUID (primary key)
- user_id: UUID (nullable, references users)
- tool_type: TEXT (compress, merge, split, etc.)
- status: TEXT (pending, processing, completed, failed)
- input_files: JSONB (array of file info)
- output_file: TEXT (download URL)
- settings: JSONB (tool-specific settings)
- error_message: TEXT
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
- completed_at: TIMESTAMP
```

### Usage Stats Table
```sql
- id: UUID (primary key)
- user_id: UUID (nullable, references users)
- tool_type: TEXT
- file_size: BIGINT (bytes)
- processing_time: INTEGER (milliseconds)
- created_at: TIMESTAMP
```

## Usage in Code

### Client-Side

```typescript
import { createClient } from '@/utils/supabase/client'

const supabase = createClient()

// Get current user
const { data: { user } } = await supabase.auth.getUser()

// Query data
const { data, error } = await supabase
  .from('pdf_jobs')
  .select('*')
  .eq('user_id', user.id)
```

### Server-Side (Server Components)

```typescript
import { createClient } from '@/utils/supabase/server'

const supabase = await createClient()

// Get current user
const { data: { user } } = await supabase.auth.getUser()

// Query data
const { data, error } = await supabase
  .from('pdf_jobs')
  .select('*')
  .eq('user_id', user.id)
```

### API Routes

```typescript
import { createClient } from '@/utils/supabase/server'
import { jobsService } from '@/lib/supabase/jobs'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  // Create job
  const job = await jobsService.createJob({
    user_id: user?.id || null,
    tool_type: 'compress',
    status: 'pending',
    input_files: [...],
  })
}
```

## Service Layer

### Jobs Service

```typescript
import { jobsService } from '@/lib/supabase/jobs'

// Create job
await jobsService.createJob({...})

// Get job
const job = await jobsService.getJob(jobId)

// Update status
await jobsService.updateJobStatus(jobId, 'completed', {
  output_file: downloadUrl
})

// Get user jobs
const jobs = await jobsService.getUserJobs(userId)
```

### Usage Service

```typescript
import { usageService } from '@/lib/supabase/usage'

// Track usage
await usageService.trackUsage({
  user_id: userId,
  tool_type: 'compress',
  file_size: 1024000,
  processing_time: 5000
})

// Get usage stats
const stats = await usageService.getUserUsage(userId, 30)

// Get summary
const summary = await usageService.getUsageSummary(userId)
```

## Row Level Security (RLS)

All tables have RLS enabled:

- Users can only view/update their own data
- Anonymous users can create jobs (user_id = null)
- Jobs are automatically associated with authenticated users
- Usage stats are private to each user

## Best Practices

1. **Always handle errors**: Supabase operations can fail
2. **Use service layer**: Don't query Supabase directly in components
3. **Respect RLS**: Don't try to bypass security policies
4. **Index properly**: The schema includes indexes for common queries
5. **Clean up old data**: Use the `deleteOldJobs` method regularly

## Monitoring

View your data in Supabase Dashboard:
- Table Editor: View/edit data
- SQL Editor: Run custom queries
- Logs: Monitor API calls
- Auth: Manage users

## Troubleshooting

### Connection Issues
- Verify environment variables are set correctly
- Check Supabase project is not paused
- Ensure API keys are valid

### RLS Errors
- Make sure user is authenticated for protected operations
- Check RLS policies in Supabase Dashboard
- Use service role key for admin operations (server-side only)

### Performance
- Use indexes for frequently queried columns
- Limit result sets with `.limit()`
- Use `.select()` to only fetch needed columns
- Consider caching for frequently accessed data

## Next Steps

1. Set up authentication UI
2. Add user dashboard to view job history
3. Implement usage limits/quotas
4. Add email notifications for job completion
5. Set up automated cleanup jobs
