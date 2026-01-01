"use client"

import Image from "next/image"
import Link from "next/link"
import React from "react"

const InsertOptions = [
  {
    title: (
      <>
        Insert & Update <br /> Products
      </>
    ),
    description:
      "Easily add new products or update existing ones to keep your inventory accurate and current.",
    icon: "/svg/product.svg",
    route: "/insert/productInsert",
  },
  {
    title: (
      <>
        Insert & Update <br /> Services
      </>
    ),
    description:
      "Add or edit services effortlessly, ensuring all operational details remain up-to-date.",
    icon: "/svg/service.svg",
    route: "/insert/serviceInsert",
  },
  {
    title: (
      <>
        Insert & Update <br /> Lease Circuits
      </>
    ),
    description:
      "Manage lease circuit information efficiently, whether inserting new records or updating existing ones.",
    icon: "/svg/circuit.svg",
    route: "/insert/leaseCircuitInsert",
  },
];

function InsertPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-20 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            What would you like to Insert or Update?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Select a category below to seamlessly add new records or keep existing data accurate.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-3">
          {InsertOptions.map((item, index) => (
            <Link
              key={index}
              href={item.route}
              className="block rounded-3xl border border-slate-200 bg-white/80 p-10 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="mb-8 flex items-center justify-center">
                <Image
                  src={item.icon}
                  alt="img"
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

export default InsertPage
