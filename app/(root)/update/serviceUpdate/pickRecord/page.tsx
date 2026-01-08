"use client";

import { useMemo, useState } from "react";
import { useSearch } from "@/app/src/context/manpower/ManpowerSearchContext";
import { Manpower, ManpowerJSON } from "@/app/src/constants/ManpowerInterface";
import ManpowerUpdateTable from "@/components/update/ManpowerUpdate/UpdateTable";


export default function ResultsManpowerPage() {
  const { manpower: manpowerJSON } = useSearch();

  const [filters, setFilters] = useState({
    post: "",
    position: "",
    date: "",
    tax: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredManpower: Manpower[] = useMemo(() => {
    return (manpowerJSON || [])
      .filter((m) => {
        const matchesPost =
          !filters.post || (m.post ?? "").toLowerCase().includes(filters.post.toLowerCase());
        const matchesPosition =
          !filters.position || (m.position ?? "").toLowerCase().includes(filters.position.toLowerCase());
        const matchesDate =
          !filters.date || (m.date ?? "").toLowerCase().includes(filters.date.toLowerCase());
        const matchesTax =
          !filters.tax || (m.tax ?? "").toLowerCase().includes(filters.tax.toLowerCase());

        return matchesPost && matchesPosition && matchesDate && matchesTax;
      });
  }, [manpowerJSON, filters]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-blue-700">Manpower Search Results</h1>
        <p className="text-gray-600">
          Showing {filteredManpower.length} of {(manpowerJSON || []).length} records
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Refine Results
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            name="post"
            placeholder="Post"
            value={filters.post}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="position"
            placeholder="Position"
            value={filters.position}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="date"
            type="date"
            placeholder="Date"
            value={filters.date}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="tax"
            placeholder="Tax"
            value={filters.tax}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </div>

      <ManpowerUpdateTable items={filteredManpower} />
    </div>
  );
}
