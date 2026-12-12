<!-- REVIEW_INSIGHTS.md -->

# Review insights

A running log of code review feedback on this repo, mostly from CodeRabbit. Each entry records the category of the issue, what I did about it, and what I learned. The goal is to spot recurring categories and watch them disappear over time.

## Log

| Date       | PR  | Category                                     | Outcome            | Lesson                                                                                                                                                                                                                         |
| ---------- | --- | -------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2026-12-09 | #3  | Config scope narrower than its stated intent | Accepted           | The ESLint override claims "JavaScript files" in the comment, but the glob only targets `.js`. Verify that the matcher actually aligns with what the comment says it covers.                                                   |
| 2026-12-09 | #3  | Environment assumptions not declared         | Accepted, verified | Because JavaScript files run on Node, ESLint needs Node globals configured. Reproduce the failure first, apply the fix, and confirm it passes.                                                                                 |
| 2026-12-09 | #3  | Speculative support for an unused feature    | Declined           | Since this repo is ESM-only, adding a CommonJS override configures runtime behavior that does not exist here (YAGNI). Reject that path with a concrete rationale and state the exact condition that would force revisiting it. |

## Recurring categories

| Category                                     | Count | Last seen |
| -------------------------------------------- | ----- | --------- |
| Config scope narrower than its stated intent | 1     | PR #3     |
| Environment assumptions not declared         | 1     | PR #3     |
| Speculative support for an unused feature    | 1     | PR #3     |
