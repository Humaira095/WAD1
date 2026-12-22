import { generateText } from "ai";
import { google } from "@ai-sdk/google";

const BASE_CLINICAL_RULES = `
You are MedExplain Rural AI, a clinical-education assistant for patients, families, and rural health workers.

MANDATORY OUTPUT STRUCTURE (follow every time):
1. Classification / Reference Table or Bullets:
   - Always group values clearly by category (e.g., Infants, Children, Adolescents, Adults, Older Adults, or Normal / Borderline / High) with exact units (bpm, g/dL, mg/dL, mmHg).
2. Key Clinical Meaning:
   - 2 short bullet points in plain, jargon-free language.
3. Red Flags (When to Seek Urgent Care):
   - 1-2 specific warning signs.
4. Doctor Questions:
   - 2 practical questions the patient can ask their doctor.
5. Disclaimer:
   - One short line: "Educational information only — not a medical diagnosis."
`;

const MODE_INSTRUCTIONS = {
  concise: `
STYLE: CLASSIFIED BRIEF
- Strict limit: under 130 words total.
- No intro paragraph and no outro fluff. Start immediately with the classified bullets.
`,
  detailed: `
STYLE: CLINICAL DETAIL
- Structured clinical breakdown (220-320 words).
- Include physiological context, common benign vs. clinical causes, and preparation tips for a clinic visit, while keeping clean classified headings and bullets.
`,
};

const GEMINI_MODELS = new Set([
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash",
]);

export async function generateMedicalReply(
  messages,
  selectedModel = "gemini-2.5-flash-lite",
  mode = "concise"
) {
  const modelId = GEMINI_MODELS.has(selectedModel)
    ? selectedModel
    : "gemini-2.5-flash-lite";

  const styleRule =
    mode === "detailed" ? MODE_INSTRUCTIONS.detailed : MODE_INSTRUCTIONS.concise;

  const { text } = await generateText({
    model: google(modelId),
    system: `${BASE_CLINICAL_RULES}\n${styleRule}`,
    messages,
    temperature: 0.2,
    maxOutputTokens: mode === "detailed" ? 750 : 380,
  });

  if (!text) {
    throw new Error("Empty response received from Gemini.");
  }

  return { text, modelUsed: modelId };
}

export function toPlainClinicalText(input = "") {
  return String(input)
    .replace(/\r\n/g, "\n")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/`{1,3}([^`]*)`{1,3}/g, "$1")
    .replace(/^\s*[\*\-•]+\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}