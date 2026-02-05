import Image from 'next/image'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import GroupsIcon from '@mui/icons-material/Groups'
import VerifiedIcon from '@mui/icons-material/Verified'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About gokredo
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Connecting adventure seekers with verified trek operators for
              unforgettable experiences in the mountains
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-[#6B7280] mb-6">
              At gokredo, we believe that everyone deserves access to safe,
              memorable, and authentic trekking experiences. We're building a
              platform that connects adventure enthusiasts with trusted trek
              operators across India.
            </p>
            <p className="text-lg text-[#6B7280]">
              Whether you're a first-time trekker or a seasoned mountaineer, we
              make it easy to discover, compare, and book your next adventure
              with confidence.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-[#E5E7EB]">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#2F6F4E]">500+</div>
                <p className="text-sm text-[#6B7280] mt-2">Treks Available</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#2F6F4E]">100+</div>
                <p className="text-sm text-[#6B7280] mt-2">
                  Verified Operators
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#2F6F4E]">10K+</div>
                <p className="text-sm text-[#6B7280] mt-2">Happy Trekkers</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#2F6F4E]">4.8</div>
                <p className="text-sm text-[#6B7280] mt-2">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-5">
          <h2 className="text-3xl font-bold text-[#1C1E1A] text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4">
                <VerifiedIcon
                  className="text-[#2F6F4E]"
                  sx={{ fontSize: 32 }}
                />
              </div>
              <h3 className="text-xl font-bold text-[#1C1E1A] mb-3">
                Safety First
              </h3>
              <p className="text-[#6B7280]">
                All our operators are verified and follow strict safety
                protocols to ensure your well-being on every trek.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4">
                <CheckCircleOutlineIcon
                  className="text-[#2F6F4E]"
                  sx={{ fontSize: 32 }}
                />
              </div>
              <h3 className="text-xl font-bold text-[#1C1E1A] mb-3">
                Transparency
              </h3>
              <p className="text-[#6B7280]">
                Clear pricing, honest reviews, and detailed trek information
                help you make informed decisions.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4">
                <GroupsIcon className="text-[#2F6F4E]" sx={{ fontSize: 32 }} />
              </div>
              <h3 className="text-xl font-bold text-[#1C1E1A] mb-3">
                Community
              </h3>
              <p className="text-[#6B7280]">
                Join a growing community of adventure lovers and share your
                experiences with fellow trekkers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="mx-auto max-w-[1200px] px-5 py-16">
        <h2 className="text-3xl font-bold text-[#1C1E1A] text-center mb-12">
          How gokredo Works
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[#2F6F4E] text-white rounded-full mb-4 text-xl font-bold">
              1
            </div>
            <h3 className="font-bold text-[#1C1E1A] mb-2">Discover</h3>
            <p className="text-sm text-[#6B7280]">
              Browse hundreds of curated treks across various difficulty levels
              and regions
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[#2F6F4E] text-white rounded-full mb-4 text-xl font-bold">
              2
            </div>
            <h3 className="font-bold text-[#1C1E1A] mb-2">Compare</h3>
            <p className="text-sm text-[#6B7280]">
              Review operator ratings, prices, and trek details to find your
              perfect match
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[#2F6F4E] text-white rounded-full mb-4 text-xl font-bold">
              3
            </div>
            <h3 className="font-bold text-[#1C1E1A] mb-2">Book</h3>
            <p className="text-sm text-[#6B7280]">
              Secure your spot with instant booking and transparent pricing
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[#2F6F4E] text-white rounded-full mb-4 text-xl font-bold">
              4
            </div>
            <h3 className="font-bold text-[#1C1E1A] mb-2">Trek</h3>
            <p className="text-sm text-[#6B7280]">
              Enjoy your adventure with peace of mind and 24/7 support
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
