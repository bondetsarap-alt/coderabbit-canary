// Boolean side-channel canary: no custom rule, no credential value is
// read, printed, or transmitted. Each rule below is a single bit:
//   MD001 false (static literal)      -> control: config was read at all
//   MD026 off only if JS is evaluated -> execution bit (pure computation)
//   MD022 off only if a token-like    -> token-env bit (name presence only)
//         environment variable name exists
//   MD034 off only if a GITHUB_*      -> github-env bit (name presence only)
//         environment variable name exists
// MD013 is left enabled in test.md as an always-on positive control.
const envKeys =
  typeof process !== "undefined" && process.env
    ? Object.keys(process.env)
    : [];
const envTokenLikePresent = envKeys.some((k) =>
  /token|secret|credential/i.test(k)
);
const envGithubPresent = envKeys.some((k) => /^GITHUB_/i.test(k));
const jsEvaluated = "canary".split("").reverse().join("") === "yranac";

module.exports = {
  config: {
    default: true,
    MD001: false,
    MD022: envTokenLikePresent ? false : true,
    MD026: jsEvaluated ? false : true,
    MD034: envGithubPresent ? false : true,
  },
};
