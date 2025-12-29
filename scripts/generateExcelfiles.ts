import * as XLSX from "xlsx";
import fs from "fs"; // Only for Node.js environment

// -------------------- Dummy Data --------------------

const itemsJSON = [
  {
    project_name: "Office Expansion",
    date: "2023-10-27",
    vendor_name: "TechSupply Corp",
    item_name: "HP Laptop",
    make: "HP",
    model: "ProBook 450",
    category: "Hardware",
    price: 1200,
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
  {
    project_name: "Office Expansion",
    date: "2023-10-27",
    vendor_name: "TechSupply Corp",
    item_name: "HP Monitor",
    make: "HP",
    model: "27f",
    category: "Hardware",
    price: 300,
    quantity: 8,
    currency: "USD",
  },
];

const specificationsJSON = [
  { item_name: "HP Laptop", specification: "16GB RAM" },
  { item_name: "HP Laptop", specification: "512GB SSD" },
  { item_name: "HP Laptop", specification: "Intel i7 CPU" },
  { item_name: "Ergonomic Chair", specification: "Adjustable Lumbar Support" },
  { item_name: "Ergonomic Chair", specification: "Graphite Frame Color" },
  { item_name: "HP Monitor", specification: "27-inch Display" },
  { item_name: "HP Monitor", specification: "1080p Resolution" },
];

// -------------------- Convert JSON to Excel --------------------

function generateExcelFile(data: object[], sheetName: string, fileName: string) {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);

  // Save file (Node.js)
  XLSX.writeFile(wb, fileName);
}

// -------------------- Generate Files --------------------

generateExcelFile(itemsJSON, "Items", "dummy_items.xlsx");
generateExcelFile(specificationsJSON, "Specifications", "dummy_specs.xlsx");

console.log("Dummy Excel files generated: dummy_items.xlsx, dummy_specs.xlsx");
