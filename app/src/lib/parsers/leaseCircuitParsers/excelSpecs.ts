import * as XLSX from "xlsx";
import { LeaseCircuitSpecificationsJSON } from "@/app/src/constants/LeaseCircuitInterface";

type CellValue = string | number | boolean | null;
type Row = CellValue[];

export async function parseExcelSpecs(
  file: File
): Promise<LeaseCircuitSpecificationsJSON> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const workbook = XLSX.read(buffer, { type: "buffer" });

  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  const rows = XLSX.utils.sheet_to_json<Row>(sheet, {
    header: 1,
    defval: "",
  });

  if (rows.length < 1) {
    throw new Error("Invalid Excel format");
  }

  // Skip header row, read only first column
  const specifications: LeaseCircuitSpecificationsJSON = rows
    .slice(1)
    .filter((row) => row[0] !== "")
    .map((row) => ({
      to_location: "", // can be filled later if needed
      specification: String(row[0]).trim(),
    }));

  return specifications;
}
