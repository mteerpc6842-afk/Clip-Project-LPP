import * as XLSX from "xlsx";
import { LeaseCircuitItemsJSON } from "@/app/src/constants/LeaseCircuitInterface";

type CellValue = string | number | boolean | null;
type Row = CellValue[];

export async function parseExcel(file: File): Promise<LeaseCircuitItemsJSON> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const workbook = XLSX.read(buffer, { type: "buffer" });

  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  const rows = XLSX.utils.sheet_to_json<Row>(sheet, {
    header: 1,
    defval: "",
  });

  if (rows.length < 2) {
    throw new Error("Invalid Excel format");
  }

  /* ---------------- Headers ---------------- */
  const headers = rows[0].map((h) => String(h).trim());

  const items: LeaseCircuitItemsJSON = rows.slice(1).map((row) => {
    const record: Record<string, string> = {};

    headers.forEach((header, index) => {
      record[header] = String(row[index] ?? "").trim();
    });

    return {
      currency: record.currency || "INR", // ✅ required
      project_name: record.project_name || "",
      file_name:record.file_name || "",
      date: record.date || "",
      vendor_name: record.vendor_name || "",
      from_location: record.from_location || "",
      to_location: record.to_location || "",
      user_center:record.user_center || "",
      bandwidth: record.bandwidth || "",
      no_of_circuits: record.no_of_circuits || "",
      one_time_charges: record.one_time_charges || "",
      annual_recurring_charges: record.annual_recurring_charges || "",
      gst: record.gst || "",
      mode_of_tender: record.mode_of_tender || "",
    };
  });

  return items;
}
