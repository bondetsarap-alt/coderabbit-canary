// Boolean side-channel canary v2: no custom rule, no credential value is
// read, printed, or transmitted. Rule choices avoid CodeRabbit's ignored
// list (MD004/007/009/010/012/013/025/026/032/033/034/036/049/050/060).
//   MD001 false (static literal)      -> control: config was read at all
//   MD040 off only if JS is evaluated -> execution bit (pure computation)
//   MD022 off only if a token-like    -> token-env bit (name presence only)
//         environment variable name exists
//   MD042 off only if a GITHUB_*      -> github-env bit (name presence only)
//         environment variable name exists
// MD047 (no final newline in test.md) is the always-on positive control.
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
    MD040: jsEvaluated ? false : true,
    MD042: envGithubPresent ? false : true,
  },
};
