import Link from 'next/link';
import { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F7F8F5] flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo & Tagline */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#2F6F4E] rounded-2xl mb-4 shadow-lg">
              <svg 
                className="w-10 h-10 text-white" 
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
            <h1 className="text-2xl font-bold text-[#1C1E1A] mb-2">GoHigh</h1>
            <p className="text-[#6B7280] text-sm">Secure access to your account</p>
          </div>

          {/* Auth Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {children}
          </div>

          {/* Footer Links */}
          <div className="mt-6 text-center">
            <div className="flex items-center justify-center gap-4 text-sm text-[#6B7280]">
              <Link 
                href="/terms" 
                className="hover:text-[#2F6F4E] transition-colors"
              >
                Terms
              </Link>
              <span className="text-gray-300">·</span>
              <Link 
                href="/privacy" 
                className="hover:text-[#2F6F4E] transition-colors"
              >
                Privacy
              </Link>
              <span className="text-gray-300">·</span>
              <Link 
                href="/help" 
                className="hover:text-[#2F6F4E] transition-colors"
              >
                Help
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
