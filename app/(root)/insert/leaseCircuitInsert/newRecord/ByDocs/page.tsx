"use client"
import { saveRecord } from "@/app/utils/LeaseIndexedDB";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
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

  // const handleSubmit = async () => {
  //   if (!canSubmit) return;
  //   setLoading(true);

  //   // Sample JSON
  //   const itemsJSON = [
  //     { project_name: "Office Expansion", date: "2023-10-27", vendor_name: "TechSupply Corp", item_name: "Workstation Laptop", make: "Dell", model: "Precision 5570", category: "Hardware", price: 2500, quantity: 5, currency: "USD" },
  //     { project_name: "Office Expansion", date: "2023-10-27", vendor_name: "TechSupply Corp", item_name: "Ergonomic Chair", make: "Herman Miller", model: "Aeron", category: "Furniture", price: 1200, quantity: 10, currency: "USD" },
  //   ];

  //   const specificationsJSON = [
  //     { item_name: "Workstation Laptop", specification: "32GB DDR5 RAM" },
  //     { item_name: "Workstation Laptop", specification: "1TB NVMe SSD" },
  //     { item_name: "Workstation Laptop", specification: "NVIDIA RTX A1000 Graphics" },
  //     { item_name: "Ergonomic Chair", specification: "Adjustable Lumbar Support" },
  //     { item_name: "Ergonomic Chair", specification: "Graphite Frame Color" },
  //   ];

  //   try {
  //     // Store in IndexedDB
  //     await saveRecord({ items: itemsJSON, specs: specificationsJSON });

  //     // Navigate to edit page
  //     router.push("/insert/newRecord/ByInterface/RecordedInterface");
  //   } catch (error) {
  //     console.error(error);
  //     alert("Failed to save locally. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
  
    try {
      if (uploadMode === "excel-only") {
        // Excel-only mode
        const formData = new FormData();
        if (productExcel) formData.append("leaseCircuitItemsFile", productExcel);
        if (specExcel) formData.append("leaseCircuitSpecsFile", specExcel);
       
        const response = await fetch("/api/circuit/parseExcelData", {
          method: "POST",
          body: formData,
        });
  
        if (!response.ok) throw new Error("Failed to upload Excel files");
  
        const { leaseCircuitItemsJSON, leaseCircuitSpecificationsJSON } = await response.json();
        console.log("Parsed items:", leaseCircuitItemsJSON);
        console.log("Parsed specs:", leaseCircuitSpecificationsJSON);
      
        await saveRecord({ items: leaseCircuitItemsJSON, specs: leaseCircuitSpecificationsJSON });
  
      } else if (uploadMode === "excel-doc") {
        // Excel + Word/PDF mode
        const formData = new FormData();
        if (productExcel) formData.append("itemsFile", productExcel);
        if (docFile) formData.append("specsFile", docFile); // Word or PDF
  
        const response = await fetch("/api/circuit/parseData", {
          method: "POST",
          body: formData,
        });
  
        if (!response.ok) throw new Error("Failed to upload Excel & Document files");
  
        const { itemsJSON, specificationsJSON } = await response.json();
        console.log("Parsed items:", itemsJSON);
        console.log("Parsed specs:", specificationsJSON);
  
        await saveRecord({ items: itemsJSON, specs: specificationsJSON });
      }
  
      // Navigate to edit page
      router.push("/insert/leaseCircuitInsert/newRecord/ByInterface/RecordedInterface");
  
    } catch (error) {
      console.error(error);
      alert("Failed to upload or process files. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-100 px-6 py-16">
      <div className="mx-auto max-w-7xl space-y-14">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-semibold text-gray-900">Create Lease Circuit Record</h1>
          <p className="text-gray-600 text-lg">
            Choose how to upload your purchase information. You can use Excel sheets, supporting documents, or both.
          </p>
        </div>

        {/* Upload Mode Selection */}
        {!uploadMode && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <button onClick={() => handleModeSelect("excel-only")} className="rounded-3xl border bg-white/70 p-8 text-left transition hover:shadow-xl hover:-translate-y-1">
              <h3 className="text-xl font-semibold text-gray-900">Upload Using Excel Sheets</h3>
              <p className="mt-2 text-sm text-gray-600">Best if you already have structured product and specification data in Excel format.</p>
            </button>
            <button onClick={() => handleModeSelect("excel-doc")} className="rounded-3xl border bg-white/70 p-8 text-left transition hover:shadow-xl hover:-translate-y-1">
              <h3 className="text-xl font-semibold text-gray-900">Upload Using Excel & Document</h3>
              <p className="mt-2 text-sm text-gray-600">Use an Excel sheet for product data and a document for detailed descriptions.</p>
            </button>
          </div>
        )}

        {/* Excel Only */}
        {uploadMode === "excel-only" && <UploadExcelCards onProductExcelUpload={setProductExcel} onSpecificationExcelUpload={setSpecExcel} />}

        {/* Excel + Document */}
        {uploadMode === "excel-doc" && <UploadDocumentCards onExcelUpload={setProductExcel} onDocUpload={setDocFile} />}

        {/* Submit */}
        {canSubmit && (
          <div className="flex justify-center pt-12">
            <button disabled={loading} onClick={handleSubmit} className={`rounded-2xl px-10 py-4 text-lg font-medium text-white transition ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-gray-900 hover:bg-gray-800"}`}>
              {loading ? "Submitting..." : "Submit Purchase Record"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default NewRecordByDocs;
