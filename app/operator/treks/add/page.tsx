"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { Toast } from "@/app/components/ui/Toast";
import { featuredTreks } from "@/app/data/treks";
import { ChevronRight } from "@mui/icons-material";

interface FormData {
  trekId: string;
  customPrice: string;
  maxParticipants: string;
  startDate: string;
  description: string;
}

export default function AddTrekPage() {
  const router = useRouter();
  const [selectedTrek, setSelectedTrek] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    trekId: "",
    customPrice: "",
    maxParticipants: "",
    startDate: "",
    description: "",
  });

  const trek = useMemo(
    () => featuredTreks.find((t) => t.id === selectedTrek),
    [selectedTrek]
  );

  const handleSelectTrek = (trekId: string) => {
    setSelectedTrek(trekId);
    setFormData({ ...formData, trekId });
    const selected = featuredTreks.find((t) => t.id === trekId);
    if (selected) {
      setFormData((prev) => ({
        ...prev,
        customPrice: selected.price.toString(),
      }));
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrek) {
      alert("Please select a trek");
      return;
    }
    // Handle form submission
    console.log("Form submitted:", formData);
    setShowToast(true);
    setTimeout(() => {
      router.push("/operator/treks-inventory");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <Toast
        message="Trek added successfully!"
        variant="success"
        isOpen={showToast}
        onClose={() => setShowToast(false)}
        duration={2000}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
            Add Trek
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
            Add Trek to Your Catalog
          </h1>
          <p className="text-[#6B7280] mt-1">
            Select a trek and customize pricing and details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Trek Selection */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold text-[#1C1E1A]">Select a Trek</h2>
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {featuredTreks.map((trek) => (
                <div
                  key={trek.id}
                  onClick={() => handleSelectTrek(trek.id)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedTrek === trek.id
                      ? "border-[#2F6F4E] bg-[#E6F2EC]"
                      : "border-[#E5E7EB] bg-white hover:border-[#2F6F4E]/50"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-[#1C1E1A]">{trek.name}</h3>
                      <p className="text-sm text-[#6B7280] mt-1">
                        {trek.location}
                      </p>
                      <div className="flex items-center gap-3 mt-2 flex-wrap">
                        <span className="text-xs bg-[#F3F4F6] text-[#374151] px-2 py-1 rounded-full">
                          {trek.duration}
                        </span>
                        <span className="text-xs bg-[#F3F4F6] text-[#374151] px-2 py-1 rounded-full">
                          {trek.difficulty}
                        </span>
                        <span className="text-xs font-semibold text-[#2F6F4E]">
                          ₹{trek.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    {selectedTrek === trek.id && (
                      <ChevronRight className="text-[#2F6F4E]" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-1">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-[#1C1E1A]">Trek Details</h2>

              {trek ? (
                <>
                  <div className="p-4 rounded-xl bg-[#E6F2EC] border border-[#2F6F4E]">
                    <p className="text-sm text-[#6B7280]">Selected Trek</p>
                    <p className="font-bold text-[#1C1E1A] mt-1">{trek.name}</p>
                    <p className="text-sm text-[#6B7280] mt-1">
                      {trek.location}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                      Your Price (₹)
                    </label>
                    <Input
                      type="number"
                      name="customPrice"
                      value={formData.customPrice}
                      onChange={handleInputChange}
                      placeholder="Enter price"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                      Max Participants
                    </label>
                    <Input
                      type="number"
                      name="maxParticipants"
                      value={formData.maxParticipants}
                      onChange={handleInputChange}
                      placeholder="e.g., 20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                      Start Date
                    </label>
                    <Input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Any special notes..."
                      className="w-full px-4 py-2 rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-transparent text-[#1C1E1A]"
                      rows={3}
                    />
                  </div>

                  <Button className="w-full py-3" type="submit">
                    Add Trek
                  </Button>
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-[#6B7280]">Select a trek to begin</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
