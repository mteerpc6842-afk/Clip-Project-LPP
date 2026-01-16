"use client";

import React, { useState } from "react";
import Link from "next/link";

function Insert() {
  const [showNewOptions, setShowNewOptions] = useState(false);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br  from-rose-200 via-white to-emerald-300  flex items-center justify-center px-6">
      <div className="max-w-3xl w-full">
        {/* Glass Container */}
        <div className="rounded-3xl border border-white/30 bg-white/40 backdrop-blur-xl shadow-xl p-10 md:p-14">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-semibold text-gray-900">
              Manage Purchase Lease Circuit Records
            </h1>
            <p className="mt-4 text-gray-600 max-w-xl mx-auto">
              Choose how you want to work with purchase records in Clip.
              Update existing data or add a new record using flexible methods.
            </p>
          </div>

          {/* Primary Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Update Record (dim & disabled when new is selected) */}
            <Link
              href="/update/circuitUpdate"
              aria-disabled={showNewOptions}
              tabIndex={showNewOptions ? -1 : 0}
              className={`rounded-2xl border border-white/40 backdrop-blur-md p-8 text-left transition-all
                ${
                  showNewOptions
                    ? "bg-white/30 opacity-50 cursor-not-allowed pointer-events-none"
                    : "bg-white/60 shadow-sm hover:shadow-lg hover:-translate-y-1"
                }`}
            >
              <h2 className="text-xl font-medium text-gray-900">
                Update Existing Record
              </h2>
              <p className="mt-3 text-sm text-gray-600">
                Edit or revise details of a previously stored purchase record.
              </p>
            </Link>

            {/* New Record */}
            <button
              onClick={() => setShowNewOptions((prev) => !prev)}
              className="rounded-2xl border border-white/40 bg-white/60 backdrop-blur-md p-8 shadow-sm text-left transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <h2 className="text-xl font-medium text-gray-900">
                Add New Record
              </h2>
              <p className="mt-3 text-sm text-gray-600">
                Create a fresh purchase entry using one of the available methods.
              </p>
            </button>
          </div>

          {/* Conditional New Record Options */}
          {showNewOptions && (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* By Interface */}
              <Link
                href="/insert/leaseCircuitInsert/newRecord/ByInterface"
                className="rounded-2xl border border-white/40 bg-white/70 backdrop-blur-lg p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <h3 className="text-lg font-medium text-gray-900">
                  Add via Interface
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Manually enter purchase details using the website interface.
                </p>
              </Link>

              {/* By Documents */}
              <Link
                href="/insert/leaseCircuitInsert/newRecord/ByDocs"
                className="rounded-2xl border border-white/40 bg-white/70 backdrop-blur-lg p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <h3 className="text-lg font-medium text-gray-900">
                  Add via Documents
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Upload an Excel sheet and Word document containing purchase data.
                </p>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Insert;
