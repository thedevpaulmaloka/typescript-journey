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
