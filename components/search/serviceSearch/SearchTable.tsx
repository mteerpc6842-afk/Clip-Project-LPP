"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Manpower } from "@/app/src/constants/ManpowerInterface";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface JsPDFWithAutoTable extends jsPDF {
  lastAutoTable?: {
    finalY: number;
  };
}


type ManpowerTableProps = {
  items: Manpower[];
};

const ManpowerTable: React.FC<ManpowerTableProps> = ({ items }) => {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const toggleRow = (itemId: number) => {
    const next = new Set(expandedRows);
    next.has(itemId) ? next.delete(itemId) : next.add(itemId);
    setExpandedRows(next);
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
    doc.text("Manpower Report", 14, 15);
  
    autoTable(doc, {
      startY: 22,
      head: [[
        "Post",
        "Position",
        "No. of Officials",
        "Salary",
        "Date",
        "Tax",
        "Qualifications",
      ]],
      body: items.map((item) => [
        item.post ?? "-",
        item.position ?? "-",
        item.no_of_officials ?? "-",
        item.salary ?? "-",
        item.date ?? "-",
        item.tax ?? "-",
        item.qualifications ?? "-",
      ]),
      theme: "grid",
      styles: {
        fontSize: 9,
        cellPadding: 3,
        valign: "top",
      },
      headStyles: {
        fillColor: [41, 98, 255],
        textColor: 255,
      },
      margin: { left: 10, right: 10 },
    });

    addPageNumbers(doc);
  
    doc.save("manpower-report.pdf");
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

      <div className="w-full overflow-x-auto border rounded-lg shadow bg-pink-900">
        <table className="table-fixed w-full min-w-[1024px] border-collapse">
          {/* HEADER */}
          <thead className="bg-blue-600 text-white sticky top-0 z-10">
            <tr className="h-12 text-sm">
              <th className="w-10"></th>
              <th className="w-[18%] sm:w-[20%] lg:w-[22%] px-3 text-left border-l">Post</th>
              <th className="w-[18%] sm:w-[20%] lg:w-[22%] px-3 text-left border-l">Position</th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l">No. of Officials</th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l">Salary</th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l">Date</th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l">Tax</th>
              <th className="w-[18%] sm:w-[20%] lg:w-[22%] px-3 text-left border-l">Qualifications</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="text-sm">
            {items.map((item, idx) => (
              <React.Fragment key={item.item_id ?? idx}>
                <tr
                  className={`border-b ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  {/* EXPAND */}
                  <td
                    className="text-center cursor-pointer p-3"
                    onClick={() => toggleRow(item.item_id ?? idx)}
                  >
                    <Image
                      src={
                        expandedRows.has(item.item_id ?? idx)
                          ? "/svg/minimise.svg"
                          : "/svg/expand.svg"
                      }
                      alt="toggle"
                      width={18}
                      height={18}
                    />
                  </td>

                  {[
                    item.post,
                    item.position,
                    item.no_of_officials,
                    item.salary,
                    item.date,
                    item.tax,
                    item.qualifications,
                  ].map((value, i) => (
                    <td key={i} className="border-l px-3 py-2 align-top">
                      <div className="max-h-24 overflow-y-auto break-words">{value ?? "-"}</div>
                    </td>
                  ))}
                </tr>

                {/* EXPANDED ROW FOR FUTURE DETAILS */}
                {expandedRows.has(item.item_id ?? idx) && (
                  <tr>
                    <td colSpan={8} className="bg-gray-50 border-b">
                      <div className="px-6 py-4 text-sm text-gray-600">
                        {/* Placeholder for future details if needed */}
                        No additional details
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

export default ManpowerTable;
