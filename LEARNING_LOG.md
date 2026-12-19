# Learning log

Short notes from each study session on my TypeScript Track: what I did, what I learned, what surprised me and what's still unclear. I also study on a separate Drizzle track, so not every day has an entry. Entries are oldest first, so the log reads as the story of the journey.

## 2026-12-01: Day 1: Diagnostic

**What I did:** Started the TypeScript Track. Answered 9 diagnostic questions and started the first coding task.

**What I learned:**

- `any` turns off type checking completely. A bug TypeScript could catch goes straight to runtime.
- `unknown` is the safe opposite: I have to prove what a value is before using it.
- `const status = "active"` infers the literal type `"active"`, but `let` widens it to `string`.
- On a union like `string | number`, I can only use what exists on _every_ member, so I need narrowing (`typeof`).
- An `async` function always returns a `Promise<...>`.
- Generics (`<T>`) let a function keep the caller's type instead of losing it.

**What surprised me:** I was sure TypeScript would complain when I passed `any` to a `string` parameter. It doesn't.

**Still unclear:** `type` vs `interface`, and generics in general.

## 2026-12-02 to 2026-12-04: Days 2–3: Finishing the diagnostic

**What I did:** Finished the Phase 0 diagnostic. Fixed `cartTotal`, wrote `parseAge` and `describe`. All three coding tasks passed.

**What I learned:**

- `??` only falls back on `null`/`undefined`; `||` falls back on any falsy value, including `0` and `""`.
- A return type is a promise to callers. Make it exactly as wide as the truth (`number`, not `number | undefined`).
- `Number()` coerces almost anything (`null` → 0, `true` → 1). With `unknown`, narrow with `typeof` first, then convert.
- In a union like `FetchState`, checking a shared `status` field narrows to the right member.
- Compiler errors read top to bottom: the general problem first, then the specific union member.

**What surprised me:** `Number(null)` is `0`. My first `parseAge` looked right but accepted `null`, `true` and `[]`.

**Still unclear:** generics, `type` vs `interface`, and how to make the compiler warn me when a union gets a new member.

## 2026-12-05: Day 4: Toolchain and repo setup

**What I did:** Replaced my installer Node with fnm + Node 26, installed pnpm, fixed line endings for Windows, created the `typescript-journey` repo, pushed it to GitHub, and started my first feature branch with TypeScript 7.

**What I learned:**

- PATH is searched in order; fnm puts its folder first, so its `node` wins. `which -a` shows every match.
- Git for Windows sets `core.autocrlf true` system-wide. A committed `.gitattributes` with `eol=lf` is the real fix, because it travels with the repo.
- Git only commits what's staged. `--amend` replaces a commit with a new hash, so never amend after pushing.
- Corepack is no longer bundled from Node 25, so older setup guides are out of date.
- TypeScript is a dev dependency because types are erased at runtime.
- pnpm's lockfile is `pnpm-lock.yaml` (not `package-lock.json`), and it must be committed.

**What surprised me:** TypeScript 7 is now native code, and pnpm downloaded a Windows-specific binary for it.

**Still unclear:** what all the `tsconfig.json` options do.

## 2026-12-06: Day 5: tsconfig from scratch and my first PR

**What I did:** Wrote `tsconfig.json` one slice at a time, proving each flag by writing code that should fail it. Set up Node 26 to run `.ts` files directly, installed CodeRabbit, opened PR #1 and merged it.

**What I learned:**

- `strict` defaults to `true` since TypeScript 6, but I still write it explicitly so my config documents intent.
- `any` allows every operation; `noImplicitAny` catches it where it enters, at an unannotated parameter.
- Without `noUncheckedIndexedAccess`, `scores[2]` is typed `number` even when it's `undefined`.
- With `exactOptionalPropertyTypes`, `{ theme: undefined }` and `{}` are different, and the first one overwrote my default in a spread.
- Silencing a compiler error isn't the same as fixing the bug.
- `enum` isn't erasable, so Node can't strip it; a union of literals is the replacement.

**What surprised me:** My "fix" of adding `| undefined` made the error disappear but brought the bug straight back.

**Still unclear:** when I'd actually want `| undefined` on an optional property.

## 2026-12-07: Day 6: Week 1 checkpoint and timed challenge

**What I did:** Took my first weekly checkpoint (5/10), retried the three topics I'd missed (3/3), and attempted a 20-minute timed challenge, `parseConfig(input: unknown)`, which I didn't finish.

**What I learned:**

