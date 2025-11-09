import { execSync } from "child_process";

/**
 * Executes git commit using supplied message.
 */
export function runGitCommit(message) {
  try {
    execSync(`git commit -m "${message}"`, { stdio: "inherit" });
  } catch (err) {
    console.error("❌ Failed to commit:", err.message);
  }
}
