"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "@/app/components/ui/Input";
import { Button } from "@/app/components/ui/Button";
import { OAuthButton } from "@/app/components/ui/OAuthButton";
import { Divider } from "@/app/components/ui/Divider";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"traveller" | "operator" | "admin" | null>(
    null
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle auth, then route based on role selection
    if (role === "operator") {
      router.push("/operator");
      return;
    }
    if (role === "admin") {
      router.push("/admin");
      return;
    }
    router.push("/");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">Welcome back</h2>
        <p className="text-[#6B7280]">
          {role
            ? `Sign in as ${role.charAt(0).toUpperCase() + role.slice(1)}`
            : "Sign in to continue your journey"}
        </p>
      </div>

      {!role ? (
        <>
          {/* Role selector */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-[#1C1E1A] text-center">
              I am a...
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Traveller", value: "traveller" as const },
                { label: "Operator", value: "operator" as const },
                { label: "Admin", value: "admin" as const },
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

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-sm text-[#2F6F4E] hover:text-[#265940] font-medium"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#1C1E1A]"
                >
                  {showPassword ? (
                    <VisibilityOffOutlinedIcon className="w-5 h-5" />
                  ) : (
                    <VisibilityOutlinedIcon className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button type="submit" variant="primary" fullWidth>
              Sign in
            </Button>
          </form>

          {/* Sign up link */}
          <p className="text-center text-sm text-[#6B7280]">
            Don't have an account?{" "}
            <Link
              href="/auth/signup"
              className="text-[#2F6F4E] hover:text-[#265940] font-semibold"
            >
              Sign up
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
