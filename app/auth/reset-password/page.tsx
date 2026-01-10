"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "@/app/components/ui/Input";
import { Button } from "@/app/components/ui/Button";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import LockIcon from "@mui/icons-material/Lock";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);

    // Redirect to login with success message
    router.push("/auth/login?reset=success");
  };

  return (
    <div className="space-y-6">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-[#2F6F4E]/10 rounded-full flex items-center justify-center">
          <LockIcon className="w-10 h-10 text-[#2F6F4E]" />
        </div>
      </div>

      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
          Create new password
        </h2>
        <p className="text-[#6B7280]">
          Your new password must be different from previously used passwords
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="relative">
          <Input
            label="New password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter new password"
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
            label="Confirm new password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Re-enter new password"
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

        {/* Password requirements */}
        <div className="bg-[#F7F8F5] rounded-xl p-4 space-y-2">
          <p className="text-sm font-medium text-[#1C1E1A]">
            Password requirements:
          </p>
          <ul className="space-y-1">
            <li
              className={`text-sm flex items-center gap-2 ${
                password.length >= 8 ? "text-green-600" : "text-[#6B7280]"
              }`}
            >
              <CheckCircleOutlineIcon className="w-4 h-4" />
              At least 8 characters
            </li>
            <li
              className={`text-sm flex items-center gap-2 ${
                /[A-Z]/.test(password) ? "text-green-600" : "text-[#6B7280]"
              }`}
            >
              <CheckCircleOutlineIcon className="w-4 h-4" />
              One uppercase letter
            </li>
            <li
              className={`text-sm flex items-center gap-2 ${
                /[0-9]/.test(password) ? "text-green-600" : "text-[#6B7280]"
              }`}
            >
              <CheckCircleOutlineIcon className="w-4 h-4" />
              One number
            </li>
          </ul>
        </div>

        <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
          Reset password
        </Button>
      </form>
    </div>
  );
}
