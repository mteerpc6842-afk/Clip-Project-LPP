// app/search/layout.tsx
import { LeaseCircuitSearchProvider } from "@/app/src/context/circuit/CircuitSearchContext";
import { ReactNode } from "react";

export default function SearchLayout({ children }: { children: ReactNode }) {
  return <LeaseCircuitSearchProvider>{children}</LeaseCircuitSearchProvider>;
}
