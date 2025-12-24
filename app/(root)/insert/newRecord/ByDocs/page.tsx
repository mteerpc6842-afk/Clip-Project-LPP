"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import UploadExcelCards from "@/components/insert/viaDoc/uploadBothExcel";
import UploadDocumentCards from "@/components/insert/viaDoc/uploadDoc";

type UploadMode = "excel-only" | "excel-doc" | null;

function NewRecordByDocs() {
  const router = useRouter();
  const [uploadMode, setUploadMode] = useState<UploadMode>(null);

  const [productExcel, setProductExcel] = useState<File | null>(null);
  const [specExcel, setSpecExcel] = useState<File | null>(null);
  const [docFile, setDocFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const canSubmit =
    (uploadMode === "excel-only" && (productExcel || specExcel)) ||
    (uploadMode === "excel-doc" && (productExcel || docFile));

  const resetFiles = () => {
    setProductExcel(null);
    setSpecExcel(null);
    setDocFile(null);
  };

  const handleModeSelect = (mode: UploadMode) => {
    resetFiles();
    setUploadMode(mode);
  };

  const handleSubmit = async () => {
    setLoading(true);

    // Log file names & method
    if (uploadMode === "excel-only") {
      if (productExcel && specExcel) {
        console.log(
          productExcel.name,
          specExcel.name,
          "→ both files are excel"
        );
      } else if (productExcel) {
        console.log(productExcel.name, "→ single product excel uploaded");
      } else if (specExcel) {
        console.log(specExcel.name, "→ single specification excel uploaded");
      }
    } else if (uploadMode === "excel-doc") {
      if (productExcel && docFile) {
        console.log(
          productExcel.name,
          docFile.name,
          "→ product excel + document uploaded"
        );
      } else if (productExcel) {
        console.log(productExcel.name, "→ product excel uploaded");
      } else if (docFile) {
        console.log(docFile.name, "→ document uploaded");
      }
    }

    // Sample JSON (same structure as your example)
    const itemsJSON = [
      {
        project_name: "Office Expansion",
        date: "2023-10-27",
        vendor_name: "TechSupply Corp",
        item_name: "Workstation Laptop",
        make: "Dell",
        model: "Precision 5570",
        category: "Hardware",
        price: 2500,
        quantity: 5,
        currency: "USD",
      },
      {
        project_name: "Office Expansion",
        date: "2023-10-27",
        vendor_name: "TechSupply Corp",
        item_name: "Ergonomic Chair",
        make: "Herman Miller",
        model: "Aeron",
        category: "Furniture",
        price: 1200,
        quantity: 10,
        currency: "USD",
      },
    ];

    const specificationsJSON = [
      { item_name: "Workstation Laptop", specification: "32GB DDR5 RAM" },
      { item_name: "Workstation Laptop", specification: "1TB NVMe SSD" },
      { item_name: "Workstation Laptop", specification: "NVIDIA RTX A1000 Graphics" },
      { item_name: "Ergonomic Chair", specification: "Adjustable Lumbar Support" },
      { item_name: "Ergonomic Chair", specification: "Graphite Frame Color" },
    ];

    // Determine API route
    const apiRoute =
      uploadMode === "excel-only"
        ? "/api/insert/excel"
        : "/api/insert/excel-doc";

    try {
      // Simulate API call
      await fetch(apiRoute, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: itemsJSON, specs: specificationsJSON }),
      });

      // Encode JSON into query params and navigate
      const query = new URLSearchParams({
        items: encodeURIComponent(JSON.stringify(itemsJSON)),
        specs: encodeURIComponent(JSON.stringify(specificationsJSON)),
      }).toString();

      router.push(`/insert/newRecord/ByInterface/RecordedInterface?${query}`);
    } catch (error) {
      console.error("Error submitting files:", error);
      alert("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-100 px-6 py-16">
      <div className="mx-auto max-w-7xl space-y-14">
        {/* ---------- Header ---------- */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-semibold text-gray-900">
            Create Purchase Record
          </h1>
          <p className="text-gray-600 text-lg">
            Choose how you would like to upload your purchase information. You
            can use Excel sheets, supporting documents, or a combination of
            both.
          </p>
        </div>

        {/* ---------- Upload Mode Selection ---------- */}
        {!uploadMode && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <button
              onClick={() => handleModeSelect("excel-only")}
              className="rounded-3xl border bg-white/70 p-8 text-left transition hover:shadow-xl hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                Upload Using Excel Sheets
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Best if you already have structured product and specification
                data in Excel format.
              </p>
            </button>

            <button
              onClick={() => handleModeSelect("excel-doc")}
              className="rounded-3xl border bg-white/70 p-8 text-left transition hover:shadow-xl hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                Upload Using Excel & Document
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Use an Excel sheet for product data and a document for detailed
                descriptions.
              </p>
            </button>
          </div>
        )}

        {/* ---------- Excel Only ---------- */}
        {uploadMode === "excel-only" && (
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-medium text-gray-800">
                Upload Excel Sheets
              </h2>
              <button
                onClick={() => handleModeSelect(null)}
                className="text-sm text-emerald-600 hover:underline"
              >
                Change upload method
              </button>
            </div>

            <UploadExcelCards
              onProductExcelUpload={setProductExcel}
              onSpecificationExcelUpload={setSpecExcel}
            />
          </section>
        )}

        {/* ---------- Excel + Document ---------- */}
        {uploadMode === "excel-doc" && (
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-medium text-gray-800">
                Upload Excel & Document
              </h2>
              <button
                onClick={() => handleModeSelect(null)}
                className="text-sm text-emerald-600 hover:underline"
              >
                Change upload method
              </button>
            </div>

            <UploadDocumentCards
              onExcelUpload={setProductExcel}
              onDocUpload={setDocFile}
            />
          </section>
        )}

        {/* ---------- Submit ---------- */}
        {canSubmit && (
          <div className="flex justify-center pt-12">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`rounded-2xl px-10 py-4 text-lg font-medium text-white transition ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-gray-900 hover:bg-gray-800"
              }`}
            >
              {loading ? "Submitting..." : "Submit Purchase Record"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default NewRecordByDocs;
