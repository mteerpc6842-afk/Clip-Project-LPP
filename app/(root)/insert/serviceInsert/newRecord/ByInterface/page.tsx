"use client";

import React, { useMemo, useState } from "react";
import { Manpower, ManpowerJSON } from "@/app/src/constants/ManpowerInterface";
import { useRouter } from "next/navigation";

type Props = {
  manpowerJSON?: ManpowerJSON;
};

export default function NewManpowerByInterface({ manpowerJSON }: Props) {
  const isEditMode = manpowerJSON?.some((m) => !!m.item_id) ?? false;

  /* -------------------- INITIAL STATE -------------------- */

  const initialState = useMemo(() => {
    if (!manpowerJSON || manpowerJSON.length === 0) {
      return {
        date: "",
        file_name: "",
        manpower: [] as Manpower[],
      };
    }

    return {
      date: manpowerJSON[0].date,
      manpower: manpowerJSON.map((m) => ({
        item_id: m.item_id,
        post: m.post ?? "",
        file_name: m.file_name ?? "",
        position: m.position ?? "",
        no_of_officials: m.no_of_officials ?? "",
        salary: m.salary ?? "",
        date: m.date ?? "",
        tax: m.tax ?? "",
        qualifications: m.qualifications ?? "",
      })),
    };
  }, [manpowerJSON]);

  const [date, setDate] = useState(initialState.date);
  const [manpower, setManpower] = useState<Manpower[]>(initialState.manpower);
  const [file_name,setFileName] = useState(initialState.file_name);
  const [collapsed, setCollapsed] = useState<boolean[]>(
    initialState.manpower.map(() => false)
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

  /* -------------------- ROW HANDLERS -------------------- */

  const addNewRow = () => {
    setManpower((prev) => [
      ...prev,
      { post: "", position: "", no_of_officials: "", salary: "", date, tax: "", qualifications: "" },
    ]);
    setCollapsed((prev) => [...prev, false]);
  };

  const removeRow = (index: number) => {
    setManpower((prev) => prev.filter((_, i) => i !== index));
    setCollapsed((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleCollapse = (index: number) => {
    setCollapsed((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const updateRow = (index: number, field: keyof Manpower, value: string) => {
    setManpower((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  /* -------------------- SUBMIT -------------------- */

  const submitManpower = async () => {
    try {
      setIsSubmitting(true);

      const manpowerJSONOutput: ManpowerJSON = manpower.map((m) => ({
        item_id: m.item_id,
        post: m.post,
        file_name,
        position: m.position,
        no_of_officials: m.no_of_officials,
        salary: m.salary,
        date: m.date ?? date,
        tax: m.tax,
        qualifications: m.qualifications,
      }));

      const res = await fetch(
        isEditMode ? "/api/manpower/update" : "/api/manpower/insertData",
        {
          method: isEditMode ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ manpowerJSONOutput }),
        }
      );

      if (!res.ok) throw new Error("Failed to save record");

      setModal({
        open: true,
        success: true,
        message: isEditMode
          ? "Manpower record updated successfully!"
          : "Manpower record inserted successfully!",
      });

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
          {isEditMode ? "Update Manpower Record" : "New Manpower Record"}
        </h1>

        <div className="rounded-3xl bg-white/50 backdrop-blur-xl border p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label="Date" type="date" value={date || ""} onChange={setDate} />
          <Input label="File Name" value={file_name || ""} onChange={setFileName} />
        </div>

        <div className="space-y-10">
          {manpower.map((row, index) => (
            <div key={index} className="rounded-3xl bg-white/60 backdrop-blur-xl border p-8 space-y-6">
              <div className="flex justify-between items-center gap-4">
                <h2 className="text-lg font-medium">Row {index + 1}</h2>
                <div className="flex gap-4">
                  <button onClick={() => toggleCollapse(index)} className="text-sm text-emerald-600 hover:underline">
                    {collapsed[index] ? "Expand" : "Minimize"}
                  </button>
                  <button onClick={() => removeRow(index)} className="text-sm text-rose-600 hover:underline">
                    Remove Row
                  </button>
                </div>
              </div>

              {!collapsed[index] && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Input label="Post" value={row.post ?? ""} onChange={(v) => updateRow(index, "post", v)} />
                  <Input label="Position" value={row.position ?? ""} onChange={(v) => updateRow(index, "position", v)} />
                  <Input label="No. of Officials" value={row.no_of_officials ?? ""} onChange={(v) => updateRow(index, "no_of_officials", v)} />
                  <Input label="Salary" value={row.salary ?? ""} onChange={(v) => updateRow(index, "salary", v)} />
                  <Input label="Tax" value={row.tax ?? ""} onChange={(v) => updateRow(index, "tax", v)} />
                  <Input label="Qualifications" value={row.qualifications ?? ""} onChange={(v) => updateRow(index, "qualifications", v)} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6">
          <button onClick={addNewRow} className="rounded-2xl bg-emerald-600 px-8 py-3 text-white">
            + Add Row
          </button>

          <button
            onClick={submitManpower}
            disabled={isSubmitting}
            className={`rounded-2xl px-8 py-3 text-white flex items-center gap-3 ${isSubmitting ? "bg-slate-400 cursor-not-allowed" : "bg-slate-800"}`}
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
