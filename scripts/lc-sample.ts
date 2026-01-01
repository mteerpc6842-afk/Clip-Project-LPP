import * as XLSX from "xlsx";
import fs from "fs"; // Only for Node.js environment


export const LeaseCircuitItemsJSON = [
  {
    currency: "INR",
    project_name: "Project Alpha",
    date: "2025-01-15",
    vendor_name: "Vendor A",
    from_location: "New York",
    to_location: "Los Angeles",
    bandwidth: "1 Gbps",
    no_of_circuits: "2",
    one_time_charges: "5000",
    annual_recurring_charges: "1200",
    gst: "18",
    mode_of_tender: "Open Tender",
  },
  {
    currency: "INR",
    project_name: "Project Beta",
    date: "2025-03-20",
    vendor_name: "Vendor B",
    from_location: "Chicago",
    to_location: "Houston",
    bandwidth: "500 Mbps",
    no_of_circuits: "1",
    one_time_charges: "3000",
    annual_recurring_charges: "800",
    gst: "18",
    mode_of_tender: "Limited Tender",
  },
  {
    currency: "INR",
    project_name: "Project Gamma",
    date: "2025-06-10",
    vendor_name: "Vendor C",
    from_location: "San Francisco",
    to_location: "Seattle",
    bandwidth: "2 Gbps",
    no_of_circuits: "3",
    one_time_charges: "8000",
    annual_recurring_charges: "2000",
    gst: "18",
    mode_of_tender: "Open Tender",
  },
];

  
export const LeaseCircuitSpecificationsJSON = [
  {
  
    specification: "Fiber Optic Cable",
  },
  {
 
    specification: "24/7 Support",
  },

  {
   
    specification: "Fiber Optic Cable 2",
  },
  {
  
    specification: "24/7 Support 2",
  },
];

function generateExcelFile(data: object[], sheetName: string, fileName: string) {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);

  // Save file (Node.js)
  XLSX.writeFile(wb, fileName);
}

// -------------------- Generate Files --------------------

generateExcelFile(LeaseCircuitItemsJSON, "Items", "dummy_items.xlsx");
generateExcelFile(LeaseCircuitSpecificationsJSON, "Specifications", "dummy_specs.xlsx");

console.log("Dummy Excel files generated: dummy_items.xlsx, dummy_specs.xlsx");
