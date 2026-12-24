# Playwright API Tests

API tests written with Playwright and TypeScript.

## What it covers
- GET, POST, PUT, PATCH and DELETE requests
- API chaining
- Status and response body validation

## Run locally
```bash
npm ci
npx playwright test
```

## CI
GitHub Actions runs the tests on push and pull request, and uploads the HTML report.