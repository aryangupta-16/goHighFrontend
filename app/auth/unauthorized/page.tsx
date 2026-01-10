'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <div className="space-y-6 text-center">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center">
          <svg
            className="w-10 h-10 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
      </div>

      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
          Access Denied
        </h2>
        <p className="text-[#6B7280] max-w-md mx-auto">
          You don't have permission to access this page. Please sign in with an authorized account.
        </p>
      </div>

      {/* Error code */}
      <div className="inline-block bg-[#F7F8F5] px-4 py-2 rounded-lg">
        <p className="text-sm text-[#6B7280] font-mono">
          Error Code: <span className="text-[#1C1E1A] font-semibold">403</span>
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3 pt-4">
        <Link href="/auth/login" className="block">
          <button className="w-full px-6 py-3 bg-[#2F6F4E] text-white rounded-xl font-semibold hover:bg-[#265940] transition-all duration-200 shadow-lg shadow-[#2F6F4E]/20">
            Sign in
          </button>
        </Link>
        
        <button
          onClick={() => router.back()}
          className="w-full px-6 py-3 bg-[#F7F8F5] text-[#1C1E1A] rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200"
        >
          Go back
        </button>
      </div>

      {/* Help link */}
      <div className="pt-6 border-t border-gray-200">
        <p className="text-sm text-[#6B7280]">
          Need help?{' '}
          <Link
            href="/help"
            className="text-[#2F6F4E] hover:text-[#265940] font-semibold"
          >
            Contact support
          </Link>
        </p>
      </div>
    </div>
  );
}
