"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useProductSearch } from "@/app/src/context/product/ProductSearchContext";


export default function SearchFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const { setItems, setSpecifications } = useProductSearch();
  const isUpdate = pathname?.endsWith("productUpdate") ?? false;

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
    const params = new URLSearchParams();
  
    Object.entries(filters).forEach(([key, value]) => {
      if (value.trim() !== "") {
        params.append(key, value);
      }
    });
  
    const result = await fetch(`/api/product/getData?${params.toString()}`, {
      method: "GET",
    });
  
    const data = await result.json();
  
    setItems(data.itemsJSONOutput);
    setSpecifications(data.specificationsJSONOutput);
    console.log(data);
  
    if (isUpdate) {
      router.push("/update/productUpdate/pickRecord");
    } else {
      router.push("/search/productSearch/result");
    }
  };
  


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-sky-100 to-indigo-100 px-6">
      <div className="relative w-full max-w-4xl">
        {/* Soft glow */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-400 opacity-30 blur-2xl" />
  
        {/* Main card */}
        <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-10">
          <h1 className="mb-8 text-center text-4xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
            {isUpdate
              ? "Search Record to Select for Update"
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
  
          <div className="mt-10 flex justify-center">
            <button
              onClick={handleSubmit}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-10 py-4 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 transition group-hover:opacity-100" />
              <span className="relative">Search</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
  
}

        