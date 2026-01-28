'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface ExpandableSectionProps {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
  defaultOpen?: boolean
  badgeText?: string
}

export default function ExpandableSection({
  title,
  icon,
  children,
  defaultOpen = false,
  badgeText,
}: ExpandableSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-6"
    >
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-6 py-5 rounded-xl transition-all duration-300 ${
          isOpen
            ? 'bg-gradient-to-r from-[#2F6F4E] to-[#1e4d38] text-white shadow-lg'
            : 'bg-white hover:bg-gray-50 text-gray-900 border border-gray-200'
        }`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-lg ${isOpen ? 'bg-white/20' : 'bg-gray-100'}`}>
            {icon}
          </div>
          <div className="text-left">
            <h3 className="text-lg font-bold flex items-center gap-2">
              {title}
              {badgeText && (
                <span className="ml-2 text-xs bg-white/20 px-2 py-1 rounded-full font-semibold">
                  {badgeText}
                </span>
              )}
            </h3>
          </div>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 py-6 bg-gray-50/50 rounded-b-xl border-x border-b border-gray-100">
              <div className="text-gray-700 leading-relaxed space-y-4">{children}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
