import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("❌ Missing GEMINI_API_KEY in .env");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

/**
 * Generates commit message from staged diff using Gemini.
 */
export async function generateCommitMessage(diff) {
  const prompt = `
You are an expert developer who writes excellent Git commit messages.

Rules:
- Return ONLY the commit message text
- Single line preferred
- Use Conventional Commits style (feat:, fix:, refactor:, docs:, chore:, test:)
- Be concise, clear, meaningful
- No explanations, no quotes

Diff:
${diff}
`;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (err) {
    console.error("❌ Error generating commit message:", err.message);
    return "";
  }
}
