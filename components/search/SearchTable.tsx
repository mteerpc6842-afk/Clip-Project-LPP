"use client";

import React, { useState } from "react";
import Image from "next/image";
import { TableItem } from "@/app/src/constants/resultTable";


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

 
  return (
    <div className="p-6">
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg shadow-sm">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="w-12 px-3 py-3"></th>
              <th className="px-4 py-3 w-64 text-left border-l border-blue-300">
                Item Name
              </th>
              <th className="px-4 py-3 w-48 text-left border-l border-blue-300">
                Make
              </th>
              <th className="px-4 py-3 w-48 text-left border-l border-blue-300">
                Model
              </th>
              <th className="px-4 py-3 w-32 text-left border-l border-blue-300">
                Category
              </th>
              <th className="px-4 py-3 w-28 text-right border-l border-blue-300">
                Price
              </th>
              <th className="px-4 py-3 w-28 text-right border-l border-blue-300">
                Quantity
              </th>
              <th className="px-4 py-3 w-32 text-left border-l border-blue-300">
                Currency
              </th>
              <th className="px-4 py-3 w-32 text-left border-l border-blue-300">
                GST
              </th>
            </tr>
          </thead>

          <tbody>
            {items.map((item, idx) => (
              <React.Fragment key={item.item_id}>
                <tr
                  className={`border-b border-gray-600 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  <td
                    className="px-3 py-4 text-center cursor-pointer"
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

                  <td className="px-4 py-4 break-words max-w-[16rem] border-l border-gray-600">
                    {item.item_name}
                  </td>
                  <td className="px-4 py-4 break-words max-w-[12rem] border-l border-gray-600">
                    {item.make}
                  </td>
                  <td className="px-4 py-4 break-words max-w-[12rem] border-l border-gray-600">
                    {item.model}
                  </td>
                  <td className="px-4 py-4 break-words max-w-[8rem] border-l border-gray-600">
                    {item.category}
                  </td>
                  <td className="px-4 py-4 text-right border-l border-gray-600">
                    {item.price}
                  </td>
                  <td className="px-4 py-4 text-right border-l border-gray-600">
                    {item.quantity}
                  </td>
                  <td className="px-4 py-4 border-l border-gray-600">
                    {item.currency}
                  </td>
                  <td className="px-4 py-4 border-l border-gray-600">
                    {item.gst}
                  </td>
                </tr>

                {expandedRows.has(item.item_id) && (
                  <tr>
                    <td colSpan={8} className="bg-gray-50 px-4 py-3 whitespace-pre-wrap">
                      <div className="max-h-[50vh] overflow-y-auto border-l-2 border-blue-200 pl-4 pr-2">
                        {item.specifications.length > 0 ? (
                          item.specifications.map((spec, i) => (
                            <div key={i} className="mb-3  whitespace-pre-wrap ">
                               <p className="p-3 bg-white whitespace-pre-wrap rounded shadow-sm break-words text-gray-700">
                                  {highlightText(spec.value, specificationQuery)}
                                </p>
                            </div>
                          ))
                        ) : (
                          <p className="text-gray-500 italic">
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
