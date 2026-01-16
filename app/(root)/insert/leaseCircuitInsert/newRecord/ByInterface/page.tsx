"use client";

import React, { useMemo, useState } from "react";
import {
  LeaseCircuitItem,
  LeaseCircuitItemField,
  LeaseCircuitItemsJSON,
  LeaseCircuitSpecificationsJSON,
} from "@/app/src/constants/LeaseCircuitInterface";
import { useRouter } from "next/navigation";

type Props = {
  itemsJSON?: LeaseCircuitItemsJSON;
  specificationsJSON?: LeaseCircuitSpecificationsJSON; // received once
};

export default function LeaseCircuitNewRecordByInterface({
  itemsJSON,
  specificationsJSON = [],
}: Props) {
  const isEditMode = itemsJSON?.some((item) => !!item.item_id) ?? false;

  /* -------------------- INITIAL STATE -------------------- */
  const initialState = useMemo(() => {
    if (!itemsJSON || itemsJSON.length === 0) {
      return {
        projectName: "",
        file_name: "",
        date: "",
        vendorName: "",
        items: [] as LeaseCircuitItem[],
      };
    }

    return {
      projectName: itemsJSON[0].project_name,
      date: itemsJSON[0].date,
      vendorName: itemsJSON[0].vendor_name ?? "",
      file_name: itemsJSON[0].file_name ?? "",
      items: itemsJSON.map((item) => ({
        ...item,
        specifications: specificationsJSON.map((s) => ({
          spec_id: s.spec_id,
          value: s.specification,
        })),
      })),
    };
  }, [itemsJSON, specificationsJSON]);

  const [projectName, setProjectName] = useState(initialState.projectName);
  const [date, setDate] = useState(initialState.date);
  const [vendorName, setVendorName] = useState(initialState.vendorName);
  const [file_name,setFileName] = useState(initialState.file_name);
  const [items, setItems] = useState<LeaseCircuitItem[]>(initialState.items);
  const [collapsed, setCollapsed] = useState<boolean[]>(
    initialState.items.map(() => false)
  );
  const [specs, setSpecs] = useState(
    specificationsJSON.map((s) => ({ ...s })) // editable copy of top-level specs
  );

  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modal, setModal] = useState({
    open: false,
    success: false,
    message: "",
  });

  /* -------------------- ITEM HANDLERS -------------------- */
  const addNewItem = () => {
    setItems((prev) => [
      ...prev,
      {
        currency: "",
        from_location: "",
        to_location: "",
        user_center:"",
        bandwidth: "",
        no_of_circuits: "",
        one_time_charges: "",
        annual_recurring_charges: "",
        gst: "",
        mode_of_tender: "",
        specifications: specs.map((s) => ({ value: s.specification })),
      },
    ]);
    setCollapsed((prev) => [...prev, false]);
  };

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
    setCollapsed((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleCollapse = (index: number) => {
    setCollapsed((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const updateItem = (
    index: number,
    field: LeaseCircuitItemField,
    value: string
  ) => {
    setItems((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  /* -------------------- SPEC HANDLERS -------------------- */

  /* -------------------- SPEC HANDLERS -------------------- */

// Add a new spec to top-level specs array
const addSpecification = () => {
  setSpecs((prev) => [
    ...prev,
    { spec_id: undefined, item_id: undefined, to_location: "", specification: "" },
  ]);
};

// Remove a spec from top-level specs array
const removeSpecification = (index: number) => {
  setSpecs((prev) => prev.filter((_, i) => i !== index));
};

// Update a spec in top-level specs array
const updateSpec = (index: number, value: string) => {
  setSpecs((prev) => {
    const next = [...prev];
    next[index] = { ...next[index], specification: value };
    return next;
  });
};


  /* -------------------- SUBMIT -------------------- */
  const generateAndLogJSON = async () => {
    try {
      setIsSubmitting(true);

      const itemsJSONOutput: LeaseCircuitItemsJSON = items.map((item) => ({
        item_id: item.item_id,
        project_name: projectName,
        date,
        file_name,
        vendor_name: vendorName,
        currency: item.currency,
        user_center:item.user_center,
        from_location: item.from_location,
        to_location: item.to_location,
        bandwidth: item.bandwidth,
        no_of_circuits: item.no_of_circuits,
        one_time_charges: item.one_time_charges,
        annual_recurring_charges: item.annual_recurring_charges,
        gst: item.gst,
        mode_of_tender: item.mode_of_tender
      }));

      const LeaseCircuitSpecificationsJSONOutput: LeaseCircuitSpecificationsJSON =
  items.flatMap((item) =>
    specs
      .filter((s) => s.specification.trim() !== "")
      .map((s) => ({
        spec_id: s.spec_id,
        item_id: item.item_id,
        to_location: item.to_location,
        specification: s.specification,
      }))
  );

  const res = await fetch(
    isEditMode ? "/api/circuit/update" : "/api/circuit/insertData",
    {
      method: isEditMode ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        itemsJSONOutput,
        LeaseCircuitSpecificationsJSONOutput, 
      }),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to save record");
  }


      console.log(itemsJSONOutput, LeaseCircuitSpecificationsJSONOutput);

      setModal({
        open: true,
        success: true,
        message: isEditMode
          ? "Record updated successfully!"
          : "Record inserted successfully!",
      });

      setTimeout(() => router.push("/"), 2000);
    } catch {
      setModal({
        open: true,
        success: false,
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* -------------------- UI -------------------- */
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-white to-emerald-100 px-6 py-16">
      <div className="max-w-6xl mx-auto space-y-12">
        <h1 className="text-center text-4xl font-semibold">
          {isEditMode ? "Update Lease Circuit Record" : "New Lease Circuit Record"}
        </h1>

        {/* Project Info */}
        <div className="rounded-3xl bg-white/50 backdrop-blur-xl border p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input label="Project Name" value={projectName} onChange={setProjectName} />
          <Input label="Date" type="date" value={date} onChange={setDate} />
          <Input label="Vendor Name" value={vendorName} onChange={setVendorName} />
          <Input label="File Name" value={file_name} onChange={setFileName} />
        </div>

        {/* Specifications (shown once) */}
<div className="rounded-3xl bg-white/50 backdrop-blur-xl border p-8 space-y-4">
  <h2 className="text-lg font-medium">Specifications</h2>

  {specs.map((spec, index) => (
    <div key={index} className="flex items-start gap-2">
      <textarea
        value={spec.specification}
        onChange={(e) => updateSpec(index, e.target.value)}
        rows={3}
        className="w-full rounded-xl border px-4 py-3"
      />
      <button
        onClick={() => removeSpecification(index)}
        className="text-rose-600 hover:underline"
      >
        Remove
      </button>
    </div>
  ))}

  <div className="flex justify-end mt-2">
    <button
      onClick={addSpecification}
      className="text-sm text-emerald-600 hover:underline"
    >
      + Add Specification
    </button>
  </div>
</div>

        



        {/* Items */}
        <div className="space-y-10">
          {items.map((item, itemIndex) => (
            <div
              key={itemIndex}
              className="rounded-3xl bg-white/60 backdrop-blur-xl border p-8 space-y-8"
            >
              <div className="flex justify-between items-center gap-4">
                <h2 className="text-lg font-medium">Circuit {itemIndex + 1}</h2>
                <div className="flex gap-4">
                  <button
                    onClick={() => toggleCollapse(itemIndex)}
                    className="text-sm text-emerald-600 hover:underline"
                  >
                    {collapsed[itemIndex] ? "Expand" : "Minimize"}
                  </button>
                  <button
                    onClick={() => removeItem(itemIndex)}
                    className="text-sm text-rose-600 hover:underline"
                  >
                    Remove Circuit
                  </button>
                </div>
              </div>

              {!collapsed[itemIndex] && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Input
                    label="From Location"
                    value={item.from_location || ''}
                    onChange={(v) => updateItem(itemIndex, "from_location", v)}
                  />
                  <Input
                    label="To Location"
                    value={item.to_location}
                    onChange={(v) => updateItem(itemIndex, "to_location", v)}
                  />
                   <Input
                    label="User Center"
                    value={item.user_center ?? ""}
                    onChange={(v) => updateItem(itemIndex, "user_center", v)}
                  />
                  <Input
                    label="Bandwidth"
                    value={item.bandwidth ?? ""}
                    onChange={(v) => updateItem(itemIndex, "bandwidth", v)}
                  />
                  <Input
                    label="No. of Circuits"
                    value={item.no_of_circuits ?? ""}
                    onChange={(v) => updateItem(itemIndex, "no_of_circuits", v)}
                  />
                  <Input
                    label="One Time Charges"
                    value={item.one_time_charges ?? ""}
                    onChange={(v) => updateItem(itemIndex, "one_time_charges", v)}
                  />
                  <Input
                    label="Annual Recurring Charges"
                    value={item.annual_recurring_charges ?? ""}
                    onChange={(v) => updateItem(itemIndex, "annual_recurring_charges", v)}
                  />
                  <Input
                    label="GST"
                    value={item.gst ?? ""}
                    onChange={(v) => updateItem(itemIndex, "gst", v)}
                  />
                  <Input
                    label="Currency"
                    value={item.currency || ''}
                    onChange={(v) => updateItem(itemIndex, "currency", v)}
                  />
                  <Input
                    label="Mode of Tender"
                    value={item.mode_of_tender ?? ""}
                    onChange={(v) => updateItem(itemIndex, "mode_of_tender", v)}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-6">
          <button
            onClick={addNewItem}
            className="rounded-2xl bg-emerald-600 px-8 py-3 text-white"
          >
            + Add Circuit
          </button>
          <button
            onClick={generateAndLogJSON}
            disabled={isSubmitting}
            className={`rounded-2xl px-8 py-3 text-white flex items-center gap-3
              ${isSubmitting ? "bg-slate-400 cursor-not-allowed" : "bg-slate-800"}`}
          >
            {isSubmitting && (
              <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      {/* Modal */}
      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md text-center space-y-4 shadow-xl">
            <h2 className={`text-2xl font-semibold ${modal.success ? "text-emerald-600" : "text-rose-600"}`}>
              {modal.success ? "Success" : "Error"}
            </h2>
            <p className="text-gray-700">{modal.message}</p>
            {!modal.success && (
              <button
                onClick={() => setModal({ ...modal, open: false })}
                className="mt-4 rounded-xl bg-slate-800 px-6 py-2 text-white"
              >
                Close
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------- INPUT -------------------- */
function Input({
  label,
  value,
  onChange,
  type = "text",
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border px-4 py-3"
      />
    </div>
  );
}
