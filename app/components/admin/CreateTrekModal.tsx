'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Close, Add, Delete } from '@mui/icons-material'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import type { AdminCreateTrekDto, TrekDifficulty } from '@/app/lib/api/types'

interface CreateTrekModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: AdminCreateTrekDto) => void
  isSubmitting?: boolean
}

const DIFFICULTY_OPTIONS = [
  { value: 'easy', label: 'Easy' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'hard', label: 'Hard' },
  { value: 'expert', label: 'Expert' },
]

const SEASON_OPTIONS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function CreateTrekModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
}: CreateTrekModalProps) {
  const [formData, setFormData] = useState<AdminCreateTrekDto>({
    title: '',
    tagline: '',
    location: '',
    duration: '',
    difficulty: 'moderate' as TrekDifficulty,
    description: '',
    story: '',
    altitude: 0,
    mainImage: '',
    bestSeasons: [],
    isPopular: false,
    highlights: [],
    fitnessLevel: undefined,
    faqs: [],
    seasonGuide: {},
  })

  const [newHighlight, setNewHighlight] = useState('')
  const [newFaqQuestion, setNewFaqQuestion] = useState('')
  const [newFaqAnswer, setNewFaqAnswer] = useState('')
  const [fitnessDescription, setFitnessDescription] = useState('')
  const [fitnessRequirement, setFitnessRequirement] = useState('')
  const [fitnessRequirements, setFitnessRequirements] = useState<string[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const dataToSubmit: AdminCreateTrekDto = {
      ...formData,
      fitnessLevel:
        fitnessDescription && fitnessRequirements.length > 0
          ? {
              description: fitnessDescription,
              requirements: fitnessRequirements,
            }
          : undefined,
    }

    onSubmit(dataToSubmit)
  }

  const handleAddHighlight = () => {
    if (newHighlight.trim()) {
      setFormData(prev => ({
        ...prev,
        highlights: [...(prev.highlights || []), newHighlight.trim()],
      }))
      setNewHighlight('')
    }
  }

  const handleRemoveHighlight = (index: number) => {
    setFormData(prev => ({
      ...prev,
      highlights: prev.highlights?.filter((_, i) => i !== index),
    }))
  }

  const handleAddFaq = () => {
    if (newFaqQuestion.trim() && newFaqAnswer.trim()) {
      setFormData(prev => ({
        ...prev,
        faqs: [
          ...(prev.faqs || []),
          { question: newFaqQuestion.trim(), answer: newFaqAnswer.trim() },
        ],
      }))
      setNewFaqQuestion('')
      setNewFaqAnswer('')
    }
  }

  const handleRemoveFaq = (index: number) => {
    setFormData(prev => ({
      ...prev,
      faqs: prev.faqs?.filter((_, i) => i !== index),
    }))
  }

  const handleAddFitnessRequirement = () => {
    if (fitnessRequirement.trim()) {
      setFitnessRequirements(prev => [...prev, fitnessRequirement.trim()])
      setFitnessRequirement('')
    }
  }

  const handleRemoveFitnessRequirement = (index: number) => {
    setFitnessRequirements(prev => prev.filter((_, i) => i !== index))
  }

  const handleSeasonToggle = (season: string) => {
    setFormData(prev => ({
      ...prev,
      bestSeasons: prev.bestSeasons.includes(season)
        ? prev.bestSeasons.filter(s => s !== season)
        : [...prev.bestSeasons, season],
    }))
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-[#1C1E1A]">Create New Trek</h2>
            <button
              onClick={onClose}
              disabled={isSubmitting}
              className="text-gray-500 hover:text-gray-700 disabled:opacity-50"
            >
              <Close />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-140px)]">
            <div className="p-6 space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1C1E1A]">Basic Information</h3>

                <Input
                  label="Trek Title"
                  value={formData.title}
                  onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Mount Everest Base Camp Trek"
                  required
                />

                <Input
                  label="Tagline"
                  value={formData.tagline}
                  onChange={e => setFormData(prev => ({ ...prev, tagline: e.target.value }))}
                  placeholder="e.g., Experience the world's highest peak"
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Location"
                    value={formData.location}
                    onChange={e => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="e.g., Nepal, Himalayas"
                    required
                  />

                  <Input
                    label="Duration"
                    value={formData.duration}
                    onChange={e => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                    placeholder="e.g., 14 days / 13 nights"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Difficulty"
                    value={formData.difficulty}
                    onChange={value =>
                      setFormData(prev => ({ ...prev, difficulty: value as TrekDifficulty }))
                    }
                    options={DIFFICULTY_OPTIONS}
                    required
                  />

                  <Input
                    label="Altitude (meters)"
                    type="number"
                    value={formData.altitude}
                    onChange={e =>
                      setFormData(prev => ({ ...prev, altitude: Number(e.target.value) }))
                    }
                    placeholder="e.g., 5364"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the trek experience, what makes it special..."
                    rows={4}
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] resize-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Story / History <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.story}
                    onChange={e => setFormData(prev => ({ ...prev, story: e.target.value }))}
                    placeholder="Share the historical and cultural story of this trek..."
                    rows={4}
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] resize-none"
                    required
                  />
                </div>

                <Input
                  label="Main Image URL"
                  value={formData.mainImage}
                  onChange={e => setFormData(prev => ({ ...prev, mainImage: e.target.value }))}
                  placeholder="https://example.com/trek-image.jpg"
                  required
                />
              </div>

              {/* Best Seasons */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1C1E1A]">
                  Best Seasons <span className="text-red-500">*</span>
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  {SEASON_OPTIONS.map(season => (
                    <button
                      key={season}
                      type="button"
                      onClick={() => handleSeasonToggle(season)}
                      className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                        formData.bestSeasons.includes(season)
                          ? 'bg-[#2F6F4E] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {season}
                    </button>
                  ))}
                </div>
                {formData.bestSeasons.length === 0 && (
                  <p className="text-sm text-red-500">Please select at least one season</p>
                )}
              </div>

              {/* Highlights */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1C1E1A]">Highlights (Optional)</h3>
                <div className="flex gap-2">
                  <Input
                    value={newHighlight}
                    onChange={e => setNewHighlight(e.target.value)}
                    placeholder="Add a highlight..."
                    onKeyPress={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleAddHighlight()
                      }
                    }}
                  />
                  <Button type="button" onClick={handleAddHighlight} variant="secondary">
                    <Add />
                  </Button>
                </div>
                {formData.highlights && formData.highlights.length > 0 && (
                  <ul className="space-y-2">
                    {formData.highlights.map((highlight, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg"
                      >
                        <span className="text-sm text-gray-700">{highlight}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveHighlight(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Delete fontSize="small" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Fitness Level */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1C1E1A]">Fitness Level (Optional)</h3>
                <textarea
                  value={fitnessDescription}
                  onChange={e => setFitnessDescription(e.target.value)}
                  placeholder="Describe the fitness level required..."
                  rows={3}
                  className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] resize-none"
                />
                <div className="flex gap-2">
                  <Input
                    value={fitnessRequirement}
                    onChange={e => setFitnessRequirement(e.target.value)}
                    placeholder="Add a fitness requirement..."
                    onKeyPress={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleAddFitnessRequirement()
                      }
                    }}
                  />
                  <Button type="button" onClick={handleAddFitnessRequirement} variant="secondary">
                    <Add />
                  </Button>
                </div>
                {fitnessRequirements.length > 0 && (
                  <ul className="space-y-2">
                    {fitnessRequirements.map((req, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg"
                      >
                        <span className="text-sm text-gray-700">{req}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveFitnessRequirement(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Delete fontSize="small" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* FAQs */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1C1E1A]">FAQs (Optional)</h3>
                <div className="space-y-2">
                  <Input
                    value={newFaqQuestion}
                    onChange={e => setNewFaqQuestion(e.target.value)}
                    placeholder="Question..."
                  />
                  <textarea
                    value={newFaqAnswer}
                    onChange={e => setNewFaqAnswer(e.target.value)}
                    placeholder="Answer..."
                    rows={2}
                    className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] resize-none"
                  />
                  <Button
                    type="button"
                    onClick={handleAddFaq}
                    variant="secondary"
                    disabled={!newFaqQuestion.trim() || !newFaqAnswer.trim()}
                  >
                    <Add /> Add FAQ
                  </Button>
                </div>
                {formData.faqs && formData.faqs.length > 0 && (
                  <ul className="space-y-3">
                    {formData.faqs.map((faq, index) => (
                      <li key={index} className="bg-gray-50 px-4 py-3 rounded-lg">
                        <div className="flex items-start justify-between mb-1">
                          <p className="text-sm font-semibold text-gray-900">{faq.question}</p>
                          <button
                            type="button"
                            onClick={() => handleRemoveFaq(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Delete fontSize="small" />
                          </button>
                        </div>
                        <p className="text-sm text-gray-700">{faq.answer}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Is Popular */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isPopular"
                  checked={formData.isPopular}
                  onChange={e => setFormData(prev => ({ ...prev, isPopular: e.target.checked }))}
                  className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
                />
                <label htmlFor="isPopular" className="text-sm font-semibold text-[#1C1E1A]">
                  Mark as Popular Trek
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-4 p-6 border-t border-gray-200 bg-gray-50">
              <Button type="button" onClick={onClose} variant="secondary" disabled={isSubmitting}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || formData.bestSeasons.length === 0}
                isLoading={isSubmitting}
              >
                Create Trek
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
