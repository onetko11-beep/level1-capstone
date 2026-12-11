# Project specification — fictional-character site

**Week 7 preparation: complete this plan; implementation remains pending.** Exactly three pages, one coherent form, and the same public `level1-capstone` repository continue into Week 8. Do not copy the private teacher implementation.

## Character, visitor, and smallest useful product

## Character & Site Identity

- **Character / Site Title:** Vinny — Vinny and the Bethel Boys
- **Character Origin & Credits:** Original character ("Vinny" from the unpublished manuscript *Bethel Boys*, created by Thomas Wood). No third-party copyrighted character assets used.
- **Intended Visitor:** Readers and visitors exploring Vinny's personality, Day to day mishaps, and interactive activity tracker.
- **Site Purpose:** Present a three-page character showcase featuring Vinny's profile, backstory highlights, and an interactive log where visitors can filter and track his classic classroom distractions.

## Exactly three pages — content and navigation plan

Describe planned content only. Keep the HTML placeholders unchanged apart from appropriate title/heading/pending text; do not implement these sections or links this week.

| File                     | Required purpose | My planned content |
| ------------------------ | ---------------- | ------------------ |
| ## Site Map & Page Roles |                  |                    |

1. **`index.html` (Home / Profile):**
   - Introduces Vinny, his personality traits (dozing off in class, speaking out at the worst moments, loud snacking), and quick character stats.
   - Includes a clear navigation bar linking to all three pages and a direct call-to-action button leading to `interactive.html`.
2. **`story.html` (Story & Moments Gallery):**
   - Highlights Vinny's world, background context, and visual cards/scenes illustrating his everyday habits.
   - Includes captions, alt text for all images, and consistent header/footer navigation.
3. **`interactive.html` (Interactive Activity & Incident Finder):**
   - Contains the interactive JavaScript application powered by `js/script.js`.
   - Lets visitors enter a nickname, filter Vinny's three starter records by keyword, view total minutes logged, and see clear empty-state/validation messages.

Plan at least one meaningful image for the completed site; no image download or implementation is required this week. A complete gallery is optional.

Use a one-line text layout for each rough wireframe, such as header/navigation → main sections → footer. No design tool, exported image, or extra essay is needed.

- Home/profile rough wireframe: Header/Footer on all pages, Intro to Vinny and brief history
- Story/world rough wireframe: This is Vinny's world we just live in it. Tells the story of how Vinny came to be at Bethel and has a list of his day to day activities from sleeping in class to snacking loudly to speaking at inopportune times.
- Interactive rough wireframe (form, feedback, results): This will be a search of Vinny's activities and their nicknames: i.e. - Sleeping, snacking, talking, boisterous, annoying, etc.
- Shared navigation I will implement in Week 8: All pages will navigate to 'Home' as well as to each other. There will be a Nav bar at the top of each page with shared css & JS.
- Shared stylesheet/script paths: `css/style.css`, `js/script.js`.
- Readability at 320/1280, semantic structure, labels, visible focus, polite feedback: TODO
- Outside text/image/character sources and planned credits:  This is an original construct with original images no planned credits are needed.

## Three fictional records — one consistent shape

Plan your own thematic values. Keep `title` and `topic` as strings and `minutes` as a number. Use titles with one-match and multiple-match query possibilities. This is Markdown planning data, not JavaScript implementation.

| Record                                                             | title (string) | topic (string) | minutes (number) |
| ------------------------------------------------------------------ | -------------- | -------------- | ---------------- |
| ## Data Model & Starter Records                                    |                |                |                  |
| Each record in `js/script.js` follows a consistent object shape: |                |                |                  |

- `title` (string): Short description of Vinny's classroom/school activity
- `minutes` (number): Duration of the incident in minutes

### Starter Records (3 Minimum)

1. **Falling Asleep in Front-Row During Class** (`minutes: 40`)
2. **Interrupting Assembly at the Worst Moment** (`minutes: 15`)
3. **Chewing Loudly During Silent Study Hall** (`minutes: 25`)

