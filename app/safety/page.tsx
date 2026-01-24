'use client'

import VerifiedUserIcon from '@mui/icons-material/VerifiedUser'
import LocalHospitalIcon from '@mui/icons-material/LocalHospital'
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk'
import GroupsIcon from '@mui/icons-material/Groups'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Safety Standards
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Your safety is our top priority. Learn about our comprehensive
              safety protocols and guidelines.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1200px] px-5 py-16">
        {/* Safety Pillars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4">
              <VerifiedUserIcon
                className="text-[#2F6F4E]"
                sx={{ fontSize: 32 }}
              />
            </div>
            <h3 className="font-bold text-[#1C1E1A] mb-2">
              Verified Operators
            </h3>
            <p className="text-sm text-[#6B7280]">
              All operators undergo strict verification and certification
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4">
              <LocalHospitalIcon
                className="text-[#2F6F4E]"
                sx={{ fontSize: 32 }}
              />
            </div>
            <h3 className="font-bold text-[#1C1E1A] mb-2">Medical Kits</h3>
            <p className="text-sm text-[#6B7280]">
              Mandatory first-aid and oxygen support on all treks
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4">
              <PhoneInTalkIcon
                className="text-[#2F6F4E]"
                sx={{ fontSize: 32 }}
              />
            </div>
            <h3 className="font-bold text-[#1C1E1A] mb-2">24/7 Support</h3>
            <p className="text-sm text-[#6B7280]">
              Emergency contact available round the clock
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4">
              <GroupsIcon className="text-[#2F6F4E]" sx={{ fontSize: 32 }} />
            </div>
            <h3 className="font-bold text-[#1C1E1A] mb-2">Trained Guides</h3>
            <p className="text-sm text-[#6B7280]">
              Expert guides with wilderness first aid training
            </p>
          </div>
        </div>

        {/* Safety Guidelines */}
        <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#E5E7EB] mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1C1E1A] mb-8">
            Operator Requirements
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-3">
              <CheckCircleIcon className="text-[#2F6F4E] flex-shrink-0" />
              <div>
                <h3 className="font-bold text-[#1C1E1A] mb-1">
                  Valid Certifications
                </h3>
                <p className="text-sm text-[#6B7280]">
                  All operators must have valid trekking permits and insurance
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircleIcon className="text-[#2F6F4E] flex-shrink-0" />
              <div>
                <h3 className="font-bold text-[#1C1E1A] mb-1">
                  Emergency Protocols
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Documented evacuation plans and emergency contacts
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircleIcon className="text-[#2F6F4E] flex-shrink-0" />
              <div>
                <h3 className="font-bold text-[#1C1E1A] mb-1">
                  Medical Support
                </h3>
                <p className="text-sm text-[#6B7280]">
                  First-aid trained staff and medical kits on every trek
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircleIcon className="text-[#2F6F4E] flex-shrink-0" />
              <div>
                <h3 className="font-bold text-[#1C1E1A] mb-1">
                  Weather Monitoring
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Real-time weather tracking and route adjustments
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircleIcon className="text-[#2F6F4E] flex-shrink-0" />
              <div>
                <h3 className="font-bold text-[#1C1E1A] mb-1">
                  Equipment Standards
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Quality gear and regular safety equipment checks
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircleIcon className="text-[#2F6F4E] flex-shrink-0" />
              <div>
                <h3 className="font-bold text-[#1C1E1A] mb-1">
                  Background Verification
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Comprehensive screening of all guides and staff
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Trekker Guidelines */}
        <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#E5E7EB]">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1C1E1A] mb-8">
            Trekker Safety Guidelines
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-[#1C1E1A] mb-2">
                1. Physical Fitness
              </h3>
              <p className="text-[#6B7280]">
                Ensure you meet the fitness requirements for your chosen trek.
                Consult a doctor if you have any health concerns.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#1C1E1A] mb-2">2. Proper Gear</h3>
              <p className="text-[#6B7280]">
                Carry appropriate clothing, footwear, and equipment as
                recommended by your operator.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#1C1E1A] mb-2">
                3. Follow Instructions
              </h3>
              <p className="text-[#6B7280]">
                Always follow your guide's instructions and stay with the group.
                Don't venture off alone.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#1C1E1A] mb-2">
                4. Stay Hydrated
              </h3>
              <p className="text-[#6B7280]">
                Drink plenty of water to prevent altitude sickness and maintain
                energy levels.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#1C1E1A] mb-2">
                5. Respect Nature
              </h3>
              <p className="text-[#6B7280]">
                Practice Leave No Trace principles and respect local communities
                and wildlife.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
