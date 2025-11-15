# Posts Feature Setup Guide

This guide will help you set up the posts feature in your Next.js blog application.

## Step 1: Run the SQL Migration

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `supabase/migrations/create_posts_table.sql`
4. Run the SQL script

Alternatively, if you're using Supabase CLI:

```bash
supabase db push
```

## Step 2: Create Storage Bucket

1. Go to your Supabase project dashboard
2. Navigate to **Storage** in the left sidebar
3. Click **New bucket**
4. Name the bucket: `post_image`
5. Set it to **Public bucket** (so images can be accessed via URL)
6. Click **Create bucket**

## Step 3: Set Up Storage Policies

After creating the bucket, you need to set up policies to allow authenticated users to upload images:

1. Go to **Storage** > **Policies** for the `post_image` bucket
2. Create a new policy with the following settings:

**Policy Name**: Allow authenticated users to upload images
**Allowed Operation**: INSERT
**Policy Definition**:
```sql
bucket_id = 'post_image' AND auth.role() = 'authenticated'
```

3. Create another policy:

**Policy Name**: Allow public to view images
**Allowed Operation**: SELECT
**Policy Definition**:
```sql
bucket_id = 'post_image'
```

4. Create another policy for deletion (optional, for users to delete their own images):

**Policy Name**: Allow users to delete their own images
**Allowed Operation**: DELETE
**Policy Definition**:
```sql
bucket_id = 'post_image' AND auth.uid()::text = (storage.foldername(name))[1]
```

## Step 4: Verify the Setup

1. Start your development server: `npm run dev`
2. Log in to your application
3. Navigate to the dashboard
4. Click "New Post" to create a post
5. Click "View Posts" to see all posts

## Features

### New Post Page (`/new_post`)
- Form with title, subtitle, image upload, and content fields
- Image preview before upload
- Image validation (type and size)
- Uploads images to Supabase storage bucket `post_image`
- Creates post record in the database

### View Posts Page (`/view_post`)
- Displays all posts in a grid layout
- Shows post image, title, subtitle, content preview, and creation date
- Indicates which posts belong to the current user
- Responsive design for mobile, tablet, and desktop

## Database Schema

The `posts` table includes:
- `id` (UUID, Primary Key)
- `title` (TEXT, NOT NULL)
- `subtitle` (TEXT, nullable)
- `image_url` (TEXT, nullable) - URL to the image in storage
- `content` (TEXT, NOT NULL)
- `author_id` (UUID, references auth.users)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Row Level Security

- Anyone can view all posts (public read access)
- Only authenticated users can create posts
- Users can only update/delete their own posts

## Image Storage

- Images are stored in the `post_image` bucket
- File path format: `post_image/{userId}/{timestamp}.{extension}`
- Maximum file size: 5MB (enforced in the frontend)
- Supported formats: All image types (validated by MIME type)

