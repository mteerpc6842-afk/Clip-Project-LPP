"use client";

import { createContext, useContext, useState, ReactNode } from "react";

import {LeaseCircuitItemsJSON, LeaseCircuitSpecificationsJSON } from "@/app/src/constants/LeaseCircuitInterface"


type LeaseCircuitSearchContextType = {
  items: LeaseCircuitItemsJSON;
  specifications: LeaseCircuitSpecificationsJSON;
  setItems: (data: LeaseCircuitItemsJSON) => void;
  setSpecifications: (data: LeaseCircuitSpecificationsJSON) => void;
  clearSearch: () => void;
};

const LeaseCircuitSearchContext = createContext<LeaseCircuitSearchContextType | undefined>(undefined);

export const useSearch = () => {
  const context = useContext(LeaseCircuitSearchContext);
  if (!context) {
    throw new Error("useLeaseCircuitSearch must be used within a LeaseCircuitSearchProvider");
  }
  return context;
};

export const LeaseCircuitSearchProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<LeaseCircuitItemsJSON>([]);
  const [specifications, setSpecifications] = useState<LeaseCircuitSpecificationsJSON>([]);

  const clearSearch = () => {
    setItems([]);
    setSpecifications([]);
  };

  return (
    <LeaseCircuitSearchContext.Provider
      value={{
        items,
        specifications,
        setItems,
        setSpecifications,
        clearSearch,
      }}
    >
      {children}
    </LeaseCircuitSearchContext.Provider>
  );
};
