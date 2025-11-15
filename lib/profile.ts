import { supabase } from './supabase'

export interface Profile {
  id: string
  email: string
  username: string
  display_name: string
  phone_number: string | null
  created_at: string
  updated_at: string
}

export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) {
    console.error('Error fetching profile:', error)
    return null
  }

  return data
}

export async function createProfile(
  userId: string,
  email: string,
  username: string,
  displayName: string,
  phoneNumber?: string
): Promise<{ error: any }> {
  // Use upsert to handle case where trigger already created a profile
  const { error } = await supabase
    .from('profiles')
    .upsert({
      id: userId,
      email,
      username,
      display_name: displayName,
      phone_number: phoneNumber || null,
    }, {
      onConflict: 'id'
    })

  return { error }
}

export async function updateProfile(
  userId: string,
  updates: {
    username?: string
    display_name?: string
    phone_number?: string
  }
): Promise<{ error: any }> {
  const { error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)

  return { error }
}

