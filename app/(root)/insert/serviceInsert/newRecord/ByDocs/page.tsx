"use client";

import { saveRecord } from "@/app/utils/manpowerIndexedDB";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import UploadExcelCards from "@/components/insert/viaDoc/uploadManpowerExcel";

function NewManpowerByDocs() {
  const router = useRouter();

  const [manpowerExcel, setManpowerExcel] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const canSubmit = !!manpowerExcel;

  const resetFiles = () => {
    setManpowerExcel(null);
  };

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);

    try {
      const formData = new FormData();
      if (manpowerExcel) {
        formData.append("manpowerFile", manpowerExcel);
      }

      const response = await fetch("/api/manpower/parseExcelData", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload manpower Excel");
      }

      const { manpowerJSON } = await response.json();
      console.log("Parsed manpower:", manpowerJSON);

      // Save locally (IndexedDB)
      await saveRecord({ manpower: manpowerJSON });

      // Navigate to edit page
      router.push("/insert/serviceInsert/newRecord/ByInterface/RecordedInterface");

    } catch (error) {
      console.error(error);
      alert("Failed to upload or process manpower file. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-100 px-6 py-16">
      <div className="mx-auto max-w-5xl space-y-14">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-semibold text-gray-900">
            Create Manpower Record
          </h1>
          <p className="text-gray-600 text-lg">
            Upload manpower details using an Excel sheet.
          </p>
        </div>

        {/* Excel Upload */}
        <UploadExcelCards onManpowerExcelUpload={setManpowerExcel} />

        {/* Submit */}
        {canSubmit && (
          <div className="flex justify-center pt-12">
            <button
              disabled={loading}
              onClick={handleSubmit}
              className={`rounded-2xl px-10 py-4 text-lg font-medium text-white transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-900 hover:bg-gray-800"
              }`}
            >
              {loading ? "Submitting..." : "Submit Manpower Record"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default NewManpowerByDocs;
