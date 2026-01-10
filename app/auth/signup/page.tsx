"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Input } from "@/app/components/ui/Input";
import { Button } from "@/app/components/ui/Button";
import { OAuthButton } from "@/app/components/ui/OAuthButton";
import { Divider } from "@/app/components/ui/Divider";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

export default function SignupPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [role, setRole] = useState<"traveller" | "operator" | null>(null);

  useEffect(() => {
    const roleParam = searchParams.get("role");
    if (roleParam === "operator" || roleParam === "traveller") {
      setRole(roleParam);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle signup logic here, then route based on selected role
    if (role === "operator") {
      router.push("/operator/onboarding");
      return;
    }
    // Default: route travellers (and others) to home
    router.push("/");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
          Create an account
        </h2>
        <p className="text-[#6B7280]">
          {role
            ? `Sign up as ${role.charAt(0).toUpperCase() + role.slice(1)}`
            : "Start your journey with GoHigh today"}
        </p>
      </div>

      {!role ? (
        <>
          {/* Role selector */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-[#1C1E1A] text-center">
              I am ...
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Traveller", value: "traveller" as const },
                { label: "Operator", value: "operator" as const },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setRole(option.value)}
                  className="w-full rounded-lg border border-[#E5E7EB] px-6 py-4 text-sm font-semibold text-[#374151] hover:border-[#2F6F4E] hover:bg-[#F5FBF8] transition-all"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Selected role badge */}
          <div className="flex items-center justify-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#E6F2EC] px-4 py-1.5 text-sm font-medium text-[#2F6F4E]">
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </span>
            <button
              type="button"
              onClick={() => setRole(null)}
              className="text-sm text-[#6B7280] hover:text-[#1C1E1A] font-medium"
            >
              Change
            </button>
          </div>

          {/* Google OAuth */}
          <OAuthButton provider="google" />

          <Divider />

          {/* Email/Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 bottom-3 text-[#6B7280] hover:text-[#1C1E1A]"
              >
                {showPassword ? (
                  <VisibilityOffOutlinedIcon className="w-5 h-5" />
                ) : (
                  <VisibilityOutlinedIcon className="w-5 h-5" />
                )}
              </button>
            </div>

            <div className="relative">
              <Input
                label="Confirm password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="pr-12"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 bottom-3 text-[#6B7280] hover:text-[#1C1E1A]"
              >
                {showConfirmPassword ? (
                  <VisibilityOffOutlinedIcon className="w-5 h-5" />
                ) : (
                  <VisibilityOutlinedIcon className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Password strength indicator */}
            {password && (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <div
                    className={`h-1 flex-1 rounded ${
                      password.length >= 8 ? "bg-[#2F6F4E]" : "bg-gray-200"
                    }`}
                  ></div>
                  <div
                    className={`h-1 flex-1 rounded ${
                      password.length >= 10 && /[A-Z]/.test(password)
                        ? "bg-[#2F6F4E]"
                        : "bg-gray-200"
                    }`}
                  ></div>
                  <div
                    className={`h-1 flex-1 rounded ${
                      password.length >= 12 &&
                      /[A-Z]/.test(password) &&
                      /[0-9]/.test(password)
                        ? "bg-[#2F6F4E]"
                        : "bg-gray-200"
                    }`}
                  ></div>
                </div>
                <p className="text-xs text-[#6B7280]">
                  Use 8+ characters with a mix of letters, numbers & symbols
                </p>
              </div>
            )}

            {/* Terms checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-1 w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E] focus:ring-2"
                required
              />
              <label htmlFor="terms" className="text-sm text-[#6B7280]">
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="text-[#2F6F4E] hover:text-[#265940] font-medium"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-[#2F6F4E] hover:text-[#265940] font-medium"
                >
                  Privacy Policy
                </Link>
              </label>
            </div>

            <Button type="submit" variant="primary" fullWidth>
              Create account
            </Button>
          </form>

          {/* Login link */}
          <p className="text-center text-sm text-[#6B7280]">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-[#2F6F4E] hover:text-[#265940] font-semibold"
            >
              Sign in
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
