// import * as XLSX from "xlsx";
// import { ItemsJSON } from "@/app/src/constants/insertbyInterface";

// type CellValue = string | number | boolean | null;
// type Row = CellValue[];

// export async function parseExcel(file: File): Promise<ItemsJSON> {
//   const buffer = Buffer.from(await file.arrayBuffer());
//   const workbook = XLSX.read(buffer, { type: "buffer" });

//   const sheetName = workbook.SheetNames[0];
//   const sheet = workbook.Sheets[sheetName];

//   const rows = XLSX.utils.sheet_to_json<Row>(sheet, {
//     header: 1,
//     defval: "",
//   });

//   if (rows.length < 3) {
//     throw new Error("Invalid Excel format");
//   }

//   /* ---------------- Headers ---------------- */
//   const headers = rows[0].map((h) => String(h).trim());

//   /* ---------------- Metadata ---------------- */
//   const metaString = String(rows[1][0] ?? "");
//   const [project_name, date, vendor_name] = metaString
//     .split("|")
//     .map((v) => v.trim());

//   /* ---------------- Items ---------------- */
//   const items: ItemsJSON = rows.slice(2).map((row) => {
//     const record: Record<string, CellValue> = {};

//     headers.forEach((header, index) => {
//       record[header] = row[index] ?? "";
//     });

//     return {
//       project_name,
//       date,
//       vendor_name,
//       item_name: String(record.item_name ?? ""),
//       make: String(record.make ?? ""),
//       model: String(record.model ?? ""),
//       category: String(record.category ?? ""),
//       price: Number(record.price ?? 0),
//       quantity: Number(record.quantity ?? 0),
//       currency: String(record.currency ?? ""),
//     };
//   });

//   return items;
// }



import * as XLSX from "xlsx";
import { ItemsJSON } from "@/app/src/constants/insertbyInterface";

type CellValue = string | number | boolean | null;
type Row = CellValue[];

export async function parseExcel(file: File): Promise<ItemsJSON> {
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

  const items: ItemsJSON = rows.slice(1).map((row) => {
    const record: Record<string, CellValue> = {};

    headers.forEach((header, index) => {
      record[header] = row[index] ?? "";
    });

    return {
      project_name:String(record.project_name??""),
      date:String(record.date??""),
      vendor_name:String(record.vendor_name??""),
      item_name: String(record.item_name ?? ""),
      make: String(record.make ?? ""),
      model: String(record.model ?? ""),
      category: String(record.category ?? ""),
      price: Number(record.price ?? 0),
      quantity: Number(record.quantity ?? 0),
      gst:Number((record.gst) ?? 0),
      currency: String(record.currency ?? ""),
    };
  });

  return items;
}
