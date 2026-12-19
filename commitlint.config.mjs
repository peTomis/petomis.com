// Conventional Commits: `type(scope): subject`, e.g. `feat(hero): new animation`
// or `chore: next update`. The scope is optional and goes in parentheses.
// Types: build, chore, ci, docs, feat, fix, perf, refactor, revert, style, test.
// Checked on every commit by .husky/commit-msg, and in CI.
const config = {
  extends: ["@commitlint/config-conventional"],
  helpUrl: "https://github.com/peTomis/petomis.com#commit-messages",
}

export default config
