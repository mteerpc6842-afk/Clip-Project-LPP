import * as XLSX from "xlsx";
import fs from "fs"; // Node.js environment

// -------------------- Dummy Manpower Data --------------------

export const ManpowerJSON = [
  {
    post: "Engineer",
    position: "Network Engineer",
    no_of_officials: "3",
    salary: "45000",
    date: "2025-01-10",
    tax: "18",
    qualifications: "B.Tech in Computer Science",
  },
  {
    post: "Technician",
    position: "Field Technician",
    no_of_officials: "5",
    salary: "30000",
    date: "2025-02-15",
    tax: "12",
    qualifications: "Diploma in Electronics",
  },
  {
    post: "Manager",
    position: "Project Manager",
    no_of_officials: "1",
    salary: "80000",
    date: "2025-03-20",
    tax: "18",
    qualifications: "MBA, PMP Certified",
  },
];

// -------------------- Excel Generator --------------------

function generateExcelFile(
  data: object[],
  sheetName: string,
  fileName: string
) {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);

  // Save file (Node.js)
  XLSX.writeFile(wb, fileName);
}

// -------------------- Generate File --------------------

generateExcelFile(ManpowerJSON, "Manpower", "dummy_manpower.xlsx");
