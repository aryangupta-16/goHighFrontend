'use client';

import React, { useState } from 'react';
import { Button } from '@/app/components/ui/Button';
import { Textarea } from '@/app/components/ui/Textarea';
import { Check, X } from '@mui/icons-material';

interface ApprovalModalProps {
  isOpen: boolean;
  title: string;
  itemName: string;
  onApprove: (notes?: string) => void;
  onReject: (reason: string) => void;
  isLoading?: boolean;
  onClose: () => void;
}

export function ApprovalModal({
  isOpen,
  title,
  itemName,
  onApprove,
  onReject,
  isLoading = false,
  onClose,
}: ApprovalModalProps) {
  const [rejectionReason, setRejectionReason] = useState('');
  const [approvalNotes, setApprovalNotes] = useState('');
  const [tab, setTab] = useState<'approve' | 'reject'>('approve');

  if (!isOpen) return null;

  const handleApprove = () => {
    onApprove(approvalNotes || undefined);
    setApprovalNotes('');
    onClose();
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }
    onReject(rejectionReason);
    setRejectionReason('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <h2 className="text-xl font-bold text-[#1C1E1A]">{title}</h2>
        <p className="mt-1 text-sm text-[#6B7280]">{itemName}</p>

        {/* Tabs */}
        <div className="mt-6 flex gap-2 border-b border-[#E5E7EB]">
          <button
            onClick={() => setTab('approve')}
            className={`px-4 py-2 font-medium transition-colors ${
              tab === 'approve'
                ? 'border-b-2 border-[#2F6F4E] text-[#2F6F4E]'
                : 'text-[#6B7280] hover:text-[#1C1E1A]'
            }`}
          >
            <Check className="mr-2 inline h-4 w-4" />
            Approve
          </button>
          <button
            onClick={() => setTab('reject')}
            className={`px-4 py-2 font-medium transition-colors ${
              tab === 'reject'
                ? 'border-b-2 border-[#DC2626] text-[#DC2626]'
                : 'text-[#6B7280] hover:text-[#1C1E1A]'
            }`}
          >
            <X className="mr-2 inline h-4 w-4" />
            Reject
          </button>
        </div>

        {/* Content */}
        <div className="mt-6">
          {tab === 'approve' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Approval Notes (Optional)
                </label>
                <Textarea
                  placeholder="Add any notes for the operator..."
                  value={approvalNotes}
                  onChange={(e) => setApprovalNotes(e.target.value)}
                  className="mt-2"
                />
              </div>
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={onClose}
                  disabled={isLoading}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={handleApprove}
                  disabled={isLoading}
                  className="flex-1"
                >
                  {isLoading ? 'Approving...' : 'Approve'}
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Rejection Reason
                </label>
                <Textarea
                  placeholder="Please explain why you're rejecting this..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="mt-2"
                />
              </div>
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={onClose}
                  disabled={isLoading}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={handleReject}
                  disabled={isLoading || !rejectionReason.trim()}
                  className="flex-1 bg-[#DC2626] hover:bg-[#B91C1C]"
                >
                  {isLoading ? 'Rejecting...' : 'Reject'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ApprovalModal;
