"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/app/components/ui/Input";
import { Textarea } from "@/app/components/ui/Textarea";
import { Select } from "@/app/components/ui/Select";
import { Button } from "@/app/components/ui/Button";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const SUBJECT_OPTIONS = [
  { value: "general", label: "General Inquiry" },
  { value: "booking", label: "Booking Support" },
  { value: "trek-operator", label: "Trek Operator Partnership" },
  { value: "safety", label: "Safety & Guidelines" },
  { value: "cancellation", label: "Cancellation & Refunds" },
  { value: "feedback", label: "Feedback & Suggestions" },
  { value: "other", label: "Other" },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Contact form submitted:", data);
    setIsSubmitting(false);
    setSubmitSuccess(true);
    reset();
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
            <p className="text-lg text-white/90">
              Have questions about our treks? Need support? We're here to help
              you plan your next adventure.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E6F2EC] rounded-xl flex items-center justify-center">
                    <EmailOutlinedIcon className="text-[#2F6F4E]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#6B7280]">Email</p>
                    <a
                      href="mailto:support@gohigh.com"
                      className="text-[#1C1E1A] font-medium hover:text-[#2F6F4E] transition-colors"
                    >
                      support@gohigh.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E6F2EC] rounded-xl flex items-center justify-center">
                    <PhoneOutlinedIcon className="text-[#2F6F4E]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#6B7280]">Phone</p>
                    <a
                      href="tel:+911234567890"
                      className="text-[#1C1E1A] font-medium hover:text-[#2F6F4E] transition-colors"
                    >
                      +91 1234 567 890
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E6F2EC] rounded-xl flex items-center justify-center">
                    <LocationOnOutlinedIcon className="text-[#2F6F4E]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#6B7280]">
                      Address
                    </p>
                    <p className="text-[#1C1E1A] font-medium">
                      123 Adventure Lane
                      <br />
                      Bangalore, KA 560001
                      <br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E6F2EC] rounded-xl flex items-center justify-center">
                    <AccessTimeIcon className="text-[#2F6F4E]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#6B7280]">
                      Business Hours
                    </p>
                    <p className="text-[#1C1E1A] font-medium">
                      Mon - Sat: 9:00 AM - 7:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Help */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB]">
              <h3 className="text-lg font-bold text-[#1C1E1A] mb-3">
                Quick Help
              </h3>
              <p className="text-sm text-[#6B7280] mb-4">
                Looking for immediate answers? Check out our FAQ section or
                help center.
              </p>
              <div className="space-y-2">
                <a
                  href="/faqs"
                  className="block text-sm text-[#2F6F4E] hover:underline font-medium"
                >
                  → Browse FAQs
                </a>
                <a
                  href="/safety"
                  className="block text-sm text-[#2F6F4E] hover:underline font-medium"
                >
                  → Safety Guidelines
                </a>
                <a
                  href="/cancellation"
                  className="block text-sm text-[#2F6F4E] hover:underline font-medium"
                >
                  → Cancellation Policy
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 border border-[#E5E7EB] shadow-sm">
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">
                Send us a Message
              </h2>

              {submitSuccess && (
                <div className="mb-6 p-4 bg-[#E6F2EC] border border-[#2F6F4E] rounded-xl">
                  <p className="text-[#2F6F4E] font-medium">
                    ✓ Message sent successfully! We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    placeholder="John Doe"
                    error={errors.name?.message}
                    {...register("name")}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="john@example.com"
                    error={errors.email?.message}
                    {...register("email")}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Phone Number (Optional)"
                    type="tel"
                    placeholder="+91 98765 43210"
                    {...register("phone")}
                  />
                  <Select
                    label="Subject"
                    options={SUBJECT_OPTIONS}
                    error={errors.subject?.message}
                    onChange={(value) => setValue("subject", value)}
                  />
                </div>

                <Textarea
                  label="Message"
                  placeholder="Tell us how we can help you..."
                  rows={6}
                  error={errors.message?.message}
                  {...register("message")}
                />

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
