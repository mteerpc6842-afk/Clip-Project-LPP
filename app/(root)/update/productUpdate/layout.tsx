// app/search/layout.tsx
import { ProductSearchProvider } from "@/app/src/context/product/ProductSearchContext";
import { ReactNode } from "react";

export default function UpdateLayout({ children }: { children: ReactNode }) {
  return <ProductSearchProvider>{children}</ProductSearchProvider>;
}
