import { execSync } from "child_process";

/**
 * Reads the staged git diff (only staged changes).
 * Returns diff string.
 */
export function getStagedDiff() {
  try {
    const diff = execSync("git diff --cached", { encoding: "utf-8" });
    return diff;
  } catch (err) {
    console.error("❌ Failed to read git diff:", err.message);
    return "";
  }
}
