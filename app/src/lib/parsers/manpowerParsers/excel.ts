import * as XLSX from "xlsx";
import { Manpower } from "@/app/src/constants/ManpowerInterface";

type CellValue = string | number | boolean | null;
type Row = CellValue[];

export async function parseExcel(file: File): Promise<Manpower[]> {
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

  const items: Manpower[] = rows.slice(1).map((row) => {
    const record: Record<string, string> = {};

    headers.forEach((header, index) => {
      record[header] = String(row[index] ?? "").trim();
    });

    return {
      item_id: record.item_id ? Number(record.item_id) : undefined,
      post: record.post || "",
      position: record.position || "",
      no_of_officials: record.no_of_officials || "",
      salary: record.salary || "",
      date: record.date || "",
      file_name: record.file_name || "",
      tax: record.tax || "",
      qualifications: record.qualifications || "",
    };
  });

  return items;
}
