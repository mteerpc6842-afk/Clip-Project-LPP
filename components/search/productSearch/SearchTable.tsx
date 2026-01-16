"use client";

import React, { useState } from "react";
import Image from "next/image";
import { TableItem } from "@/app/src/constants/resultTable";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface JsPDFWithAutoTable extends jsPDF {
  lastAutoTable?: {
    finalY: number;
  };
}


type ItemsTableProps = {
  items: TableItem[];
  specificationQuery: string;
};


const ItemsTable: React.FC<ItemsTableProps> = ({ items,  specificationQuery }) => {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const toggleRow = (itemId: number) => {
    const newSet = new Set(expandedRows);
    newSet.has(itemId) ? newSet.delete(itemId) : newSet.add(itemId);
    setExpandedRows(newSet);
  };

  const highlightText = (text: string, query: string) => {
    if (!query) return text;

    const regex = new RegExp(`(${query})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark
          key={index}
          className="bg-yellow-200 text-gray-900 rounded px-1"
        >
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const addPageNumbers = (doc: jsPDF) => {
    const pageCount = doc.getNumberOfPages();
  
    doc.setFontSize(9);
  
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.text(
        `Page ${i} of ${pageCount}`,
        doc.internal.pageSize.getWidth() - 20,
        doc.internal.pageSize.getHeight() - 10,
        { align: "right" }
      );
    }
  };
  

  const handleExportPDF = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    }) as JsPDFWithAutoTable;
  
    doc.setFontSize(14);
    doc.text("Items Report", 14, 15);
  
    let startY = 22;
  
    items.forEach((item, index) => {
      autoTable(doc, {
        startY,
        head: [[
          "Item Name",
          "Project",
          "Date",
          "Center",
          "Make",
          "Model",
          "Category",
          "Price",
          "Qty",
          "Currency",
          "GST",
          "Vendor"
        ]],
        body: [[
          item.item_name,
          item.project_name,
          item.date,
          item.user_center || "-",
          item.make,
          item.model,
          item.category,
          item.price.toString(),
          item.quantity,
          item.currency,
          item.gst.toString(),
          item.vendor_name,
        ]],
        styles: {
          fontSize: 8,
          cellPadding: 2,
          valign: "top",
        },
        headStyles: {
          fillColor: [41, 98, 255],
          textColor: 255,
        },
        theme: "grid",
        margin: { left: 10, right: 10 },
      });

      startY = (doc.lastAutoTable?.finalY || startY) + 4;

  
      // ---------- SPECIFICATIONS ----------
      if (item.specifications?.length > 0) {
        autoTable(doc, {
          startY,
          head: [["Specifications"]],
          body: item.specifications.map((spec, i) => [
            `Specification ${i + 1}:\n${spec.value}`,
          ]),
          styles: {
            fontSize: 8,
            cellPadding: 3,
            valign: "top",
            overflow: "linebreak",
          },
          headStyles: {
            fillColor: [230, 230, 230],
            textColor: 20,
          },
          theme: "grid",
          margin: { left: 20, right: 10 },
        });

        startY = (doc.lastAutoTable?.finalY || startY) + 8;
      }
  
      // Add new page if needed
      if (startY > 260) {
        doc.addPage();
        startY = 20;
      }
    });

    addPageNumbers(doc);
  
    doc.save("items-report.pdf");
  };
  

 
  return (
    <div className="p-4">
      <div className="flex justify-end mb-3">
      <button
        onClick={handleExportPDF}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
      >
        Export PDF
      </button>
      </div>

      {/* TABLE CONTAINER */}
      <div className="w-full max-w-full overflow-x-auto border rounded-lg shadow">
        <table className="table-fixed w-full min-w-[1024px] border-collapse">
          {/* HEADER */}
          <thead className="bg-blue-600 text-white sticky top-0 z-10">
            <tr className="h-12 text-sm">
              <th className="w-10 sm:w-12"></th>
  
              <th className="w-[18%] sm:w-[20%] lg:w-[22%] px-3 text-left border-l border-blue-300">
                Item Name
              </th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l border-blue-300">
                File Name
              </th>
              <th className="w-[10%] sm:w-[12%] lg:w-[8%] px-3 text-left border-l border-blue-300">
                Project
              </th>
              <th className="w-[6%] sm:w-[7%] lg:w-[8%] px-3 text-left border-l border-blue-300">
                Date
              </th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l border-blue-300">
                Center
              </th>
              <th className="w-[8%] sm:w-[9%] lg:w-[10%] px-3 text-left border-l border-blue-300">
                Make
              </th>
              <th className="w-[8%] sm:w-[9%] lg:w-[10%] px-3 text-left border-l border-blue-300">
                Model
              </th>
              <th className="w-[8%] sm:w-[10%] lg:w-[8%] px-3 text-left border-l border-blue-300">
                Category
              </th>
              <th className="w-[7%] sm:w-[8%] lg:w-[7%] px-3 text-right border-l border-blue-300">
                Price
              </th>
              <th className="w-[7%] sm:w-[8%] lg:w-[7%] px-3 text-right border-l border-blue-300">
                Quantity
              </th>
              <th className="w-[8%] sm:w-[9%] lg:w-[8%] px-3 text-left border-l border-blue-300">
                Currency
              </th>
              <th className="w-[6%] sm:w-[7%] lg:w-[6%] px-3 text-left border-l border-blue-300">
                GST
              </th>
              <th className="w-[8%] sm:w-[9%] lg:w-[8%] px-3 text-left border-l border-blue-300">
                Vendor
              </th>
              
            </tr>
          </thead>
  
          {/* BODY */}
          <tbody className="text-sm">
            {items.map((item, idx) => (
              <React.Fragment key={item.item_id}>
                <tr
                  className={`border-b border-gray-300 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  {/* EXPAND ICON */}
                  <td
                    className="text-center cursor-pointer align-top p-3"
                    onClick={() => toggleRow(item.item_id)}
                  >
                    <Image
                      src={
                        expandedRows.has(item.item_id)
                          ? "/svg/minimise.svg"
                          : "/svg/expand.svg"
                      }
                      alt="toggle"
                      width={18}
                      height={18}
                    />
                  </td>
  
                  {/* CELLS */}
                  {[
                    item.item_name,
                    item.file_name,
                    item.project_name,
                    item.date,
                    item.user_center,
                    item.make,
                    item.model,
                    item.category,
                    item.price,
                    item.quantity,
                    item.currency,
                    item.gst,
                    item.vendor_name,
                    
                  ].map((value, i) => (
                    <td
                      key={i}
                      className="border-l border-gray-300 px-3 py-2 align-top"
                    >
                      <div className="max-h-24 overflow-y-auto break-words">
                        {value}
                      </div>
                    </td>
                  ))}
                </tr>
  
                {/* EXPANDED SPECIFICATIONS */}
                {expandedRows.has(item.item_id) && (
  <tr>
    <td colSpan={11} className="bg-gray-50 border-b">
      <div className="max-h-[60vh] overflow-auto px-6 py-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">
          Specifications
        </h4>

        {item.specifications.length > 0 ? (
          <div className="space-y-3">
            {item.specifications.map((spec, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-md bg-white"
              >
                {/* SPEC HEADER */}
                <div className="px-4 py-2 bg-gray-100 border-b text-xs font-medium text-gray-600">
                  Specification {i + 1}
                </div>

                {/* SPEC BODY */}
                <div className="px-4 py-3 text-sm text-gray-700 max-h-50 overflow-y-auto break-words whitespace-pre-wrap">
                  {highlightText(spec.value, specificationQuery)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="italic text-gray-500">
            No specifications available
          </p>
        )}
      </div>
    </td>
  </tr>
)}

              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
  
  
};

export default ItemsTable;
