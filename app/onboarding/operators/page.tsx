"use client";

import {
  TrekOperatorForm,
  TrekOperatorFormData,
} from "@/app/onboarding/operators/TrekOperatorForm";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TrekOperatorOnboardingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleFormSubmit = async (formData: TrekOperatorFormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value instanceof File) {
          formDataToSend.append(key, value);
        } else if (Array.isArray(value)) {
          // Handle array of files (guideCertifications)
          value.forEach((file: File) => {
            formDataToSend.append(key, file);
          });
        } else {
          formDataToSend.append(key, value as string);
        }
      });

      console.log("Form submitted:", formData);

      // Redirect to pending verification page
      router.push("/onboarding/operators/pending");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred while submitting the form. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[#1C1E1A] mb-2">
            Trek Operator Onboarding
          </h1>
          <p className="text-lg text-[#6B7280]">
            Complete your registration to start managing treks on GoHigh
          </p>
        </div>

        {/* Form Component */}
        <TrekOperatorForm onSubmit={handleFormSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}
