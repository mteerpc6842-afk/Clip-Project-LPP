import { parseExcel } from "@/app/src/lib/parsers/excel";
import { parseExcelSpecs } from "@/app/src/lib/parsers/excelSpecs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const excelFileItems = formData.get("itemsFile") as File | null;
    const excelFileSpecs = formData.get("specsFile") as File | null;

    if (!excelFileItems || !excelFileSpecs) {
      return NextResponse.json(
        { error: "Excel files are required" },
        { status: 400 }
      );
    }

    // 1. Parse Excel
    const itemsJSON = await parseExcel(excelFileItems);
    console.log("The items JSON is", itemsJSON);


    // 2. Parse Excel
    const specificationsJSON = await parseExcelSpecs(excelFileSpecs);
    console.log("The raw specifications are ",specificationsJSON)

    
    //Add function to map the items with specs
      
    return NextResponse.json({
      itemsJSON,
      specificationsJSON
    });
  } catch (error) {
    console.error("Parse error:", error);
    return NextResponse.json(
      { error: "Failed to process files" },
      { status: 500 }
    );
  }
}


