"use client";

import React, { useState, useCallback } from "react";
import { CloudUploadRounded, CloseRounded, CheckCircleRounded, ErrorRounded } from "@mui/icons-material";
import { Button } from "./Button";
import { Input } from "./Input";
import { MonthSelector } from "./MonthSelector";
import { uploadImageToSupabase } from "@/app/lib/supabase";
import type { CreateOfferingImageDto } from "@/app/lib/api/types";

interface ImageUploadZoneProps {
  trekId: string;
  offeringId: string;
  onUpload: (data: CreateOfferingImageDto) => Promise<void | any>;
  isUploading?: boolean;
  className?: string;
}

interface ImagePreview {
  url: string;
  file: File;
  caption: string;
  month?: number;
  uploadStatus?: "pending" | "uploading" | "success" | "error";
  uploadedUrl?: string;
  error?: string;
}

export function ImageUploadZone({
  trekId,
  offeringId,
  onUpload,
  isUploading = false,
  className = "",
}: ImageUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previews, setPreviews] = useState<ImagePreview[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<number | undefined>();
  const [caption, setCaption] = useState("");
  const [internalUploading, setInternalUploading] = useState(false);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter((file) =>
      file.type.startsWith("image/"),
    );
    handleFiles(files);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      handleFiles(files);
    },
    [],
  );

  const handleFiles = (files: File[]) => {
    const newPreviews: ImagePreview[] = files.map((file) => ({
      uploadStatus: "pending",
      url: URL.createObjectURL(file),
      file,
      caption: "",
      month: selectedMonth,
    }));
    setPreviews((prev) => [...prev, ...newPreviews]);
  };

  const removePreview = (index: number) => {
    setPreviews((prev) => {
      const newPreviews = [...prev];
      URL.revokeObjectURL(newPreviews[index].url);
      newPreviews.splice(index, 1);
      return newPreviews;
    });
  };

  const updatePreview = (
    index: number,
    field: "caption" | "month",
    value: string | number | undefined,
  ) => {
    setPreviews((prev) => {
      const newPreviews = [...prev];
      if (field === "caption") {
        newPreviews[index].caption = value as string;
      } else {
        newPreviews[index].month = value as number | undefined;
      }
      return newPreviews;
    });
  };

  const handleUploadAll = async () => {
    if (!trekId || !offeringId || previews.length === 0) return;

    setInternalUploading(true);

    try {
      // Upload each image to Supabase first, then to backend
      for (let i = 0; i < previews.length; i++) {
        const preview = previews[i];

        // Skip if already uploaded successfully
        if (preview.uploadStatus === "success") continue;

        // Update status to uploading
        setPreviews((prev) =>
          prev.map((p, idx) =>
            idx === i ? { ...p, uploadStatus: "uploading" as const } : p,
          ),
        );

        try {
          // Upload to Supabase Storage
          const uploadResult = await uploadImageToSupabase({
            file: preview.file,
            trekId,
            offeringId,
          });

          if (uploadResult.error || !uploadResult.url) {
            // Mark as error
            setPreviews((prev) =>
              prev.map((p, idx) =>
                idx === i
                  ? {
                      ...p,
                      uploadStatus: "error" as const,
                      error: uploadResult.error || "Upload failed",
                    }
                  : p,
              ),
            );
            continue;
          }

          // Upload metadata to backend
          const uploadData: CreateOfferingImageDto = {
            trekId,
            offeringId,
            imageUrl: uploadResult.url,
            month: preview.month,
            caption: preview.caption || undefined,
          };

          await onUpload(uploadData);

          // Mark as success
          setPreviews((prev) =>
            prev.map((p, idx) =>
              idx === i
                ? {
                    ...p,
                    uploadStatus: "success" as const,
                    uploadedUrl: uploadResult.url,
                  }
                : p,
            ),
          );
        } catch (error) {
          // Mark as error
          setPreviews((prev) =>
            prev.map((p, idx) =>
              idx === i
                ? {
                    ...p,
                    uploadStatus: "error" as const,
                    error:
                      error instanceof Error
                        ? error.message
                        : "Upload failed",
                  }
                : p,
            ),
          );
        }
      }

      // Clear only successful uploads
      const failedPreviews = previews.filter(
        (p) => p.uploadStatus === "error" || p.uploadStatus === "pending",
      );

      if (failedPreviews.length === 0) {
        // All successful, clear everything
        previews.forEach((preview) => URL.revokeObjectURL(preview.url));
        setPreviews([]);
        setCaption("");
        setSelectedMonth(undefined);
      } else {
        // Keep failed uploads for retry
        setPreviews(failedPreviews);
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setInternalUploading(false);
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Upload Zone */}
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 transition-all ${
          isDragging
            ? "border-[#2F6F4E] bg-[#E6F2EC]"
            : "border-gray-300 bg-[#F7F8F5]"
        }`}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          id="image-upload"
        />
        <div className="flex flex-col items-center justify-center text-center">
          <CloudUploadRounded className="w-16 h-16 text-[#2F6F4E] mb-4" />
          <p className="text-lg font-semibold text-[#1C1E1A] mb-2">
            Drag & drop images here
          </p>
          <p className="text-sm text-gray-600 mb-4">
            or click to browse (Max 5MB per image)
          </p>
          <label
            htmlFor="image-upload"
            className="px-6 py-2 bg-[#2F6F4E] text-white rounded-lg cursor-pointer hover:bg-[#25573D] transition-colors"
          >
            Choose Files
          </label>
        </div>
      </div>

      {/* Default Month and Caption */}
      {previews.length === 0 && (
        <div className="bg-white rounded-xl p-6 shadow-md space-y-4">
          <h3 className="text-lg font-semibold text-[#1C1E1A]">
            Default Settings
          </h3>
          <MonthSelector
            value={selectedMonth}
            onChange={setSelectedMonth}
            label="Default Month (optional)"
            allowClear
          />
          <Input
            label="Default Caption (optional)"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Add a default caption for all images..."
            maxLength={200}
          />
        </div>
      )}

      {/* Image Previews */}
      {previews.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[#1C1E1A]">
                Preview ({previews.length} image{previews.length > 1 ? "s" : ""}
                )
              </h3>
              {internalUploading && (
                <p className="text-sm text-gray-600 mt-1">
                  Uploading{" "}
                  {
                    previews.filter((p) => p.uploadStatus === "uploading")
                      .length
                  }{" "}
                  of {previews.length}...
                </p>
              )}
              {previews.some((p) => p.uploadStatus === "error") && (
                <p className="text-sm text-red-600 mt-1">
                  {previews.filter((p) => p.uploadStatus === "error").length}{" "}
                  upload(s) failed. They will be kept for retry.
                </p>
              )}
            </div>
            <Button
              onClick={handleUploadAll}
              disabled={internalUploading || previews.length === 0}
              className="px-6"
            >
              {internalUploading ? (
                <span className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Uploading...
                </span>
              ) : (
                `Upload All (${previews.length})`
              )}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {previews.map((preview, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md relative"
              >
                {/* Upload Status Overlay */}
                {preview.uploadStatus === "uploading" && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                    <div className="text-center text-white">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-2"></div>
                      <p className="text-sm font-medium">Uploading...</p>
                    </div>
                  </div>
                )}

                {preview.uploadStatus === "success" && (
                  <div className="absolute top-3 right-3 z-10">
                    <CheckCircleRounded className="text-green-500 bg-white rounded-full" />
                  </div>
                )}

                {preview.uploadStatus === "error" && (
                  <div className="absolute inset-0 bg-red-500/10 border-2 border-red-500 flex items-center justify-center z-10">
                    <div className="text-center text-red-700 p-4">
                      <ErrorRounded className="w-12 h-12 mx-auto mb-2" />
                      <p className="text-sm font-medium">Upload Failed</p>
                      {preview.error && (
                        <p className="text-xs mt-1">{preview.error}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Image Preview */}
                <div className="relative aspect-video bg-gray-200">
                  <img
                    src={preview.url}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {preview.uploadStatus !== "uploading" && (
                    <button
                      onClick={() => removePreview(index)}
                      className="absolute top-3 right-3 bg-white text-[#DC2626] p-2 rounded-full hover:bg-[#FEE2E2] transition-colors shadow-lg"
                    >
                      <CloseRounded />
                    </button>
                  )}
                </div>

                {/* Image Details */}
                <div className="p-4 space-y-3">
                  <MonthSelector
                    value={preview.month}
                    onChange={(month) => updatePreview(index, "month", month)}
                    label="Month"
                    allowClear
                  />
                  <Input
                    label="Caption"
                    value={preview.caption}
                    onChange={(e) =>
                      updatePreview(index, "caption", e.target.value)
                    }
                    placeholder="Add a caption..."
                    maxLength={200}
                    disabled={preview.uploadStatus === "uploading"}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
