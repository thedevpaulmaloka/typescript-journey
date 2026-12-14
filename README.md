<!-- README.md -->

# typescript-journey

My path from entry-level to senior TypeScript engineer: exercises for each study session, katas and projects, with every change shipped through a pull request reviewed by CodeRabbit.

## About

I'm following a structured 24-week curriculum, from TypeScript foundations through the type system, applied engineering and library authoring, to senior-level architecture. This repo is the evidence: the commit history, PR discussions and review replies show how my code and judgement change over time.

## Tech stack

- TypeScript 7 with strict settings, including `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`
- Node.js 26, running `.ts` files directly through type stripping
- pnpm
- CodeRabbit for automated PR review

## Getting started

Requires Node.js 26 (see `.node-version`) and pnpm.

```bash
pnpm install
pnpm typecheck
pnpm start
```

## Progress

- ✅ Phase 0: Setup and baseline (in progress)

## Learning log

[LEARNING_LOG.md](./LEARNING_LOG.md) has short notes from each study session on what I learned, what surprised me and what's still unclear.

## Code review

Every change lands through a pull request reviewed by CodeRabbit. [REVIEW_INSIGHTS.md](./REVIEW_INSIGHTS.md) tracks the feedback I've received and the patterns I'm working on.

## License

MIT
