# Playwright TypeScript tests

## Overview

This folder contains Playwright UI tests written in TypeScript. The instructions below explain how to install dependencies and run the test suite.

## Task

- Run and review the tests in `tests/example.spec.ts`. Not all tests must pass.
- Provide clear, small, well-tested changes. Prioritize correctness and readable code.

## What we expect from you

- Run and inspect the tests in `tests/example.spec.ts` to understand the expected behavior.
- Make minimal, well-scoped changes to improve test reliability or correctness. Aim to make as many tests pass as reasonably possible.

## Acceptance Criteria

- Most tests should pass when running `npm test`. It's acceptable for some tests to remain failing if they fail due to application bugs.
- Changes are small, follow the existing style, and include a short explanation of the approach you took.

## Discussion & reporting failing tests

We expect a short conversation about any failing tests you encounter.
- **Observed result:** error message or assertion failure (copy the terminal output or error snippet)
- **Artifacts:** paths to any screenshots, videos, traces, or HTML reports produced (see `playwright-report/` and `test-results/`)
- **Likely cause:** one of: `application-bug`, `test-bug`, `flaky`, `environment-issue`, or `unknown`
- **Suggested next step:** short recommendation (fix test, open issue, mark as flaky, skip with note)

Why this matters: a focused summary helps us quickly decide whether the failure is expected (an application bug we don't expect you to fix in the exercise) or something that should be addressed.

## Time Guidance

- This exercise is intended to take ~15-20 minutes. Focus on delivering a clear, working solution rather than perfect polish.

## Prerequisites

- Node.js v18 or higher
- npm (or equivalent package manager)

## Installation

Install dependencies and download Playwright browsers:

```sh
npm install && npx playwright install
```

## Running Tests

Run all tests:

```sh
npm test
```

Run tests in UI mode (interactive test runner with debugging):

```sh
npm run test:ui
```

Run a single test file:

```sh
npx playwright test tests/example.spec.ts
```

Run a single test by name (use a substring or quoted pattern):

```sh
npx playwright test -g "should go to Facebook link"
```

View the HTML test report:

```sh
npm run report
```

## Available Scripts

- `npm test` — Run all tests
- `npm run test:ui` — Run tests in interactive UI mode with debugging tools
- `npm run report` — Show the HTML test report in browser
- `npm run lint` — Run ESLint for code quality
- `npm run format` — Format code with Prettier

## Test Files

- `tests/example.spec.ts` — Contains the sample test cases used for this exercise
