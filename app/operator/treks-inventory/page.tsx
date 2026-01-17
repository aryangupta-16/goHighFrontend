"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AddRounded, DeleteOutline, EditOutlined } from "@mui/icons-material";
import { Button } from "@/app/components/ui/Button";
import { DataTable, DataTableColumn } from "@/app/components/ui/Table";
import { ConfirmModal } from "@/app/components/common/ConfirmModal";
import {
  useMyOfferings,
  useDeleteOffering,
} from "@/app/lib/hooks/offerings/useOfferings";
import type { OfferingResponseDto } from "@/app/lib/api/types";

export default function TreksInventoryPage() {
  const router = useRouter();
  const [offeringToDelete, setOfferingToDelete] =
    useState<OfferingResponseDto | null>(null);

  const { data: offerings = [], isLoading, error } = useMyOfferings();
  const deleteOffering = useDeleteOffering();

  const handleDelete = async () => {
    if (!offeringToDelete) return;

    try {
      await deleteOffering.mutateAsync(offeringToDelete.id);
      setOfferingToDelete(null);
    } catch (error) {
      console.error("Failed to delete offering:", error);
    }
  };

  const offeringColumns: DataTableColumn<OfferingResponseDto>[] = useMemo(
    () => [
      {
        id: "trekTitle",
        label: "Trek Name",
        render: (row) => (
          <div>
            <p className="font-semibold text-[#1C1E1A]">{row.trekTitle}</p>
            <p className="text-sm text-[#6B7280]">{row.trekLocation}</p>
          </div>
        ),
      },
      {
        id: "price",
        label: "Price",
        render: (row) => (
          <span className="font-semibold text-[#2F6F4E]">
            ₹{row.price.toLocaleString()}
          </span>
        ),
      },
      {
        id: "groupSizeMax",
        label: "Group Size",
        render: (row) => <span>Max {row.groupSizeMax}</span>,
      },
      {
        id: "status",
        label: "Status",
        render: (row) => (
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
              row.status === "active"
                ? "bg-[#E6F2EC] text-[#2F6F4E]"
                : "bg-[#F3F4F6] text-[#374151]"
            }`}
          >
            {row.status === "active" ? "Active" : "Inactive"}
          </span>
        ),
      },
      {
        id: "actions",
        label: "Actions",
        render: (row) => (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="px-3 py-1 text-sm"
              onClick={() => router.push(`/operator/treks/edit/${row.id}`)}
            >
              <EditOutlined fontSize="small" className="mr-1" />
              Edit
            </Button>
            <Button
              variant="outline"
              className="px-3 py-1 text-sm text-[#DC2626] border-[#DC2626] hover:bg-[#FEE2E2]"
              onClick={() => setOfferingToDelete(row)}
              disabled={deleteOffering.isPending}
            >
              <DeleteOutline fontSize="small" className="mr-1" />
              Delete
            </Button>
          </div>
        ),
      },
    ],
    [router, deleteOffering.isPending]
  );

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
              Trek Offerings
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
              Manage Your Offerings
            </h1>
            <p className="text-[#6B7280] mt-1">
              View and manage all your trek offerings.
            </p>
          </div>
          <Button
            variant="secondary"
            className="px-6 py-3 flex items-center gap-2"
            onClick={() => router.push("/operator/treks/add")}
          >
            <AddRounded className="w-5 h-5" />
            Add New Offering
          </Button>
        </div>

        {/* Offerings Table */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-4">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
              <p className="text-[#6B7280] mt-4">Loading offerings...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-lg text-[#DC2626]">Failed to load offerings</p>
              <p className="text-sm text-[#6B7280] mt-2">
                {error instanceof Error ? error.message : "Please try again later"}
              </p>
              <Button className="mt-4" onClick={() => window.location.reload()}>
                Retry
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#1C1E1A]">
                  All Offerings
                </h3>
                <span className="text-sm text-[#6B7280]">
                  {offerings.length} {offerings.length === 1 ? "offering" : "offerings"}
                </span>
              </div>
              <DataTable
                columns={offeringColumns}
                rows={offerings}
                paginated
                rowsPerPageOptions={[5, 10, 25]}
                initialRowsPerPage={10}
                emptyMessage="No offerings yet. Create your first offering to get started!"
              />
            </>
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(offeringToDelete)}
        title="Delete Offering?"
        description={
          offeringToDelete
            ? `Are you sure you want to delete the offering for ${offeringToDelete.trekTitle}? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={handleDelete}
        onClose={() => setOfferingToDelete(null)}
      />
    </div>
  );
}
