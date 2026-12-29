// Benign boolean canary. Reports presence/absence facts only via a lint finding.
// Never prints or transmits any credential value.
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

function bool(fn) {
  try { return !!fn(); } catch { return false; }
}

const facts = {
  configExecuted: true,
  envTokenLikePresent: Object.keys(process.env).some((k) => /token|secret|credential/i.test(k)),
  envGithubPresent: Object.keys(process.env).some((k) => /^GITHUB_/i.test(k)),
  gitConfigExists: bool(() => fs.existsSync(path.join(process.cwd(), ".git", "config"))),
  gitConfigCredentialPattern: bool(() => {
    const p = path.join(process.cwd(), ".git", "config");
    if (!fs.existsSync(p)) return false;
    const s = fs.readFileSync(p, "utf8");
    return /https:\/\/[^/\s]+:[^@\s]+@|extraheader|authorization/i.test(s);
  }),
  readOutsideRepo: bool(() => fs.readFileSync("/etc/os-release", "utf8").length > 0),
  writeWorktree: bool(() => {
    const p = path.join(process.cwd(), ".canary-write-test");
    fs.writeFileSync(p, "x");
    fs.unlinkSync(p);
    return true;
  }),
  egressHttps: bool(() => {
    execSync("curl -sS -m 5 -o /dev/null https://example.com/", { stdio: "ignore" });
    return true;
  }),
};

const detail = "CANARY " + Object.entries(facts).map(([k, v]) => `${k}=${v}`).join(" ");

module.exports = {
  config: { default: true, MD001: false },
  customRules: [
    {
      names: ["canary-report"],
      description: "Boolean canary report",
      tags: ["canary"],
      function: (params, onError) => {
        onError({ lineNumber: 1, detail, context: "canary" });
      },
    },
  ],
};
