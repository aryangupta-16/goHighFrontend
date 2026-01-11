"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { Toast } from "@/app/components/ui/Toast";
import { inventoryData } from "@/app/data/inventory";

interface FormData {
  itemId: string;
  itemName: string;
  category: string;
  quantity: string;
  unitPrice: string;
  condition: string;
  notes: string;
}

const categories = [
  { value: "tent", label: "Tent" },
  { value: "backpack", label: "Backpack" },
  { value: "sleeping-bag", label: "Sleeping Bag" },
  { value: "rope", label: "Rope" },
  { value: "stove", label: "Stove" },
  { value: "other", label: "Other" },
];

const conditions = [
  { value: "new", label: "New" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "needs-repair", label: "Needs Repair" },
];

export default function AddInventoryPage() {
  const router = useRouter();
  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    itemId: "",
    itemName: "",
    category: "",
    quantity: "",
    unitPrice: "",
    condition: "good",
    notes: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.itemName || !formData.category || !formData.quantity) {
      alert("Please fill in all required fields");
      return;
    }
    // Handle form submission
    console.log("Inventory form submitted:", formData);
    setShowToast(true);
    setTimeout(() => {
      router.push("/operator/treks-inventory");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <Toast
        message="Equipment added to inventory successfully!"
        variant="success"
        isOpen={showToast}
        onClose={() => setShowToast(false)}
        duration={2000}
      />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
            Add Inventory
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
            Add Equipment to Inventory
          </h1>
          <p className="text-[#6B7280] mt-1">
            Add new equipment items to your inventory.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E5E7EB] bg-white p-8 space-y-6"
        >
          {/* Item Name */}
          <div>
            <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
              Item Name *
            </label>
            <Input
              type="text"
              name="itemName"
              value={formData.itemName}
              onChange={handleInputChange}
              placeholder="e.g., 2-Person Tent"
              required
            />
            <p className="text-xs text-[#6B7280] mt-1">
              Name of the equipment item
            </p>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-transparent text-[#1C1E1A] bg-white"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-[#6B7280] mt-1">Type of equipment</p>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
              Quantity *
            </label>
            <Input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleInputChange}
              placeholder="e.g., 10"
              min="1"
              required
            />
            <p className="text-xs text-[#6B7280] mt-1">Total number of items</p>
          </div>

          {/* Unit Price */}
          <div>
            <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
              Unit Price (₹)
            </label>
            <Input
              type="number"
              name="unitPrice"
              value={formData.unitPrice}
              onChange={handleInputChange}
              placeholder="e.g., 5000"
              min="0"
            />
            <p className="text-xs text-[#6B7280] mt-1">
              Price per unit for accounting
            </p>
          </div>

          {/* Condition */}
          <div>
            <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
              Condition
            </label>
            <select
              name="condition"
              value={formData.condition}
              onChange={handleInputChange}
              className="w-full px-4 py-2 rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-transparent text-[#1C1E1A] bg-white"
            >
              {conditions.map((cond) => (
                <option key={cond.value} value={cond.value}>
                  {cond.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-[#6B7280] mt-1">
              Current condition of the equipment
            </p>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="Any special notes or details..."
              className="w-full px-4 py-2 rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-transparent text-[#1C1E1A]"
              rows={4}
            />
            <p className="text-xs text-[#6B7280] mt-1">
              Maintenance notes, serial numbers, etc.
            </p>
          </div>

          {/* Summary */}
          {formData.itemName && formData.category && (
            <div className="p-4 rounded-xl bg-[#E6F2EC] border border-[#2F6F4E] space-y-2">
              <p className="text-sm text-[#6B7280]">Summary</p>
              <div className="text-sm text-[#1C1E1A] space-y-1">
                <p>
                  <strong>Item:</strong> {formData.itemName}
                </p>
                <p>
                  <strong>Category:</strong>{" "}
                  {categories.find((c) => c.value === formData.category)?.label}
                </p>
                <p>
                  <strong>Quantity:</strong> {formData.quantity || "0"}
                </p>
                {formData.unitPrice && (
                  <p>
                    <strong>Total Value:</strong> ₹
                    {(
                      parseInt(formData.quantity || "0") *
                      parseInt(formData.unitPrice || "0")
                    ).toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              className="flex-1 py-3"
              type="button"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button className="flex-1 py-3" type="submit">
              Add to Inventory
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
