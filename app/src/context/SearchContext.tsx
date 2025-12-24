"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import {
  ItemsJSON,
  SpecificationsJSON,
} from "@/app/src/constants/insertbyInterface";

type SearchContextType = {
  items: ItemsJSON;
  specifications: SpecificationsJSON;
  setItems: (data: ItemsJSON) => void;
  setSpecifications: (data: SpecificationsJSON) => void;
  clearSearch: () => void;
};

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
};

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<ItemsJSON>([]);
  const [specifications, setSpecifications] = useState<SpecificationsJSON>([]);

  const clearSearch = () => {
    setItems([]);
    setSpecifications([]);
  };

  return (
    <SearchContext.Provider
      value={{
        items,
        specifications,
        setItems,
        setSpecifications,
        clearSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};
