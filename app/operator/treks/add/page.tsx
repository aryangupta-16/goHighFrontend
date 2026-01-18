"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AddRounded, DeleteOutline } from "@mui/icons-material";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { Textarea } from "@/app/components/ui/Textarea";
import { Select } from "@/app/components/ui/Select";
import { Toast } from "@/app/components/ui/Toast";
import { useAvailableTreks } from "@/app/lib/hooks/offerings/useOfferings";
import { useCreateOffering } from "@/app/lib/hooks/offerings/useOfferings";
import type { CreateOfferingDto } from "@/app/lib/api/types";

interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export default function AddOfferingPage() {
  const router = useRouter();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVariant, setToastVariant] = useState<"success" | "error">(
    "success",
  );

  const { data: treksData, isLoading: treksLoading } = useAvailableTreks();
  const createOffering = useCreateOffering();

  // Ensure treks is always an array
  const treks = Array.isArray(treksData) ? treksData : [];

  const [formData, setFormData] = useState({
    trekId: "",
    price: "",
    groupSizeMin: "",
    groupSizeMax: "",
    stayType: "",
  });

  const [itinerary, setItinerary] = useState<ItineraryDay[]>([
    { day: 1, title: "", description: "" },
  ]);
  const [inclusions, setInclusions] = useState<string[]>([""]);
  const [exclusions, setExclusions] = useState<string[]>([""]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleItineraryChange = (
    index: number,
    field: keyof ItineraryDay,
    value: string | number,
  ) => {
    const updated = [...itinerary];
    updated[index] = { ...updated[index], [field]: value };
    setItinerary(updated);
  };

  const addItineraryDay = () => {
    setItinerary([
      ...itinerary,
      { day: itinerary.length + 1, title: "", description: "" },
    ]);
  };

  const removeItineraryDay = (index: number) => {
    if (itinerary.length > 1) {
      setItinerary(itinerary.filter((_, i) => i !== index));
    }
  };

  const handleListChange = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    index: number,
    value: string,
  ) => {
    const updated = [...list];
    updated[index] = value;
    setList(updated);
  };

  const addListItem = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    setList([...list, ""]);
  };

  const removeListItem = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    index: number,
  ) => {
    if (list.length > 1) {
      setList(list.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.trekId) {
      setToastMessage("Please select a trek");
      setToastVariant("error");
      setShowToast(true);
      return;
    }

    const groupSizeMin = parseInt(formData.groupSizeMin);
    const groupSizeMax = parseInt(formData.groupSizeMax);

    if (groupSizeMin > groupSizeMax) {
      setToastMessage(
        "Minimum group size cannot be greater than maximum group size",
      );
      setToastVariant("error");
      setShowToast(true);
      return;
    }

    const filteredItinerary = itinerary.filter(
      day => day.title.trim() && day.description.trim(),
    );
    const filteredInclusions = inclusions.filter(item => item.trim());
    const filteredExclusions = exclusions.filter(item => item.trim());

    if (filteredItinerary.length === 0) {
      setToastMessage("Please add at least one itinerary day");
      setToastVariant("error");
      setShowToast(true);
      return;
    }

    if (filteredInclusions.length === 0) {
      setToastMessage("Please add at least one inclusion");
      setToastVariant("error");
      setShowToast(true);
      return;
    }

    if (filteredExclusions.length === 0) {
      setToastMessage("Please add at least one exclusion");
      setToastVariant("error");
      setShowToast(true);
      return;
    }

    const offeringData: CreateOfferingDto = {
      trekId: formData.trekId,
      price: parseFloat(formData.price),
      groupSizeMin: groupSizeMin,
      groupSizeMax: groupSizeMax,
      stayType: formData.stayType || undefined,
      itinerary: filteredItinerary,
      inclusions: filteredInclusions,
      exclusions: filteredExclusions,
    };

    try {
      await createOffering.mutateAsync(offeringData);
      setToastMessage("Offering created successfully!");
      setToastVariant("success");
      setShowToast(true);
      setTimeout(() => {
        router.push("/operator/treks");
      }, 1500);
    } catch (error) {
      console.error("Failed to create offering:", error);
      setToastMessage(
        error instanceof Error ? error.message : "Failed to create offering",
      );
      setToastVariant("error");
      setShowToast(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <Toast
        message={toastMessage}
        variant={toastVariant}
        isOpen={showToast}
        onClose={() => setShowToast(false)}
        duration={3000}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
            Add Offering
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
            Create New Trek Offering
          </h1>
          <p className="text-[#6B7280] mt-1">
            Select a trek and provide offering details.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-6"
        >
          {/* Trek Selection */}
          <div>
            {treksLoading ? (
              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                  Select Trek <span className="text-[#DC2626]">*</span>
                </label>
                <p className="text-sm text-[#6B7280]">Loading treks...</p>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                  Select Trek <span className="text-[#DC2626]">*</span>
                </label>
                <Select
                  label=""
                  options={[
                    { value: "", label: "Choose a trek" },
                    ...treks.map(trek => ({
                      value: trek.id,
                      label: `${trek.title} - ${trek.location}`,
                    })),
                  ]}
                  value={formData.trekId}
                  onChange={value =>
                    setFormData({ ...formData, trekId: value })
                  }
                />
              </div>
            )}
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                Price per Person (₹) <span className="text-[#DC2626]">*</span>
              </label>
              <Input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="e.g., 12000"
                required
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                Stay Type
              </label>
              <Input
                type="text"
                name="stayType"
                value={formData.stayType}
                onChange={handleInputChange}
                placeholder="e.g., Camp, Hotel, Homestay"
              />
            </div>
          </div>

          {/* Group Size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                Minimum Group Size <span className="text-[#DC2626]">*</span>
              </label>
              <Input
                type="number"
                name="groupSizeMin"
                value={formData.groupSizeMin}
                onChange={handleInputChange}
                placeholder="e.g., 5"
                required
                min="1"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                Maximum Group Size <span className="text-[#DC2626]">*</span>
              </label>
              <Input
                type="number"
                name="groupSizeMax"
                value={formData.groupSizeMax}
                onChange={handleInputChange}
                placeholder="e.g., 15"
                required
                min="1"
              />
            </div>
          </div>

          {/* Itinerary */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-[#1C1E1A]">
                Itinerary <span className="text-[#DC2626]">*</span>
              </label>
              <Button
                type="button"
                variant="outline"
                className="px-3 py-1 text-sm"
                onClick={addItineraryDay}
              >
                <AddRounded className="w-4 h-4 mr-1" />
                Add Day
              </Button>
            </div>
            <div className="space-y-3">
              {itinerary.map((day, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-[#1C1E1A]">
                      Day {day.day}
                    </h4>
                    {itinerary.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItineraryDay(index)}
                        className="text-[#DC2626] hover:bg-[#FEE2E2] p-1 rounded"
                      >
                        <DeleteOutline className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <Input
                    placeholder="Day title (e.g., Base camp arrival)"
                    value={day.title}
                    onChange={e =>
                      handleItineraryChange(index, "title", e.target.value)
                    }
                  />
                  <Textarea
                    placeholder="Day description"
                    value={day.description}
                    onChange={e =>
                      handleItineraryChange(
                        index,
                        "description",
                        e.target.value,
                      )
                    }
                    rows={2}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-[#1C1E1A]">
                Inclusions <span className="text-[#DC2626]">*</span>
              </label>
              <Button
                type="button"
                variant="outline"
                className="px-3 py-1 text-sm"
                onClick={() => addListItem(inclusions, setInclusions)}
              >
                <AddRounded className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
            <div className="space-y-2">
              {inclusions.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    placeholder="e.g., Meals, Accommodation, Guide"
                    value={item}
                    onChange={e =>
                      handleListChange(
                        inclusions,
                        setInclusions,
                        index,
                        e.target.value,
                      )
                    }
                  />
                  {inclusions.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        removeListItem(inclusions, setInclusions, index)
                      }
                      className="text-[#DC2626] hover:bg-[#FEE2E2] p-2 rounded"
                    >
                      <DeleteOutline className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Exclusions */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-[#1C1E1A]">
                Exclusions <span className="text-[#DC2626]">*</span>
              </label>
              <Button
                type="button"
                variant="outline"
                className="px-3 py-1 text-sm"
                onClick={() => addListItem(exclusions, setExclusions)}
              >
                <AddRounded className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
            <div className="space-y-2">
              {exclusions.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    placeholder="e.g., Personal expenses, Travel insurance"
                    value={item}
                    onChange={e =>
                      handleListChange(
                        exclusions,
                        setExclusions,
                        index,
                        e.target.value,
                      )
                    }
                  />
                  {exclusions.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        removeListItem(exclusions, setExclusions, index)
                      }
                      className="text-[#DC2626] hover:bg-[#FEE2E2] p-2 rounded"
                    >
                      <DeleteOutline className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1"
              disabled={createOffering.isPending}
            >
              {createOffering.isPending ? "Creating..." : "Create Offering"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={createOffering.isPending}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
