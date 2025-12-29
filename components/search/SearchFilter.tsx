"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSearch } from "@/app/src/context/SearchContext";


export default function SearchFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const { setItems, setSpecifications } = useSearch();
  const isUpdate = pathname?.endsWith("update") ?? false;

  const [filters, setFilters] = useState({
    item_name: "",
    year: "",
    project_name: "",
    make: "",
    model: "",
    category: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    // log input values (to be sent to backend later)
    console.log("Search Filters:", filters);
  
    // later this will be API response
    const result = await fetch('/api/insertData',{
      method:'GET'
    })
    // setItems(dummyItems);
    // setSpecifications(dummySpecifications);
    const data = await result.json()
    // const { itemsJSONOutput,specificationsJSONOutput}=data.data
    setItems(data.itemsJSONOutput)
    setSpecifications(data.specificationsJSONOutput)

    if (isUpdate) {
      router.push("/insert/update/pickRecord");
    } else {
      router.push("/search/result");
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl w-full">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          {isUpdate
            ? "Search record to select for update"
            : "Search Products"}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="item_name"
            placeholder="Item Name"
            value={filters.item_name}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="year"
            placeholder="Year"
            value={filters.year}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="project_name"
            placeholder="Project Name"
            value={filters.project_name}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="make"
            placeholder="Make"
            value={filters.make}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="model"
            placeholder="Model"
            value={filters.model}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="category"
            placeholder="Category"
            value={filters.category}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
