"use client";

import { useMemo, useState } from "react";
import { useSearch } from "@/app/src/context/circuit/CircuitSearchContext";
import {
  LeaseCircuitItemsJSON as ItemsJSON,
  LeaseCircuitSpecificationsJSON as SpecificationsJSON,
} from "@/app/src/constants/LeaseCircuitInterface";
import { LeaseCircuitTableItem as LeaseCircuitItem } from "@/app/src/constants/resultTable";
import CircuitUpdateTable from "@/components/update/LeaseCircuitUpdate/CircuitUpdateTable";


export default function ResultsPage() {
  const {
    items: itemsJSON = [],
    specifications: specificationsJSON = [],
  } = useSearch();

  console.log("We are checking the real issue here")
  console.log(itemsJSON, specificationsJSON);

  const [filters, setFilters] = useState({
    project_name: "",
    from_location: "",
    to_location: "",
    bandwidth: "",
    no_of_circuits: "",
    specification: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredItems: LeaseCircuitItem[] = useMemo(() => {
    /** Map specifications by item_id */
    const specMap: Record<number, SpecificationsJSON> = {};

    for (const spec of specificationsJSON) {
      if (!spec.item_id) continue;
      if (!specMap[spec.item_id]) {
        specMap[spec.item_id] = [];
      }
      specMap[spec.item_id].push(spec);
    }

    return itemsJSON
      .filter((item) => item.item_id !== undefined)
      .filter((item) => {
        const specs = specMap[item.item_id!] ?? [];

        const matchesProject =
          !filters.project_name ||
          item.project_name
            .toLowerCase()
            .includes(filters.project_name.toLowerCase());

        const matchesFromLocation =
          !filters.from_location ||
          item.from_location
            ?.toLowerCase()
            .includes(filters.from_location.toLowerCase());

        const matchesToLocation =
          !filters.to_location ||
          item.to_location
            ?.toLowerCase()
            .includes(filters.to_location.toLowerCase());

        const matchesBandwidth =
          !filters.bandwidth ||
          item.bandwidth
            ?.toLowerCase()
            .includes(filters.bandwidth.toLowerCase());

        const matchesNoOfCircuits =
          !filters.no_of_circuits ||
          item.no_of_circuits
            ?.toLowerCase()
            .includes(filters.no_of_circuits.toLowerCase());

        const matchesSpecification =
          !filters.specification ||
          specs.some((spec) =>
            spec.specification
              .toLowerCase()
              .includes(filters.specification.toLowerCase())
          );

        return (
          matchesProject &&
          matchesFromLocation &&
          matchesToLocation &&
          matchesBandwidth &&
          matchesNoOfCircuits &&
          matchesSpecification
        );
      })
      .map((item) => ({
        item_id: item.item_id!, // ✅ item_id only
        project_name: item.project_name,
        vendor_name: item.vendor_name?? "",
        user_center: item.user_center?? "",
        date: item.date,
        file_name: item.file_name,
        from_location: item.from_location?? "",
        to_location: item.to_location?? "",
        bandwidth: item.bandwidth?? "",
        no_of_circuits: item.no_of_circuits?? "",
        one_time_charges: item.one_time_charges?? "0",
        annual_recurring_charges: item.annual_recurring_charges?? "0",
        gst: item.gst?? "0",
        mode_of_tender: item.mode_of_tender?? "",

        specifications:
          specMap[item.item_id!]?.map((spec) => ({
            spec_id: spec.spec_id,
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
            name="project_name"
            placeholder="Project Name"
            value={filters.project_name}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />
          <input
            name="from_location"
            placeholder="From Location"
            value={filters.from_location}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />
          <input
            name="to_location"
            placeholder="To Location"
            value={filters.to_location}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />
          <input
            name="bandwidth"
            placeholder="Bandwidth"
            value={filters.bandwidth}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />
          <input
            name="no_of_circuits"
            placeholder="No. of Circuits"
            value={filters.no_of_circuits}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />
          <input
            name="specification"
            placeholder="Search in Specifications"
            value={filters.specification}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />
        </div>
      </div>

      <CircuitUpdateTable items={filteredItems} />
    </div>
  );
}
