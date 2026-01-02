"use client"

import Image from "next/image"
import Link from "next/link"
import React from "react"

const searchOptions = [
  {
    title: "Search Products",
    description:
      "Discover a wide range of products tailored to your business needs with smart and fast search.",
    icon: "/svg/product.svg",
    route: "/search/productSearch/filtersearch",
  },
  {
    title: "Search Services",
    description:
      "Find trusted services and solutions designed to help your business grow effortlessly.",
    icon: "/svg/service.svg",
    route: "/search/serviceSearch/filtersearch",
  },
  {
    title: "Search Lease Circuits",
    description:
      "Explore available lease circuits with flexible options and transparent pricing.",
    icon: "/svg/circuit.svg",
    route: "/search/circuitSearch/filtersearch",
  },
]

function SearchPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-20 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            What would you like to explore?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Choose a category below to begin your journey with clarity and ease.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-3">
          {searchOptions.map((item, index) => (
            <Link
              key={index}
              href={item.route}
              className="block rounded-3xl border border-slate-200 bg-white/80 p-10 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="mb-8 flex items-center justify-center">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={96}
                  height={96}
                  priority
                />
              </div>

              {/* Title */}
              <h3 className="mb-3 text-center text-2xl font-semibold text-slate-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-center text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SearchPage
