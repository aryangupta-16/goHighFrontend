'use client'

import { useState, useRef } from 'react'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { Textarea } from '@/app/components/ui/Textarea'
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'

const COUNTRIES = [
  { value: 'IN', label: 'India' },
  { value: 'NP', label: 'Nepal' },
  { value: 'BT', label: 'Bhutan' },
]

const COUNTRY_CODES = [
  { value: '+91', label: '+91 (India)' },
  { value: '+977', label: '+977 (Nepal)' },
  { value: '+975', label: '+975 (Bhutan)' },
]

export interface TrekOperatorFormData {
  agencyName: string
  agencyLogo: File | null
  operatingRegion: string
  contactEmail: string
  countryCode: string
  phoneNumber: string
  primaryPOC: string
  agencyRules: string
  govtBusinessProof: File | null
  guideCertifications: File[]
  accountNumber: string
  ifscNumber: string
  accountHolder: string
  website?: string
  instagram?: string
  phoneNumbers?: string[]
}

interface FormErrors {
  [key: string]: string
}

interface TrekOperatorFormProps {
  onSubmit: (data: TrekOperatorFormData) => Promise<void>
  isLoading?: boolean
}

export function TrekOperatorForm({
  onSubmit,
  isLoading = false,
}: TrekOperatorFormProps) {
  const [formData, setFormData] = useState<TrekOperatorFormData>({
    agencyName: '',
    agencyLogo: null,
    operatingRegion: '',
    contactEmail: '',
    countryCode: '+91',
    phoneNumber: '',
    primaryPOC: '',
    agencyRules: '',
    govtBusinessProof: null,
    guideCertifications: [],
    accountNumber: '',
    ifscNumber: '',
    accountHolder: '',
    website: '',
    instagram: '',
    phoneNumbers: [],
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const logoInputRef = useRef<HTMLInputElement>(null)
  const businessProofInputRef = useRef<HTMLInputElement>(null)
  const certificationsInputRef = useRef<HTMLInputElement>(null)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.agencyName.trim()) {
      newErrors.agencyName = 'Agency name is required'
    }
    if (!formData.agencyLogo) {
      newErrors.agencyLogo = 'Agency logo is required'
    }
    if (!formData.operatingRegion) {
      newErrors.operatingRegion = 'Operating region is required'
    }
    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = 'Contact email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email'
    }
    if (!formData.countryCode) {
      newErrors.countryCode = 'Country code is required'
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required'
    } else if (!/^\d{10}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
      newErrors.phoneNumber = 'Please enter a valid 10-digit phone number'
    }
    if (!formData.primaryPOC.trim()) {
      newErrors.primaryPOC = 'Primary POC name is required'
    }
    if (!formData.govtBusinessProof) {
      newErrors.govtBusinessProof = 'Government business proof is required'
    }
    if (formData.guideCertifications.length === 0) {
      newErrors.guideCertifications =
        'At least one guide certification is required'
    } else if (formData.guideCertifications.length > 10) {
      newErrors.guideCertifications = 'Maximum 10 certifications allowed'
    }
    if (!formData.accountNumber.trim()) {
      newErrors.accountNumber = 'Account number is required'
    }
    if (!formData.ifscNumber.trim()) {
      newErrors.ifscNumber = 'IFSC number is required'
    } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.ifscNumber)) {
      newErrors.ifscNumber =
        'Please enter valid IFSC code (Format: AAAA0000000)'
    }
    if (!formData.accountHolder.trim()) {
      newErrors.accountHolder = 'Account holder name is required'
    } else if (!/^[a-zA-Z\s]+$/.test(formData.accountHolder)) {
      newErrors.accountHolder =
        'Account holder name should contain only alphabets and spaces'
    }

    // Validate optional fields
    if (formData.website && formData.website.trim()) {
      try {
        new URL(formData.website)
      } catch {
        newErrors.website = 'Please enter a valid URL (e.g., https://example.com)'
      }
    }
    if (formData.instagram && formData.instagram.trim()) {
      if (!formData.instagram.startsWith('@')) {
        newErrors.instagram = 'Instagram handle should start with @'
      } else if (!/^@[a-zA-Z0-9_.]+$/.test(formData.instagram)) {
        newErrors.instagram = 'Invalid Instagram handle'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    let { name, value } = e.target

    // Phone number: only numbers
    if (name === 'phoneNumber') {
      value = value.replace(/\D/g, '')
    }

    // Account number: only numbers, max 32 chars
    if (name === 'accountNumber') {
      value = value.replace(/\D/g, '').slice(0, 32)
    }

    // Account holder: only alphabets and spaces
    if (name === 'accountHolder') {
      value = value.replace(/[^a-zA-Z\s]/g, '')
    }

    // IFSC: uppercase only
    if (name === 'ifscNumber') {
      value = value.toUpperCase()
    }

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSelectChange = (fieldName: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value,
    }))
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: '',
      }))
    }
  }

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: keyof TrekOperatorFormData,
  ) => {
    const files = e.target.files
    if (!files) return

    if (fieldName === 'guideCertifications') {
      // Handle multiple file uploads for guide certifications
      const newFiles = Array.from(files)
      setFormData(prev => {
        const currentFiles = prev.guideCertifications as File[]
        const totalFiles = [...currentFiles, ...newFiles]
        // Limit to max 10 files
        const limitedFiles = totalFiles.slice(0, 10)
        return {
          ...prev,
          [fieldName]: limitedFiles,
        }
      })
      if (errors[fieldName]) {
        setErrors(prev => ({
          ...prev,
          [fieldName]: '',
        }))
      }
    } else {
      // Handle single file upload for other fields
      const file = files[0]
      if (file) {
        setFormData(prev => ({
          ...prev,
          [fieldName]: file,
        }))
        if (errors[fieldName]) {
          setErrors(prev => ({
            ...prev,
            [fieldName]: '',
          }))
        }
      }
    }
  }

  const handleRemoveCertification = (index: number) => {
    setFormData(prev => ({
      ...prev,
      guideCertifications: (prev.guideCertifications as File[]).filter(
        (_, i) => i !== index,
      ),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      console.log('Form validation failed. Errors:', errors)
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(formData)
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedCountry = COUNTRIES.find(
    c => c.value === formData.operatingRegion,
  )?.label

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Validation Error Summary removed as per request */}

      {/* Section 1: Agency Information */}
      <div className="bg-white rounded-2xl p-8 shadow-md">
        <h2 className="text-xl font-bold text-[#1C1E1A] mb-6 flex items-center">
          <span className="w-8 h-8 rounded-full bg-[#2F6F4E] text-white flex items-center justify-center text-sm font-bold mr-3">
            1
          </span>
          Agency Information
        </h2>

        <div className="space-y-6">
          {/* Agency Logo Upload */}
          <div>
            <label className="block text-sm font-medium text-[#1C1E1A] mb-2">
              Agency Logo
            </label>
            <div
              onClick={() => logoInputRef.current?.click()}
              className={`
                relative w-full h-48 
                border-2 border-dashed border-[#D1D5DB]
                rounded-xl 
                bg-[#F7F8F5] 
                cursor-pointer
                transition-all duration-200
                hover:border-[#2F6F4E] 
                hover:bg-white
                flex items-center justify-center
                overflow-hidden
                ${errors.agencyLogo ? 'border-red-500 bg-red-50' : ''}
              `}
            >
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => handleFileChange(e, 'agencyLogo')}
              />

              {formData.agencyLogo ? (
                <div className="text-center">
                  <img
                    src={URL.createObjectURL(formData.agencyLogo)}
                    alt="Agency Logo"
                    className="max-h-40 max-w-full mx-auto object-contain mb-2"
                  />
                  <p className="text-xs text-[#6B7280]">Click to change</p>
                </div>
              ) : (
                <div className="text-center">
                  <CloudUploadRoundedIcon
                    className="text-[#6B7280] mx-auto mb-2"
                    sx={{ fontSize: 40 }}
                  />
                  <p className="text-sm font-semibold text-[#1C1E1A]">
                    Upload Logo
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    PNG, JPG, or SVG (max 5MB)
                  </p>
                </div>
              )}
            </div>
            {errors.agencyLogo && (
              <p className="text-sm text-red-600 mt-2">{errors.agencyLogo}</p>
            )}
          </div>

          {/* Agency Name */}
          <Input
            label="Agency Name"
            name="agencyName"
            type="text"
            placeholder="Enter your agency name"
            value={formData.agencyName}
            onChange={handleInputChange}
            error={errors.agencyName}
          />

          {/* Operating Region */}
          <Select
            label="Operating Region (Primary Country)"
            name="operatingRegion"
            value={formData.operatingRegion}
            onChange={value => handleSelectChange('operatingRegion', value)}
            error={errors.operatingRegion}
            options={COUNTRIES}
          />

          {/* Contact Email */}
          <Input
            label="Contact Email"
            name="contactEmail"
            type="email"
            placeholder="contact@agency.com"
            value={formData.contactEmail}
            onChange={handleInputChange}
            error={errors.contactEmail}
          />

          {/* Phone Number with Country Code */}
          <div className="grid grid-cols-3 gap-4">
            <Select
              label="Country Code"
              name="countryCode"
              value={formData.countryCode}
              onChange={value => handleSelectChange('countryCode', value)}
              error={errors.countryCode}
              options={COUNTRY_CODES}
            />
            <div className="col-span-2">
              <Input
                label="Phone Number"
                name="phoneNumber"
                type="tel"
                placeholder="98765 43210"
                maxLength={10}
                value={formData.phoneNumber}
                onChange={handleInputChange}
                error={errors.phoneNumber}
              />
            </div>
          </div>

          {/* Primary POC */}
          <Input
            label="Primary Point of Contact (Name)"
            name="primaryPOC"
            type="text"
            placeholder="Enter contact person's name"
            value={formData.primaryPOC}
            onChange={handleInputChange}
            error={errors.primaryPOC}
          />

          {/* Agency Rules */}
          <Textarea
            label="Agency Rules & Guidelines"
            name="agencyRules"
            placeholder="Enter your agency's rules, guidelines, and policies that trekkers should be aware of..."
            value={formData.agencyRules}
            onChange={handleInputChange}
            error={errors.agencyRules}
          />
        </div>
      </div>

      {/* Section 2: Compliance Documents */}
      <div className="bg-white rounded-2xl p-8 shadow-md">
        <h2 className="text-xl font-bold text-[#1C1E1A] mb-6 flex items-center">
          <span className="w-8 h-8 rounded-full bg-[#2F6F4E] text-white flex items-center justify-center text-sm font-bold mr-3">
            2
          </span>
          Compliance Documents
        </h2>

        <div className="space-y-6">
          {/* Government Business Proof */}
          <div>
            <label className="block text-sm font-medium text-[#1C1E1A] mb-2">
              Government Business Proof
            </label>
            <div
              onClick={() => businessProofInputRef.current?.click()}
              className={`
                relative w-full p-6 
                border-2 border-dashed border-[#D1D5DB]
                rounded-xl 
                bg-[#F7F8F5] 
                cursor-pointer
                transition-all duration-200
                hover:border-[#2F6F4E] 
                hover:bg-white
                flex items-center justify-center
                min-h-32
                ${errors.govtBusinessProof ? 'border-red-500 bg-red-50' : ''}
              `}
            >
              <input
                ref={businessProofInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.png"
                className="hidden"
                onChange={e => handleFileChange(e, 'govtBusinessProof')}
              />

              <div className="text-center">
                {formData.govtBusinessProof ? (
                  <>
                    <CheckCircleRoundedIcon
                      className="text-[#2F6F4E] mx-auto mb-2"
                      sx={{ fontSize: 32 }}
                    />
                    <p className="text-sm font-semibold text-[#2F6F4E]">
                      {formData.govtBusinessProof.name}
                    </p>
                    <p className="text-xs text-[#6B7280]">Click to change</p>
                  </>
                ) : (
                  <>
                    <CloudUploadRoundedIcon
                      className="text-[#6B7280] mx-auto mb-2"
                      sx={{ fontSize: 32 }}
                    />
                    <p className="text-sm font-semibold text-[#1C1E1A]">
                      Click to upload
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      GST Certificate, Business License, etc.
                    </p>
                  </>
                )}
              </div>
            </div>
            {errors.govtBusinessProof && (
              <p className="text-sm text-red-600 mt-2">
                {errors.govtBusinessProof}
              </p>
            )}
          </div>

          {/* Guide Certifications */}
          <div>
            <label className="block text-sm font-medium text-[#1C1E1A] mb-2">
              Guide Certifications (Max 10 files)
            </label>
            <div
              onClick={() => certificationsInputRef.current?.click()}
              className={`
                relative w-full p-6 
                border-2 border-dashed border-[#D1D5DB]
                rounded-xl 
                bg-[#F7F8F5] 
                cursor-pointer
                transition-all duration-200
                hover:border-[#2F6F4E] 
                hover:bg-white
                flex items-center justify-center
                min-h-32
                ${errors.guideCertifications ? 'border-red-500 bg-red-50' : ''}
              `}
            >
              <input
                ref={certificationsInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.png"
                className="hidden"
                multiple
                onChange={e => handleFileChange(e, 'guideCertifications')}
              />

              <div className="text-center">
                {formData.guideCertifications.length > 0 ? (
                  <>
                    <CheckCircleRoundedIcon
                      className="text-[#2F6F4E] mx-auto mb-2"
                      sx={{ fontSize: 32 }}
                    />
                    <p className="text-sm font-semibold text-[#2F6F4E]">
                      {formData.guideCertifications.length} file
                      {formData.guideCertifications.length > 1 ? 's' : ''}{' '}
                      uploaded
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      Click to add more (Max{' '}
                      {10 - formData.guideCertifications.length} remaining)
                    </p>
                  </>
                ) : (
                  <>
                    <CloudUploadRoundedIcon
                      className="text-[#6B7280] mx-auto mb-2"
                      sx={{ fontSize: 32 }}
                    />
                    <p className="text-sm font-semibold text-[#1C1E1A]">
                      Click to upload
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      Guide Training Certifications (Max 10)
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* List of uploaded certifications */}
            {formData.guideCertifications.length > 0 && (
              <div className="mt-4 space-y-2">
                <div className="text-sm font-semibold text-[#1C1E1A]">
                  Uploaded Files:
                </div>
                <div className="space-y-2">
                  {formData.guideCertifications.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-[#F7F8F5] p-3 rounded-lg"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <CheckCircleRoundedIcon
                          className="text-[#2F6F4E] flex-shrink-0"
                          sx={{ fontSize: 20 }}
                        />
                        <span className="text-sm text-[#1C1E1A] truncate">
                          {file.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveCertification(index)}
                        className="ml-2 px-3 py-1 bg-red-100 text-red-600 rounded text-xs font-medium hover:bg-red-200 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {errors.guideCertifications && (
              <p className="text-sm text-red-600 mt-2">
                {errors.guideCertifications}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Section 3: Social & Web Presence */}
      <div className="bg-white rounded-2xl p-8 shadow-md">
        <h2 className="text-xl font-bold text-[#1C1E1A] mb-6 flex items-center">
          <span className="w-8 h-8 rounded-full bg-[#2F6F4E] text-white flex items-center justify-center text-sm font-bold mr-3">
            3
          </span>
          Social & Web Presence
        </h2>

        <div className="space-y-6">
          {/* Website */}
          <Input
            label="Website (Optional)"
            name="website"
            type="url"
            placeholder="https://yourwebsite.com"
            value={formData.website || ''}
            onChange={handleInputChange}
            error={errors.website}
          />

          {/* Instagram */}
          <Input
            label="Instagram Handle (Optional)"
            name="instagram"
            type="text"
            placeholder="@yourinstagram"
            value={formData.instagram || ''}
            onChange={handleInputChange}
            error={errors.instagram}
          />

          <p className="text-sm text-[#6B7280]">
            These help travelers connect with you on social media and learn more about your agency.
          </p>
        </div>
      </div>

      {/* Section 4: Bank Account Details */}
      <div className="bg-white rounded-2xl p-8 shadow-md">
        <h2 className="text-xl font-bold text-[#1C1E1A] mb-6 flex items-center">
          <span className="w-8 h-8 rounded-full bg-[#2F6F4E] text-white flex items-center justify-center text-sm font-bold mr-3">
            4
          </span>
          Bank Account Details
        </h2>

        <div className="space-y-6">
          {/* Account Number */}
          <Input
            label="Account Number"
            name="accountNumber"
            type="text"
            placeholder="Enter your bank account number"
            value={formData.accountNumber}
            onChange={handleInputChange}
            error={errors.accountNumber}
          />

          {/* IFSC Code */}
          <Input
            label="IFSC Code"
            name="ifscNumber"
            type="text"
            placeholder="e.g., SBIN0001234"
            value={formData.ifscNumber}
            onChange={handleInputChange}
            error={errors.ifscNumber}
          />

          {/* Account Holder Name */}
          <Input
            label="Account Holder / Business Name (as per Bank Records)"
            name="accountHolder"
            type="text"
            placeholder="Enter the name exactly as it appears in bank records"
            value={formData.accountHolder}
            onChange={handleInputChange}
            error={errors.accountHolder}
          />
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-r from-[#2F6F4E] to-[#265940] rounded-2xl p-8 text-white">
        <h3 className="text-lg font-bold mb-4">Registration Summary</h3>
        <div className="space-y-3 text-sm opacity-90">
          <div className="flex justify-between">
            <span>Agency Name:</span>
            <span className="font-semibold">{formData.agencyName || '—'}</span>
          </div>
          <div className="flex justify-between">
            <span>Operating Region:</span>
            <span className="font-semibold">{selectedCountry || '—'}</span>
          </div>
          <div className="flex justify-between">
            <span>Contact:</span>
            <span className="font-semibold">
              {formData.contactEmail || '—'}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Primary POC:</span>
            <span className="font-semibold">{formData.primaryPOC || '—'}</span>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex gap-4">
        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={isSubmitting || isLoading}
          disabled={isSubmitting || isLoading}
        >
          {isSubmitting || isLoading
            ? 'Verifying...'
            : 'Verify & Complete Registration'}
        </Button>
        <Button
          type="button"
          variant="outline"
          fullWidth
          onClick={() => window.history.back()}
          disabled={isSubmitting || isLoading}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
