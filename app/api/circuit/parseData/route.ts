import { parseExcel } from "@/app/src/lib/parsers/leaseCircuitParsers/excel";
import { parseWord } from "@/app/src/lib/parsers/word";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const excelFile = formData.get("itemsFile") as File | null;
    const wordFile = formData.get("specsFile") as File | null;

    if (!excelFile || !wordFile) {
      return NextResponse.json(
        { error: "Excel and Word files are required" },
        { status: 400 }
      );
    }

    // 1. Parse Excel
    const itemsJSON = await parseExcel(excelFile);
    console.log("The items JSON is", itemsJSON);


    // 2. Parse Word (raw)
    const rawSpecifications = await parseWord(wordFile);
    console.log("The raw specifications are ",rawSpecifications)

   
    const to_location = itemsJSON[0]?.to_location;

    const specificationsJSON = rawSpecifications.flatMap((spec) =>
      spec.specifications.map((s) => ({
        to_location,
        specification: s.value,
      }))
    );
    console.log("The specifications JSON is", specificationsJSON)

      
    return NextResponse.json({
      itemsJSON,
      specificationsJSON,
    });
  } catch (error) {
    console.error("Parse error:", error);
    return NextResponse.json(
      { error: "Failed to process files" },
      { status: 500 }
    );
  }
}


