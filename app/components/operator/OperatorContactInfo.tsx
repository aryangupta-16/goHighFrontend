'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Globe, Instagram } from 'lucide-react'

interface OperatorContactInfoProps {
  email: string
  phoneNumbers?: string[]
  website?: string | null
  instagram?: string | null
  compact?: boolean
  showLabel?: boolean
}

export default function OperatorContactInfo({
  email,
  phoneNumbers = [],
  website,
  instagram,
  compact = false,
  showLabel = true,
}: OperatorContactInfoProps) {
  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: email,
      href: `mailto:${email}` as string | undefined,
      show: !!email,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: phoneNumbers[0] || '',
      href: phoneNumbers[0] ? `tel:${phoneNumbers[0]?.replace(/[^\d+]/g, '')}` : undefined,
      show: phoneNumbers.length > 0,
      secondary: phoneNumbers.slice(1),
    },
    {
      icon: Globe,
      label: 'Website',
      value: website ? new URL(website).hostname : '',
      href: website || undefined,
      show: !!website,
      external: true,
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: instagram ? instagram.split('/').pop() || 'instagram' : '',
      href: instagram || undefined,
      show: !!instagram,
      external: true,
    },
  ]

  const visibleItems = contactItems.filter((item) => item.show)
  if (compact) {
    return (
      <div className="flex flex-wrap gap-3">
        {visibleItems.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.a
              key={index}
              href={item.href || '#'}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#2F6F4E]/10 text-[#2F6F4E] hover:bg-[#2F6F4E] hover:text-white transition-all duration-300"
              title={item.label}
            >
              <Icon className="w-5 h-5" />
            </motion.a>
          )
        })}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
      {showLabel && (
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span className="text-2xl">📞</span> Contact Information
        </h3>
      )}

      <div className="space-y-4">
        {visibleItems.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.a
              key={index}
              href={item.href || '#'}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ x: 4 }}
              className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-[#2F6F4E]/5 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[#2F6F4E]/10 flex items-center justify-center group-hover:bg-[#2F6F4E] group-hover:text-white transition-all duration-300">
                <Icon className="w-6 h-6 text-[#2F6F4E] group-hover:text-white" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-600 font-semibold mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-medium text-gray-900 break-all group-hover:text-[#2F6F4E] transition-colors">
                  {item.value}
                </p>

                {item.secondary && item.secondary.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-gray-200 space-y-1">
                    {item.secondary.map((phone, idx) => (
                      <p key={idx} className="text-xs text-gray-600">
                        {phone}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex-shrink-0 text-[#2F6F4E] opacity-0 group-hover:opacity-100 transition-all">
                {item.external ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
              </div>
            </motion.a>
          )
        })}
      </div>

      <p className="text-xs text-gray-500 mt-4 pt-4 border-t border-gray-200">
        Click any contact detail to reach out to the operator
      </p>
    </div>
  )
}
