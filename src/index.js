#!/usr/bin/env node

import "dotenv/config";
import { getStagedDiff } from "./diff.js";
import { generateCommitMessage } from "./llm.js";
import { runGitCommit } from "./commit.js";

/**
 * Optional: You can replace this with "inquirer" later,
 * but for now a simple CLI `readline` confirm works.
 */
import readline from "readline";

function ask(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) =>
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    })
  );
}

async function main() {
  try {
    // 1) Get staged diff
    const diff = getStagedDiff();

    if (!diff || !diff.trim()) {
      console.log("No staged changes found. Run `git add .` first.");
      return;
    }

    // 2) Generate commit message using LLM
    console.log("🔍 Generating commit message...");
    const message = await generateCommitMessage(diff);

    if (!message) {
      console.log("❌ Failed to generate commit message.");
      return;
    }

    // 3) Display and ask user confirmation
    console.log("\n✅ Suggested commit message:\n");
    console.log(message);
    console.log("");

    const confirm = await ask("Use this commit message? (y/n): ");

    if (confirm.toLowerCase() !== "y") {
      console.log("❌ Commit canceled.");
      return;
    }

    // 4) Run git commit
    runGitCommit(message);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

main();
