import SearchFilter from "@/components/search/circuitSearch/SearchFilter";


export default function Search() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Content Card */}
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
          <SearchFilter />
        </div>
      </div>
    </div>
  )
}
