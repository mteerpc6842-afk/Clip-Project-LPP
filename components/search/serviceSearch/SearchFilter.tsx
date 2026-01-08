"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSearch } from "@/app/src/context/manpower/ManpowerSearchContext";

export default function ManpowerSearchFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const { setManpower } = useSearch();

  const isUpdate = pathname?.endsWith("serviceUpdate") ?? false;

  const [filters, setFilters] = useState({
    post: "",
    position: "",
    date: "",
    qualifications: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value.trim()) {
        params.append(key, value);
      }
    });

    const res = await fetch(`/api/manpower/getData?${params.toString()}`, {
      method: "GET",
    });

    const data = await res.json();

    setManpower(data.manpowerJSONOutput);

    console.log("Fetched manpower data:", data.manpowerJSONOutput);

    if (isUpdate) {
      router.push("/update/serviceUpdate/pickRecord");
    } else {
      router.push("/search/serviceSearch/result");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-sky-100 to-indigo-100 px-6">
    <div className="relative w-full max-w-4xl">
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-400 opacity-30 blur-2xl" />

      <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-10">
        <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent mb-8">
            {isUpdate ? "Search Manpower to Update" : "Search Manpower"}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="post"
              placeholder="Post"
              value={filters.post}
              onChange={handleChange}
               className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
            <input
              name="position"
              placeholder="Position"
              value={filters.position}
              onChange={handleChange}
               className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
            <input
              name="date"
              type="date"
              placeholder="Date"
              value={filters.date}
              onChange={handleChange}
               className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
           
            <input
              name="qualifications"
              placeholder="Qualifications"
              value={filters.qualifications}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 md:col-span-2"
            />
          </div>

          <div className="mt-10 flex justify-center">
            <button
              onClick={handleSubmit}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600  px-10 py-4 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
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
