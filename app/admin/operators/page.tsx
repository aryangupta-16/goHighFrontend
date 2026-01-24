"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AdminHeader } from "@/app/components/admin/AdminHeader";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { Select } from "@/app/components/ui/Select";
import { DataTable, DataTableColumn } from "@/app/components/ui/Table";
import { StatusBadge } from "@/app/components/admin/StatusBadge";
import { ApprovalModal } from "@/app/components/admin/ApprovalModal";
import {
  useAdminOperators,
  useUpdateOperatorStatus,
  useVerifyOperator,
} from "@/app/lib/hooks";
import type { OperatorItem } from "@/app/lib/api/types";
import { Visibility, TrendingUp, Check, Close } from "@mui/icons-material";
import { Toast } from "@/app/components/ui/Toast";

export default function AdminOperatorsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [status, setStatus] = useState<string>(
    searchParams.get("status") || "",
  );
  const [isVerified, setIsVerified] = useState<string>(
    searchParams.get("isVerified") || "",
  );
  const [approvalModal, setApprovalModal] = useState<{
    isOpen: boolean;
    operatorId: string | null;
    operatorName: string | null;
    type: "verify" | "approve" | "reject";
  }>({
    isOpen: false,
    operatorId: null,
    operatorName: null,
    type: "verify",
  });
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const {
    data: operatorsData,
    isLoading,
    error,
    refetch,
  } = useAdminOperators({
    page,
    limit,
    search: search || undefined,
    status: (status as any) || undefined,
    isVerified: isVerified ? isVerified === "true" : undefined,
  });

  const { mutate: updateStatus, isPending: isUpdatingStatus } =
    useUpdateOperatorStatus();
  const { mutate: verifyOperator, isPending: isVerifying } =
    useVerifyOperator();

  const handleStatusUpdate = (operatorId: string, newStatus: string) => {
    updateStatus(
      {
        id: operatorId,
        data: {
          status: newStatus as any,
        },
      },
      {
        onSuccess: () => {
          setToast({
            message: "Operator status updated successfully",
            type: "success",
          });
          refetch();
        },
        onError: () => {
          setToast({
            message: "Failed to update operator status",
            type: "error",
          });
        },
      },
    );
  };

  const handleVerifyOperator = (
    operatorId: string,
    isVerified: boolean,
    verificationNotes?: string,
  ) => {
    verifyOperator(
      {
        id: operatorId,
        data: {
          isVerified,
          verificationNotes,
        },
      },
      {
        onSuccess: () => {
          setToast({
            message: "Operator verification updated",
            type: "success",
          });
          setApprovalModal({
            isOpen: false,
            operatorId: null,
            operatorName: null,
            type: "verify",
          });
          refetch();
        },
        onError: () => {
          setToast({ message: "Failed to verify operator", type: "error" });
        },
      },
    );
  };

  const columns: DataTableColumn<OperatorItem>[] = [
    {
      id: "companyName",
      label: "Company",
      render: operator => (
        <div>
          <p className="font-medium text-[#1C1E1A]">{operator.companyName}</p>
          <p className="text-sm text-[#6B7280]">{operator.email}</p>
        </div>
      ),
    },
    {
      id: "status",
      label: "Status",
      render: operator => <StatusBadge status={operator.status as any} />,
    },
    {
      id: "verified",
      label: "Verified",
      render: operator => (
        <StatusBadge status={operator.isVerified ? "approved" : "pending"} />
      ),
    },
    {
      id: "stats",
      label: "Stats",
      render: operator => (
        <div className="text-sm text-[#6B7280]">
          <p>{operator.totalTreks} treks</p>
          <p>{operator.totalBookings} bookings</p>
        </div>
      ),
    },
    {
      id: "rating",
      label: "Rating",
      render: operator => (
        <div className="flex items-center gap-1">
          <TrendingUp className="h-4 w-4 text-[#F59E0B]" />
          <span className="font-medium text-[#1C1E1A]">
            {operator.rating ? operator.rating.toFixed(1) : "N/A"}
          </span>
        </div>
      ),
    },
    {
      id: "actions",
      label: "Actions",
      render: operator => (
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => router.push(`/admin/operators/${operator.id}`)}
            className="gap-2 text-xs"
          >
            <Visibility className="h-4 w-4" />
            View
          </Button>
          {!operator.isVerified && (
            <Button
              variant="primary"
              onClick={() =>
                setApprovalModal({
                  isOpen: true,
                  operatorId: operator.id,
                  operatorName: operator.companyName,
                  type: "verify",
                })
              }
              disabled={isVerifying}
              className="gap-2 text-xs bg-[#2F6F4E] hover:bg-[#1F5139]"
            >
              <Check className="h-4 w-4" />
              Verify
            </Button>
          )}
          {operator.status === "pending" && (
            <>
              <Button
                variant="primary"
                onClick={() =>
                  setApprovalModal({
                    isOpen: true,
                    operatorId: operator.id,
                    operatorName: operator.companyName,
                    type: "approve",
                  })
                }
                disabled={isUpdatingStatus}
                className="gap-2 text-xs bg-[#2F6F4E] hover:bg-[#1F5139]"
              >
                <Check className="h-4 w-4" />
                Approve
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  setApprovalModal({
                    isOpen: true,
                    operatorId: operator.id,
                    operatorName: operator.companyName,
                    type: "reject",
                  })
                }
                disabled={isUpdatingStatus}
                className="gap-2 text-xs text-[#DC2626]"
              >
                <Close className="h-4 w-4" />
                Reject
              </Button>
            </>
          )}
        </div>
      ),
    },
  ];

  if (error) {
    return (
      <div className="space-y-6">
        <AdminHeader title="Operators" subtitle="Manage trek operators" />
        <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
          Failed to load operators. Please try again.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Operators"
        subtitle="Manage all trek operators and verify their information"
      />

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.type as any}
          onClose={() => setToast(null)}
        />
      )}

      {/* Filters */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          <Input
            label="Search"
            placeholder="Company name or email"
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <Select
            label="Status"
            value={status}
            onChange={value => {
              setStatus(value);
              setPage(1);
            }}
            options={[
              { value: "", label: "All Statuses" },
              { value: "pending", label: "Pending" },
              { value: "approved", label: "Approved" },
              { value: "rejected", label: "Rejected" },
              { value: "suspended", label: "Suspended" },
            ]}
          />
          <Select
            label="Verification"
            value={isVerified}
            onChange={value => {
              setIsVerified(value);
              setPage(1);
            }}
            options={[
              { value: "", label: "All" },
              { value: "true", label: "Verified" },
              { value: "false", label: "Not Verified" },
            ]}
          />
          <Select
            label="Per Page"
            value={limit.toString()}
            onChange={value => {
              setLimit(parseInt(value));
              setPage(1);
            }}
            options={[
              { value: "10", label: "10" },
              { value: "25", label: "25" },
              { value: "50", label: "50" },
            ]}
          />
        </div>
      </div>

      {/* Operators Table */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
        <DataTable
          columns={columns}
          rows={operatorsData?.data || []}
          paginated={true}
          initialRowsPerPage={limit}
        />
      </div>

      {/* Approval/Verification Modal */}
      <ApprovalModal
        isOpen={approvalModal.isOpen}
        title={
          approvalModal.type === "verify"
            ? "Verify Operator"
            : approvalModal.type === "approve"
              ? "Approve Operator"
              : "Reject Operator"
        }
        itemName={approvalModal.operatorName || ""}
        itemType="operator"
        type={approvalModal.type === "verify" ? "approve" : approvalModal.type}
        onApprove={() => {
          if (approvalModal.operatorId) {
            if (approvalModal.type === "verify") {
              handleVerifyOperator(approvalModal.operatorId, true);
            } else {
              handleStatusUpdate(approvalModal.operatorId, "approved");
            }
          }
        }}
        onReject={reason => {
          if (approvalModal.operatorId) {
            if (approvalModal.type === "verify") {
              handleVerifyOperator(approvalModal.operatorId, false, reason);
            } else if (approvalModal.type === "reject") {
              handleStatusUpdate(approvalModal.operatorId, "rejected");
            }
          }
        }}
        isLoading={isVerifying || isUpdatingStatus}
        onClose={() =>
          setApprovalModal({
            isOpen: false,
            operatorId: null,
            operatorName: null,
            type: "verify",
          })
        }
      />
    </div>
  );
}
