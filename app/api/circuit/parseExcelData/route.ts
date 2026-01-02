import { parseExcel } from "@/app/src/lib/parsers/leaseCircuitParsers/excel";
import { parseExcelSpecs } from "@/app/src/lib/parsers/leaseCircuitParsers/excelSpecs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    console.log(formData)
    const leaseCircuitItemsFile = formData.get(
      "leaseCircuitItemsFile"
    ) as File | null;

    const leaseCircuitSpecsFile = formData.get(
      "leaseCircuitSpecsFile"
    ) as File | null;

    if (!leaseCircuitItemsFile || !leaseCircuitSpecsFile) {
      return NextResponse.json(
        { error: "Lease circuit Excel files are required" },
        { status: 400 }
      );
    }

    // 1. Parse Lease Circuit Items Excel
    const leaseCircuitItemsJSON = await parseExcel(
      leaseCircuitItemsFile
    );
    console.log(
      "The lease circuit items JSON is",
      leaseCircuitItemsJSON
    );

   
    const rawSpecs = await parseExcelSpecs(leaseCircuitSpecsFile);



const firstToLocation = leaseCircuitItemsJSON[0]?.to_location;

const leaseCircuitSpecificationsJSON = rawSpecs.map((spec) => ({
  to_location: firstToLocation,
  specification: spec.specification,
}));

    console.log(
      "The raw lease circuit specifications are",
      leaseCircuitSpecificationsJSON
    );

    return NextResponse.json({
      leaseCircuitItemsJSON,
      leaseCircuitSpecificationsJSON,
    });
  } catch (error) {
    console.error("Lease circuit parse error:", error);
    return NextResponse.json(
      { error: "Failed to process lease circuit files" },
      { status: 500 }
    );
  }
}
