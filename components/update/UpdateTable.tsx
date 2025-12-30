"use client";

import React, { useState } from "react";
import Image from "next/image";
import { TableItem } from "@/app/src/constants/resultTable";
import { saveRecord } from "@/app/utils/indexedDB";

type ItemsTableProps = {
  items: TableItem[];
};

const ItemsTable: React.FC<ItemsTableProps> = ({ items }) => {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [tableItems, setTableItems] = useState<TableItem[]>(items);
  const [message, setMessage] = useState<string | null>(null);

  const toggleRow = (itemId: number) => {
    const newSet = new Set(expandedRows);
    newSet.has(itemId) ? newSet.delete(itemId) : newSet.add(itemId);
    setExpandedRows(newSet);
  };

  const handleItemClick = async (item: TableItem) => {
    const record = {
      items: [item],
      specs: item.specifications.map((s) => ({
        spec_id: s.spec_id,
        item_id: item.item_id,
        item_name: item.item_id ? undefined : item.item_name,
        specification: s.value,
      })),
    };

    await saveRecord(record);
    window.location.href =
      "/insert/newRecord/ByInterface/RecordedInterface";
  };

  // -------- DELETE ITEM (with all specs) ----------
  const deleteItem = async (item_id: number) => {
    if (!confirm("Delete this item and all its specifications?")) return;

    const res = await fetch("/api/delete/item", {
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
      setMessage("Item and its specifications deleted successfully.");
    }
  };

  // -------- DELETE SINGLE SPEC ----------
  const deleteSpec = async (item_id: number, spec_id?: number) => {
    if (!spec_id) return;
    if (!confirm("Delete this specification?")) return;

    const res = await fetch("/api/delete/specification", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ spec_id }),
    });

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
    }
  };

  return (
    <div className="p-6 relative">
      {/* POPUP MESSAGE */}
      {message && (
        <div className="fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded shadow-lg z-50">
          {message}
          <button
            className="ml-4 font-bold"
            onClick={() => setMessage(null)}
          >
            ✕
          </button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg shadow-sm">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="w-12 px-3 py-3"></th>
              <th className="px-4 py-3 text-left">Item Name</th>
              <th className="px-4 py-3 text-left">Make</th>
              <th className="px-4 py-3 text-left">Model</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-4 py-3 text-right">Quantity</th>
              <th className="px-4 py-3 text-left">Currency</th>
              <th className="px-4 py-3 text-left">GST</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {tableItems.map((item, idx) => (
              <React.Fragment key={item.item_id}>
                <tr
                  className={`border-b ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td
                    className="px-3 py-4 cursor-pointer"
                    onClick={() => toggleRow(item.item_id)}
                  >
                    <Image
                      src={
                        expandedRows.has(item.item_id)
                          ? "/svg/minimise.svg"
                          : "/svg/expand.svg"
                      }
                      alt="toggle"
                      width={20}
                      height={20}
                    />
                  </td>

                  <td
                    className="px-4 py-4 text-blue-600 cursor-pointer hover:underline"
                    onClick={() => handleItemClick(item)}
                  >
                    {item.item_name}
                  </td>

                  <td className="px-4 py-4">{item.make}</td>
                  <td className="px-4 py-4">{item.model}</td>
                  <td className="px-4 py-4">{item.category}</td>
                  <td className="px-4 py-4 text-right">{item.price}</td>
                  <td className="px-4 py-4 text-right">{item.quantity}</td>
                  <td className="px-4 py-4">{item.currency}</td>
                  <td className="px-4 py-4">{item.gst}</td>

                  <td className="px-4 py-4 text-center">
                    <button
                      onClick={() => deleteItem(item.item_id)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>

                {expandedRows.has(item.item_id) && (
                  <tr>
                    <td colSpan={9} className="bg-gray-50 px-4 py-3">
                      {item.specifications.map((spec, i) => (
                        <div
                          key={i}
                          className="flex justify-between gap-4 mb-2"
                        >
                          <p className="bg-white p-3 rounded shadow flex-1">
                            {spec.value}
                          </p>
                          <button
                            onClick={() =>
                              deleteSpec(item.item_id, spec.spec_id)
                            }
                            className="text-red-600 text-sm hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      ))}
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
