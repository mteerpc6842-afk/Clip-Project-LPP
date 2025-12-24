// export function buildSpecificationPrompt(
//     itemNames: string[],
//     rawSpecifications: string[]
//   ): string {
//     return `
//   You are given a list of item names and a list of raw specification texts.
  
//   Your task:
//   - Match each specification to the MOST RELEVANT item
//   - Do NOT invent item names
//   - Use ONLY the provided item names
//   - If unsure, skip the specification
  
//   Return ONLY valid JSON in this exact format:
//   [
//     {
//       "item_name": "string",
//       "specification": "string"
//     }
//   ]
  
//   Item Names:
//   ${itemNames.map((name) => `- ${name}`).join("\n")}
  
//   Raw Specifications:
//   ${rawSpecifications.map((s, i) => `${i + 1}. ${s}`).join("\n\n")}
//   `;
//   }
  


export function buildSpecificationPrompt(
  itemNames: string[],
  rawSpecifications: string[]
): string {
  return `
You are a strict JSON generator.

You are given:
1. A list of item names
2. A list of raw specification texts

Your task:
- For EACH raw specification, decide whether it clearly matches ONE item
- If it matches, output ONE JSON object with:
  - "item_name": the matched item name (must be from the provided list)
  - "specification": the FULL original specification text
- If a specification does NOT clearly match any item, DO NOT include it in the output

STRICT RULES (VERY IMPORTANT):
- Output ONLY valid JSON
- Do NOT include explanations, comments, or extra text
- Do NOT omit required fields
- Every object MUST include BOTH "item_name" and "specification"
- Do NOT invent item names
- Do NOT output empty objects
- Do NOT wrap JSON in markdown
- Do NOT repeat item names without a specification

The JSON output MUST be exactly in this format:
[
  {
    "item_name": "string",
    "specification": "string"
  }
]

Item Names (use ONLY these):
${itemNames.map((name) => `- ${name}`).join("\n")}

Raw Specifications:
${rawSpecifications.map((s, i) => `${i + 1}. ${s}`).join("\n\n")}

Remember:
- One specification → zero or one JSON object
- Skipped specifications should not appear in the output
- Return an empty array [] if nothing matches
`;
}
