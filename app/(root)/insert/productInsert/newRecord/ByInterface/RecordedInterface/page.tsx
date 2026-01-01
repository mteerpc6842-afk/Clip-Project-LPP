"use client";

import { useEffect, useState } from "react";
import NewRecordByInterface from "../page";
import { getLastRecord, clearRecords } from "@/app/utils/indexedDB";
import { ItemsJSON, SpecificationsJSON } from "@/app/src/constants/insertbyInterface";

export default function Page() {
  const [itemsJSON, setItemsJSON] = useState<ItemsJSON | undefined>(undefined);
  const [specificationsJSON, setSpecificationsJSON] = useState<SpecificationsJSON | undefined>(undefined);

  useEffect(() => {
    const fetchRecord = async () => {
      const record = await getLastRecord();
      if (record) {
        setItemsJSON(record.items);
        setSpecificationsJSON(record.specs);
        await clearRecords(); // clear after loading
      }
    };
    fetchRecord();
  }, []);

  if (!itemsJSON || !specificationsJSON) return <p className="text-center py-20">Loading record...</p>;

  return <NewRecordByInterface itemsJSON={itemsJSON} specificationsJSON={specificationsJSON} />;
}
