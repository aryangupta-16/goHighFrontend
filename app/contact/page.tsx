'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Input } from '@/app/components/ui/Input'
import { Textarea } from '@/app/components/ui/Textarea'
import { Button } from '@/app/components/ui/Button'
import { contactService } from '@/app/lib/api/services'
import { useUIStore } from '@/app/lib/store'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined'
import { usePostHog } from 'posthog-js/react'

// Simple validation - email OR phone required
const contactSchema = z.object({
  name: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  phone: z.string().optional(),
  message: z.string().min(1, 'Message is required'),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactPage() {
  const posthog = usePostHog()
  const addToast = useUIStore(state => state.addToast)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    mode: 'onBlur',
  })

  const onSubmit = async (data: ContactFormData) => {
    if (!data.email && !data.phone) {
      addToast({
        message: 'Email or phone number is required so we can reply.',
        variant: 'error',
      })
      return
    }

    setIsSubmitting(true)
    try {
      await contactService.submitContact({
        name: data.name || undefined,
        email: data.email || undefined,
        phone: data.phone || undefined,
        message: data.message,
      })

      // Track event
      posthog?.capture('contact_message_sent', {
        source: 'contact_page',
        has_name: !!data.name,
        has_email: !!data.email,
        has_phone: !!data.phone,
      })

      addToast({
        message: "Thanks! We'll get back to you soon.",
        variant: 'success',
      })

      setSubmitSuccess(true)
      reset()
      setTimeout(() => setSubmitSuccess(false), 5000)
    } catch (error: any) {
      console.error('Contact form error:', error)
      addToast({
        message:
          error?.response?.data?.message ||
          'Failed to send message. Please try again.',
        variant: 'error',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              gokredo is in MVP
            </h1>
            <p className="text-lg text-white/90">
              This is our early MVP and more features are coming soon. If
              something feels confusing, exciting, or broken — or you have any
              feedback — drop us a message. We really appreciate it.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">
                Reach Out
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E6F2EC] rounded-xl flex items-center justify-center">
                    <EmailOutlinedIcon className="text-[#2F6F4E]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#6B7280]">Email</p>
                    <a
                      href="mailto:support@gokredo.com"
                      className="text-[#1C1E1A] font-medium hover:text-[#2F6F4E] transition-colors"
                    >
                      aryaangupta.1604@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E6F2EC] rounded-xl flex items-center justify-center">
                    <PhoneOutlinedIcon className="text-[#2F6F4E]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#6B7280]">Phone</p>
                    <a
                      href="tel:+919810509670"
                      className="text-[#1C1E1A] font-medium hover:text-[#2F6F4E] transition-colors"
                    >
                      +91 9810509670
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Help */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB]">
              <h3 className="text-lg font-bold text-[#1C1E1A] mb-3">
                Quick Links
              </h3>
              <div className="space-y-2">
                <a
                  href="/faqs"
                  className="block text-sm text-[#2F6F4E] hover:underline font-medium"
                >
                  → FAQs
                </a>
                <a
                  href="/safety"
                  className="block text-sm text-[#2F6F4E] hover:underline font-medium"
                >
                  → Safety Guidelines
                </a>
                <a
                  href="/privacy"
                  className="block text-sm text-[#2F6F4E] hover:underline font-medium"
                >
                  → Privacy Policy
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 border border-[#E5E7EB] shadow-sm">
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-2">
                Drop us a message
              </h2>
              <p className="text-[#6B7280] mb-6">
                We read every message. If you have feedback or ideas, contact us
                anytime — more features are coming soon.
              </p>

              {submitSuccess && (
                <div className="mb-6 p-4 bg-[#E6F2EC] border border-[#2F6F4E] rounded-xl">
                  <p className="text-[#2F6F4E] font-medium">
                    ✓ Thanks! We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <Input
                  label="Name"
                  placeholder="What's your name?"
                  {...register('name')}
                />

                <div className="grid md:grid-cols-2 gap-5">
                  <Input
                    label="Email"
                    type="email"
                    placeholder="your@email.com"
                    error={errors.email?.message}
                    {...register('email')}
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                <div className="p-3 bg-[#FEF3C7] border border-[#FDE68A] rounded-lg">
                  <p className="text-sm text-[#92400E]">
                    💡 Email or phone required so we can reply
                  </p>
                </div>

                <Textarea
                  label="Message (required)"
                  placeholder="Tell us what's on your mind..."
                  rows={5}
                  error={errors.message?.message}
                  {...register('message')}
                />

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
