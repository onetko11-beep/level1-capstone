# Test plan — expected future outcomes

**Week 7 preparation only. Do not claim actual passes or implement features to complete this document.** Fill exact planned inputs and expected visible results for your three thematic records. Execution, real observations, and any eventual deployment checks belong to Week 8.

- Character/site: Vinny/Vinny's World
- Planned three titles: Class - 1, During - 2, Vinny - 0
- Execution status: **Not built / planned**. Actual observations will be recorded in Week 8.
- My one-match query and title/count: Falling Asleep in the Front-Row During Class/1
- My multiple-match query and titles/count: Falling Asleep in the Front-Row During Class/Chewing Loudly During Silent Study Hall/2
- My no-match query: Vinny/0

## Planned form checks

Keep the required outcomes below and add your exact values/wording. A nickname is required; the title query is optional.

| Future action/input                                             | Required expected outcome                                                             | My exact planned input/result detail                                                                                                                                                    |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Initial interactive page                                        | All three records/count 3, no personalized greeting                                   | All three records render, count reads 3 and no personalized greeting is shown                                                                                                           |
| Submit empty nickname with any query                            | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run  | gitAfter `.trim()`, an empty nickname shows helpful feedback, clears any previous greeting, restores all 3 records/count `3`, and **does not** run the title search function. |
| Submit spaces-only nickname                                     | Same invalid state; JavaScript trim/validation handles it                             | Returns the same as an invalid nickname.                                                                                                                                                |
| Submit valid nickname surrounded by spaces                      | Trimmed nickname in safe greeting; current query applied                              | Trims outer whitespace for a safe greeting and applies the current query.                                                                                                               |
| Valid nickname plus one-match query                             | Exactly my matching title/count 1                                                     | Updates rows and count accurately, shows recovery feedback on `0` matches while keeping the form usable, and restores all 3 records on blank/whitespace queries.                      |
| Valid nickname plus multiple-match query                        | Exactly my matching titles/count                                                      | Updates rows and count accurately, shows recovery feedback on `0` matches while keeping the form usable, and restores all 3 records on blank/whitespace queries.                      |
| Valid nickname plus no-match query after a match                | Old rows removed, count 0, recovery feedback; form remains usable                     | Updates rows and count accurately, shows recovery feedback on `0` matches while keeping the form usable, and restores all 3 records on blank/whitespace queries.                      |
| Valid nickname plus mixed-case/outer-space query                | Same matches as normalized query                                                      | Updates rows and count accurately, shows recovery feedback on `0` matches while keeping the form usable, and restores all 3 records on blank/whitespace queries.                      |
| Valid nickname plus empty query after filtering                 | All three restored; new returned array                                                | Updates rows and count accurately, shows recovery feedback on `0` matches while keeping the form usable, and restores all 3 records on blank/whitespace queries.                      |
| Valid nickname plus spaces-only query                           | Same all-three state                                                                  | Updates rows and count accurately, shows recovery feedback on `0` matches while keeping the form usable, and restores all 3 records on blank/whitespace queries.                      |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search           | Updates rows and count accurately, shows recovery feedback on `0` matches while keeping the form usable, and restores all 3 records on blank/whitespace queries.                      |
| Nickname `<b>Sky</b>` with a valid query                      | Literal characters in greeting, not interpreted HTML                                  | HTML-like nickname (<b>Sky</b>): Renders as literal text (<b>Sky</b>) rather than injected HTML elements.                                                                               |
| Repeat matching/no-match/empty-query submissions                | Current rows/count only; no stale/duplicate rows; source stays three                  | Pressing `Enter` behaves like clicking submit without a page reload; repeated submissions never duplicate rows or mutate the source collection of 3 records.                          |
| Press Enter in form                                             | Same submit behavior as native button, no reload/navigation                           | Pressing `Enter` behaves like clicking submit without a page reload; repeated submissions never duplicate rows or mutate the source collection of 3 records.                          |
| Search function called with supplied collection/query           | Explicit loop builds a new result array; no source edits or DOM changes inside search | Search function takes a collection and query, uses an explicit loop to return a new array, and leaves both the source data and the DOM untouched inside that function.                  |

## Planned page, keyboard, and layout checks

| Future check                                          | Expected outcome to describe with my design                                              |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| All three pages and shared navigation                 | TODO: home/profile, story/gallery, interactive destinations and return paths             |
| Images/content credits and alternatives               | TODO: meaningful alternatives/captions as appropriate, readable source/character credits |
| Form label association and polite status              | TODO: visible labels match controls; useful feedback/count updates                       |
| Tab/keyboard/focus                                    | TODO: reachable native controls/links, visible focus, no keyboard trap                   |
| 320 and 1280 CSS pixels                               | TODO: readable content/controls without horizontal page overflow                         |
| Console through initial/valid/invalid/no-match/repeat | TODO: no unexpected JavaScript errors                                                    |

## Planned invalid-path trace check

How I will verify that an invalid nickname restores all three without calling query search: TODO

This is one shared test plan for the capstone. Do not create another test report, rerun completed Week 6 tests, add a required Clear-button case, or fabricate observed results for preparation credit.

[Back to README](README.md).
