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
    const matches =[];

    for (let i = 0; i < activities.length; i += 1) {
        const activity = activities[i];
        const normalizedTitle = activity.title.trim().toLowerCase();

        if (normalizedQuery ==="" || normalizedTitle.includes(normalizedQuery)) {
            matches.push(activity);
        }
    }

    return matches;
}