- `Promise<number[]>` is one Promise of an array; `Promise<number>[]` is an array of Promises. The brackets change the meaning.
- On a union, anything that exists on every member can be used directly: `.length` works on `string | string[]` with no narrowing.
- Inside typed code, trust the types. Runtime validation belongs at boundaries where `unknown` data comes in.
- `as Config` silences the compiler without proving anything, the same trap as adding `| undefined` to make an error go away.
- Guard clauses (one rule per `if`, each returning early) keep validation flat and easy to follow.
- Things I knew on Day 5 had faded by Day 6. Retrieving them myself is what makes them stick.

**What surprised me:** I got the retry questions right straight after seeing the answers. The knowledge was there; I just hadn't practised pulling it out.

**Still unclear:** how to build the result object so `debug` is left out when it's missing.

## 2026-12-08: Week 2, Day 1: Finishing parseConfig, LICENSE and README

**What I did:** Finished the `parseConfig` challenge untimed, answered both warm-up questions correctly, and shipped PR #2 with an MIT license and a README.

**What I learned:**

- Guard clauses (one rule per `if`, returning `null` early) keep validation flat. The happy path sits at the bottom.
- After a guard like `typeof input.host !== "string"` returns, TypeScript remembers `input.host` is a string, so no `as` cast is needed.
- `as` is a compile-time claim only. It proves nothing at runtime, so a wrong cast crashes later, far from where it was written.
- To keep an optional property absent, build the object without it and add it only when it was supplied.
- `package.json` saying `"license": "MIT"` isn't enough; the `LICENSE` file is what attaches the terms to the code.
- CodeRabbit is running on default settings with the gentle "CHILL" profile until I add `.coderabbit.yaml`.

**What surprised me:** With the right structure, the challenge I couldn't finish in 20 minutes became straightforward.

**Still unclear:** whether `parseConfig` should trim the host before returning it.

## 2026-12-09: Week 2, Day 2: Prettier, ESLint and my first real code review

**What I did:** Added Prettier and type-aware ESLint in PR #3. Worked around typescript-eslint not supporting TypeScript 7 yet, and responded to three CodeRabbit comments: accepted two, declined one.

**What I learned:**

- `tsc` checks types; a linter catches type-correct code that's probably wrong, such as a Promise nobody awaits.
- A floating Promise can finish out of order and hide errors. Fix it with `await` or `.catch()`. `void` only marks a fire-and-forget call as intentional for the linter; it doesn't handle rejections, so it still needs a `.catch()`.
- An `async` function without `await` is suspicious: either an `await` is missing or `async` isn't needed.
- Package aliasing (`name@npm:real-package@version`) let me run TypeScript 6 for ESLint and TypeScript 7 for `tsc` side by side.
- Prettier is pinned with `--save-exact` because even minor versions can change formatting.
- I chose `type` over `interface` as my repo's convention, and the linter now enforces it.
- To judge a review comment: is it true today, likely tomorrow, does it match my intent, and what does it cost?
- Declining a suggestion is professional when I explain the project-specific reason and when I'd revisit it.
- See a fix fail first, then pass. That's how I know it works.

**What surprised me:** The first fix I accepted created a new comment about `.cjs` files. Reviews can snowball if I don't apply judgement.

**Still unclear:** when the TypeScript 7.1 upgrade will let me remove the TypeScript 6 alias.

## 2026-12-12: Week 2, Day 3: Review insights, Vitest and my first TDD loop

**What I did:** Shipped PR #4 (`REVIEW_INSIGHTS.md`) and PR #5 (Vitest, a `greet` module, and its tests). Wrote my first tests, and fixed a bug test-first.

**What I learned:**

- Importing a module runs its top-level code. Keep logic in side-effect-free modules, and let only the entry point _do_ things.
- Types prove shapes; tests prove behavior.
- Seeing a test fail first proves it can catch a problem. Vitest shows Expected vs Received and the exact line.
- `toBe` checks identity (`Object.is`); `toEqual` compares contents, for objects and arrays.
- Two tests from the same equivalence class ("Paul", "Naruto") add little. Edge cases like `""` and `"   "` find real bugs.
- TDD: write the test for the behavior I want (red), change the code until it passes (green), then tidy up.
- Every behavior my code has should be pinned down by a test, including ones I added along the way, like trimming.

**What surprised me:** A one-line edge-case test immediately found `"Hello, !"`, a bug I hadn't noticed.

**Still unclear:** how CI will run these checks automatically on GitHub.

