"use client";

import React, { useMemo, useState } from "react";
import {
  Item,
  ItemField,
  ItemsJSON,
  SpecificationsJSON,
} from "@/app/src/constants/insertbyInterface";
import { useRouter } from "next/navigation";


type Props = {
  itemsJSON?: ItemsJSON;
  specificationsJSON?: SpecificationsJSON;
};

export default function NewRecordByInterface({
  itemsJSON,
  specificationsJSON,
}: Props) {
  const isEditMode = itemsJSON?.some(item => !!item.item_id) ?? false;

  /* -------------------- INITIAL STATE -------------------- */

  const initialState = useMemo(() => {
    if (!itemsJSON || itemsJSON.length === 0) {
      return {
        projectName: "",
        date: "",
        file_name:"",
        vendorName: "",
        items: [] as Item[],
      };
    }

  

    return {
      projectName: itemsJSON[0].project_name,
      date: itemsJSON[0].date,
      vendorName: itemsJSON[0].vendor_name,
      items: itemsJSON.map((item) => ({
        item_id: item.item_id,
        item_name: item.item_name,
        make: item.make,
        user_center: item.user_center,
        model: item.model,
        category: item.category,
        price: String(item.price),
        quantity: String(item.quantity),
        file_name:item.file_name,
        currency: item.currency,
        gst:String(item.gst),
        specifications:
          specificationsJSON
            ?.filter((s) =>
              item.item_id
                ? s.item_id === item.item_id // ✅ EDIT MODE
                : s.item_name === item.item_name // ⚠️ CREATE MODE
            )
            .map((s) => ({
              spec_id: s.spec_id,
              item_id: s.item_id,
              value: s.specification,
            })) || [],
      })),
    };
  }, [itemsJSON, specificationsJSON]);

  const [projectName, setProjectName] = useState(initialState.projectName);
  const [date, setDate] = useState(initialState.date);
  const [vendorName, setVendorName] = useState(initialState.vendorName);
  const [file_name,setFileName] = useState(initialState.file_name);
  const [items, setItems] = useState<Item[]>(initialState.items);
  const [collapsed, setCollapsed] = useState<boolean[]>(
    initialState.items.map(() => false)
  );
  const router = useRouter();

const [isSubmitting, setIsSubmitting] = useState(false);
const [modal, setModal] = useState<{
  open: boolean;
  success: boolean;
  message: string;
}>({
  open: false,
  success: false,
  message: "",
});


  /* -------------------- ITEM HANDLERS -------------------- */

  const addNewItem = () => {
    setItems((prev) => [
      ...prev,
      {
        item_name: "",
        file_name:"",
        make: "",
        model: "",
        user_center: "",
        category: "",
        price: "",
        quantity: "",
        currency: "",
        gst:"",
        specifications: [{ value: "" }],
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

  const updateItem = (index: number, field: ItemField, value: string) => {
    setItems((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  /* ---------------- SPECIFICATION HANDLERS ---------------- */

  const addSpecification = (itemIndex: number) => {
    setItems((prev) => {
      const next = [...prev];
      next[itemIndex] = {
        ...next[itemIndex],
        specifications: [...next[itemIndex].specifications, { value: "" }],
      };
      return next;
    });
  };

  const removeSpecification = (itemIndex: number, specIndex: number) => {
    setItems((prev) => {
      const next = [...prev];
      next[itemIndex] = {
        ...next[itemIndex],
        specifications: next[itemIndex].specifications.filter(
          (_, i) => i !== specIndex
        ),
      };
      return next;
    });
  };

  const updateSpecification = (
    itemIndex: number,
    specIndex: number,
    value: string
  ) => {
    setItems((prev) => {
      const next = [...prev];
      const specs = [...next[itemIndex].specifications];
      specs[specIndex] = { ...specs[specIndex], value };
      next[itemIndex] = { ...next[itemIndex], specifications: specs };
      return next;
    });
  };

  /* -------------------- SUBMIT -------------------- */

  const generateAndLogJSON = async () => {
    try {
      setIsSubmitting(true);
  
      const itemsJSONOutput: ItemsJSON = items.map((item) => ({
        item_id: item.item_id,
        project_name: projectName,
        date,
        user_center: item.user_center || "",
        vendor_name: vendorName,
        item_name: item.item_name,
        file_name: file_name,
        make: item.make,
        model: item.model,
        category: item.category,
        price: item.price,
        quantity: item.quantity,
        currency: item.currency,
        gst: item.gst,
      }));
  
      const specificationsJSONOutput: SpecificationsJSON = items.flatMap(
        (item) =>
          item.specifications
            .filter((s) => s.value.trim() !== "")
            .map((s) => ({
              spec_id: s.spec_id,
              item_id: item.item_id,
              item_name: item.item_id ? undefined : item.item_name,
              specification: s.value,
            }))
      );
  
      const res = await fetch(
        isEditMode ? "/api/product/update" : "/api/product/insertData",
        {
          method: isEditMode ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            itemsJSONOutput,
            specificationsJSONOutput,
          }),
        }
      );
  
      if (!res.ok) {
        throw new Error("Failed to save record");
      }

      console.log(itemsJSONOutput, specificationsJSONOutput);
  
      setModal({
        open: true,
        success: true,
        message: isEditMode
          ? "Record updated successfully!"
          : "Record inserted successfully!",
      });
  
      // redirect after short delay
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (err) {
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
          {isEditMode ? "Update Purchase Record" : "New Purchase Record"}
        </h1>

        <div className="rounded-3xl bg-white/50 backdrop-blur-xl border p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input label="Project Name" value={projectName} onChange={setProjectName}  />
          <Input label="Date" type="date" value={date} onChange={setDate}  />
          <Input label="Vendor Name" value={vendorName} onChange={setVendorName}  />
          <Input label="File Name" value={file_name?? ""} onChange={setFileName}  />
        </div>

        <div className="space-y-10">
          {items.map((item, itemIndex) => (
            <div key={itemIndex} className="rounded-3xl bg-white/60 backdrop-blur-xl border p-8 space-y-8">
              <div className="flex justify-between items-center gap-4">
                <h2 className="text-lg font-medium">
                  Item {itemIndex + 1}
                </h2>
                <div className="flex gap-4">
                  <button onClick={() => toggleCollapse(itemIndex)} className="text-sm text-emerald-600 hover:underline">
                    {collapsed[itemIndex] ? "Expand" : "Minimize"}
                  </button>
                  <button onClick={() => removeItem(itemIndex)} className="text-sm text-rose-600 hover:underline">
                    Remove Item
                  </button>
                </div>
              </div>

              {!collapsed[itemIndex] && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Input label="Item Name" value={item.item_name} onChange={(v) => updateItem(itemIndex, "item_name", v)} />
                    <Input label="User Center" value={item.user_center?? ""} onChange={(v) => updateItem(itemIndex, "user_center", v)} />
                    <Input label="Make" value={item.make} onChange={(v) => updateItem(itemIndex, "make", v)} />
                    <Input label="Model" value={item.model} onChange={(v) => updateItem(itemIndex, "model", v)} />
                    <Input label="Category" value={item.category} onChange={(v) => updateItem(itemIndex, "category", v)} />
                    <Input label="Price" value={item.price} onChange={(v) => updateItem(itemIndex, "price", v)} />
                    <Input label="Quantity" value={item.quantity} onChange={(v) => updateItem(itemIndex, "quantity", v)} />
                    <Input label="GST" value={item.gst} onChange={(v) => updateItem(itemIndex, "gst", v)} />
                    <Input label="Currency" value={item.currency} onChange={(v) => updateItem(itemIndex, "currency", v)} />
                  </div>

                  <div className="space-y-4">
                    {item.specifications.map((spec, specIndex) => (
                      <div key={specIndex}>
                        <textarea
                          value={spec.value}
                          onChange={(e) =>
                            updateSpecification(itemIndex, specIndex, e.target.value)
                          }
                          rows={4}
                          className="w-full rounded-xl border px-4 py-3"
                        />
                        <button
                          onClick={() => removeSpecification(itemIndex, specIndex)}
                          className="text-sm text-rose-600 hover:underline"
                        >
                          Remove Specification
                        </button>
                      </div>
                    ))}
                    <button onClick={() => addSpecification(itemIndex)} className="text-emerald-600">
                      + Add Specification
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6">
          <button onClick={addNewItem} className="rounded-2xl bg-emerald-600 px-8 py-3 text-white">
            + Add Item
          </button>
          <button
  onClick={generateAndLogJSON}
  disabled={isSubmitting}
  className={`rounded-2xl px-8 py-3 text-white flex items-center gap-3
    ${isSubmitting ? "bg-slate-400 cursor-not-allowed" : "bg-slate-800"}
  `}
>
  {isSubmitting && (
    <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
  )}
  {isSubmitting ? "Saving..." : "Save"}
</button>

        </div>
      </div>

      {modal.open && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
    <div className="bg-white rounded-2xl p-8 w-full max-w-md text-center space-y-4 shadow-xl">
      <h2
        className={`text-2xl font-semibold ${
          modal.success ? "text-emerald-600" : "text-rose-600"
        }`}
      >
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
