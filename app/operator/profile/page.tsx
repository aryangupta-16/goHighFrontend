'use client'

import { OperatorOnboardingGuard } from '@/app/lib/guards'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useOperatorProfile, useChangePassword, useLogout } from '@/app/lib/hooks'
import { useUIStore } from '@/app/lib/store'
import OperatorContactInfo from '@/app/components/operator/OperatorContactInfo'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Mail, Phone, Globe, Instagram, Edit2, Check, X, Lock, LogOut } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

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

export default function OperatorProfilePage() {
  return (
    <OperatorOnboardingGuard>
      <OperatorProfileContent />
    </OperatorOnboardingGuard>
  )
}

function OperatorProfileContent() {
  const router = useRouter()
  const { data: profile, isLoading, refetch } = useOperatorProfile()
  const changePasswordMutation = useChangePassword()
  const logout = useLogout()
  const addToast = useUIStore(state => state.addToast)
  
  const [isEditingContact, setIsEditingContact] = useState(false)
  const [isSavingContact, setIsSavingContact] = useState(false)
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  
  const [editData, setEditData] = useState({
    website: '',
    instagram: '',
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
  })

  useEffect(() => {
    if (profile) {
      setEditData({
        website: profile.website || '',
        instagram: profile.instagram || '',
      })
    }
  }, [profile])

  const handleEditChange = (field: string, value: string) => {
    setEditData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSaveContact = async () => {
    setIsSavingContact(true)
    try {
      // TODO: Implement API call to update operator profile
      // await updateOperatorProfile.mutateAsync({
      //   website: editData.website,
      //   instagram: editData.instagram,
      // })
      
      addToast({
        message: 'Contact information updated successfully!',
        variant: 'success',
      })
      setIsEditingContact(false)
      refetch()
    } catch (error: any) {
      console.error('Error updating profile:', error)
      addToast({
        message: error?.message || 'Failed to update contact information',
        variant: 'error',
      })
    } finally {
      setIsSavingContact(false)
    }
  }

  const onPasswordChange = async (data: ChangePasswordFormData) => {
    try {
      await changePasswordMutation.mutateAsync({
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      })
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
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280]">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-lg text-[#DC2626]">Profile not found</p>
          <p className="text-sm text-[#6B7280]">Please complete onboarding first</p>
          <Button onClick={() => router.push('/operator/onboarding')}>
            Go to Onboarding
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5] py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-[#1C1E1A]">Profile Settings</h1>
          <p className="text-[#6B7280] mt-2">
            Manage your agency information, contact details, and security settings
          </p>
        </div>

        {/* Agency Information Card */}
        <div className="bg-white rounded-2xl p-8 shadow-md">
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">
            Agency Information
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-1">Agency Name</p>
              <p className="text-lg font-semibold text-[#1C1E1A]">
                {profile.operatorName || '—'}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-1">Status</p>
              <div className="flex items-center gap-2">
                <div
                  className={`w-3 h-3 rounded-full ${
                    profile.status === 'approved'
                      ? 'bg-green-500'
                      : profile.status === 'pending'
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                  }`}
                ></div>
                <span className="font-semibold text-[#1C1E1A] capitalize">
                  {profile.status}
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-1">
                Operating Region
              </p>
              <p className="text-lg font-semibold text-[#1C1E1A]">
                {profile.operatingRegion || '—'}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-1">Primary POC</p>
              <p className="text-lg font-semibold text-[#1C1E1A]">
                {profile.primaryPoc || '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information Card */}
        <div className="bg-white rounded-2xl p-8 shadow-md">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#1C1E1A]">Contact Information</h2>
            <button
              onClick={() => setIsEditingContact(!isEditingContact)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                isEditingContact
                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                  : 'bg-[#2F6F4E] text-white hover:bg-[#265940]'
              }`}
            >
              {isEditingContact ? (
                <>
                  <X className="w-4 h-4" />
                  Cancel
                </>
              ) : (
                <>
                  <Edit2 className="w-4 h-4" />
                  Edit
                </>
              )}
            </button>
          </div>

          {!isEditingContact ? (
            <OperatorContactInfo
              email={profile.email}
              phoneNumbers={profile.phoneNumbers}
              website={profile.website}
              instagram={profile.instagram}
              showLabel={true}
            />
          ) : (
            <div className="space-y-6">
              {/* Website */}
              <div>
                <label className="block text-sm font-medium text-[#1C1E1A] mb-2">
                  <Globe className="w-4 h-4 inline mr-2" />
                  Website (Optional)
                </label>
                <Input
                  type="url"
                  placeholder="https://yourwebsite.com"
                  value={editData.website}
                  onChange={e => handleEditChange('website', e.target.value)}
                />
              </div>

              {/* Instagram */}
              <div>
                <label className="block text-sm font-medium text-[#1C1E1A] mb-2">
                  <Instagram className="w-4 h-4 inline mr-2" />
                  Instagram Handle (Optional)
                </label>
                <Input
                  type="text"
                  placeholder="@yourinstagram"
                  value={editData.instagram}
                  onChange={e => handleEditChange('instagram', e.target.value)}
                />
              </div>

              {/* Email (Read-only) */}
              <div>
                <label className="block text-sm font-medium text-[#1C1E1A] mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address
                </label>
                <div className="p-3 bg-[#F7F8F5] rounded-lg text-[#6B7280]">
                  {profile.email || '—'}
                  <p className="text-xs text-[#6B7280] mt-1">
                    To change email, contact support
                  </p>
                </div>
              </div>

              {/* Save Changes */}
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleSaveContact}
                  isLoading={isSavingContact}
                  disabled={isSavingContact}
                  variant="primary"
                  className="flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Save Changes
                </Button>
                <Button
                  onClick={() => {
                    setIsEditingContact(false)
                    setEditData({
                      website: profile.website || '',
                      instagram: profile.instagram || '',
                    })
                  }}
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Security Section */}
        <div className="bg-white rounded-2xl p-8 shadow-md">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#1C1E1A]">Security</h2>
          </div>

          {!showPasswordForm ? (
            <Button
              onClick={() => setShowPasswordForm(true)}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Change Password
            </Button>
          ) : (
            <form onSubmit={handleSubmit(onPasswordChange)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1C1E1A] mb-2">
                  Current Password
                </label>
                <Input
                  type="password"
                  placeholder="Enter your current password"
                  {...register('oldPassword')}
                  error={errors.oldPassword?.message}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1C1E1A] mb-2">
                  New Password
                </label>
                <Input
                  type="password"
                  placeholder="Enter new password (min 8 characters)"
                  {...register('newPassword')}
                  error={errors.newPassword?.message}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1C1E1A] mb-2">
                  Confirm New Password
                </label>
                <Input
                  type="password"
                  placeholder="Confirm new password"
                  {...register('confirmPassword')}
                  error={errors.confirmPassword?.message}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  isLoading={changePasswordMutation.isPending}
                  disabled={changePasswordMutation.isPending}
                  variant="primary"
                >
                  Update Password
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowPasswordForm(false)
                    reset()
                  }}
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Logout Section */}
        <div className="bg-white rounded-2xl p-8 shadow-md">
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">Account Actions</h2>
          <Button
            onClick={() => setShowLogoutModal(true)}
            variant="outline"
            className="flex items-center gap-2 text-red-600 border-red-300 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>

        {/* Logout Confirmation Modal */}
        {showLogoutModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-sm">
              <h3 className="text-xl font-bold text-[#1C1E1A] mb-4">Confirm Logout</h3>
              <p className="text-[#6B7280] mb-6">
                Are you sure you want to logout? You'll need to login again to access your account.
              </p>
              <div className="flex gap-3">
                <Button
                  onClick={handleLogout}
                  variant="primary"
                  className="bg-red-600 hover:bg-red-700"
                >
                  Logout
                </Button>
                <Button
                  onClick={() => setShowLogoutModal(false)}
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Help Text */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Profile Tips</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>
              • Keep your contact information updated so travelers can easily reach you
            </li>
            <li>• Change your password regularly to keep your account secure</li>
            <li>
              • Adding a website and Instagram helps build credibility and trust
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