## 2026-12-14: Week 2, Day 4: Restoring a test, publishing this log, and CI

**What I did:** Noticed that PR #5 had merged only three of the four tests its description promised, and restored the missing one in PR #6. Published this learning log in PR #7. Added GitHub Actions CI in PR #8 and protected `main` with a ruleset.

**What I learned:**

- A PR description has to match the code. I'll count the tests and re-read the diff before opening a PR.
- To prove a test can catch a bug, break the code on purpose, watch it fail, then restore it, and check `git diff --stat` before committing.
- `void` only tells the linter a fire-and-forget call is intentional. It doesn't handle rejections, so it still needs `.catch()`.
- Partially accepting a review comment is a valid answer: I didn't invent entries for days I wasn't studying, but I fixed the wording that implied I had.
- CI runs my checks on a clean Linux machine for every PR, so "works on my machine" isn't enough anymore.
- Windows ignores file name case and Linux doesn't, so a wrong-case import can pass locally and fail in CI.
- Least privilege applies to CI too: read-only permissions, and no persisted checkout credentials.
- A ruleset makes CI mandatory. The PR check is the gate; the run on `main` after merging is only a safety net.

**What surprised me:** CodeRabbit corrected something my mentor had taught me. Reviews are for everyone's work.

**Still unclear:** how pinning actions to commit SHAs works with Dependabot.

**Next:** Update REVIEW_INSIGHTS.md, add a PR template and `.coderabbit.yaml`, then finish Milestone 4.

## 2026-12-16: Week 2, Day 5: Review insights, PR template and CodeRabbit config

**What I did:** Logged review insights from PRs #5–#8, added a pull request template, and configured CodeRabbit with `.coderabbit.yaml`. Shipped PRs #9, #10 and #11, the first ones gated by a required CI check. That completes Phase 0's setup.

**What I learned:**

- The PR check is the real gate: it runs before the merge. The CI run on `main` happens after the merge, so it can only report a problem.
- `persist-credentials: false` protects against malicious code running inside the CI job, such as a compromised dependency reading the token.
- To check a description against the diff: `git diff main...HEAD --stat`, then count instead of eyeballing (`grep -c`). Insertions and deletions in `--stat` can confirm a claim on their own.
- In Git Bash, long `git diff` output opens in a pager: `q` quits, or use `git --no-pager diff`.
- A PR template only works once it's on `main`, and HTML comments in it guide the writer without appearing in the published PR.
- Mechanical rules belong in ESLint; judgement calls belong in CodeRabbit's path instructions. Don't duplicate one in the other.
- CodeRabbit's run configuration shows which config file it used, and its pre-merge checks compare my PR description with the template.

**What surprised me:** "Description doesn't match content" became my first recurring review category, so I built reminders for it into the PR template.

**Still unclear:** how much stricter reviews will feel when I switch CodeRabbit to the `assertive` profile.

**Next:** Week 2 checkpoint, then Phase 1.

## 2026-12-18: Week 2, Day 6: Week 2 checkpoint and timed challenge

**What I did:** Took the Week 2 checkpoint (7/10, up from 5/10 in Week 1), did a 3-question retry, and attempted a 20-minute timed challenge, `shippingCost`. I only finished the guard clauses in time, then completed the function untimed.

**What I learned:**

- Relational comparisons with `NaN` (`<`, `>`, `<=`, `>=`) are always `false`, so `NaN` slips past range checks like `< 0` and `> 150`. `Number.isInteger` or `Number.isFinite` catches it.
- `Number.isFinite` rejects non-numbers at runtime but isn't a type guard, so I still need `typeof` for TypeScript to narrow.
- `.catch` needs a handler function, written inline (`.catch((error: unknown) => { … })`) or named (`.catch(logError)`). Passing something that isn't a function doesn't handle the rejection.
- The boundary value is the number written in the condition: for `>= 18`, test `18`, not just `17`.
- Test inputs should come from different equivalence classes. Three inputs from the same class are really one test.
- Naming a principle isn't enough; I have to apply it to the specific case.
- To find test gaps, ask "if someone changed this line, which test would fail?" Changing `Math.ceil` to `Math.floor` wouldn't fail any of my tests.

**What surprised me:** My shipping function was correct, but my tests didn't touch the most complex line in it.

**Still unclear:** how to plan my time in a timed challenge so I get to the tests.

**Next:** Write the shipping tests from a classes-and-boundaries table, then start Phase 1.
