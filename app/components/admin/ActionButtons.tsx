'use client';

import React from 'react';
import { Button } from '@/app/components/ui/Button';
import { CheckCircle, Cancel, Pause } from '@mui/icons-material';

interface ActionButtonsProps {
  status: string;
  onApprove?: () => void;
  onReject?: () => void;
  onSuspend?: () => void;
  onActivate?: () => void;
  onPublish?: () => void;
  approveLoading?: boolean;
  rejectLoading?: boolean;
  suspendLoading?: boolean;
  activateLoading?: boolean;
}

export function ActionButtons({
  status,
  onApprove,
  onReject,
  onSuspend,
  onActivate,
  onPublish,
  approveLoading = false,
  rejectLoading = false,
  suspendLoading = false,
  activateLoading = false,
}: ActionButtonsProps) {
  const isPending = status === 'pending';
  const isActive = status === 'active' || status === 'approved';
  const isSuspended = status === 'suspended' || status === 'inactive';

  return (
    <div className="flex flex-wrap gap-3">
      {isPending && (
        <>
          <Button
            variant="primary"
            onClick={onApprove}
            disabled={approveLoading}
            className="gap-2"
          >
            <CheckCircle className="h-4 w-4" />
            {approveLoading ? 'Approving...' : 'Approve'}
          </Button>
          <Button
            variant="secondary"
            onClick={onReject}
            disabled={rejectLoading}
            className="gap-2"
          >
            <Cancel className="h-4 w-4" />
            {rejectLoading ? 'Rejecting...' : 'Reject'}
          </Button>
        </>
      )}

      {isActive && (
        <Button
          variant="secondary"
          onClick={onSuspend}
          disabled={suspendLoading}
          className="gap-2"
        >
          <Pause className="h-4 w-4" />
          {suspendLoading ? 'Suspending...' : 'Suspend'}
        </Button>
      )}

      {isSuspended && (
        <Button
          variant="primary"
          onClick={onActivate}
          disabled={activateLoading}
          className="gap-2"
        >
          <CheckCircle className="h-4 w-4" />
          {activateLoading ? 'Activating...' : 'Activate'}
        </Button>
      )}

      {onPublish && (
        <Button variant="primary" onClick={onPublish} className="gap-2">
          Publish
        </Button>
      )}
    </div>
  );
}

export default ActionButtons;
