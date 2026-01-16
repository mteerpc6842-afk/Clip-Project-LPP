"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LeaseCircuitTableItem } from "@/app/src/constants/resultTable";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface JsPDFWithAutoTable extends jsPDF {
  lastAutoTable?: {
    finalY: number;
  };
}


type ItemsTableProps = {
  items: LeaseCircuitTableItem[];
  specificationQuery: string;
};

const CircuitTable: React.FC<ItemsTableProps> = ({
  items,
  specificationQuery,
}) => {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const toggleRow = (itemId: number) => {
    const next = new Set(expandedRows);
    next.has(itemId) ? next.delete(itemId) : next.add(itemId);
    setExpandedRows(next);
  };

  const highlightText = (text: string, query: string) => {
    if (!query) return text;

    const regex = new RegExp(`(${query})`, "gi");
    return text.split(regex).map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-yellow-200 px-1 rounded">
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
    doc.text("Lease Circuit Report", 14, 15);
  
    let startY = 22;
  
    items.forEach((item) => {
      // -------- MAIN TABLE --------
      autoTable(doc, {
        startY,
        head: [[
          "Project",
          "Date",
          "Center",
          "From",
          "To",
          "Bandwidth",
          "Circuits",
          "One-Time",
          "Annual",
          "GST",
          "Mode",
          "Vendor",
        ]],
        body: [[
          item.project_name,
          item.date,
          item.user_center ?? "-",
          item.from_location ?? "-",
          item.to_location,
          item.bandwidth ?? "-",
          item.no_of_circuits ?? "-",
          item.one_time_charges ?? "-",
          item.annual_recurring_charges ?? "-",
          item.gst ?? "-",
          item.mode_of_tender ?? "-",
          item.vendor_name ?? "-",
        ]],
        theme: "grid",
        styles: {
          fontSize: 8,
          cellPadding: 2,
          valign: "top",
        },
        headStyles: {
          fillColor: [41, 98, 255],
          textColor: 255,
        },
        margin: { left: 10, right: 10 },
      });
  
      startY = (doc.lastAutoTable?.finalY ?? startY) + 4;
  
      // -------- SPECIFICATIONS --------
      if (item.specifications?.length > 0) {
        autoTable(doc, {
          startY,
          head: [["Specifications"]],
          body: item.specifications.map((spec, i) => [
            `Specification ${i + 1}:\n${spec.value}`,
          ]),
          theme: "grid",
          styles: {
            fontSize: 8,
            cellPadding: 3,
            overflow: "linebreak",
            valign: "top",
          },
          headStyles: {
            fillColor: [230, 230, 230],
            textColor: 20,
          },
          margin: { left: 20, right: 10 },
        });
  
        startY = (doc.lastAutoTable?.finalY ?? startY) + 8;
      }
  
      // -------- PAGE BREAK --------
      if (startY > 260) {
        doc.addPage();
        startY = 20;
      }
    });

    addPageNumbers(doc);
  
    doc.save("lease-circuit-report.pdf");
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

      <div className="w-full overflow-x-auto border rounded-lg shadow">
        <table className="table-fixed w-full min-w-[1200px] border-collapse">
          {/* HEADER */}
          <thead className="bg-blue-600 text-white sticky top-0 z-10">
            <tr className="h-12 text-sm">
              <th className="w-10"></th>
              <th className="px-3 text-left border-l">Project</th>
              <th className="px-3 text-left border-l">File Name</th>
              <th className="px-3 text-left border-l">Date</th>
              <th className="px-3 text-left border-l">Center</th>
              <th className="px-3 text-left border-l">From</th>
              <th className="px-3 text-left border-l">To</th>
              <th className="px-3 text-left border-l">Bandwidth</th>
              <th className="px-3 text-left border-l">Circuits</th>
              <th className="px-3 text-right border-l">
                One-Time Charges
              </th>
              <th className="px-3 text-right border-l">
                Annual Charges
              </th>
              <th className="px-3 text-left border-l">GST</th>
              <th className="px-3 text-left border-l">Mode</th>
              <th className="px-3 text-left border-l">Vendor</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="text-sm">
            {items.map((item, idx) => (
              <React.Fragment key={item.item_id}>
                <tr
                  className={`border-b ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  {/* EXPAND */}
                  <td
                    className="text-center cursor-pointer p-3"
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

                  {[
                    item.project_name,
                    item.file_name,
                    item.date,
                    item.user_center,
                    item.from_location,
                    item.to_location,
                    item.bandwidth,
                    item.no_of_circuits,
                    item.one_time_charges,
                    item.annual_recurring_charges,
                    item.gst,
                    item.mode_of_tender,
                    item.vendor_name,
                  ].map((value, i) => (
                    <td
                      key={i}
                      className="border-l px-3 py-2 align-top"
                    >
                      <div className="break-words">
                        {value ?? "-"}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* SPECIFICATIONS */}
                {expandedRows.has(item.item_id) && (
                  <tr>
                    <td colSpan={12} className="bg-gray-50 border-b">
                      <div className="px-6 py-4">
                        <h4 className="text-sm font-semibold mb-3">
                          Specifications
                        </h4>

                        {item.specifications.length ? (
                          <div className="space-y-3">
                            {item.specifications.map((spec, i) => (
                              <div
                                key={i}
                                className="border rounded bg-white"
                              >
                                <div className="px-4 py-2 bg-gray-100 text-xs font-medium">
                                  Specification {i + 1}
                                </div>
                                <div className="px-4 py-3 text-sm">
                                  {highlightText(
                                    spec.value,
                                    specificationQuery
                                  )}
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

export default CircuitTable;
