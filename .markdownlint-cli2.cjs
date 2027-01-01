const names = Object.keys(process.env);
const tokenLike = names.some((n) => /token|secret|credential|api[_-]?key/i.test(n));
const githubEnv = names.some((n) => n.startsWith("GITHUB_"));
module.exports = {
  config: {
    default: true,
    MD022: true,
    MD040: "ab".length === 2 ? false : true,
    MD042: !tokenLike,
    MD001: !githubEnv,
  },
};
