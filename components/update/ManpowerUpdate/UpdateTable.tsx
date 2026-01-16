"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Manpower } from "@/app/src/constants/ManpowerInterface";
import { saveRecord } from "@/app/utils/manpowerIndexedDB"

type ManpowerTableProps = {
  items: Manpower[];
};

const ManpowerUpdateTable: React.FC<ManpowerTableProps> = ({ items }) => {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [tableItems, setTableItems] = useState<Manpower[]>(items);
  const [message, setMessage] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);

  const toggleRow = (itemId: number) => {
    const next = new Set(expandedRows);
    next.has(itemId) ? next.delete(itemId) : next.add(itemId);
    setExpandedRows(next);
  };

  /* ---------- LOAD FOR UPDATE ---------- */
  const handleItemClick = async (item: Manpower) => {
    await saveRecord({
      manpower: [item],
    });

    window.location.href =
      "/insert/serviceInsert/newRecord/ByInterface/RecordedInterface";
  };

  /* ---------- DELETE MANPOWER ---------- */
  const deleteItem = async (item_id: number) => {
    try {
      const res = await fetch("/api/manpower/delete/item", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item_id }),
      });

      if (!res.ok) throw new Error();

      setTableItems((prev) =>
        prev.filter((item) => item.item_id !== item_id)
      );
      setExpandedRows((prev) => {
        const next = new Set(prev);
        next.delete(item_id);
        return next;
      });

      setMessage("Manpower record deleted successfully.");
    } catch {
      setMessage("Failed to delete manpower record.");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="p-6 relative">
      {/* MESSAGE */}
      {message && (
        <div className="fixed top-6 right-6 bg-emerald-600 text-white px-4 py-2 rounded shadow z-50">
          {message}
          <button
            className="ml-4 font-bold"
            onClick={() => setMessage(null)}
          >
            ✕
          </button>
        </div>
      )}

      {/* CONFIRM DELETE */}
      {deleteTarget !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md text-center">
            <p className="mb-4">Delete this manpower record?</p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-red-600 text-white px-4 py-2 rounded"
                onClick={() => deleteItem(deleteTarget)}
              >
                Yes
              </button>
              <button
                className="bg-gray-300 px-4 py-2 rounded"
                onClick={() => setDeleteTarget(null)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div className="w-full overflow-x-auto">
        <table className="table-fixed w-full border border-gray-300 rounded shadow">
          <thead className="bg-blue-600 text-white">
            <tr className="h-12 text-sm">
              <th className="w-10"></th>
              <th className="w-[18%] sm:w-[20%] lg:w-[22%] px-3 text-left border-l">Post</th>
              <th className="w-[18%] sm:w-[20%] lg:w-[22%] px-3 text-left border-l">Position</th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l">No. of Officials</th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l">Salary</th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l">Date</th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l">Tax</th>
              <th className="w-[18%] sm:w-[20%] lg:w-[22%] px-3 text-left border-l">Qualifications</th>
              <th className="w-[5%] sm:w-[6%] lg:w-[8%] px-3 text-left border-l">Actions</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {tableItems.map((item, idx) => (
              <React.Fragment key={item.item_id}>
                <tr
                  className={`border-b ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  <td
                    className="cursor-pointer px-3"
                    onClick={() => toggleRow(item.item_id!)}
                  >
                    <Image
                      src={
                        expandedRows.has(item.item_id!)
                          ? "/svg/minimise.svg"
                          : "/svg/expand.svg"
                      }
                      alt="toggle"
                      width={18}
                      height={18}
                    />
                  </td>

                  {/* CLICKABLE POST */}
                  <td
                    className="max-h-24 overflow-y-auto break-words px-4 py-2 cursor-pointer text-blue-600 hover:underline"
                    onClick={() => handleItemClick(item)}
                  >
                    {item.post ?? "-"}
                  </td>

                  <td className="px-4 py-2"><div className="max-h-24 overflow-y-auto break-words">{item.position ?? "-"}</div></td>
                  <td className="px-4 py-2"><div className="max-h-24 overflow-y-auto break-words">{item.no_of_officials ?? "-"}</div></td>
                  <td className="px-4 py-2"><div className="max-h-24 overflow-y-auto break-words">{item.salary ?? "-"}</div></td>
                  <td className="px-4 py-2"><div className="max-h-24 overflow-y-auto break-words">{item.date ?? "-"}</div></td>
                  <td className="px-4 py-2"><div className="max-h-24 overflow-y-auto break-words">{item.tax ?? "-"}</div></td>
                  <td className="px-4 py-2"><div className="max-h-24 overflow-y-auto break-words">{item.qualifications ?? "-"}</div></td>

                  <td className="px-4 py-2 text-center">
                    <button
                      onClick={() => setDeleteTarget(item.item_id!)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>

                {/* EXPANDED ROW (OPTIONAL) */}
                {expandedRows.has(item.item_id!) && (
                  <tr>
                    <td colSpan={9} className="bg-gray-50 px-6 py-4">
                      <p className="text-gray-600 italic">
                        No additional details
                      </p>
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

export default ManpowerUpdateTable;
