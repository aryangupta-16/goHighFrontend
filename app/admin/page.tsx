"use client";

import { useState } from "react";
import { AdminSidebar, AdminTab } from "@/app/components/admin/AdminSidebar";
import { Button } from "@/app/components/ui/Button";
import { DataTable, DataTableColumn } from "@/app/components/ui/Table";
import { ConfirmModal } from "@/app/components/common/ConfirmModal";
import { featuredOperators } from "@/app/data/operators";

type Operator = {
  id: string;
  name: string;
  status: "active" | "pending" | "suspended";
};
type Traveller = { id: string; name: string; trips: number };
type Request = {
  id: string;
  type: "operator" | "trek";
  summary: string;
  status: "pending" | "approved" | "rejected";
};

const initialOperators: Operator[] = featuredOperators.map((op, index) => ({
  id: op.id,
  name: op.operatorName,
  // Stagger some statuses for variety in the admin view
  status:
    index % 3 === 0 ? "pending" : index % 3 === 1 ? "active" : "suspended",
}));

const initialTravellers: Traveller[] = [
  { id: "tr-101", name: "Aarav Mehta", trips: 3 },
  { id: "tr-102", name: "Zara Khan", trips: 5 },
  { id: "tr-103", name: "Rohan Gupta", trips: 1 },
];

const initialRequests: Request[] = [
  {
    id: "rq-9001",
    type: "operator",
    summary: "New operator: Peak Pro Guides",
    status: "pending",
  },
  {
    id: "rq-9002",
    type: "trek",
    summary: "Publish trek: Annapurna Circuit",
    status: "pending",
  },
];

