# Profile Table Setup Guide

This guide will help you set up the profile table in your Supabase database.

## Step 1: Run the SQL Migration

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `supabase/migrations/create_profile_table.sql`
4. Run the SQL script

Alternatively, if you're using Supabase CLI:

```bash
supabase db push
```

## Step 2: Verify the Table

After running the migration, verify that:
- The `profiles` table exists in your database
- Row Level Security (RLS) is enabled
- The policies are created correctly

## Table Structure

The `profiles` table includes:
- `id` (UUID, Primary Key, references auth.users)
- `email` (TEXT, NOT NULL)
- `username` (TEXT, UNIQUE, NOT NULL)
- `display_name` (TEXT, NOT NULL)
- `phone_number` (TEXT, nullable)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Features

1. **Automatic Profile Creation**: A trigger automatically creates a profile when a new user signs up (with default values from email if not provided during registration)

2. **Row Level Security**: Users can only view, insert, and update their own profiles

3. **Auto-update Timestamp**: The `updated_at` field is automatically updated when a profile is modified

## Registration Flow

When a user registers:
1. They provide: email, password, username, display name, and optionally phone number
2. A Supabase auth user is created
3. A profile record is created in the `profiles` table
4. User is redirected to the dashboard where their profile is displayed

## Dashboard

After login, users will see their profile information on the dashboard including:
- Email address
- Username
- Display name
- Phone number (if provided)
- Account creation date
- Last update date

