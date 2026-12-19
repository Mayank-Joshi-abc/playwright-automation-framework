# Playwright + TypeScript Learning Notes

**Repository:** `playwright-automation-framework`  
**Learner:** Mayank Joshi  
**Purpose:** Quick revision, hands-on recall, and interview preparation. This is a learning journal, not a list of completed framework features.

## How to use these notes (10 minutes)

1. **Recall (3 min):** Before looking below, explain yesterday's concepts aloud.
2. **Practice (5 min):** Type one command or test from memory and check the result.
3. **Correct (2 min):** Note what you forgot and review it tomorrow.
4. Revisit topics the next day, around day 3, day 7, and day 14. Adapt the intervals if a topic remains difficult.

> **Rule:** Understand *why*, write a small example, and then try again without copying.

## Progress checklist

- [x] Create public GitHub repository and local Playwright + TypeScript project
- [x] Create first page object (`pages/LoginPage.ts`)
- [x] Create sample test (`tests/login.spec.ts`)
- [x] Execute tests in Chromium, Firefox, and WebKit
- [x] Configure HTML reporting, failure screenshots, and failure videos
- [x] Verify failure artifacts with an intentionally failing test; restore the passing assertion
- [x] Initialize Git, resolve initial merge conflict, commit, and push code
- [x] Publish project README
- [ ] Build meaningful page interactions and 3–5 automated scenarios
- [ ] Add useful test data and a custom fixture (when justified)
- [ ] Set up GitHub Actions CI, verify a successful workflow run
- [ ] Final review and stop: tests green, README accurate, GitHub synced

## 1. TypeScript essentials

| Concept | What / why | Example |
|---|---|---|
| Type annotation | Declares the expected value type | `const url: string = 'https://playwright.dev/';` |
| `Page` | Playwright type representing a browser tab | `page: Page` |
| `readonly` | Property cannot be *reassigned* after initialization; the referenced object itself can still change | `readonly page: Page;` |
| `const` | Local binding cannot be reassigned | `const loginPage = new LoginPage(page);` |
| `async` / `await` | Work with promises and wait for operations to settle | `await page.goto(url);` |
| Constructor | Initializes each new class instance | `constructor(page: Page) { this.page = page; }` |
| Export / import | Share code between files | `export class LoginPage {}` |

**Java comparison:** `readonly` for a field is similar in purpose to a Java `final` field, but Java and TypeScript work differently at runtime. TypeScript types are primarily compile-time checks.

### Relative import paths

From `tests/login.spec.ts` to `pages/LoginPage.ts`:

```ts
import { LoginPage } from '../pages/LoginPage';
```

- `./` = current folder
- `../` = parent folder
- `/` = separate parts of a module path (not a Java package name)

### Regular expressions (regex)

```ts
await expect(page).toHaveTitle(/Playwright/); // matches a title containing Playwright
await expect(page).toHaveTitle('Playwright');   // exact string title
```

- `/Playwright/` = regex literal; slashes delimit the pattern.
- `/^Login/` = starts with `Login`.
- `/Login$/` = ends with `Login`.
- `/playwright/i` = case-insensitive match.

## 2. Playwright test fundamentals

```ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Open Playwright Website', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateTo('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

- `test()` defines a test case.
- `expect()` checks an outcome; navigating and clicking alone don't verify success.
- `{ page }` is a **built-in Playwright fixture** supplied to the test.
- Await asynchronous browser actions and Playwright assertions.
- A Playwright **project** is a named test configuration, often a browser. One test run across 3 configured browsers yields 3 test executions.

### Locators and matching HTML

```html
<a href="/docs">Get started</a>
<h2>Installation</h2>
```

```ts
page.getByRole('link', { name: 'Get started' });
page.getByRole('heading', { name: 'Installation' });
```

Roles describe accessible element behavior; accessible names may come from text or accessibility attributes. CSS and XPath locators are also supported, but prefer resilient, meaningful locators when available.

## 3. Page Object Model (POM)

**What:** A class groups interactions with a specific page or component.  
**Why:** Centralizes locators and actions, keeping test intent readable.

```ts
import type { Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }
}
```

**Design reminder:** The current `LoginPage` is only a starter class; navigation to Playwright's documentation is not a genuine login flow. When building meaningful tests, either rename the page object to match the real page or add actual login interactions for an appropriate demo app.

### Custom fixtures: when are they useful?

A `fixtures/baseTest.ts` file is useful if many tests repeatedly instantiate the same page objects or perform common setup, such as:

```ts
// Later, after defining a custom `loginPage` fixture:
test('example', async ({ loginPage }) => {
  // loginPage is prepared by the fixture
});
```

Don't implement extra fixtures or utilities merely to fill empty folders.

## 4. Configuration: `playwright.config.ts`

| Setting | Current behavior |
|---|---|
| `testDir: './tests'` | Discover tests in `tests/` |
| `fullyParallel: true` | Permit parallel execution across tests |
| `forbidOnly: !!process.env.CI` | Reject accidental `test.only` in CI |
| `retries: process.env.CI ? 2 : 0` | Retry twice on CI; zero retries locally |
| `workers: process.env.CI ? 1 : undefined` | One worker in CI; default worker selection locally |
| `reporter: 'html'` | Build an HTML report |
| `headless: true` | Browser runs without a visible window by default |
| `screenshot: 'only-on-failure'` | Capture screenshots for failures |
| `video: 'retain-on-failure'` | Retain recordings for failing tests |
| `trace: 'on-first-retry'` | Capture trace on first retry (normally none locally if retries are zero) |
| `projects` | Chromium, Firefox, and WebKit |

`condition ? valueIfTrue : valueIfFalse` is TypeScript's ternary conditional syntax.

### Common commands

```bash
npx playwright test --list                 # discover, do not execute
npx playwright test                        # run all configured browser projects
npx playwright test --project=chromium     # run one project
npx playwright test login.spec.ts          # run tests in one file
npx playwright test --headed               # show browser window
npx playwright show-report                 # open the HTML report
```

**Remember:** `--list` finding 3 tests does not mean they passed. A passing run of the 3 configured browser projects is different from 3 distinct test scenarios.

## 5. Artifacts and `.gitignore`

- `node_modules/` contains installed packages, regenerate with `npm ci` or `npm install`.
- `package.json` records package/project metadata and dependency ranges.
- `package-lock.json` records the resolved dependency tree; commit it for reproducible installs.
- `playwright-report/` contains generated HTML reports.
- `test-results/` contains generated test artifacts such as screenshots, videos, and traces.
- `.env` may contain secrets; don't commit real credentials.
- `.gitignore` prevents *untracked* matching paths from being added by normal `git add`, but does not automatically untrack files already committed.
- Empty folders (such as `utils/`) are not tracked by Git until they contain tracked files.

## 6. Git and GitHub: concepts and commands

**Git:** Local version control and commit history.  
**GitHub:** Remote hosting of your Git repository.

| Command | Meaning |
|---|---|
| `git init` | Initialize local repository (creates `.git` metadata) |
| `git status` | Inspect working tree, staging, and branch status |
| `git add README.md` | Stage only the specified file |
| `git add .` | Stage applicable changes under current directory |
| `git commit -m "message"` | Save staged changes as a local commit |
| `git log --oneline -3` | View three recent commits |
| `git remote -v` | Inspect remote URLs; `origin` is the conventional remote name |
| `git fetch origin` | Update remote-tracking information without merging into your working branch |
| `git pull origin main` | Fetch and integrate the remote branch into your local branch |
| `git push` | Publish local commits to configured upstream |
| `git branch -m main` | Rename current branch to `main` |

### Why did we see a merge conflict?

The local project started with `git init`, and GitHub separately started with README, LICENSE, and Node `.gitignore`. Their original commits had **unrelated histories**. We fetched the remote and intentionally merged with:

```bash
git pull origin main --allow-unrelated-histories
```

Both sides added `.gitignore`, so Git stopped with `CONFLICT (add/add)`. We combined the rules, removed `<<<<<<<`, `=======`, and `>>>>>>>` markers, then marked the resolution and committed the merge.

```bash
git add .gitignore
git status
git commit -m "Merge GitHub repository with local Playwright framework"
```

**Important:** `--allow-unrelated-histories` was a one-time fix for independently initialized repositories, not part of everyday pulls. Never use `git push --force` casually.

### Normal workflow from now on

```bash
git status
git add <specific-file>
git commit -m "Describe what changed"
git push
git status
```

The first `git push -u origin main` set an upstream, which is why later a plain `git push` works.

## 7. Interview recall: answer without looking

1. What's the difference between `git fetch`, `git pull`, and `git push`?
2. Why do we commit `package-lock.json` but ignore `node_modules/`?
3. What does `readonly` protect, and how is it different from `const`?
4. How does `../pages/LoginPage` resolve from inside `tests/`?
5. How does `/Playwright/` differ from `'Playwright'` in `toHaveTitle()`?
6. How does `getByRole('heading', { name: 'Installation' })` identify an element?
7. Why do tests need an assertion?
8. How are the `page` fixture and a custom `loginPage` fixture different?
9. What's the effect of `retries: process.env.CI ? 2 : 0`?
10. What is the difference between `--list` and `npx playwright test`?
11. What is retained by `screenshot: 'only-on-failure'` and `video: 'retain-on-failure'`?
12. Why did `git status` say `both added: .gitignore` during our initial merge?

**Self-score:** Can explain unaided / Can explain with hint / Need to practice.

## 8. Tiny hands-on drills (no copy/paste)

- Write a TypeScript method `navigateTo(url: string)` using `await page.goto(url)`.
- Write one Playwright test and assertion using the built-in `page` fixture.
- Locate the example HTML `<a href="/docs">Get started</a>` by role and accessible name.
- Run only Chromium, then open the HTML report.
- Explain the three-stage Git flow: make change → stage → commit → push.
- Inspect `git status` and predict what your next Git command will do before running it.

## 9. Mistakes and lessons log

| Issue encountered | What I learned |
|---|---|
| `No tests found` for a newly added test | Check save state, file name, config, then `npx playwright test --list`. |
| `fatal: not a git repository` | A local folder needs `git init` (or cloning). |
| Local `master`, remote `main` | Branch names can differ; align the local branch deliberately. |
| `CONFLICT (add/add): .gitignore` | Both histories created the same path; resolve file content and `git add` the resolution. |
| `All conflicts fixed but you are still merging` | Finish the merge with a commit. |
| `origin/main` one commit behind local `main` | Local commit is not published until `git push`. |
| Deliberately failing a test to inspect artifacts | Restore the passing assertion before committing. |

## 10. Next planned milestone and stopping rule

**Next focused milestone:** Rename/generalize the sample page object to reflect the *actual* site under test, add meaningful interactions, and implement a few distinct automated scenarios.

**Stop working on this initial portfolio framework when:** (1) 3+ meaningful scenarios pass, (2) POM and a justified fixture are demonstrated, (3) artifacts work, (4) GitHub Actions CI passes, and (5) README accurately documents what exists and changes are pushed.

Avoid adding Docker, databases, Allure, cloud testing, or extra abstractions just for appearance.

---

**Revision entry template (append after each learning session):**

```markdown
### Session: YYYY-MM-DD
- Concept:
- In my own words:
- One example I typed myself:
- Mistake / fix:
- Review next:
```
