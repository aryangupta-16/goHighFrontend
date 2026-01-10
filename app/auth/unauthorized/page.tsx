"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <div className="space-y-6 text-center">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center">
          <WarningAmberRoundedIcon
            className="w-20 h-20 text-red-600"
            sx={{ fontSize: 32 }}
          />
        </div>
      </div>

      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
          Access Denied
        </h2>
        <p className="text-[#6B7280] max-w-md mx-auto">
          You don't have permission to access this page. Please sign in with an
          authorized account.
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
          Need help?{" "}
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
