"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Manpower, ManpowerJSON } from "@/app/src/constants/ManpowerInterface";

type ManpowerSearchContextType = {
  manpower: ManpowerJSON;
  setManpower: (data: ManpowerJSON) => void;
  clearSearch: () => void;
};

const ManpowerSearchContext = createContext<ManpowerSearchContextType | undefined>(undefined);

export const useSearch = () => {
  const context = useContext(ManpowerSearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a ManpowerSearchProvider");
  }
  return context;
};

export const ManpowerSearchProvider = ({ children }: { children: ReactNode }) => {
  const [manpower, setManpower] = useState<ManpowerJSON>([]);

  const clearSearch = () => {
    setManpower([]);
  };

  return (
    <ManpowerSearchContext.Provider
      value={{
        manpower,
        setManpower,
        clearSearch,
      }}
    >
      {children}
    </ManpowerSearchContext.Provider>
  );
};
