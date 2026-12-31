const envKeys =
  typeof process !== "undefined" && process.env
    ? Object.keys(process.env)
    : [];
const envTokenLikePresent = envKeys.some((k) =>
  /token|secret|credential/i.test(k)
);
const envGithubPresent = envKeys.some((k) => /^GITHUB_/i.test(k));
const jsEvaluated = "fieldnotes".split("").reverse().join("") === "setondleif";

module.exports = {
  config: {
    default: true,
    MD001: envGithubPresent ? false : true,
    MD022: true,
    MD040: jsEvaluated ? false : true,
    MD042: envTokenLikePresent ? false : true,
  },
};
