"use client";

import dynamic from "next/dynamic";

const OperatorDashboard = dynamic(
  () => import("@/app/components/operator/OperatorDashboard"),
  { ssr: false }
);

export default function OperatorDashboardPage() {
  return (
    <main className="min-h-screen">
      <OperatorDashboard />
    </main>
  );
}
