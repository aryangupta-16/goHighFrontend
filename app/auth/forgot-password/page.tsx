"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/app/components/ui/Input";
import { Button } from "@/app/components/ui/Button";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "../validation";
import LockIcon from "@mui/icons-material/Lock";
import InfoIcon from "@mui/icons-material/Info";

export default function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = (data: ForgotPasswordFormData) => {
    // API not implemented yet
    console.log("Forgot password request:", data);
  };

  return (
    <div className="space-y-6">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-[#E6F2EC] rounded-full flex items-center justify-center">
          <LockIcon className="w-10 h-10 text-[#2F6F4E]" />
        </div>
      </div>

      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
          Forgot password?
        </h2>
        <p className="text-[#6B7280]">
          Enter your email and we'll send you instructions to reset your
          password
        </p>
      </div>

      {/* Coming Soon Notice */}
      <div className="bg-[#FFF7ED] border border-[#B45309] rounded-xl p-4">
        <div className="flex items-start gap-3">
          <InfoIcon className="text-[#B45309] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[#B45309] mb-1">
              Feature Coming Soon
            </p>
            <p className="text-sm text-[#92400E]">
              Password reset functionality is currently under development. 
              Please contact support if you need to reset your password.
            </p>
          </div>
        </div>
      </div>

      {/* Form (disabled for now) */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 opacity-50 pointer-events-none">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          disabled
          {...register("email")}
        />

        <Button type="submit" variant="primary" fullWidth disabled>
          Send reset instructions
        </Button>
      </form>

      {/* Back to login */}
      <div className="text-center">
        <Link
          href="/auth/login"
          className="text-sm text-[#2F6F4E] hover:text-[#265940] font-medium"
        >
          ← Back to login
        </Link>
      </div>

      {/* Contact support */}
      <div className="text-center pt-4 border-t border-gray-200">
        <p className="text-sm text-[#6B7280] mb-2">
          Need immediate help?
        </p>
        <Link
          href="/contact"
          className="text-sm text-[#2F6F4E] hover:text-[#265940] font-semibold"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
