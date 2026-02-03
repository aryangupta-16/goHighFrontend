import { Suspense } from 'react'
import { GoogleCallbackContent } from './GoogleCallbackContent'

export default function GoogleCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center justify-center min-h-screen">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-[#E5E7EB] border-t-[#2F6F4E] rounded-full animate-spin mx-auto" />
            <p className="text-[#6B7280]">Completing your Google login...</p>
          </div>
        </div>
      }
    >
      <GoogleCallbackContent />
    </Suspense>
  )
}
