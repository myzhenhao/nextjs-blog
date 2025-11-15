'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getProfile, Profile } from '@/lib/profile'

export default function DashboardPage() {
  const { user, loading, signOut } = useAuth()
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [profileLoading, setProfileLoading] = useState(true)

  // Note: Middleware handles authentication redirect, so we don't need client-side redirect
  // This prevents race conditions where the session hasn't loaded yet

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        setProfileLoading(true)
        const userProfile = await getProfile(user.id)
        setProfile(userProfile)
        setProfileLoading(false)
      }
    }

    if (user) {
      fetchProfile()
    }
  }, [user])

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  // Show loading state while auth is being checked
  // Middleware will redirect unauthenticated users, so if we reach here, we're either loading or authenticated
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  // If no user after loading, show a message (middleware should have redirected, but just in case)
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Please log in to access the dashboard.</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <nav className="bg-white dark:bg-zinc-900 shadow-sm border-b border-zinc-200 dark:border-zinc-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                NextJS Blog Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {profile?.display_name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">
                  {profile?.display_name || user.email}
                </span>
              </div>
              <button
                onClick={handleSignOut}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white dark:bg-zinc-900 overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                  Welcome back, {profile?.display_name || user.email?.split('@')[0]}!
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                  Manage your blog content and view your account information.
                </p>
              </div>
              
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-6">
                Quick Actions
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
                  <h3 className="text-lg font-medium text-blue-900 dark:text-blue-100 mb-2">
                    Blog Posts
                  </h3>
                  <p className="text-blue-700 dark:text-blue-300 text-sm">
                    Manage your blog posts and content
                  </p>
                  <button
                    onClick={() => router.push('/view_post')}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    View Posts
                  </button>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
                  <h3 className="text-lg font-medium text-green-900 dark:text-green-100 mb-2">
                    Create Post
                  </h3>
                  <p className="text-green-700 dark:text-green-300 text-sm">
                    Write and publish new blog posts
                  </p>
                  <button
                    onClick={() => router.push('/new_post')}
                    className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    New Post
                  </button>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg">
                  <h3 className="text-lg font-medium text-purple-900 dark:text-purple-100 mb-2">
                    Analytics
                  </h3>
                  <p className="text-purple-700 dark:text-purple-300 text-sm">
                    View blog statistics and insights
                  </p>
                  <button className="mt-4 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                    View Analytics
                  </button>
                </div>
              </div>

              <div className="mt-8 bg-zinc-50 dark:bg-zinc-800 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-4">
                  User Profile
                </h3>
                {profileLoading ? (
                  <div className="text-center py-4">
                    <p className="text-zinc-600 dark:text-zinc-400">Loading profile...</p>
                  </div>
                ) : profile ? (
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xl font-medium">
                        {profile.display_name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-medium text-zinc-700 dark:text-zinc-300">Email Address</p>
                          <p className="text-zinc-600 dark:text-zinc-400">{profile.email}</p>
                        </div>
                        <div>
                          <p className="font-medium text-zinc-700 dark:text-zinc-300">Username</p>
                          <p className="text-zinc-600 dark:text-zinc-400">@{profile.username}</p>
                        </div>
                        <div>
                          <p className="font-medium text-zinc-700 dark:text-zinc-300">Display Name</p>
                          <p className="text-zinc-600 dark:text-zinc-400">{profile.display_name}</p>
                        </div>
                        <div>
                          <p className="font-medium text-zinc-700 dark:text-zinc-300">Phone Number</p>
                          <p className="text-zinc-600 dark:text-zinc-400">
                            {profile.phone_number || 'Not provided'}
                          </p>
                        </div>
                        <div>
                          <p className="font-medium text-zinc-700 dark:text-zinc-300">Account Created</p>
                          <p className="text-zinc-600 dark:text-zinc-400">
                            {new Date(profile.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="font-medium text-zinc-700 dark:text-zinc-300">Last Updated</p>
                          <p className="text-zinc-600 dark:text-zinc-400">
                            {new Date(profile.updated_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 flex space-x-3">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                          Edit Profile
                        </button>
                        <button className="bg-zinc-600 hover:bg-zinc-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                          Change Password
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-zinc-600 dark:text-zinc-400">Profile not found. Please update your profile.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
