"use client";

import React, { useState } from "react";
import { Button } from "@/app/components/ui/Button";
import { Textarea } from "@/app/components/ui/Textarea";
import { Check, X } from "@mui/icons-material";

interface ApprovalModalProps {
  isOpen: boolean;
  title: string;
  itemName: string;
  type?: "approve" | "reject";
  onApprove?: (notes?: string) => void;
  onReject?: (reason: string) => void;
  isLoading?: boolean;
  onClose: () => void;
}

export function ApprovalModal({
  isOpen,
  title,
  itemName,
  type = "reject",
  onApprove,
  onReject,
  isLoading = false,
  onClose,
}: ApprovalModalProps) {
  const [rejectionReason, setRejectionReason] = useState("");
  const [approvalNotes, setApprovalNotes] = useState("");

  if (!isOpen) return null;

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      alert("Please provide a rejection reason");
      return;
    }
    onReject?.(rejectionReason);
    setRejectionReason("");
    onClose();
  };

  const handleApprove = () => {
    onApprove?.(approvalNotes);
    setApprovalNotes("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <h2 className="text-xl font-bold text-[#1C1E1A]">{title}</h2>
        <p className="mt-1 text-sm text-[#6B7280]">{itemName}</p>

        {/* Content */}
        <div className="mt-6">
          <div className="space-y-4">
            {type === "reject" ? (
              <div>
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Rejection Reason <span className="text-[#DC2626]">*</span>
                </label>
                <Textarea
                  placeholder="Please explain why you're rejecting this..."
                  value={rejectionReason}
                  onChange={e => setRejectionReason(e.target.value)}
                  className="mt-2"
                />
              </div>
            ) : (
              <div>
                <p className="text-sm text-[#6B7280] mb-4">
                  Are you sure you want to approve this? This action will
                  make it active in the system.
                </p>
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Notes (optional)
                </label>
                <Textarea
                  placeholder="Add any approval notes..."
                  value={approvalNotes}
                  onChange={e => setApprovalNotes(e.target.value)}
                  className="mt-2"
                />
              </div>
            )}
            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={onClose}
                disabled={isLoading}
                className="flex-1"
              >
                Cancel
              </Button>
              {type === "reject" ? (
                <Button
                  variant="primary"
                  onClick={handleReject}
                  disabled={isLoading || !rejectionReason.trim()}
                  className="flex-1 bg-[#DC2626] hover:bg-[#B91C1C]"
                >
                  {isLoading ? "Rejecting..." : "Reject"}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={handleApprove}
                  disabled={isLoading}
                  className="flex-1 bg-[#2F6F4E] hover:bg-[#1F5139]"
                >
                  {isLoading ? "Approving..." : "Approve"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApprovalModal;
