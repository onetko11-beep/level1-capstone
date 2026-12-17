// Shared character-site browser script used across Home, Story, and Interactive pages.
// Contains the Activity & Mission Finder logic and the Home page Random Vinny Line widget.

// Source dataset of Vinny's signature activities displayed on the Interactive page.
const VINNY_ACTIVITIES = [
    {
    id: "Vin-1",
    title: "In Class Snack",
    category: "Chomp",
    location: "Classroom",
    status: "In Progress",
    summary: "Vinny opens a bag of chips and eats it during lecture."
    },
    {
    id: "Vin-2",
    title: "Snoring in Class",
    category: "Zzzzz",
    location: "Desk",
    status: "Perpetual",
    summary: "Vinny snores loudly during class."
    },
    {
    id: "Vin-3",
    title: "Interjection",
    category: "Interruption",
    location: "Anywhere",
    status: "Active",
    summary: "Be Careful Vinny can interject himself into your conversation at any moment."
    }
];

// Filters an activities array by matching normalized title text (case-insensitive, trimmed).
// Returns all activities when the search query is empty or whitespace-only.

function filterActivitiesByTitle(activities, rawQuery) {
    const normalizedQuery = String(rawQuery ?? "").trim().toLowerCase();
    const matches = [];

    for (let i = 0; i < activities.length; i += 1) {
        const activity = activities[i];
        const normalizedTitle = activity.title.trim().toLowerCase();

        if (normalizedQuery === "" || normalizedTitle.includes(normalizedQuery)) {
            matches.push(activity);
        }
    }

    return matches;
}

// Renders activity cards and updates the result counter inside #results-list.
// Uses replaceChildren() and textContent to clear old items and inject text safely.

function renderActivities(activitiesToRender) {
  const resultsList = document.getElementById("results-list");
  const resultCount = document.getElementById("result-count");

  // Guard clause: only run DOM updates on pages that have the activity list and counter.
  if (!resultsList || !resultCount) {
    return;
  }

  // Clear previous results before rendering the updated list.
  resultsList.replaceChildren();

  const count = activitiesToRender.length;
  resultCount.textContent = count === 1 ? "Showing 1 activity" : `Showing ${count} activities`;

  for (let i = 0; i < activitiesToRender.length; i += 1) {
    const item = activitiesToRender[i];

    const listItem = document.createElement("li");

    const titleEl = document.createElement("h2");
    titleEl.textContent = item.title;

    const metaEl = document.createElement("p");
    metaEl.textContent = `${item.category} | ${item.location} | ${item.status}`;

    const summaryEl = document.createElement("p");
    summaryEl.textContent = item.summary;

    listItem.append(titleEl, metaEl, summaryEl);
    resultsList.appendChild(listItem);
  }
}

// Initial render so the full activity list appears right away on the Interactive page.
renderActivities(VINNY_ACTIVITIES);

// DOM references for the Activity Finder form, inputs, and status messages.
const finderForm = document.getElementById("finder-form");
const nicknameInput = document.getElementById("nickname-input");
const queryInput = document.getElementById("query-input");
const greetingEl = document.getElementById("greeting-message");
const feedbackEl = document.getElementById("feedback-message");

// Handles form submission: validates nickname input, shows a greeting, and filters activities.
function handleFinderSubmit(event) {
  // Prevent full-page reload so filtering and messages update dynamically in the DOM.
  event.preventDefault();

  const nickname = nicknameInput.value.trim();
  // Require a non-empty nickname before showing results; focus input if blank.
  if (!nickname) {
    feedbackEl.textContent = "Please enter a nickname before searching.";
    greetingEl.textContent = "";
    nicknameInput.focus();
    return;
  }

  feedbackEl.textContent = "";
  greetingEl.textContent = `Welcome, ${nickname} — here is what Vinny is up to:`;

  const filtered = filterActivitiesByTitle(VINNY_ACTIVITIES, queryInput.value);
  renderActivities(filtered);
}

// Guarded listener attachment so pages without the finder form don't throw errors.
if (finderForm && nicknameInput && queryInput && greetingEl && feedbackEl) {
  finderForm.addEventListener("submit", handleFinderSubmit);
}

const resetBtn = document.getElementById("reset-button");

// Resets the search query and feedback, restores all activities, and keeps/clears greeting based on nickname.
function handleResetClick() {
  queryInput.value = "";
  feedbackEl.textContent = "";
  renderActivities(VINNY_ACTIVITIES);

  const nickname = nicknameInput.value.trim();
  greetingEl.textContent = nickname
    ? `Welcome, ${nickname} — here is what Vinny is up to:`
    : "";
}

// Guarded listener attachment for the Reset button.
if (resetBtn && queryInput && feedbackEl && greetingEl && nicknameInput) {
  resetBtn.addEventListener("click", handleResetClick);
}

// Static list of character lines shown on the Home page quote widget.
// Keeping this in a top-level constant makes adding or editing lines easy without touching logic.

const VINNY_QUOTES = [
  "Six-foot-seven casts a big shadow.",
  "I'm not interrupting I'm editing the conversation.",
  "Pass the coffee and I'll tell you what really happened.",
  "Crunch, crunch, man these are some good chips."
];

let lastVinnyQuoteIndex = -1;

// Tracks the previous quote index so clicking the button doesn't repeat the same line twice in a row
function pickNextVinnyQuoteIndex() {
  if (VINNY_QUOTES.length <= 1) {
    return 0;
  }

let nextIndex = Math.floor(Math.random() * VINNY_QUOTES.length);
// Re-roll if the random index matches the last displayed quote.
while (nextIndex === lastVinnyQuoteIndex){
  nextIndex = Math.floor(Math.random() * VINNY_QUOTES.length);
}
return nextIndex;
}

// Event handler for the Random Vinny Line button: updates the DOM text safely.
function handleRandomQuoteClick() {
  const quoteOutputEl = document.getElementById("vinny-quote-output");
  // Guard clause: exit early if the output element isn't present on the current page.
  if (!quoteOutputEl) {
    return;
  }

  const nextIndex = pickNextVinnyQuoteIndex();
  lastVinnyQuoteIndex = nextIndex;
  quoteOutputEl.textContent = `"${VINNY_QUOTES[nextIndex]}"`;
}

// Guarded initialization: script.js is shared across pages, so only attach the listener
// when both the button and output elements exist on the active page.
const quoteBtn = document.getElementById("vinny-quote-button");
const quoteOutput = document.getElementById("vinny-quote-output");

if (quoteBtn && quoteOutput) {
  quoteBtn.addEventListener("click", handleRandomQuoteClick);
}
