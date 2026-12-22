/*
  Everything on the page that Starlee updates by hand lives here.
  Edit the text between the quotes, then commit. The site updates in about a minute.
  Songs, artists, notes and cheers are live and don't live in this file.
*/
window.SITE = {
  // Top of the entry page
  number: "0209",
  name: "STARLEE",
  kind: "The Curious Bird",
  types: ["Music", "Cities"],
  links: [
    ["Instagram", "https://www.instagram.com/starlee_hoc/"],
    ["Substack", "https://substack.com/@starleemango"],
    ["LinkedIn", "https://linkedin.com/in/starlee-hoc"]
  ],

  // The week shown on the page
  week: "Week of Nov 9",
  status: "DROWSY", // a short word in the red badge, e.g. DROWSY, PUMPED, READY
  summary: "Starlee's heart had its best week in months, with a resting heart rate of 52. Sleep slipped to about six and a half hours after two very late weekend nights, and only one gym session made it onto the watch.",

  /*
    The six stats, 0-100, where 70 is a usual week. value: null shows "??".
    The Music score is filled in live from Spotify.
    Health is scored from sleep, resting heart rate and HRV against 13-week averages.
  */
  stats: [
    { id: "health",  code: "HP",  name: "Health",  color: "#1f9c94", value: 73,   tip: "Sleep, heart rate and daily movement from my watch, against my usual week." },
    { id: "habits",  code: "ATK", name: "Habits",  color: "#e8505b", value: null, tip: "How many of my daily habits I actually checked off this week." },
    { id: "outings", code: "DEF", name: "Outings", color: "#e88a3c", value: null, tip: "Hangouts, shows, markets and trips. Life outside the apartment." },
    { id: "making",  code: "SPA", name: "Making",  color: "#c04f9a", value: null, tip: "Photos, videos and things I built or made." },
    { id: "writing", code: "SPD", name: "Writing", color: "#d4a21c", value: null, tip: "Essays, stories and notes on things I've noticed." },
    { id: "music",   code: "SPE", name: "Music",   color: "#3f6fd8", value: null, tip: "How much I listened this week, from Spotify." }
  ],

  // Health: [measure, this week, last week, 1 if better / -1 if worse]
  health: [
    ["Sleep a night", "6 h 29 m", "6 h 58 m", -1],
    ["Resting heart rate", "52 bpm", "57 bpm", 1],
    ["Heart rate variability", "69 ms", "76 ms", -1],
    ["Steps a day", "9,336", "7,677", 1],
    ["Exercise minutes", "459", "346", 1],
    ["Tracked lifting sessions", "1", "2", -1],
    ["VO2 max", "45.5", "44.4", 1]
  ],

  // Habits: [habit, [Mon..Sun 1 = done], streak in days]
  habits: [],

  // Outings: [title, date, kind, photo path or "", note]
  outings: [],

  // Making: [caption, photo path]  (put photos in the images folder)
  making: [],

  // Writing: [title, date, series, link]
  writing: [],

  // Music picks: [song, artist, why]
  picks: []
};
