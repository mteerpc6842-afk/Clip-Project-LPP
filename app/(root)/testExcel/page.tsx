"use client";

import { useState } from "react";

export default function UploadPage() {
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [wordFile, setWordFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!excelFile || !wordFile) {
      alert("Please select both files");
      return;
    }

    const formData = new FormData();
    formData.append("leaseCircuitItemsFile", excelFile);
    formData.append("leaseCircuitSpecsFile", wordFile);

    try {
      const res = await fetch("/api/leaseCircuit/parseExcelData", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("API Response:", data);
      alert("Check console for response");
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload files");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Upload Excel & Word Files</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Excel File</label>
          <input
            type="file"
            accept=".xlsx"
            onChange={(e) => setExcelFile(e.target.files?.[0] ?? null)}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Word File</label>
          <input
            type="file"
            accept=".xlsx"
            onChange={(e) => setWordFile(e.target.files?.[0] ?? null)}
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Upload & Parse
        </button>
      </form>
    </div>
  );
}
