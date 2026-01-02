"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import {
  ItemsJSON,
  SpecificationsJSON,
} from "@/app/src/constants/insertbyInterface";

type ProductSearchContextType = {
  items: ItemsJSON;
  specifications: SpecificationsJSON;
  setItems: (data: ItemsJSON) => void;
  setSpecifications: (data: SpecificationsJSON) => void;
  clearSearch: () => void;
};

const ProductSearchContext = createContext<ProductSearchContextType | undefined>(undefined);

export const useProductSearch = () => {
  const context = useContext(ProductSearchContext);
  if (!context) {
    throw new Error("useProductSearch must be used within a ProductSearchProvider");
  }
  return context;
};

export const ProductSearchProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<ItemsJSON>([]);
  const [specifications, setSpecifications] = useState<SpecificationsJSON>([]);

  const clearSearch = () => {
    setItems([]);
    setSpecifications([]);
  };

  return (
    <ProductSearchContext.Provider
      value={{
        items,
        specifications,
        setItems,
        setSpecifications,
        clearSearch,
      }}
    >
      {children}
    </ProductSearchContext.Provider>
  );
};
