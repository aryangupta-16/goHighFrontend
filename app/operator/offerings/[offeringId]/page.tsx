"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowBackRounded,
  ExpandMoreRounded,
  SaveRounded,
  EditRounded,
  CloseRounded,
} from "@mui/icons-material";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { Textarea } from "@/app/components/ui/Textarea";
import { Toast } from "@/app/components/ui/Toast";
import { ImageUploadZone } from "@/app/components/ui/ImageUploadZone";
import { ImageCard } from "@/app/components/ui/ImageCard";
import { MonthSelector } from "@/app/components/ui/MonthSelector";
import {
  useOffering,
  useUpdateOffering,
} from "@/app/lib/hooks/offerings/useOfferings";
import {
  useMyOfferingImages,
  useUploadOfferingImage,
  useDeleteOfferingImage,
} from "@/app/lib/hooks/offering-images";
import type {
  UpdateOfferingDto,
  ItineraryItem,
  CreateOfferingImageDto,
} from "@/app/lib/api/types";

type Section = "general" | "operator" | "cancellation" | "images";

export default function ViewOfferingPage() {
  const params = useParams();
  const router = useRouter();
  const offeringId = params.offeringId as string;

  const [expandedSection, setExpandedSection] = useState<Section | null>(
    "general",
  );
  const [editingSection, setEditingSection] = useState<Section | null>(null);

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVariant, setToastVariant] = useState<"success" | "error">(
    "success",
  );

  const { data: offering, isLoading, error } = useOffering(offeringId);
  const updateOffering = useUpdateOffering();

  // Form state for operator-specific info
  const [operatorData, setOperatorData] = useState({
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

  // Image management state
  const [selectedMonth, setSelectedMonth] = useState<number | undefined>();
  const {
    data: imagesData,
    isLoading: imagesLoading,
  } = useMyOfferingImages({
    offeringId,
    month: selectedMonth,
    sortBy: "createdAt",
    order: "desc",
  });
  const uploadImage = useUploadOfferingImage();
  const deleteImage = useDeleteOfferingImage();

  // Populate form with existing offering data
  useEffect(() => {
    if (offering) {
      setOperatorData({
        price: offering.price.toString(),
        groupSizeMin: offering.groupSizeMin.toString(),
        groupSizeMax: offering.groupSizeMax.toString(),
        stayType: offering.stayType || "",
      });

      // Handle itinerary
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
      }

      setInclusions(
        offering.inclusions && offering.inclusions.length > 0
          ? offering.inclusions
          : [""],
      );
      setExclusions(
        offering.exclusions && offering.exclusions.length > 0
          ? offering.exclusions
          : [""],
      );
    }
  }, [offering]);

  const toggleSection = (section: Section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const startEditing = (section: Section) => {
    setEditingSection(section);
  };

  const cancelEditing = () => {
    setEditingSection(null);
    // Reset to original values
    if (offering) {
      setOperatorData({
        price: offering.price.toString(),
        groupSizeMin: offering.groupSizeMin.toString(),
        groupSizeMax: offering.groupSizeMax.toString(),
        stayType: offering.stayType || "",
      });
    }
  };

  const handleSaveOperatorInfo = async () => {
    try {
      const updateData: UpdateOfferingDto = {
        price: Number(operatorData.price),
        groupSizeMin: Number(operatorData.groupSizeMin),
        groupSizeMax: Number(operatorData.groupSizeMax),
        stayType: operatorData.stayType,
        itinerary: itinerary.filter(
          item => item.title || item.description,
        ),
        inclusions: inclusions.filter(item => item.trim() !== ""),
        exclusions: exclusions.filter(item => item.trim() !== ""),
      };

      await updateOffering.mutateAsync({ id: offeringId, data: updateData });
      setToastMessage("Operator information updated successfully!");
      setToastVariant("success");
      setShowToast(true);
      setEditingSection(null);
    } catch (error) {
      setToastMessage("Failed to update offering. Please try again.");
      setToastVariant("error");
      setShowToast(true);
    }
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280] mt-4">Loading offering...</p>
        </div>
      </div>
    );
  }

  if (error || !offering) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-[#DC2626]">Failed to load offering</p>
          <Button className="mt-4" onClick={() => router.back()}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const SectionComponent = ({
    section,
    title,
    children,
  }: {
    section: Section;
    title: string;
    children: React.ReactNode;
  }) => {
    const isExpanded = expandedSection === section;
    const isEditing = editingSection === section;
    const canEdit = section !== "general";

    return (
      <div className="rounded-2xl bg-white shadow-sm overflow-hidden">
        <button
          onClick={() => toggleSection(section)}
          className="w-full flex items-center justify-between p-6 hover:bg-[#F7F8F5] transition-colors"
        >
          <h2 className="text-xl font-bold text-[#1C1E1A]">{title}</h2>
          <ExpandMoreRounded
            className={`text-[#6B7280] transition-transform ${isExpanded ? "rotate-180" : ""}`}
          />
        </button>

        {isExpanded && (
          <div className="px-6 pb-6 border-t border-[#E5E7EB]">
            {canEdit && !isEditing && (
              <div className="flex justify-end mb-4 pt-4">
                <Button
                  variant="outline"
                  className="px-4 py-2"
                  onClick={() => startEditing(section)}
                >
                  <EditRounded fontSize="small" className="mr-2" />
                  Edit
                </Button>
              </div>
            )}

            {canEdit && isEditing && (
              <div className="flex justify-end gap-2 mb-4 pt-4">
                <Button
                  variant="outline"
                  className="px-4 py-2"
                  onClick={cancelEditing}
                >
                  <CloseRounded fontSize="small" className="mr-2" />
                  Cancel
                </Button>
                <Button
                  className="px-4 py-2"
                  onClick={handleSaveOperatorInfo}
                  disabled={updateOffering.isPending}
                >
                  <SaveRounded fontSize="small" className="mr-2" />
                  {updateOffering.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            )}

            <div className="pt-4">{children}</div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            className="px-4 py-2"
            onClick={() => router.back()}
          >
            <ArrowBackRounded className="mr-2" />
            Back
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-[#1C1E1A]">
              {offering.trekTitle}
            </h1>
            <p className="text-[#6B7280] mt-1">{offering.trekLocation}</p>
          </div>
        </div>

        {/* General Trek Info (Read-only) */}
        <SectionComponent section="general" title="General Trek Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                Trek Name
              </label>
              <p className="text-[#6B7280]">{offering.trekTitle}</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                Region
              </label>
              <p className="text-[#6B7280]">{offering.trekLocation}</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                Difficulty
              </label>
              <p className="text-[#6B7280] capitalize">
                {offering.trekDifficulty}
              </p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                Status
              </label>
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  offering.status === "active"
                    ? "bg-[#E6F2EC] text-[#2F6F4E]"
                    : "bg-[#F3F4F6] text-[#6B7280]"
                }`}
              >
                {offering.status}
              </span>
            </div>
          </div>
        </SectionComponent>

        {/* Operator-Specific Info (Editable) */}
        <SectionComponent
          section="operator"
          title="Operator-Specific Information"
        >
          {editingSection === "operator" ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Price per Person (₹) *
                  </label>
                  <Input
                    type="number"
                    value={operatorData.price}
                    onChange={e =>
                      setOperatorData(prev => ({
                        ...prev,
                        price: e.target.value,
                      }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Stay Type
                  </label>
                  <Input
                    value={operatorData.stayType}
                    onChange={e =>
                      setOperatorData(prev => ({
                        ...prev,
                        stayType: e.target.value,
                      }))
                    }
                    placeholder="e.g., Hotel, Camp, Homestay"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Minimum Group Size *
                  </label>
                  <Input
                    type="number"
                    value={operatorData.groupSizeMin}
                    onChange={e =>
                      setOperatorData(prev => ({
                        ...prev,
                        groupSizeMin: e.target.value,
                      }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Maximum Group Size *
                  </label>
                  <Input
                    type="number"
                    value={operatorData.groupSizeMax}
                    onChange={e =>
                      setOperatorData(prev => ({
                        ...prev,
                        groupSizeMax: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              {/* Itinerary */}
              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-4">
                  Itinerary *
                </label>
                <div className="space-y-4">
                  {itinerary.map((day, index) => (
                    <div
                      key={index}
                      className="p-4 border border-[#E5E7EB] rounded-xl space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#2F6F4E]">
                          Day {day.day}
                        </span>
                        {itinerary.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItineraryDay(index)}
                            className="text-[#DC2626] hover:text-[#B91C1C]"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <Input
                        placeholder="Day Title"
                        value={day.title}
                        onChange={e =>
                          handleItineraryChange(index, "title", e.target.value)
                        }
                      />
                      <Textarea
                        placeholder="Day Description"
                        value={day.description}
                        onChange={e =>
                          handleItineraryChange(
                            index,
                            "description",
                            e.target.value,
                          )
                        }
                        rows={3}
                      />
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-4"
                  onClick={addItineraryDay}
                >
                  Add Day
                </Button>
              </div>

              {/* Inclusions */}
              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-4">
                  Inclusions *
                </label>
                <div className="space-y-2">
                  {inclusions.map((item, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder="e.g., Meals, Accommodation"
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
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() =>
                            removeListItem(inclusions, setInclusions, index)
                          }
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-2"
                  onClick={() => addListItem(inclusions, setInclusions)}
                >
                  Add Inclusion
                </Button>
              </div>

              {/* Exclusions */}
              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-4">
                  Exclusions *
                </label>
                <div className="space-y-2">
                  {exclusions.map((item, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder="e.g., Personal expenses"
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
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() =>
                            removeListItem(exclusions, setExclusions, index)
                          }
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-2"
                  onClick={() => addListItem(exclusions, setExclusions)}
                >
                  Add Exclusion
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Price per Person
                  </label>
                  <p className="text-[#6B7280]">
                    ₹{offering.price.toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Stay Type
                  </label>
                  <p className="text-[#6B7280]">
                    {offering.stayType || "Not specified"}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Group Size
                  </label>
                  <p className="text-[#6B7280]">
                    {offering.groupSizeMin} - {offering.groupSizeMax} people
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-3">
                  Itinerary
                </label>
                <div className="space-y-3">
                  {itinerary.map((day, index) => (
                    <div
                      key={index}
                      className="p-4 border border-[#E5E7EB] rounded-xl"
                    >
                      <h4 className="font-semibold text-[#2F6F4E] mb-2">
                        Day {day.day}
                        {day.title && `: ${day.title}`}
                      </h4>
                      <p className="text-[#6B7280]">{day.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-3">
                    Inclusions
                  </label>
                  <ul className="list-disc list-inside space-y-1 text-[#6B7280]">
                    {offering.inclusions.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-3">
                    Exclusions
                  </label>
                  <ul className="list-disc list-inside space-y-1 text-[#6B7280]">
                    {offering.exclusions.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </SectionComponent>

        {/* Cancellation Policy */}
        <SectionComponent section="cancellation" title="Cancellation Policy">
          <div className="text-[#6B7280]">
            <p className="mb-2">
              Cancellation policy editing will be implemented based on your
              business requirements.
            </p>
            <p className="text-sm italic">Feature coming soon...</p>
          </div>
        </SectionComponent>

        {/* Images Section */}
        <SectionComponent section="images" title="Offering Images">
          {editingSection === "images" ? (
            <div className="space-y-6">
              <ImageUploadZone
                trekId={offering.trekId}
                offeringId={offeringId}
                onUpload={(data: CreateOfferingImageDto) =>
                  uploadImage.mutateAsync(data)
                }
                isUploading={uploadImage.isPending}
              />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Month Filter */}
              <MonthSelector
                value={selectedMonth}
                onChange={setSelectedMonth}
                label="Filter by Month"
                allowClear
              />

              {/* Images Grid */}
              {imagesLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E]"></div>
                </div>
              ) : imagesData && imagesData.images.length > 0 ? (
                <div>
                  <p className="text-sm text-gray-600 mb-4">
                    {imagesData.total} image{imagesData.total > 1 ? "s" : ""}{" "}
                    uploaded
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {imagesData.images.map((image) => (
                      <ImageCard
                        key={image.id}
                        image={image}
                        onDelete={(imageId) =>
                          deleteImage.mutateAsync(imageId)
                        }
                        isDeleting={deleteImage.isPending}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 bg-[#F7F8F5] rounded-xl">
                  <p className="text-gray-600 mb-4">
                    No images uploaded yet
                    {selectedMonth && " for this month"}
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => startEditing("images")}
                  >
                    Upload Images
                  </Button>
                </div>
              )}
            </div>
          )}
        </SectionComponent>
      </div>

      {showToast && (
        <Toast
          message={toastMessage}
          variant={toastVariant}
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
}
