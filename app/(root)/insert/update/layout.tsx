// app/search/layout.tsx
import { SearchProvider } from "@/app/src/context/SearchContext";
import { ReactNode } from "react";

export default function UpdateLayout({ children }: { children: ReactNode }) {
  return <SearchProvider>{children}</SearchProvider>;
}
