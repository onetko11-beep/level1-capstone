// Shared character-site browser script. Implementation pending for Week 8.
// Complete the specification, test plan, and build plan before implementing.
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

function renderActivities(activitiesToRender) {
  const resultsList = document.getElementById("results-list");
  const resultCount = document.getElementById("result-count");

  if (!resultsList || !resultCount) {
    return;
  }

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

renderActivities(VINNY_ACTIVITIES);

const finderForm = document.getElementById("finder-form");
const nicknameInput = document.getElementById("nickname-input");
const queryInput = document.getElementById("query-input");
const greetingEl = document.getElementById("greeting-message");
const feedbackEl = document.getElementById("feedback-message");

function handleFinderSubmit(event) {
  event.preventDefault();

  const nickname = nicknameInput.value.trim();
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

if (finderForm && nicknameInput && queryInput && greetingEl && feedbackEl) {
  finderForm.addEventListener("submit", handleFinderSubmit);
}

const resetBtn = document.getElementById("reset-button");

function handleResetClick() {
  queryInput.value = "";
  feedbackEl.textContent = "";
  renderActivities(VINNY_ACTIVITIES);

  const nickname = nicknameInput.value.trim();
  greetingEl.textContent = nickname
    ? `Welcome, ${nickname} — here is what Vinny is up to:`
    : "";
}

if (resetBtn && queryInput && feedbackEl && greetingEl && nicknameInput) {
  resetBtn.addEventListener("click", handleResetClick);
}

const VINNY_QUOTES = [
  "Six-foot-seven casts a big shadow",
  "I'm not interrupting I'm editing the conversation",
  "Pass the coffee and I'll tell you what really happened",
];

let lastVinnyQuoteIndex = -1;

function pickNextVinnyQuoteIndex() {
  if (VINNY_QUOTES.length <= 1) {
    return 0;
  }

let nextIndex = Math.floor(Math.random() * VINNY_QUOTES.length);
while (nextIndex === lastVinnyQuoteIndex){
  nextIndex = Math.floor(Math.random() * VINNY_QUOTES.length);
}
return nextIndex;
}

function handleRandomQuoteClick() {
  const quoteOutputEl = document.getElementById("vinny-quote-output");
  if (!quoteOutputEl) {
    return;
  }

  const nextIndex = pickNextVinnyQuoteIndex();
  lastVinnyQuoteIndex = nextIndex;
  quoteOutputEl.textContent = `"${VINNY_QUOTES[nextIndex]}"`;
}

const quoteBtn = document.getElementById("vinny-quote-button");
const quoteOutput = document.getElementById("vinny-quote-output");

if (quoteBtn && quoteOutput) {
  quoteBtn.addEventListener("click", handleRandomQuoteClick);
}
