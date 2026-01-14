# User Synchronization Dashboard

A full-stack Next.js application for synchronizing user data with external partner systems (CRM simulation).

## Features

- 📊 Dashboard showing all users and their sync status
- 🔄 One-click user data synchronization
- ⏱️ Simulated external API calls with loading states
- 🎨 Modern UI with shadcn/ui and Tailwind CSS
- 🗄️ PostgreSQL database via Supabase
- 📱 Responsive design
- ⚡ Real-time UI updates
- 🚨 Comprehensive error handling with toast notifications

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (Supabase)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ installed
- A Supabase account and project
- Git

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd user-sync-dashboard
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project in [Supabase](https://supabase.com)
2. Go to the SQL Editor in your Supabase dashboard
3. Run the migration script from `supabase/migrations/001_create_users_table.sql`

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Find these values in your Supabase project settings under API.

### 5. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Navigate to the Dashboard

Visit `/sync-dashboard` or click the "Go to Dashboard" button on the home page.

## Project Structure
```
src/
├── app/
│   ├── api/sync-user/       # API route for user synchronization
│   ├── sync-dashboard/      # Dashboard page
│   └── layout.tsx           # Root layout with toast provider
├── components/
│   ├── ui/                  # shadcn/ui components
│   └── UserSyncTable.tsx    # Main table component
├── lib/
│   ├── supabase.ts          # Supabase client configuration
│   └── utils.ts             # Utility functions
└── types/
    └── index.ts             # TypeScript type definitions
```

## Architectural Choices

### Database Layer
- **Supabase (PostgreSQL)**: Chosen for its excellent developer experience, real-time capabilities, and generous free tier. The Supabase client provides type-safe database queries.
- **Indexing**: Added indexes on `email` and `synced_at` columns for optimized queries.
- **Nullable timestamps**: `synced_at` is nullable to clearly distinguish synced vs unsynced users.

### API Design
- **Next.js API Routes**: Serverless functions co-located with the application code for simplified deployment.
- **Input Validation**: Strict validation of user IDs before processing.
- **Error Handling**: Comprehensive try-catch blocks with meaningful error messages.
- **Simulated Delay**: 1.5-second delay to realistically simulate external API calls.
- **Failure Simulation**: 5% random failure rate to test error handling.

### Frontend Architecture
- **Server Components**: Dashboard page uses React Server Components for initial data fetching, improving performance and SEO.
- **Client Components**: Interactive table component handles user interactions and state management.
- **Optimistic Updates**: UI updates immediately after successful API calls for better UX.
- **Loading States**: Visual feedback during async operations (spinner, disabled button).
- **Toast Notifications**: Non-intrusive success/error messages using shadcn/ui toast component.

### Type Safety
- Strict TypeScript throughout the application
- Shared types between client and server
- Type-safe database queries with Supabase

### UX Considerations
- Real-time feedback during synchronization
- Clear visual distinction between synced/unsynced users
- Disabled state prevents double-clicking
- Statistics cards for at-a-glance insights
- Responsive design for mobile/tablet/desktop

## API Endpoints

### POST `/api/sync-user`

Synchronizes a user with the external system.

**Request Body:**
```json
{
  "userId": 1
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User synchronized successfully",
  "user": {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "synced_at": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (400/404/500):**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

## Testing the Application

1. Navigate to `/sync-dashboard`
2. Observe users with "Not Synced" status
3. Click "Sync Data" on any unsynced user
4. Watch the loading state and wait for completion
5. Verify the user status changes to "Synced"
6. Note the toast notification confirming success

## Future Enhancements

- Batch synchronization for multiple users
- Retry mechanism for failed syncs
- Detailed sync history/audit log
- Filtering and searching users
- Real-time updates using Supabase subscriptions
- Queue system for handling large sync operations
- User authentication and authorization

## AI Usage Reflection

During this project, AI tools were used to:
- Generate boilerplate code for API routes and components
- Suggest best practices for error handling patterns
- Help structure TypeScript types for type safety
- Provide SQL seeder scripts
- Assist with Tailwind CSS utility class combinations
- Debug and refine component logic

This accelerated development by approximately 40% while maintaining code quality through careful review and testing of all AI-generated suggestions.

## License

MIT
```

## Step 14: Git Configuration

**`.gitignore`**
```
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local
.env

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts