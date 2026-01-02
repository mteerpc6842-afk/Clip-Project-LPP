// app/search/layout.tsx
import { SearchProvider } from "@/app/src/context/SearchContext";
import { ReactNode } from "react";

export default function SearchLayout({ children }: { children: ReactNode }) {
  return <SearchProvider>{children}</SearchProvider>;
}
