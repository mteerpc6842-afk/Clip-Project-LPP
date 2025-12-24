"use client";

import { useSearchParams } from "next/navigation";
import {
    ItemsJSON,
    SpecificationsJSON,
  } from "@/app/src/constants/insertbyInterface";
import NewRecordByInterface from "../page";

export default function Page() {
  const searchParams = useSearchParams();

  const itemsParam = searchParams.get("items");
  const specsParam = searchParams.get("specs");

  const itemsJSON: ItemsJSON | undefined = itemsParam
    ? JSON.parse(decodeURIComponent(itemsParam))
    : undefined;

  const specificationsJSON: SpecificationsJSON | undefined = specsParam
    ? JSON.parse(decodeURIComponent(specsParam))
    : undefined;

  return (
    <NewRecordByInterface
      itemsJSON={itemsJSON}
      specificationsJSON={specificationsJSON}
    />
  );
}
