<!-- REVIEW_INSIGHTS.md -->

# Review insights

A running log of code review feedback on this repo, mostly from CodeRabbit. Each entry records the category of the issue, what I did about it, and what I learned. The goal is to spot recurring categories and watch them disappear over time.

## Log

| Date       | PR  | Category                                     | Outcome            | Lesson                                                                                                                                                                                                                         |
| ---------- | --- | -------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2026-12-09 | #3  | Config scope narrower than its stated intent | Accepted           | The ESLint override claims "JavaScript files" in the comment, but the glob only targets `.js`. Verify that the matcher actually aligns with what the comment says it covers.                                                   |
| 2026-12-09 | #3  | Environment assumptions not declared         | Accepted, verified | Because JavaScript files run on Node, ESLint needs Node globals configured. Reproduce the failure first, apply the fix, and confirm it passes.                                                                                 |
| 2026-12-09 | #3  | Speculative support for an unused feature    | Declined           | Since this repo is ESM-only, adding a CommonJS override configures runtime behavior that does not exist here (YAGNI). Reject that path with a concrete rationale and state the exact condition that would force revisiting it. |
| 2026-12-14 | #5  | Description doesn't match content            | Fixed in #6        | PR #5 described four tests but merged three. Count the tests and re-read the diff before opening a PR.                                                                                                                         |
| 2026-12-14 | #7  | Inaccurate technical claim                   | Accepted           | `void` only marks a fire-and-forget call as intentional; it still needs `.catch()` to handle rejections.                                                                                                                       |
| 2026-12-14 | #7  | Description doesn't match content            | Partially accepted | Don't invent content to match a description; fix the wording ("daily") to match reality.                                                                                                                                       |
| 2026-12-14 | #8  | CI hardening: credentials                    | Accepted           | Least privilege in CI: don't leave tokens where dependency scripts can read them.                                                                                                                                              |
| 2026-12-14 | #8  | CI hardening: supply chain                   | Deferred           | Action tags can move. Pin to commit SHAs once Dependabot can keep them updated.                                                                                                                                                |

## Recurring categories

| Category                                     | Count | Last seen |
| -------------------------------------------- | ----- | --------- |
| Description doesn't match content            | 2     | PR #7     |
| CI hardening                                 | 2     | PR #8     |
| Config scope narrower than its stated intent | 1     | PR #3     |
| Environment assumptions not declared         | 1     | PR #3     |
| Speculative support for an unused feature    | 1     | PR #3     |
| Inaccurate technical claim                   | 1     | PR #7     |
