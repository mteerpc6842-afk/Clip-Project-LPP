
import { NEXT_CACHE_REVALIDATE_TAG_TOKEN_HEADER } from "next/dist/lib/constants";
import { callOllama } from "./OllamaClient";
import { buildSpecificationPrompt } from "./promptBuilder";
import { SpecificationsJSON } from "@/app/src/constants/insertbyInterface";

// export async function mapSpecificationsWithAI(
//   itemNames: string[],
//   rawSpecifications: string[]
// ): Promise<SpecificationsJSON> {
//   const prompt = buildSpecificationPrompt(itemNames, rawSpecifications);
//   console.log("Prompt sent to llm", prompt)
//   const response = await callOllama(prompt);

//   try {
//     return JSON.parse(response) as SpecificationsJSON;
//   } catch (error) {
//     console.error("Invalid JSON from LLM:", response);
//     throw new Error("LLM returned invalid JSON");
//   }
// }



function extractJSON(text: string): string {
  // Remove ```json and ``` fences if present
  return text
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();
}

export async function mapSpecificationsWithAI(
  itemNames: string[],
  rawSpecifications: string[]
): Promise<SpecificationsJSON> {
  const prompt = buildSpecificationPrompt(itemNames, rawSpecifications);
  console.log("Prompt sent to llm", prompt);

  const response = await callOllama(prompt);
  console.log("Response receieved from llm",response)
  
  const cleanedResponse = extractJSON(response);
  console.log("Cleaned response is ",cleanedResponse)

  try {
    return JSON.parse(cleanedResponse) as SpecificationsJSON;
  } catch (error) {
    console.error("Invalid JSON from LLM:", cleanedResponse);
    throw new Error("LLM returned invalid JSON");
  }
}
