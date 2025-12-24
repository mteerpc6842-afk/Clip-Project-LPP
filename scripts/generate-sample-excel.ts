import * as XLSX from "xlsx";
import fs from "fs";

// Sheet data as rows (matches header: 1 format)
const data = [
  // Row 0 → headers
  ["item_name", "make", "model", "category", "price", "quantity", "currency"],

  // Row 1 → metadata (single long string)
  [
    "Strategic Infrastructure Initiative: Global Expansion & Disaster Recovery 2025 | 2025-12-23 | International Unified Systems & Hardware Logistics Group (IUSHLG)"
  ],

  // Row 2+ → items
  [
    "Quantum-Ready High-Density Compute Node",
    "SuperCompute Systems",
    "SC-X12-ULTRA-MAX",
    "Data Center Hardware",
    154500.99,
    8,
    "USD"
  ],
  [
    "All-Flash NVMe Unified Storage Array",
    "FlashMaster",
    "FM-9000-NVMe-PRO",
    "Storage Infrastructure",
    89000,
    2,
    "USD"
  ]
];

// Create workbook & sheet
const worksheet = XLSX.utils.aoa_to_sheet(data);
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, "Items");

// Write file
XLSX.writeFile(workbook, "sample-items.xlsx");

console.log("✅ sample-items.xlsx created");
