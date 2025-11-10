import { spawn } from "child_process";

const port = process.env.PORT || 8080;

console.log(`🚀 Starting VS Code Web on port ${port}`);

const child = spawn(
  "npx",
  ["code-server", "--bind-addr", `0.0.0.0:${port}`, "--auth", "none"],
  {
    stdio: "inherit",
    shell: true
  }
);

child.on("close", (code) => {
  console.log(`code-server exited with code ${code}`);
});
