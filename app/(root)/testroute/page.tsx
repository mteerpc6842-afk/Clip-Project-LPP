"use client";

import React from "react";
import { TableItem } from "@/app/src/constants/resultTable";
import ItemsTable from "@/components/search/productSearch/SearchTable";

const VERY_LONG_TEXT =
  "This is an extremely long string ".repeat(30) +
  "🚀🔥💥 中文 العربية हिन्दी";

const VERY_LONG_SPEC =
  "SPEC START\n" +
  "A".repeat(5000) +
  "\nSPEC END";

export const generateExtremeItems = (count: number): TableItem[] => {
  return Array.from({ length: count }).map((_, index) => ({
    item_id: index + 1,

    project_name:
      index % 2 === 0
        ? "Extremely Long Project Name ".repeat(10)
        : "Project Alpha",

    vendor_name:
      index % 3 === 0
        ? "Vendor With A Very Very Very Long Name That Must Wrap Correctly"
        : "Vendor Co.",

    date:
      index % 4 === 0
        ? "2099-12-31"
        : index % 4 === 1
        ? "1970-01-01"
        : "Invalid-Date-String",

    item_name:
      index % 3 === 0
        ? VERY_LONG_TEXT
        : index % 3 === 1
        ? ""
        : `Normal Item ${index}`,

    make:
      index % 2 === 0
        ? "VeryVeryVeryVeryVeryVeryLongMakeNameThatShouldWrapCorrectly"
        : "Make",

    model:
      index % 4 === 0
        ? "<script>alert('xss')</script>"
        : "Model-" + "X".repeat(index % 20),

    category:
      index % 5 === 0
        ? "Category-With-A-Very-Long-Name-That-Never-Ends"
        : "Cat",

    price:
      index % 4 === 0
        ? 999999999999
        : index % 4 === 1
        ? -100
        : 0,

    quantity:
      index % 3 === 0
        ? "1000000"
        : index % 3 === 1
        ? "-5"
        : "0",

    currency:
      index % 2 === 0 ? "USD" : "₹ INR VERY LONG CURRENCY NAME",

    gst:
      index % 2 === 0 ? 18 : 999999999,

    specifications:
      index % 3 === 0
        ? []
        : Array.from({ length: index % 10 === 0 ? 100 : 3 }).map((__, i) => ({
            spec_id: i + 1,
            value:
              i % 2 === 0
                ? VERY_LONG_SPEC
                : `Short spec ${i} for item
                checking
                if this approach preserves line spacing 
                 ${index}`,
          })),
  }));
};

export default function ItemsTableStressTestPage() {
  const extremeItems = generateExtremeItems(50); // increase to 200+ for perf testing

  return (
    <div className=" bg-gray-100 w-full h-full">
      <h1 className="text-2xl font-bold p-6">
        Items Table – Extreme Data Stress Test
      </h1>

      <ItemsTable
        items={extremeItems}
        specificationQuery="spec"
      />
    </div>
  );
}
