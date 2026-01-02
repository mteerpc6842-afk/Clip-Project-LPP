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
  const [deleteTarget, setDeleteTarget] = useState<{
    type: "item" | "spec";
    item_id: number;
    spec_id?: number;
  } | null>(null);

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
      "/insert/productInsert/newRecord/ByInterface/RecordedInterface";
  };

  // -------- DELETE ITEM (with all specs) ----------
  const deleteItem = async (item_id: number) => {
    try {
      const res = await fetch("/api/product/delete/item", {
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
      } else {
        throw new Error("Delete failed");
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to delete item.");
    } finally {
      setDeleteTarget(null);
    }
  };

  // -------- DELETE SINGLE SPEC ----------
  const deleteSpec = async (item_id: number, spec_id?: number) => {
    if (!spec_id) return;
    try {
      const res = await fetch("/api/product/delete/specification", {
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
      } else {
        throw new Error("Delete failed");
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to delete specification.");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="p-6 relative">
      {/* POPUP MESSAGE */}
      {message && (
        <div className="fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded shadow-lg z-50">
          {message}
          <button className="ml-4 font-bold" onClick={() => setMessage(null)}>
            ✕
          </button>
        </div>
      )}
  
      {/* CONFIRM DELETE MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md max-w-sm w-full text-center">
            <p className="mb-4">
              Are you sure you want to delete this{" "}
              {deleteTarget.type === "item"
                ? "item and its specifications"
                : "specification"}
              ?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-red-600 text-white px-4 py-2 rounded"
                onClick={() =>
                  deleteTarget.type === "item"
                    ? deleteItem(deleteTarget.item_id)
                    : deleteSpec(deleteTarget.item_id, deleteTarget.spec_id)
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
        <table className="table-fixed w-full min-w-[900px] border border-gray-300 rounded-lg shadow-sm">
          <thead className="bg-blue-600 text-white">
            <tr className="h-12 text-sm">
              <th className="w-10 sm:w-12"></th>
  
              <th className="w-[22%] sm:w-[20%] px-4 text-left  ">Item Name</th>
              <th className="w-[10%] px-4 text-left  ">Center</th>
              <th className="w-[10%] px-4 text-left  ">Make</th>
              <th className="w-[10%] px-4 text-left  ">Model</th>
              <th className="w-[10%] px-4 text-left  ">Category</th>
              <th className="w-[8%] px-4 text-right  ">Price</th>
              <th className="w-[8%] px-4 text-right  ">Quantity</th>
              <th className="w-[8%] px-4 text-left  ">Currency</th>
              <th className="w-[6%] px-4 text-left  ">GST</th>
              <th className="w-[8%] px-4 text-center  ">Actions</th>
            </tr>
          </thead>
  
          <tbody className="text-sm">
            {tableItems.map((item, idx) => (
              <React.Fragment key={item.item_id}>
                <tr
                  className={`border-b border-gray-300 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  {/* TOGGLE */}
                  <td
                    className="px-3 py-3 cursor-pointer align-top"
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
  
                  {/* CELLS (fixed height + internal scroll) */}
                  <td
                    className="px-4 py-2 text-blue-600 cursor-pointer hover:underline align-top"
                    onClick={() => handleItemClick(item)}
                  >
                    <div className="max-h-20 overflow-y-auto break-words  ">
                      {item.item_name}
                    </div>
                  </td>

                  <td className="px-4 py-2 align-top  ">
                    <div className="max-h-20 overflow-y-auto break-words  ">
                      {item.user_center}
                    </div>
                  </td>
  
                  <td className="px-4 py-2 align-top  ">
                    <div className="max-h-20 overflow-y-auto break-words  ">
                      {item.make}
                    </div>
                  </td>
  
                  <td className="px-4 py-2 align-top  ">
                    <div className="max-h-20 overflow-y-auto break-words  ">
                      {item.model}
                    </div>
                  </td>
  
                  <td className="px-4 py-2 align-top  ">
                    <div className="max-h-20 overflow-y-auto break-words  ">
                      {item.category}
                    </div>
                  </td>
  
                  <td className="px-4 py-2 text-right align-top  ">
                    <div className="max-h-20 overflow-y-auto  ">
                      {item.price}
                    </div>
                  </td>
  
                  <td className="px-4 py-2 text-right align-top">
                    <div className="max-h-20 overflow-y-auto">
                      {item.quantity}
                    </div>
                  </td>
  
                  <td className="px-4 py-2 align-top">
                    <div className="max-h-20 overflow-y-auto break-words">
                      {item.currency}
                    </div>
                  </td>
  
                  <td className="px-4 py-2 align-top">
                    <div className="max-h-20 overflow-y-auto">
                      {item.gst}
                    </div>
                  </td>
  
                  <td className="px-4 py-2 text-center align-top">
                    <button
                      onClick={() =>
                        setDeleteTarget({ type: "item", item_id: item.item_id })
                      }
                      className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
  
                {/* SPECIFICATIONS */}
                {expandedRows.has(item.item_id) && (
                  <tr>
                    <td
                      colSpan={10}
                      className="bg-gray-50 px-4 py-3 border-t"
                    >
                      <div className="max-h-[40vh] overflow-y-auto space-y-2">
                        {item.specifications.map((spec, i) => (
                          <div
                            key={i}
                            className="flex justify-between gap-4"
                          >
                            <p className="bg-white p-3 rounded shadow flex-1 break-words whitespace-pre-wrap">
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
                              className="text-red-600 text-sm hover:underline self-start"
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

export default ItemsTable;
