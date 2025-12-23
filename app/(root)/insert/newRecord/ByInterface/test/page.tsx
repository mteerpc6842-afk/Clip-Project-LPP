"use client";

import React from "react";
import NewRecordByInterface from "../page";

/* ---------------- Mock Data ---------------- */

const itemsJSON = [
  {
    project_name: "Strategic Infrastructure Initiative: Global Expansion & Disaster Recovery 2025",
    date: "2025-12-23",
    vendor_name: "International Unified Systems & Hardware Logistics Group (IUSHLG)",
    item_name: "Quantum-Ready High-Density Compute Node (Gen 12 Architecture)",
    make: "SuperCompute Systems",
    model: "SC-X12-ULTRA-MAX-2025-DR-REV4-GOLD",
    category: "Data Center Hardware",
    price: 154500.99,
    quantity: 8,
    currency: "USD",
  },
  {
    project_name: "Strategic Infrastructure Initiative: Global Expansion & Disaster Recovery 2025",
    date: "2025-12-23",
    vendor_name: "StorageVault Global Infrastructure",
    item_name: "All-Flash NVMe Unified Storage Array with AI-Driven Deduplication Engine",
    make: "FlashMaster",
    model: "FM-9000-NVMe-PRO-PLATINUM-V3",
    category: "Storage Infrastructure",
    price: 89000.00,
    quantity: 2,
    currency: "USD",
  },
  {
    project_name: "Project CyberShield: Advanced Security Operations Center (SOC) Deployment",
    date: "2025-11-15",
    vendor_name: "SecuriCore Defense Solutions",
    item_name: "Next-Gen Managed Threat Detection Firewall Appliance",
    make: "FortiGate",
    model: "FG-3000F-BDL-950-60",
    category: "Networking/Security",
    price: 45000.00,
    quantity: 4,
    currency: "USD",
  },
  {
    project_name: "Global Office Hybrid-Work Implementation Phase 4",
    date: "2025-10-01",
    vendor_name: "Modern Workspace Furnishings Inc.",
    item_name: "Executive Ergonomic Performance Seating with Haptic Feedback",
    make: "Herman Miller x Logitech",
    model: "Embody-Gaming-G1",
    category: "Furniture",
    price: 1850.00,
    quantity: 50,
    currency: "USD",
  },
  {
    project_name: "Creative Studio Content Pipeline Overhaul",
    date: "2025-09-20",
    vendor_name: "Visual Effects Supply Co.",
    item_name: "8K Ultra-Wide Reference Color Grading Monitor",
    make: "Sony",
    model: "BVM-HX310-PRO",
    category: "Visual Hardware",
    price: 32000.00,
    quantity: 5,
    currency: "USD",
  }
];

const specificationsJSON = [
  {
    item_name: "Quantum-Ready High-Density Compute Node (Gen 12 Architecture)",
    specification: "The primary processing unit is equipped with Dual Intel Xeon Platinum 9500 series processors, each boasting 60 performance cores for a cumulative 120 cores per chassis. It features an integrated AI acceleration engine that utilizes Advanced Matrix Extensions (AMX) to optimize deep learning training and inference tasks directly on the silicon. This is complemented by a sophisticated liquid-cooling loop designed to dissipate up to 400W of TDP per socket, ensuring that thermal throttling does not occur during sustained 100% utilization cycles in high-density rack environments where ambient airflow might be restricted. Additionally, the unit includes hardware-level root-of-trust encryption modules that secure the boot process and ensure firmware integrity against sophisticated persistent threats and side-channel attacks."
  },
  {
    item_name: "Quantum-Ready High-Density Compute Node (Gen 12 Architecture)",
    specification: "8TB of Octa-Channel DDR5-5600MT/s Registered ECC SDRAM utilizing high-density 256GB LRDIMM modules, providing a total memory bandwidth exceeding 400GB/s per socket to eliminate bottlenecks in large-scale genomic sequencing or complex financial modeling simulations."
  },
  {
    item_name: "All-Flash NVMe Unified Storage Array with AI-Driven Deduplication Engine",
    specification: "Storage utilizes a massive array of 24x 30.72TB Enterprise NVMe Gen5 U.2 SSDs, offering an astronomical raw capacity that is further optimized by a proprietary hardware-accelerated inline compression engine capable of achieving a 5:1 data reduction ratio without latency penalties."
  },
  {
    item_name: "Next-Gen Managed Threat Detection Firewall Appliance",
    specification: "Includes a lifetime subscription to AI-powered sandbox analysis, real-time DNS filtering, and SSL inspection capabilities with a throughput of 150Gbps even when deep packet inspection is fully enabled on all ingress and egress traffic ports."
  },
  {
    item_name: "Executive Ergonomic Performance Seating with Haptic Feedback",
    specification: "Features a multi-layered pixelated support system that distributes weight evenly across the seat and backrest, paired with an adjustable PostureFit SAC lumbar support mechanism designed to maintain natural spinal curvature during extended 12-hour operational shifts."
  },
  {
    item_name: "8K Ultra-Wide Reference Color Grading Monitor",
    specification: "True 10-bit Panel with 1,000,000:1 contrast ratio, supporting HDR10, HLG, and Dolby Vision standards, featuring a peak brightness of 1000 nits and 99.9% coverage of the DCI-P3 color gamut for frame-accurate cinematic color reproduction."
  }
];

/* ---------------- Test Component ---------------- */

export default function TestPopulateRecord() {
  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Edge Case Testing: Large Data Loads</h1>
      <NewRecordByInterface
        itemsJSON={itemsJSON}
        specificationsJSON={specificationsJSON}
      />
    </div>
  );
}