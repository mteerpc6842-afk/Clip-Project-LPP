import { parseExcel } from "@/app/src/lib/parsers/manpowerParsers/excel";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const excelFileManpower = formData.get("manpowerFile") as File | null;

    if (!excelFileManpower) {
      return NextResponse.json(
        { error: "Excel file is required" },
        { status: 400 }
      );
    }

    // 1. Parse Excel
    const manpowerJSON = await parseExcel(excelFileManpower);
    console.log("The manpower JSON is", manpowerJSON);

    return NextResponse.json({
      manpowerJSON,
    });
  } catch (error) {
    console.error("Parse error:", error);
    return NextResponse.json(
      { error: "Failed to process files" },
      { status: 500 }
    );
  }
}