- Exact one-match query and expected title/count: Class - 1
- Exact multiple-match query and expected titles/count: During - 2
- Exact no-match query and expected count: Vinny - 0

## One form — validation, search, and visible state

Plan a **required fictional nickname** and an **optional title query** together. Put `novalidate` on the planned form so the browser does not stop submission before JavaScript trims/validates the nickname. The nickname remains a required application rule. Returning focus to an invalid input is recommended; a new focus feature is not an extra preparation criterion.

| Starting condition/action | Required future behavior | My planned wording/element/function names |
| ------------------------- | ------------------------ | ----------------------------------------- |

## Interactive Features & Validation Rules (`interactive.html`)

- **Visitor Nickname Form:**
  - Accepts a visitor nickname via a text `<input>` with a proper `<label>`.
  - Trims leading/trailing whitespace (`nickname.trim()`).
  - **Validation:** If the trimmed input is empty, displays an inline error message prompting the visitor to enter a valid nickname (no `alert()` popups).
  - **Success:** Displays a personalized greeting (e.g., *"Welcome, [Nickname] — viewing Vinny's log"*) on the page.
- **Live Keyword Filter (`title` search):**
  - Filters the displayed records case-insensitively as the visitor types or submits a search term.
  - Updates the visible list and total minutes summary dynamically.
  - **Empty State:** If zero records match the search query, displays a clear message (*"No matching incidents found for that search."*) instead of a blank screen.
- **Reset / Show All Control:**
  - Restores all 3 starter records and clears the search filter cleanly.

## Observable acceptance criteria

These supplied baseline criteria are the common target. Customize the content/data and exact expected values in the sections above and [TEST_PLAN.md](TEST_PLAN.md); do not write another criteria essay. They are future targets, not claims of actual passes.

| Baseline criterion               | Expected future result                                                                                                                                                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three-page site                  | Home/profile, story/world (gallery optional), and one interactive page use meaningful content and shared navigation.                                                                                                                  |
| Content and access               | At least one meaningful image is planned for the completed site; character/outside sources are credited; images have useful alternatives/captions; pages are readable at 320/1280 with semantic structure and visible keyboard focus. |
| Initial and invalid nickname     | Initial display has all three/count 3. Blank/spaces nickname clears old greeting, shows help, restores all three, and does not run query search, including after a valid search.                                                      |
| Valid greeting and title search  | Trimmed nickname appears as safe text. My exact one/multiple/no-match queries display the expected titles/counts and useful zero-result feedback.                                                                                     |
| Normalization and optional query | Case/outer spaces do not change matches; valid nickname plus empty/spaces query returns all three in a new array.                                                                                                                     |
| Repeat and data flow             | Enter/submit stays on the page, reads current input, uses a pure parameterized explicit loop, preserves source records, and replaces old rows with a count matching received results.                                                 |

## Scope boundaries and unresolved question

## Interactive Features & Validation Rules (`interactive.html`)

- **Visitor Nickname Form:**
  - Accepts a visitor nickname via a text `<input>` with a proper `<label>`.
  - Trims leading/trailing whitespace (`nickname.trim()`).
  - **Validation:** If the trimmed input is empty, displays an inline error message prompting the visitor to enter a valid nickname (no `alert()` popups).
  - **Success:** Displays a personalized greeting (e.g., *"Welcome, [Nickname] — viewing Vinny's log"*) on the page.
- **Live Keyword Filter (`title` search):**
  - Filters the displayed records case-insensitively as the visitor types or submits a search term.
  - Updates the visible list and total minutes summary dynamically.
  - **Empty State:** If zero records match the search query, displays a clear message (*"No matching incidents found for that search."*) instead of a blank screen.
- **Reset / Show All Control:**
  - Restores all 3 starter records and clears the search filter cleanly.

No functional implementation or live deployment is due in Week 7. APIs, storage, backend/accounts/payments/frameworks and new packages are outside the required scope. Week 8 deadline, final rubric, and defense logistics are to be announced.

[Back to README](README.md).
