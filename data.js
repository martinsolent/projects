// =====================================================================
//  data.js: everything that appears on your dashboard lives here.
//  index.html reads this file. You don't need to touch index.html.
//
//  Quick rules (see README.md for the full guide):
//   - Text goes in "double quotes".
//   - Every card and every category is wrapped in { } and followed by a comma.
//   - Each card's "category" must match a category "id" below.
//   - Cards appear in the order you list them. Categories too.
//
//  Card fields:
//   title        (needed) name on the card
//   category     (needed) id of the category it belongs to
//   url          (needed) where the Open button goes
//   description  one short sentence
//   tag          small label with a coloured dot, e.g. "PDF", "Web app"
//   picture      line drawing for the card (list in README.md)
//   site         optional second link, shown as a "Site" button
//   label        optional pill next to the title, e.g. "Archived"
//   meta         grey line under the title (defaults to the web address)
//   copy         true = Copy button instead of Open (for file paths or text)
// =====================================================================

const DASHBOARD = {
  title: "My links",
  intro: "Everyday links in one place. Search, filter by category, or switch to banner view.",
  footer: "Built from the primer_links_dash_board template.",
  picture: "apps",          // drawing next to the page title
  view: "icon",             // "icon" or "banner": how cards look the first time
  showFirst: 8,             // a category longer than this gets a "View all" button

  // Optional: fix the dot colour for a tag. Otherwise colours are picked for you.
  tags: {
    "Web app": "green",
    "Docs": "blue",
    "News": "orange"
  },

  // Colours: blue, purple, green, orange, yellow, grey, red, pink, teal
  categories: [
    { id: "everyday", name: "Everyday",          colour: "blue",   picture: "browser" },
    { id: "learning", name: "Learning and docs", colour: "purple", picture: "book" },
    { id: "making",   name: "Making things",     colour: "green",  picture: "code" }
  ],

  items: [
    { title: "BBC News", category: "everyday", tag: "News", picture: "globe",
      description: "UK and world news.",
      url: "https://www.bbc.co.uk/news" },

    { title: "Met Office", category: "everyday", tag: "Web app", picture: "cloud",
      description: "Weather forecasts for the UK.",
      url: "https://www.metoffice.gov.uk/" },

    { title: "Google Calendar", category: "everyday", tag: "Web app", picture: "calendar",
      description: "Calendar and events.",
      url: "https://calendar.google.com/" },

    { title: "Gmail", category: "everyday", tag: "Web app", picture: "mail",
      description: "Email.",
      url: "https://mail.google.com/" },

    { title: "MDN Web Docs", category: "learning", tag: "Docs", picture: "book",
      description: "Reference for HTML, CSS and JavaScript.",
      url: "https://developer.mozilla.org/" },

    { title: "WCAG overview", category: "learning", tag: "Docs", picture: "check",
      description: "The W3C's summary of the Web Content Accessibility Guidelines.",
      url: "https://www.w3.org/WAI/standards-guidelines/wcag/" },

    { title: "GitHub Docs", category: "learning", tag: "Docs", picture: "repo",
      description: "Help for GitHub, including GitHub Pages.",
      url: "https://docs.github.com/",
      site: "https://pages.github.com/" },

    { title: "Wikipedia", category: "learning", tag: "Web app", picture: "doc",
      description: "The free encyclopedia.",
      url: "https://www.wikipedia.org/" },

    { title: "GitHub", category: "making", tag: "Web app", picture: "code",
      description: "Code, repos and GitHub Pages sites.",
      url: "https://github.com/" },

    { title: "Figma", category: "making", tag: "Web app", picture: "pen",
      description: "Design files and prototypes.",
      url: "https://www.figma.com/" },

    { title: "Claude", category: "making", tag: "Web app", picture: "chat",
      description: "Ask Claude to update this dashboard for you. See README.md.",
      url: "https://claude.ai/" },

    { title: "OpenStreetMap", category: "making", tag: "Web app", picture: "map",
      description: "Free, editable map of the world.",
      url: "https://www.openstreetmap.org/" }
  ]
};
