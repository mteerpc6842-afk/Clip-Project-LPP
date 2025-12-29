import * as XLSX from "xlsx";
import { SpecificationsJSON } from "@/app/src/constants/insertbyInterface";

type CellValue = string | number | boolean | null;
type Row = CellValue[];

export async function parseExcelSpecs(file: File): Promise<SpecificationsJSON> {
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

  /* ---------------- Items ---------------- */
  const items: SpecificationsJSON = rows.slice(1).map((row) => {
    const record: Record<string, CellValue> = {};

    headers.forEach((header, index) => {
      record[header] = row[index] ?? "";
    });

    return {
      item_name: String(record.item_name ?? ""),
      specification: String(record.specification ?? ""),
    };
  });

  return items;
}
