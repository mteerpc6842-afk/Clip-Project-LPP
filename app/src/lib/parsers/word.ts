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
