"use client";

import Image from "next/image";
import React, { useState } from "react";
import { usePathname } from "next/navigation";

type UploadDocumentCardsProps = {
  onExcelUpload?: (file: File) => void;
  onDocUpload?: (file: File) => void;
};

export default function UploadDocumentCards({
  onExcelUpload,
  onDocUpload,
}: UploadDocumentCardsProps) {

  const pathname = usePathname();

  const product = pathname?.endsWith("productInsert/newRecord/ByDocs") ?? false;
  console.log("Pathname is correct", product);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Excel Upload */}
      <UploadCard
        title="Upload Excel File"
        description="An Excel sheet containing project-related purchase data."
        helperText="Download the required Excel format to ensure accurate data submission."
        accept=".xlsx,.xls,.ods"
        allowedExtensions={["xlsx", "xls", "ods"]}
        formatHref={product?"/formats/products_format.xlsx":"/formats/lease_circuit_items_format.xlsx"}
        gradient="from-emerald-50 via-white to-emerald-100"
        iconSrc="/svg/spreadsheet.svg"
        onFileSelect={onExcelUpload}
      />

      {/* Document Upload */}
      <UploadCard
        title="Upload Document"
        description="A document describing details of each purchased product."
        helperText="Download the required document format to describe each purchased product."
        accept=".pdf,.doc,.docx,.odt"
        allowedExtensions={["pdf", "doc", "docx", "odt"]}

        formatHref={product?"/formats/product_details.docx":"Have to change this"}
        gradient="from-indigo-50 via-white to-indigo-100"
        iconSrc="/svg/word.svg"
        onFileSelect={onDocUpload}
      />
    </div>
  );
}

/* ---------------- Upload Card ---------------- */

function UploadCard({
  title,
  description,
  helperText,
  accept,
  allowedExtensions,
  formatHref,
  gradient,
  iconSrc,
  onFileSelect,
}: {
  title: string;
  description: string;
  helperText: string;
  accept: string;
  allowedExtensions: string[];
  formatHref: string;
  gradient: string;
  iconSrc: string;
  onFileSelect?: (file: File) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  console.log("This is the file name",formatHref)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const extension = selectedFile.name.split(".").pop()?.toLowerCase();

    if (!extension || !allowedExtensions.includes(extension)) {
      setFile(null);
      setError(
        `Invalid file format. Allowed formats: ${allowedExtensions
          .map((ext) => `.${ext}`)
          .join(", ")}`
      );
      e.target.value = "";
      return;
    }

    setError(null);
    setFile(selectedFile);
    onFileSelect?.(selectedFile); // ✅ PASS TO PARENT
  };

  return (
    <div
      className={`relative rounded-3xl border bg-gradient-to-br ${gradient} p-8 backdrop-blur-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1`}
    >
      <label className="group cursor-pointer block">
        <input
          type="file"
          accept={accept}
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="flex flex-col items-center text-center space-y-4">
          {/* Icon */}
          <div className="rounded-2xl bg-white/80 p-4 shadow-sm transition group-hover:scale-105">
            <Image src={iconSrc} alt={title} width={42} height={42} />
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>

          {/* Description */}
          <p className="text-sm text-gray-600 max-w-xs">{description}</p>

          {/* Helper Line */}
          <p className="text-xs text-gray-500 max-w-sm">
            {helperText}{" "}
            <a
              href={formatHref}
              download
              className="font-medium text-emerald-600 hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              Download format
            </a>
          </p>

          {/* Error Message */}
          {error && (
            <p className="text-xs text-red-600 font-medium max-w-sm">
              {error}
            </p>
          )}

          {/* Uploaded File Info */}
          {file && !error && (
            <div className="mt-2 text-xs text-gray-700">
              <p className="font-medium truncate max-w-xs">{file.name}</p>
              <p className="text-gray-500">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
          )}

          {/* Upload Button */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-2.5 text-sm text-white transition group-hover:bg-gray-800">
            <Image src="/svg/upload.svg" alt="Upload" width={16} height={16} />
            {file ? "Change File" : "Select File"}
          </div>
        </div>
      </label>
    </div>
  );
}