export default function AdminPage() {
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [operators, setOperators] = useState<Operator[]>(initialOperators);
  const [travellers, setTravellers] = useState<Traveller[]>(initialTravellers);
  const [requests, setRequests] = useState<Request[]>(initialRequests);
  const [pendingAction, setPendingAction] = useState<{
    kind: "operator" | "request";
    action: "activate" | "suspend" | "approve" | "reject";
    id: string;
    name?: string;
    summary?: string;
  } | null>(null);

  const approveRequest = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "approved" } : r))
    );
  };
  const rejectRequest = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "rejected" } : r))
    );
  };
  const toggleOperatorStatus = (id: string) => {
    setOperators((prev) =>
      prev.map((op) =>
        op.id === id
          ? {
              ...op,
              status: op.status === "suspended" ? "active" : "suspended",
            }
          : op
      )
    );
  };

  const handleConfirm = () => {
    if (!pendingAction) return;
    const { kind, action, id } = pendingAction;

    if (kind === "operator") {
      toggleOperatorStatus(id);
    } else if (kind === "request") {
      if (action === "approve") approveRequest(id);
      if (action === "reject") rejectRequest(id);
    }

    setPendingAction(null);
  };

  const modalTitle = pendingAction
    ? pendingAction.kind === "operator"
      ? pendingAction.action === "activate"
        ? "Activate operator?"
        : "Suspend operator?"
      : pendingAction.action === "approve"
      ? "Approve request?"
      : "Reject request?"
    : "";

  const modalDescription = pendingAction
    ? pendingAction.kind === "operator"
      ? `Are you sure you want to ${pendingAction.action} ${
          pendingAction.name ?? "this operator"
        }?`
      : `Are you sure you want to ${pendingAction.action} this request${
          pendingAction.summary ? `: "${pendingAction.summary}"` : ""
        }?`
    : "";

  const modalConfirmLabel = pendingAction?.action
    ? pendingAction.action.charAt(0).toUpperCase() +
      pendingAction.action.slice(1)
    : "Confirm";

  const operatorColumns: DataTableColumn<Operator>[] = [
    { id: "name", label: "Name" },
    {
      id: "status",
      label: "Status",
      render: (op) => (
        <span
          className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
            op.status === "active"
              ? "bg-[#E6F2EC] text-[#2F6F4E]"
              : op.status === "pending"
              ? "bg-[#FFF7ED] text-[#B45309]"
              : "bg-[#F3F4F6] text-[#374151]"
          }`}
        >
          {op.status}
        </span>
      ),
    },
    {
      id: "actions",
      label: "Actions",
      render: (op) => (
        <div className="flex items-center gap-2">
          <Button variant="outline">View</Button>
          <Button
            variant="secondary"
            onClick={() =>
              setPendingAction({
                kind: "operator",
                action: op.status === "suspended" ? "activate" : "suspend",
                id: op.id,
                name: op.name,
              })
            }
          >
            {op.status === "suspended" ? "Activate" : "Suspend"}
          </Button>
        </div>
      ),
    },
  ];

  const travellerColumns: DataTableColumn<Traveller>[] = [
    { id: "name", label: "Name" },
    { id: "trips", label: "Trips" },
  ];

  const requestColumns: DataTableColumn<Request>[] = [
    { id: "type", label: "Type" },
    { id: "summary", label: "Summary" },
    {
      id: "status",
      label: "Status",
      render: (rq) => (
        <span
          className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
            rq.status === "pending"
              ? "bg-[#FFF7ED] text-[#B45309]"
              : rq.status === "approved"
              ? "bg-[#E6F2EC] text-[#2F6F4E]"
              : "bg-[#F3F4F6] text-[#374151]"
          }`}
        >
          {rq.status}
        </span>
      ),
    },
    {
      id: "actions",
      label: "Actions",
      render: (rq) => (
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() =>
              setPendingAction({
                kind: "request",
                action: "approve",
                id: rq.id,
                summary: rq.summary,
              })
            }
            disabled={rq.status !== "pending"}
          >
            Approve
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              setPendingAction({
                kind: "request",
                action: "reject",
                id: rq.id,
                summary: rq.summary,
              })
            }
            disabled={rq.status !== "pending"}
          >
            Reject
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-white">
      <div className="flex">
        <AdminSidebar active={tab} onSelect={setTab} />
        <main className="flex-1 p-6 space-y-6">
          {tab === "dashboard" && (
            <section className="space-y-6">
              <h1 className="text-2xl font-bold text-[#1C1E1A]">Dashboard</h1>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg border border-[#E5E7EB] p-4">
                  <p className="text-sm text-[#6B7280]">Operators</p>
                  <p className="text-2xl font-bold text-[#1C1E1A]">
                    {operators.length}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E5E7EB] p-4">
                  <p className="text-sm text-[#6B7280]">Travellers</p>
                  <p className="text-2xl font-bold text-[#1C1E1A]">
                    {travellers.length}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E5E7EB] p-4">
                  <p className="text-sm text-[#6B7280]">Pending Requests</p>
                  <p className="text-2xl font-bold text-[#1C1E1A]">
                    {requests.filter((r) => r.status === "pending").length}
                  </p>
                </div>
              </div>
            </section>
          )}

          {tab === "operators" && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#1C1E1A]">Operators</h2>
                <Button variant="secondary">Add Operator</Button>
              </div>
              <DataTable columns={operatorColumns} rows={operators} />
            </section>
          )}

          {tab === "travellers" && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#1C1E1A]">Travellers</h2>
              <DataTable columns={travellerColumns} rows={travellers} />
            </section>
          )}

          {tab === "requests" && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#1C1E1A]">
                Pending Requests
              </h2>
              <DataTable columns={requestColumns} rows={requests} />
            </section>
          )}
        </main>
      </div>

      <ConfirmModal
        open={Boolean(pendingAction)}
        title={modalTitle}
        description={modalDescription}
        confirmLabel={modalConfirmLabel}
        cancelLabel="Cancel"
        onConfirm={handleConfirm}
        onClose={() => setPendingAction(null)}
      />
    </div>
  );
}
