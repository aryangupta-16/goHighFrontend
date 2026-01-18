"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { AddRounded, DeleteOutline } from "@mui/icons-material";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { Textarea } from "@/app/components/ui/Textarea";
import { Toast } from "@/app/components/ui/Toast";
import {
  useOffering,
  useUpdateOffering,
} from "@/app/lib/hooks/offerings/useOfferings";
import type { UpdateOfferingDto, ItineraryItem } from "@/app/lib/api/types";

export default function EditOfferingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVariant, setToastVariant] = useState<"success" | "error">(
    "success",
  );

  const { data: offering, isLoading } = useOffering(id);
  const updateOffering = useUpdateOffering();

  const [formData, setFormData] = useState({
    price: "",
    groupSizeMin: "",
    groupSizeMax: "",
    stayType: "",
  });

  const [itinerary, setItinerary] = useState<ItineraryItem[]>([
    { day: 1, title: "", description: "" },
  ]);
  const [inclusions, setInclusions] = useState<string[]>([""]);
  const [exclusions, setExclusions] = useState<string[]>([""]);

  // Populate form with existing offering data
  useEffect(() => {
    if (offering) {
      setFormData({
        price: offering.price.toString(),
        groupSizeMin: offering.groupSizeMin.toString(),
        groupSizeMax: offering.groupSizeMax.toString(),
        stayType: offering.stayType || "",
      });

      // Handle itinerary - convert object format (day1, day2, etc) to array
      if (offering.itinerary) {
        if (Array.isArray(offering.itinerary)) {
          const itineraryData = offering.itinerary.map(
            (item: ItineraryItem | string, index: number) => {
              if (typeof item === "string") {
                return { day: index + 1, title: "", description: item };
              }
              return item;
            },
          );
          setItinerary(
            itineraryData.length > 0
              ? itineraryData
              : [{ day: 1, title: "", description: "" }],
          );
        } else if (typeof offering.itinerary === "object") {
          // Handle object format like { day1: { title, description }, day2: { ... } }
          const itineraryArray: ItineraryItem[] = Object.entries(
            offering.itinerary,
          )
            .map(([key, value]: [string, any], index: number) => ({
              day: index + 1,
              title: value?.title || "",
              description: value?.description || "",
            }))
            .sort((a, b) => a.day - b.day);
          setItinerary(
            itineraryArray.length > 0
              ? itineraryArray
              : [{ day: 1, title: "", description: "" }],
          );
        }
      } else {
        setItinerary([{ day: 1, title: "", description: "" }]);
      }

      // Handle inclusions
      setInclusions(
        offering.inclusions && offering.inclusions.length > 0
          ? offering.inclusions
          : [""],
      );

      // Handle exclusions
      setExclusions(
        offering.exclusions && offering.exclusions.length > 0
          ? offering.exclusions
          : [""],
      );
    }
  }, [offering]);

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
    field: keyof ItineraryItem,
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
      const updated = itinerary.filter((_, i) => i !== index);
      // Re-number days
      const renumbered = updated.map((item, i) => ({ ...item, day: i + 1 }));
      setItinerary(renumbered);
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

    const offeringData: UpdateOfferingDto = {
      price: parseFloat(formData.price),
      groupSizeMin: parseInt(formData.groupSizeMin),
      groupSizeMax: parseInt(formData.groupSizeMax),
      stayType: formData.stayType || undefined,
      itinerary: filteredItinerary,
      inclusions: filteredInclusions,
      exclusions: filteredExclusions,
    };

    try {
      await updateOffering.mutateAsync({ id, data: offeringData });
      setToastMessage("Offering updated successfully!");
      setToastVariant("success");
      setShowToast(true);
      setTimeout(() => {
        router.push("/operator/treks");
      }, 1500);
    } catch (error) {
      console.error("Failed to update offering:", error);
      setToastMessage(
        error instanceof Error ? error.message : "Failed to update offering",
      );
      setToastVariant("error");
      setShowToast(true);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#2F6F4E] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="mt-4 text-[#6B7280]">Loading offering details...</p>
        </div>
      </div>
    );
  }

  if (!offering) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1C1E1A]">
            Offering Not Found
          </h2>
          <p className="mt-2 text-[#6B7280]">
            The offering you're looking for doesn't exist.
          </p>
          <Button
            onClick={() => router.push("/operator/treks")}
            className="mt-4"
          >
            Back to Inventory
          </Button>
        </div>
      </div>
    );
  }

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
            Edit Offering
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
            {offering.trekTitle}
          </h1>
          <p className="text-[#6B7280] mt-1">
            {offering.trekLocation} • Update pricing, itinerary, and details
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-6"
        >
          {/* Trek Info (Read-only) */}
          <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-4">
            <div className="flex items-start gap-4">
              {offering.trekMainImage && (
                <img
                  src={offering.trekMainImage}
                  alt={offering.trekTitle}
                  className="w-24 h-24 rounded-lg object-cover"
                />
              )}
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-[#1C1E1A]">
                  {offering.trekTitle}
                </h3>
                <p className="text-sm text-[#6B7280] mt-1">
                  {offering.trekLocation}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]">
                    {offering.trekDifficulty}
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    Operator: {offering.operatorName}
                  </span>
                </div>
              </div>
            </div>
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
                <div key={index} className="flex items-center gap-2 w-full">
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
                <div key={index} className="flex items-center gap-2 w-full">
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
              disabled={updateOffering.isPending}
            >
              {updateOffering.isPending ? "Updating..." : "Update Offering"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={updateOffering.isPending}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
