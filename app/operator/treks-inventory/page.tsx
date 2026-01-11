"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Tabs, Tab, Box } from "@mui/material";
import { AddRounded } from "@mui/icons-material";
import { Button } from "@/app/components/ui/Button";
import { DataTable, DataTableColumn } from "@/app/components/ui/Table";
import { featuredTreks, Trek } from "@/app/data/treks";
import { inventoryData, InventoryItem } from "@/app/data/inventory";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 2 }}>{children}</Box>}
    </div>
  );
}

export default function TreksInventoryPage() {
  const router = useRouter();
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const trekColumns: DataTableColumn<Trek>[] = useMemo(
    () => [
      { id: "name", label: "Trek Name" },
      { id: "location", label: "Location" },
      { id: "duration", label: "Duration" },
      {
        id: "difficulty",
        label: "Difficulty",
        render: (row) => (
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
              row.difficulty === "Easy"
                ? "bg-[#E6F2EC] text-[#2F6F4E]"
                : row.difficulty === "Moderate"
                ? "bg-[#FFF7ED] text-[#B45309]"
                : row.difficulty === "Hard"
                ? "bg-[#FEE2E2] text-[#DC2626]"
                : "bg-[#F3E8FF] text-[#7C3AED]"
            }`}
          >
            {row.difficulty}
          </span>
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
        id: "rating",
        label: "Rating",
        align: "center",
        render: (row) => (
          <span className="font-semibold text-[#1C1E1A]">
            {row.rating.toFixed(1)} ⭐
          </span>
        ),
      },
      {
        id: "actions",
        label: "Actions",
        render: (row) => (
          <Button
            variant="outline"
            className="px-4 py-2 text-sm"
            onClick={() => router.push(`/treks/${row.id}`)}
          >
            View
          </Button>
        ),
      },
    ],
    [router]
  );

  const inventoryColumns: DataTableColumn<InventoryItem>[] = useMemo(
    () => [
      { id: "name", label: "Item Name" },
      {
        id: "category",
        label: "Category",
        render: (row) => (
          <span className="text-sm text-[#6B7280] capitalize">
            {row.category.replace("-", " ")}
          </span>
        ),
      },
      {
        id: "total",
        label: "Total",
        align: "center",
        render: (row) => <span className="font-semibold">{row.total}</span>,
      },
      {
        id: "booked",
        label: "Booked",
        align: "center",
        render: (row) => (
          <span className="font-semibold text-[#FFA500]">{row.booked}</span>
        ),
      },
      {
        id: "available",
        label: "Available",
        align: "center",
        render: (row) => (
          <span className="font-semibold text-[#2F6F4E]">{row.available}</span>
        ),
      },
      {
        id: "condition",
        label: "Condition",
        render: (row) => (
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
              row.condition === "new"
                ? "bg-[#E6F2EC] text-[#2F6F4E]"
                : row.condition === "good"
                ? "bg-[#DCF5F0] text-[#0F766E]"
                : row.condition === "fair"
                ? "bg-[#FFF7ED] text-[#B45309]"
                : "bg-[#FEE2E2] text-[#DC2626]"
            }`}
          >
            {row.condition.charAt(0).toUpperCase() +
              row.condition.slice(1).replace("-", " ")}
          </span>
        ),
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
            Treks & Inventory
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
            Manage Treks & Equipment
          </h1>
          <p className="text-[#6B7280] mt-1">
            View your treks and manage equipment inventory.
          </p>
        </div>

        {/* Tabs */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
          <Box sx={{ borderBottom: 1, borderColor: "#E5E7EB" }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="treks and inventory tabs"
              sx={{
                "& .MuiTab-root": {
                  color: "#6B7280",
                  fontWeight: 600,
                  textTransform: "none",
                  fontSize: "1rem",
                  py: 2,
                  px: 3,
                  "&.Mui-selected": {
                    color: "#2F6F4E",
                  },
                },
                "& .MuiTabs-indicator": {
                  backgroundColor: "#2F6F4E",
                  height: 3,
                },
              }}
            >
              <Tab label="Treks" id="tab-0" aria-controls="tabpanel-0" />
              <Tab label="Inventory" id="tab-1" aria-controls="tabpanel-1" />
            </Tabs>
          </Box>

          <Box sx={{ p: 4 }}>
            <TabPanel value={tabValue} index={0}>
              <div className="space-y-4">
                <Button
                  variant="outline"
                  className="px-6 py-3 flex items-center gap-2"
                  onClick={() => router.push("/operator/treks/add")}
                >
                  <AddRounded className="w-5 h-5" />
                  Add Trek
                </Button>
                <DataTable
                  columns={trekColumns}
                  rows={featuredTreks}
                  paginated
                  initialRowsPerPage={10}
                  emptyMessage="No treks found"
                />
              </div>
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
              <div className="space-y-4">
                <Button
                  variant="outline"
                  className="px-6 py-3 flex items-center gap-2"
                  onClick={() => router.push("/operator/inventory/add")}
                >
                  <AddRounded className="w-5 h-5" />
                  Add Inventory
                </Button>
                <DataTable
                  columns={inventoryColumns}
                  rows={inventoryData}
                  paginated
                  initialRowsPerPage={10}
                  emptyMessage="No inventory items found"
                />
              </div>
            </TabPanel>
          </Box>
        </div>
      </div>
    </div>
  );
}
