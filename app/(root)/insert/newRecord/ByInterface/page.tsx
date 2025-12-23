"use client";

import React, { useMemo, useState } from "react";
import {
  Item,
  ItemField,
  ItemsJSON,
  SpecificationsJSON,
} from "@/app/src/constants/insertbyInterface";

type Props = {
  itemsJSON?: ItemsJSON;
  specificationsJSON?: SpecificationsJSON;
};

export default function NewRecordByInterface({
  itemsJSON,
  specificationsJSON,
}: Props) {
  const isEditMode = Boolean(itemsJSON && itemsJSON.length > 0);

  const initialState = useMemo(() => {
    if (!itemsJSON || itemsJSON.length === 0) {
      return {
        projectName: "",
        date: "",
        vendorName: "",
        items: [] as Item[],
      };
    }

    return {
      projectName: itemsJSON[0].project_name,
      date: itemsJSON[0].date,
      vendorName: itemsJSON[0].vendor_name,
      items: itemsJSON.map((item) => ({
        item_name: item.item_name,
        make: item.make,
        model: item.model,
        category: item.category,
        price: String(item.price),
        quantity: String(item.quantity),
        currency: item.currency,
        specifications:
          specificationsJSON
            ?.filter((s) => s.item_name === item.item_name)
            .map((s) => ({ value: s.specification })) || [],
      })),
    };
  }, [itemsJSON, specificationsJSON]);

  const [projectName, setProjectName] = useState(initialState.projectName);
  const [date, setDate] = useState(initialState.date);
  const [vendorName, setVendorName] = useState(initialState.vendorName);
  const [items, setItems] = useState<Item[]>(initialState.items);
  const [collapsed, setCollapsed] = useState<boolean[]>(() =>
    initialState.items.map(() => false)
  );

  const addNewItem = () => {
    setItems((prev) => [
      ...prev,
      {
        item_name: "",
        make: "",
        model: "",
        category: "",
        price: "",
        quantity: "",
        currency: "",
        specifications: [{ value: "" }],
      },
    ]);
    setCollapsed((prev) => [...prev, false]);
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

  const updateSpecification = (
    itemIndex: number,
    specIndex: number,
    value: string
  ) => {
    setItems((prev) => {
      const next = [...prev];
      const specs = [...next[itemIndex].specifications];
      specs[specIndex] = { value };
      next[itemIndex] = { ...next[itemIndex], specifications: specs };
      return next;
    });
  };

  const generateAndLogJSON = () => {
    const itemsJSONOutput = items.map((item) => ({
      project_name: projectName,
      date,
      vendor_name: vendorName,
      item_name: item.item_name,
      make: item.make,
      model: item.model,
      category: item.category,
      price: Number(item.price),
      quantity: Number(item.quantity),
      currency: item.currency,
    }));

    const specificationsJSONOutput = items.flatMap((item) =>
      item.specifications
        .filter((s) => s.value.trim() !== "")
        .map((s) => ({
          item_name: item.item_name,
          specification: s.value,
        }))
    );

    console.log(itemsJSONOutput);
    console.log(specificationsJSONOutput);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-white to-emerald-100 px-6 py-16">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-semibold text-gray-900">
            {isEditMode ? "Update Purchase Record" : "New Purchase Record"}
          </h1>
        </div>

        <div className="rounded-3xl bg-white/50 backdrop-blur-xl border p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input label="Project Name" value={projectName} onChange={setProjectName} disabled={isEditMode} />
          <Input label="Date" type="date" value={date} onChange={setDate} disabled={isEditMode} />
          <Input label="Vendor Name" value={vendorName} onChange={setVendorName} disabled={isEditMode} />
        </div>

        <div className="space-y-10">
          {items.map((item, itemIndex) => (
            <div key={itemIndex} className="rounded-3xl bg-white/60 backdrop-blur-xl border p-8 space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-gray-800">
                  Item {itemIndex + 1}
                </h2>
                <button
                  onClick={() => toggleCollapse(itemIndex)}
                  className="text-sm text-emerald-600 hover:underline"
                >
                  {collapsed[itemIndex] ? "Expand" : "Minimize"}
                </button>
              </div>

              {!collapsed[itemIndex] && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Input label="Item Name" value={item.item_name} onChange={(v) => updateItem(itemIndex, "item_name", v)} />
                    <Input label="Make" value={item.make} onChange={(v) => updateItem(itemIndex, "make", v)} />
                    <Input label="Model" value={item.model} onChange={(v) => updateItem(itemIndex, "model", v)} />
                    <Input label="Category" value={item.category} onChange={(v) => updateItem(itemIndex, "category", v)} />
                    <Input label="Price" value={item.price} onChange={(v) => updateItem(itemIndex, "price", v)} />
                    <Input label="Quantity" value={item.quantity} onChange={(v) => updateItem(itemIndex, "quantity", v)} />
                    <Input label="Currency" value={item.currency} onChange={(v) => updateItem(itemIndex, "currency", v)} />
                  </div>

                  <div className="space-y-4">
                    {item.specifications.map((spec, specIndex) => (
                      <textarea
                      key={specIndex}
                      value={spec.value}
                      onChange={(e) => updateSpecification(itemIndex, specIndex, e.target.value)}
                      rows={5} // minimum 5 lines
                      className="w-full resize-none rounded-xl border px-4 py-3 leading-relaxed"
                      onInput={(e) => {
                        const el = e.currentTarget;
                        el.style.height = "auto";
                        el.style.height = `${el.scrollHeight}px`;
                      }}
                    />
                    ))}

                    <button
                      onClick={() => addSpecification(itemIndex)}
                      className="text-emerald-600"
                    >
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
          <button onClick={generateAndLogJSON} className="rounded-2xl bg-slate-800 px-8 py-3 text-white">
            Generate & Log JSON
          </button>
        </div>
      </div>
    </div>
  );
}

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
