"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LeaseCircuitTableItem } from "@/app/src/constants/resultTable";
import { saveRecord } from "@/app/utils/LeaseIndexedDB";

type ItemsTableProps = {
  items: LeaseCircuitTableItem[];
};

const CircuitUpdateTable: React.FC<ItemsTableProps> = ({ items }) => {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [tableItems, setTableItems] =
    useState<LeaseCircuitTableItem[]>(items);
  const [message, setMessage] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{
    type: "item" | "spec";
    item_id: number;
    spec_id?: number;
  } | null>(null);

  const toggleRow = (itemId: number) => {
    const next = new Set(expandedRows);
    next.has(itemId) ? next.delete(itemId) : next.add(itemId);
    setExpandedRows(next);
  };

  // ---------- SAVE ----------
  const handleItemClick = async (item: LeaseCircuitTableItem) => {
    const record = {
        items: [item],
        specs: item.specifications.map((s) => ({
          spec_id: s.spec_id,
          item_id: item.item_id,
          to_location: item.to_location,   // ✅ REQUIRED FIELD
          specification: s.value,
        })),
      };
      

    await saveRecord(record);
    window.location.href =
      "/insert/leaseCircuitInsert/newRecord/ByInterface/RecordedInterface";
  };

  // ---------- DELETE ITEM ----------
  const deleteItem = async (item_id: number) => {
    try {
      const res = await fetch("/api/circuit/delete/item", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item_id }),
      });

      if (res.ok) {
        setTableItems((prev) =>
          prev.filter((item) => item.item_id !== item_id)
        );
        setExpandedRows((prev) => {
          const next = new Set(prev);
          next.delete(item_id);
          return next;
        });
        setMessage("Lease circuit deleted successfully.");
      } else {
        throw new Error("Delete failed");
      }
    } catch {
      setMessage("Failed to delete lease circuit.");
    } finally {
      setDeleteTarget(null);
    }
  };

  // ---------- DELETE SPEC ----------
  const deleteSpec = async (item_id: number, spec_id?: number) => {
    if (!spec_id) return;

    try {
      const res = await fetch(
        "/api/circuit/delete/specification",
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ spec_id }),
        }
      );

      if (res.ok) {
        setTableItems((prev) =>
          prev.map((item) =>
            item.item_id === item_id
              ? {
                  ...item,
                  specifications: item.specifications.filter(
                    (s) => s.spec_id !== spec_id
                  ),
                }
              : item
          )
        );
        setMessage("Specification deleted successfully.");
      } else {
        throw new Error("Delete failed");
      }
    } catch {
      setMessage("Failed to delete specification.");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="p-6 relative">
      {/* MESSAGE */}
      {message && (
        <div className="fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded shadow z-50">
          {message}
          <button className="ml-4 font-bold" onClick={() => setMessage(null)}>
            ✕
          </button>
        </div>
      )}

      {/* CONFIRM MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md text-center">
            <p className="mb-4">
              Delete this{" "}
              {deleteTarget.type === "item"
                ? "lease circuit and all specifications"
                : "specification"}
              ?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-red-600 text-white px-4 py-2 rounded"
                onClick={() =>
                  deleteTarget.type === "item"
                    ? deleteItem(deleteTarget.item_id)
                    : deleteSpec(
                        deleteTarget.item_id,
                        deleteTarget.spec_id
                      )
                }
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
        <table className="table-fixed w-full min-w-[1200px] border border-gray-300 rounded shadow">
          <thead className="bg-blue-600 text-white">
            <tr className="h-12 text-sm">
              <th className="w-10"></th>
              <th className="px-4 text-left">Project</th>
              <th className="px-4 text-left">Center</th>
              <th className="px-4 text-left">From</th>
              <th className="px-4 text-left">To</th>
              <th className="px-4 text-left">Bandwidth</th>
              <th className="px-4 text-left">Circuits</th>
              <th className="px-4 text-right">One-Time</th>
              <th className="px-4 text-right">Annual</th>
              <th className="px-4 text-left">GST</th>
              <th className="px-4 text-left">Mode</th>
              <th className="px-4 text-left">Vendor</th>
              <th className="px-4 text-center">Actions</th>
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

      {/* OTHER CELLS */}
      <td className="px-4 py-2">{item.project_name ?? "-"}</td>
      <td className="px-4 py-2">{item.user_center ?? "-"}</td>

      {/* FROM LOCATION */}
      <td className="px-4 py-2">{item.from_location ?? "-"}</td>

      {/* TO LOCATION WITH CLICK */}
      <td
        className="px-4 py-2 cursor-pointer text-blue-600 hover:underline"
        onClick={() => handleItemClick(item)}
      >
        {item.to_location ?? "-"}
      </td>

      {/* REST OF CELLS */}
      <td className="px-4 py-2">{item.bandwidth ?? "-"}</td>
      <td className="px-4 py-2">{item.no_of_circuits ?? "-"}</td>
      <td className="px-4 py-2 text-right">{item.one_time_charges ?? "-"}</td>
      <td className="px-4 py-2 text-right">{item.annual_recurring_charges ?? "-"}</td>
      <td className="px-4 py-2">{item.gst ?? "-"}</td>
      <td className="px-4 py-2">{item.mode_of_tender ?? "-"}</td>
      <td className="px-4 py-2">{item.vendor_name ?? "-"}</td>

      <td className="px-4 text-center">
        <button
          onClick={() =>
            setDeleteTarget({
              type: "item",
              item_id: item.item_id,
            })
          }
          className="text-red-600 hover:underline text-sm"
        >
          Delete
        </button>
      </td>
    </tr>

    {/* SPECS ROWS */}
    {expandedRows.has(item.item_id) && (
      <tr>
        <td colSpan={13} className="bg-gray-50 px-6 py-4">
          <div className="space-y-3">
            {item.specifications.map((spec, i) => (
              <div key={i} className="flex justify-between gap-4">
                <p className="bg-white p-3 rounded shadow flex-1">
                  {spec.value}
                </p>
                <button
                  onClick={() =>
                    setDeleteTarget({
                      type: "spec",
                      item_id: item.item_id,
                      spec_id: spec.spec_id,
                    })
                  }
                  className="text-red-600 text-sm hover:underline"
                >
                  Delete
                </button>
              </div>
            ))}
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

export default CircuitUpdateTable;
