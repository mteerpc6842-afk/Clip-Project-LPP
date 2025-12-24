import { mapSpecificationsWithAI } from "@/app/src/ai/mapSpecifications";
import { parseExcel } from "@/app/src/lib/parsers/excel";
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

    // 3. AI mapping
    const rawSpecStrings = rawSpecifications.flatMap(
        (item) => item.specifications.map((s) => s.value)
      );
      
      const itemNames = itemsJSON.map((item) => item.item_name);
      console.log("data sent to llm "+itemNames+" "+rawSpecStrings)
      const specificationsJSON = await mapSpecificationsWithAI(
        itemNames,
        rawSpecStrings
      );
      console.log(`The specifications JSON is ${specificationsJSON}`)
      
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



// import { parseExcel } from "@/app/src/constants/lib/parsers/excel";
// import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//   try {
//     const formData = await req.formData();
//     const excelFile = formData.get("itemsFile") as File | null;

//     if (!excelFile) {
//       return NextResponse.json(
//         { error: "Excel file is required" },
//         { status: 400 }
//       );
//     }

//     const itemsJSON = await parseExcel(excelFile);

//     // 🔍 TEMP: log parsed Excel output
//     console.log("Parsed Excel items:", JSON.stringify(itemsJSON, null, 2));

//     return NextResponse.json({
//       itemsJSON,
//     });
//   } catch (error) {
//     console.error("Parse error:", error);
//     return NextResponse.json(
//       { error: "Failed to parse Excel file" },
//       { status: 500 }
//     );
//   }
// }
