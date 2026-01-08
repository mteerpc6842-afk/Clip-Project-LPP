"use client";

import { useEffect, useState } from "react";
import NewManpowerByInterface from "../page"; // Your Manpower edit page
import { getLastRecord, clearRecords } from "@/app/utils/manpowerIndexedDB";
import { Manpower } from "@/app/src/constants/ManpowerInterface";

export default function Page() {
  const [manpowerJSON, setManpowerJSON] = useState<Manpower[] | undefined>(undefined);

  useEffect(() => {
    const fetchRecord = async () => {
      const record = await getLastRecord();
      if (record?.manpower) {
        setManpowerJSON(record.manpower);
        await clearRecords(); // clear after loading
      }
    };
    fetchRecord();
  }, []);

  if (!manpowerJSON) return <p className="text-center py-20">Loading record...</p>;

  return <NewManpowerByInterface manpowerJSON={manpowerJSON} />;
}
