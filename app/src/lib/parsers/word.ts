// import mammoth from "mammoth";

// export type Specification = { value: string };
// export type ItemSpecification = {
//   SpecificationName: string;
//   specifications: Specification[];
// };

// export async function parseWord(file: File): Promise<ItemSpecification[]> {
//   const buffer = Buffer.from(await file.arrayBuffer());

//   // TypeScript-safe: no includeDefaultStyleMap
//   const { value } = await mammoth.extractRawText({ buffer });

//   // Split rows by newline, trim, filter empty
//   const rows = value.split("\n").map((r) => r.trim()).filter(Boolean);

//   const specs: ItemSpecification[] = [];

//   for (const row of rows) {
//     // Split 2-column table row by tab
//     const [SpecificationName, SpecificationValue] = row.split("\t").map((c) => c.trim());

//     if (SpecificationName && SpecificationValue) {
//       specs.push({
//         SpecificationName,
//         specifications: [{ value: SpecificationValue }],
//       });
//     }
//   }

//   return specs;
// }



import mammoth from "mammoth";

export type Specification = { value: string };
export type ItemSpecification = {
  specifications: Specification[];
};

/**
 * Parses a Word file containing a single-column table.
 * Each row in the table represents one specification.
 * Heading row is ignored.
 */
export async function parseWord(file: File): Promise<ItemSpecification[]> {
  const buffer = Buffer.from(await file.arrayBuffer());

  // Extract plain text
  const { value } = await mammoth.extractRawText({ buffer });

  // Split rows by newline, trim, filter empty
  const rows = value.split("\n").map((r) => r.trim()).filter(Boolean);

  const specs: ItemSpecification[] = [];

  // Assume first row is heading "Specification"
  const dataRows = rows.slice(1);

  for (const row of dataRows) {
    if (row) {
      specs.push({
        specifications: [{ value: row }],
      });
    }
  }

  return specs;
}
