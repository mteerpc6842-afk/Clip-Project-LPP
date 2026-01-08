// app/search/layout.tsx
import { ManpowerSearchProvider } from "@/app/src/context/manpower/ManpowerSearchContext";
import { ReactNode } from "react";

export default function SearchLayout({ children }: { children: ReactNode }) {
  return <ManpowerSearchProvider>{children}</ManpowerSearchProvider>;
}
