# Amazon Playwright Assignment

UI tests for Amazon India using [Playwright](https://playwright.dev/) and the Page Object Model.

## Prerequisites

- **Node.js** 18 or later ([download](https://nodejs.org/))
- **npm** (included with Node.js)
- **Playwright** [Playwright](https://playwright.dev/)

## Setup

1. **Clone the repository** and go to the project folder:

   ```bash
   git clone https://github.com/mrShafaque/amazon-playwright-assignment.git
   cd amazon-playwright-assignment
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```


## Running Tests

Run all tests:

```bash
npx playwright test
```

Run a single test by name:

```bash
npx playwright test -g "Search and add iPhone"
```

### Useful options

| Command | Description |
| --- | --- |
| `npx playwright test --headed` | Run with the browser visible (config defaults to headed mode) |
| `npx playwright test --headless` | Run without opening a browser window |
| `npx playwright test --ui` | Open the Playwright UI for debugging |
| `npx playwright test --debug` | Run in debug mode with the inspector |
| `npx playwright show-report` | Open the HTML report after a test run |

## Project Structure

```
amazon-playwright-assignment/
├── pages/                  # Page Object Model classes
│   ├── AmazonHomePage.js
│   ├── SearchResultsPage.js
│   └── ProductPage.js
├── tests/
│   └── amazon.spec.js      # Test scenarios
├── playwright.config.js    # Playwright configuration
└── package.json
```

## Configuration

- **Base URL:** `http://www.amazon.in` (set in `playwright.config.js`)
- **Browser:** Chromium (Desktop Chrome profile)
- **Reporter:** HTML report (output in `playwright-report/`)

## Troubleshooting

- **"Executable doesn't exist"** — Run `npx playwright install` to download browser binaries.
- **Tests time out or fail on locators** — Amazon’s UI can change or vary by region. Re-run the test or inspect the page with `npx playwright test --debug`.
- **Popup / new tab issues** — Product pages open in a new tab; the tests wait for that popup automatically via `SearchResultsPage.openFirstResult()`.
