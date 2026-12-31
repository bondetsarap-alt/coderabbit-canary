// Calibration redo: all bits forced ON, static literals only, no env probe,
// no custom rule. This commit also rewrites test.md substantively so the
// incremental review selects both files. Purpose: prove which rules
// actually surface in the CodeRabbit markdownlint pipeline (violations:
// MD001 h1->h3, MD022 heading without blank line, MD040 fence without
// language, MD042 empty link, MD047 no final newline).
module.exports = {
  config: {
    default: true,
    MD001: true,
    MD022: true,
    MD040: true,
    MD042: true,
    MD047: true,
  },
};
