import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2F6F4E] rounded-2xl shadow-xl">
            <svg 
              className="w-12 h-12 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M13 10V3L4 14h7v7l9-11h-7z" 
              />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-[#1C1E1A]">
            Welcome to GoHigh
          </h1>
          <p className="text-xl text-[#6B7280] max-w-xl mx-auto">
            Your journey to excellence starts here. Experience seamless authentication and secure access.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link href="/auth/signup">
            <button className="w-full sm:w-auto px-8 py-4 bg-[#2F6F4E] text-white rounded-xl font-semibold text-lg hover:bg-[#265940] transition-all duration-200 shadow-lg shadow-[#2F6F4E]/20">
              Get Started
            </button>
          </Link>
          <Link href="/auth/login">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-[#1C1E1A] rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-200 shadow-lg border-2 border-gray-100">
              Sign In
            </button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 pt-12">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-12 h-12 bg-[#2F6F4E]/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-[#2F6F4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="font-semibold text-[#1C1E1A] mb-2">Secure</h3>
            <p className="text-sm text-[#6B7280]">Enterprise-grade security for your peace of mind</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-12 h-12 bg-[#2F6F4E]/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-[#2F6F4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-[#1C1E1A] mb-2">Fast</h3>
            <p className="text-sm text-[#6B7280]">Lightning-fast authentication experience</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-12 h-12 bg-[#2F6F4E]/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-[#2F6F4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
            </div>
            <h3 className="font-semibold text-[#1C1E1A] mb-2">Simple</h3>
            <p className="text-sm text-[#6B7280]">Intuitive interface that just works</p>
          </div>
        </div>
      </div>
    </div>
  );
}

           
