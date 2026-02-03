'use client'

import { useState, useEffect } from 'react'
import {
  useMe,
  useChangePassword,
  useLogout,
} from '@/app/lib/hooks/auth/useAuth'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import Link from 'next/link'
import PersonIcon from '@mui/icons-material/Person'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LockIcon from '@mui/icons-material/Lock'
import LogoutIcon from '@mui/icons-material/Logout'
import { Input } from '@/app/components/ui/Input'
import { Button } from '@/app/components/ui/Button'
import { useUIStore } from '@/app/lib/store'
import { ConfirmModal } from '@/app/components/common/ConfirmModal'
import { trackProfileViewed, trackProfileUpdated } from '@/app/lib/utils/analytics'

const changePasswordSchema = z
  .object({
    oldPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine(data => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

type ChangePasswordFormData = z.infer<typeof changePasswordSchema>

function ProfilePageContent() {
  const { data: user, isLoading } = useMe()
  const changePassword = useChangePassword()
  const logout = useLogout()
  const addToast = useUIStore(state => state.addToast)
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  // Track profile viewed
  useEffect(() => {
    trackProfileViewed()
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
  })

  const onPasswordChange = async (data: ChangePasswordFormData) => {
    try {
      await changePassword.mutateAsync({
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      })
      trackProfileUpdated()
      addToast({
        message: 'Password changed successfully!',
        variant: 'success',
      })
      reset()
      setShowPasswordForm(false)
    } catch (error: any) {
      addToast({
        message: error.response?.data?.message || 'Failed to change password',
        variant: 'error',
      })
    }
  }

  const handleLogout = () => {
    logout.mutate()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-[#2F6F4E] border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-600 font-medium">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'operator':
        return 'bg-blue-100 text-blue-700'
      case 'admin':
        return 'bg-purple-100 text-purple-700'
      default:
        return 'bg-green-100 text-green-700'
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'operator':
        return 'Trek Operator'
      case 'admin':
        return 'Administrator'
      default:
        return 'Traveller'
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E] animate-pulse" />
            <span className="text-sm font-semibold text-[#2F6F4E]">
              Account Settings
            </span>
          </div>
          <h1 className="text-5xl font-bold text-[#1C1E1A] mb-3">My Profile</h1>
          <p className="text-lg text-gray-600">
            Manage your account settings and preferences
          </p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_8px_32px_0_rgba(47,111,78,0.12)] p-8 mb-6 hover:shadow-[0_8px_48px_0_rgba(47,111,78,0.18)] transition-all duration-300"
        >
          {/* Decorative gradient */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-[#2F6F4E]/10 to-transparent rounded-full blur-3xl" />

          {/* Avatar & Name */}
          <div className="relative z-10 flex items-start gap-6 mb-8 pb-8 border-b border-gray-200">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2F6F4E] to-[#1C4532] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#2F6F4E]/30"
            >
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="text-white text-3xl font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              )}
            </motion.div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
                {user.name}
              </h2>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getRoleBadgeColor(
                  user.role,
                )}`}
              >
                {getRoleLabel(user.role)}
              </span>
            </div>
          </div>

          {/* Profile Information */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-[#1C1E1A] mb-4">
              Account Information
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F7F8F5] flex items-center justify-center flex-shrink-0">
                  <EmailIcon className="text-[#2F6F4E]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500 mb-1">Email Address</p>
                  <p className="font-semibold text-[#1C1E1A]">{user.email}</p>
                </div>
              </div>

              {/* Phone */}
              {user.phoneNumber && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#F7F8F5] flex items-center justify-center flex-shrink-0">
                    <PhoneIcon className="text-[#2F6F4E]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                    <p className="font-semibold text-[#1C1E1A]">
                      {user.phoneNumber}
                    </p>
                  </div>
                </div>
              )}

              {/* Role */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F7F8F5] flex items-center justify-center flex-shrink-0">
                  <PersonIcon className="text-[#2F6F4E]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500 mb-1">Account Type</p>
                  <p className="font-semibold text-[#1C1E1A]">
                    {getRoleLabel(user.role)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold text-[#1C1E1A] mb-4">
              Quick Links
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {user.role === 'traveller' && (
                <>
                  <Link href="/traveller/bookings">
                    <div className="p-4 border-2 border-gray-200 rounded-xl hover:border-[#2F6F4E] transition-colors cursor-pointer">
                      <h4 className="font-semibold text-[#1C1E1A] mb-1">
                        My Bookings
                      </h4>
                      <p className="text-sm text-gray-600">
                        View and manage your trek bookings
                      </p>
                    </div>
                  </Link>
                </>
              )}
              {user.role === 'operator' && (
                <>
                  <Link href="/operator/dashboard">
                    <div className="p-4 border-2 border-gray-200 rounded-xl hover:border-[#2F6F4E] transition-colors cursor-pointer">
                      <h4 className="font-semibold text-[#1C1E1A] mb-1">
                        Dashboard
                      </h4>
                      <p className="text-sm text-gray-600">
                        View your operator dashboard
                      </p>
                    </div>
                  </Link>
                  <Link href="/operator/treks-inventory">
                    <div className="p-4 border-2 border-gray-200 rounded-xl hover:border-[#2F6F4E] transition-colors cursor-pointer">
                      <h4 className="font-semibold text-[#1C1E1A] mb-1">
                        Treks & Inventory
                      </h4>
                      <p className="text-sm text-gray-600">
                        Manage your trek offerings
                      </p>
                    </div>
                  </Link>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Security Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-6"
        >
          <h3 className="text-xl font-bold text-[#1C1E1A] mb-6">Security</h3>

          {!showPasswordForm ? (
            <div className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F7F8F5] flex items-center justify-center">
                  <LockIcon className="text-[#2F6F4E]" />
                </div>
                <div>
                  <p className="font-semibold text-[#1C1E1A]">Password</p>
                  <p className="text-sm text-gray-600">••••••••</p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => setShowPasswordForm(true)}
              >
                Change Password
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onPasswordChange)}
              className="space-y-4"
            >
              <Input
                type="password"
                label="Current Password"
                {...register('oldPassword')}
                error={errors.oldPassword?.message}
                placeholder="Enter current password"
              />

              <Input
                type="password"
                label="New Password"
                {...register('newPassword')}
                error={errors.newPassword?.message}
                placeholder="Enter new password (min 8 characters)"
              />

              <Input
                type="password"
                label="Confirm New Password"
                {...register('confirmPassword')}
                error={errors.confirmPassword?.message}
                placeholder="Confirm new password"
              />

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowPasswordForm(false)
                    reset()
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={changePassword.isPending}
                  className="flex-1"
                >
                  {changePassword.isPending ? 'Changing...' : 'Change Password'}
                </Button>
              </div>
            </form>
          )}
        </motion.div>

        {/* Logout Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h3 className="text-xl font-bold text-[#1C1E1A] mb-4">
            Account Actions
          </h3>
          <button
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-3 w-full p-4 border-2 border-red-200 rounded-xl hover:border-red-400 hover:bg-red-50 transition-colors text-red-600"
          >
            <LogoutIcon />
            <div className="text-left">
              <p className="font-semibold">Logout</p>
              <p className="text-sm">Sign out from your account</p>
            </div>
          </button>
        </motion.div>
      </div>

      {/* Logout Confirmation Modal */}
      <ConfirmModal
        open={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        title="Logout"
        description="Are you sure you want to logout from your account?"
        confirmLabel="Logout"
        cancelLabel="Cancel"
      />
    </div>
  )
}

export default function ProfilePage() {
  return <ProfilePageContent />
}
