"use client";

import { useEffect, useState } from "react";
import {
  LeaseCircuitItemsJSON,
  LeaseCircuitSpecificationsJSON,
} from "@/app/src/constants/LeaseCircuitInterface";
import LeaseCircuitNewRecordByInterface from "../page";
import { clearRecords, getLastRecord } from "@/app/utils/LeaseIndexedDB";

export default function LeaseCircuitRecordedInterfacePage() {
  const [itemsJSON, setItemsJSON] = useState<
    LeaseCircuitItemsJSON | undefined
  >(undefined);

  const [specificationsJSON, setSpecificationsJSON] = useState<
    LeaseCircuitSpecificationsJSON | undefined
  >(undefined);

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

  if (!itemsJSON || !specificationsJSON) {
    return <p className="text-center py-20">Loading record...</p>;
  }

  return (
    <LeaseCircuitNewRecordByInterface
      itemsJSON={itemsJSON}
      specificationsJSON={specificationsJSON}
    />
  );
}
