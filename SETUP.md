# NextJS Blog with Supabase Authentication

A modern blog webapp built with Next.js 16 and Supabase authentication.

## Features

- **Authentication**: Login and register with Supabase Auth
- **Protected Routes**: Dashboard accessible only to authenticated users
- **Auto-login**: Users are automatically logged in after registration
- **Responsive Design**: Modern UI with Tailwind CSS
- **Dark Mode**: Built-in dark mode support

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API in your Supabase dashboard
3. Copy your Project URL and anon public key

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── dashboard/          # Protected admin dashboard
├── login/             # Login page
├── register/          # Registration page
├── home/              # Home page (redirects to dashboard if logged in)
├── layout.tsx         # Root layout with AuthProvider
└── page.tsx           # Landing page with login/register options

lib/
├── supabase.ts        # Supabase client configuration
└── auth-context.tsx   # Authentication context and hooks

middleware.ts          # Route protection middleware
```

## Authentication Flow

1. **Home Page** (`/`): Shows login and register options
2. **Login** (`/login`): Sign in with email and password
3. **Register** (`/register`): Create new account (auto-login after registration)
4. **Dashboard** (`/dashboard`): Protected admin area (requires authentication)

## Database Setup

The app uses Supabase Auth which handles user management automatically. No additional database setup is required for basic authentication functionality.

## Customization

- Modify the dashboard content in `app/dashboard/page.tsx`
- Update styling in `app/globals.css`
- Add new protected routes by updating the middleware configuration
- Extend the auth context for additional user data

## Technologies Used

- **Next.js 16**: React framework with App Router
- **Supabase**: Backend-as-a-Service for authentication
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe JavaScript
- **React 19**: Latest React features
