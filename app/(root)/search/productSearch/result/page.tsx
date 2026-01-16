"use client";

import { useMemo, useState } from "react";
import { useProductSearch } from "@/app/src/context/product/ProductSearchContext";
import ItemsTable from "@/components/search/productSearch/SearchTable";
import { ResultItemsJSON as ItemsJSON, ResultSpecificationsJSON as SpecificationsJSON } from "@/app/src/constants/resultTable";
import { TableItem } from "@/app/src/constants/resultTable";

export default function ResultsPage() {
  const {
    items: itemsJSON = [],
    specifications: specificationsJSON = [],
  } = useProductSearch();
  

  const [filters, setFilters] = useState({
    item_name: "",
    project_name: "",
    make: "",
    model: "",
    category: "",
    specification: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredItems: TableItem[] = useMemo(() => {
    // Map specifications by item_id

    
    const specMap: Record<number, SpecificationsJSON> = {};
    for (const spec of specificationsJSON) {
      if (!spec.item_id) continue;
      if (!specMap[spec.item_id]) specMap[spec.item_id] = [];
      specMap[spec.item_id].push(spec);
    }
  
    return itemsJSON
      // Make sure item_id is defined
      .filter((item) => item.item_id !== undefined)
      .filter((item) => {
        const itemSpecs = specMap[item.item_id!] ?? [];
        const matchesItemName =
          !filters.item_name ||
          item.item_name.toLowerCase().includes(filters.item_name.toLowerCase());
        const matchesProject =
          !filters.project_name ||
          item.project_name.toLowerCase().includes(filters.project_name.toLowerCase());
        const matchesMake =
          !filters.make || item.make.toLowerCase().includes(filters.make.toLowerCase());
        const matchesModel =
          !filters.model || item.model.toLowerCase().includes(filters.model.toLowerCase());
        const matchesCategory =
          !filters.category ||
          item.category.toLowerCase().includes(filters.category.toLowerCase());
        const matchesSpecification =
          !filters.specification ||
          itemSpecs.some((spec) =>
            spec.specification.toLowerCase().includes(filters.specification.toLowerCase())
          );
  
        return (
          matchesItemName &&
          matchesProject &&
          matchesMake &&
          matchesModel &&
          matchesCategory &&
          matchesSpecification
        );
      })
      .map((item) => ({
        item_id: item.item_id!, // safe because of previous filter
        project_name: item.project_name,
        date: item.date,
        file_name: item.file_name,
        user_center: item.user_center,
        vendor_name: item.vendor_name,
        item_name: item.item_name,
        make: item.make,
        model: item.model,
        category: item.category,
        price: item.price,
        quantity: item.quantity,
        currency: item.currency,
        gst:item.gst,
        specifications: specMap[item.item_id!]?.map((spec) => ({
          value: spec.specification,
        })) ?? [],
      }));
  }, [itemsJSON, specificationsJSON, filters]);
  
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-blue-700">Search Results</h1>
        <p className="text-gray-600">
          Showing {filteredItems.length} of {itemsJSON.length} records
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Refine Results
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="item_name"
            placeholder="Item Name"
            value={filters.item_name}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="project_name"
            placeholder="Project Name"
            value={filters.project_name}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="make"
            placeholder="Make"
            value={filters.make}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="model"
            placeholder="Model"
            value={filters.model}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="category"
            placeholder="Category"
            value={filters.category}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="specification"
            placeholder="Search in Specifications"
            value={filters.specification}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </div>

      <ItemsTable items={filteredItems}  specificationQuery={filters.specification} />
    </div>
  );
}
