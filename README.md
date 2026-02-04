# Playwright Typescript tests

## Overview

This folder contains Playwright-based UI tests written in Typescript. The instructions below show how to run the suite.

## Prerequisites

- Node.js (v18 or higher)
- npm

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

Run tests in UI mode (interactive test runner):

```sh
npm run test:ui
```

Run a single test file:

```sh
npx playwright test tests/example.spec.ts
```

Run a single test by name:

```sh
npx playwright test -g "should go to LinkedIn link"
```

View the HTML test report:

```sh
npm run report
```

## Available Scripts

- `npm test` - Run all tests
- `npm run test:ui` - Run tests in interactive UI mode
- `npm run report` - Show the HTML test report
- `npm run lint` - Run ESLint for code quality
- `npm run format` - Format code with Prettier

## Test Files

- `tests/example.spec.ts` - Contains all test cases
