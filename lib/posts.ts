import { supabase } from './supabase'

export interface Post {
  id: string
  title: string
  subtitle: string | null
  image_url: string | null
  content: string
  author_id: string
  created_at: string
  updated_at: string
}

export interface CreatePostData {
  title: string
  subtitle?: string
  image_url?: string
  content: string
}

export async function createPost(
  authorId: string,
  postData: CreatePostData
): Promise<{ data: Post | null; error: any }> {
  const { data, error } = await supabase
    .from('posts')
    .insert({
      ...postData,
      author_id: authorId,
    })
    .select()
    .single()

  return { data, error }
}

export async function getAllPosts(): Promise<{ data: Post[] | null; error: any }> {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })

  return { data, error }
}

export async function getPostById(postId: string): Promise<{ data: Post | null; error: any }> {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', postId)
    .single()

  return { data, error }
}

export async function updatePost(
  postId: string,
  authorId: string,
  updates: Partial<CreatePostData>
): Promise<{ data: Post | null; error: any }> {
  const { data, error } = await supabase
    .from('posts')
    .update(updates)
    .eq('id', postId)
    .eq('author_id', authorId)
    .select()
    .single()

  return { data, error }
}

export async function deletePost(
  postId: string,
  authorId: string
): Promise<{ error: any }> {
  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', postId)
    .eq('author_id', authorId)

  return { error }
}

// Image upload functions
export async function uploadPostImage(
  file: File,
  userId: string
): Promise<{ data: { path: string } | null; error: any }> {
  const fileExt = file.name.split('.').pop()
  const fileName = `${userId}/${Date.now()}.${fileExt}`

  const { data, error } = await supabase.storage
    .from('post_image')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (error) {
    return { data: null, error }
  }

  // Get public URL
  const { data: urlData } = supabase.storage
    .from('post_image')
    .getPublicUrl(fileName)

  return { data: { path: urlData.publicUrl }, error: null }
}

export async function deletePostImage(imagePath: string): Promise<{ error: any }> {
  // Extract the path from the full URL
  // URL format: https://project.supabase.co/storage/v1/object/public/post_image/userId/timestamp.ext
  const url = new URL(imagePath)
  const pathParts = url.pathname.split('/')
  const bucketIndex = pathParts.indexOf('post_image')
  
  if (bucketIndex === -1 || bucketIndex === pathParts.length - 1) {
    return { error: { message: 'Invalid image path' } }
  }
  
  // Get everything after 'post_image' in the path
  const filePath = pathParts.slice(bucketIndex + 1).join('/')

  const { error } = await supabase.storage
    .from('post_image')
    .remove([filePath])

  return { error }
}

