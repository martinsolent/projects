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
  title: "Marty's projects",
  intro: "Teaching guides, apps, music and games from my GitHub.",
  footer: "Built from the primer_links_dash_board template.",
  picture: "apps",          // drawing next to the page title
  view: "icon",             // "icon" or "banner": how cards look the first time
  showFirst: 8,             // a category longer than this gets a "View all" button
  storageKey: "projects",   // keeps saved settings separate from other dashboards

  // Optional: fix the dot colour for a tag. Otherwise colours are picked for you.
  tags: {
    "Guide": "blue",
    "Web app": "green",
    "Music": "orange",
    "Game": "pink"
  },

  // Colours: blue, purple, green, orange, yellow, grey, red, pink, teal
  categories: [
    { id: "teaching", name: "Teaching guides", colour: "blue",   picture: "book" },
    { id: "apps",     name: "Apps and tools",  colour: "green",  picture: "code" },
    { id: "play",     name: "Music and games", colour: "orange", picture: "music" }
  ],

  items: [
    { title: "claude-guide", category: "teaching", tag: "Guide", picture: "chat",
      description: "Making and publishing a GitHub Pages site with Claude.",
      url: "https://github.com/martinsolent/claude-guide",
      site: "https://martinsolent.github.io/claude-guide/" },

    { title: "copyright", category: "teaching", tag: "Guide", picture: "scales",
      description: "Images and copyright.",
      url: "https://github.com/martinsolent/copyright",
      site: "https://martinsolent.github.io/copyright/copyright2016_v2" },

    { title: "github_profile_walk-thru", category: "teaching", tag: "Guide", picture: "person",
      description: "Step-by-step GitHub profile walk-through.",
      url: "https://github.com/martinsolent/github_profile_walk-thru",
      site: "https://martinsolent.github.io/github_profile_walk-thru/" },

    { title: "grade_marking_sheets", category: "teaching", tag: "Guide", picture: "sheet",
      description: "Solent's step-mark Excel graders and how their formulas work.",
      url: "https://github.com/martinsolent/grade_marking_sheets",
      site: "https://martinsolent.github.io/grade_marking_sheets/" },

    { title: "markdown_training", category: "teaching", tag: "Guide", picture: "doc",
      description: "Interactive Markdown guide.",
      url: "https://github.com/martinsolent/markdown_training",
      site: "https://martinsolent.github.io/markdown_training/" },

    { title: "Raspberry_Pi_3", category: "teaching", tag: "Guide", picture: "chip",
      description: "Beginner Raspberry Pi tutorials.",
      url: "https://github.com/martinsolent/Raspberry_Pi_3",
      site: "https://martinsolent.github.io/Raspberry_Pi_3/" },

    { title: "Snow-cholera-map-research-task", category: "teaching", tag: "Guide", picture: "map",
      description: "Research task built on John Snow's 1854 cholera map.",
      url: "https://github.com/martinsolent/Snow-cholera-map-research-task",
      site: "https://martinsolent.github.io/Snow-cholera-map-research-task/" },

    { title: "ux_vibe_code_prompt", category: "teaching", tag: "Guide", picture: "chat",
      description: "Prompts for vibe-coding UX prototypes.",
      url: "https://github.com/martinsolent/ux_vibe_code_prompt",
      site: "https://martinsolent.github.io/ux_vibe_code_prompt/" },

    { title: "blink_lab_wire_code_blink", category: "apps", tag: "Web app", picture: "chip",
      description: "Wire up and code a blinking LED.",
      url: "https://github.com/martinsolent/blink_lab_wire_code_blink",
      site: "https://martinsolent.github.io/blink_lab_wire_code_blink/" },

    { title: "burn-down-app", category: "apps", tag: "Web app", picture: "chart",
      description: "Burn down chart and task board for student teams working in three sprints.",
      url: "https://github.com/martinsolent/burn-down-app",
      site: "https://martinsolent.github.io/burn-down-app/" },

    { title: "design_system_picker", category: "apps", tag: "Web app", picture: "pen",
      description: "Browse open-source design systems and preview their style.",
      url: "https://github.com/martinsolent/design_system_picker",
      site: "https://martinsolent.github.io/design_system_picker/" },

    { title: "desktop_tester", category: "apps", tag: "Web app", picture: "check",
      description: "Guided user testing for websites, with a task panel and spoken instructions.",
      url: "https://github.com/martinsolent/desktop_tester",
      site: "https://martinsolent.github.io/desktop_tester/" },

    { title: "epa_fruit_machine", category: "apps", tag: "Web app", picture: "game",
      description: "A fruit machine that shows how two EPA grades combine into one.",
      url: "https://github.com/martinsolent/epa_fruit_machine",
      site: "https://martinsolent.github.io/epa_fruit_machine/" },

    { title: "fill_form", category: "apps", tag: "Web app", picture: "form",
      description: "Informed consent form for face-to-face user testing, with PDF and DOCX export.",
      url: "https://github.com/martinsolent/fill_form",
      site: "https://martinsolent.github.io/fill_form/" },

    { title: "GitHub-Profile-Professional-Audit-Tool", category: "apps", tag: "Web app", picture: "glass",
      description: "Check your GitHub profile against six professional criteria.",
      url: "https://github.com/martinsolent/GitHub-Profile-Professional-Audit-Tool",
      site: "https://martinsolent.github.io/GitHub-Profile-Professional-Audit-Tool/" },

    { title: "JTD-builder", category: "apps", tag: "Web app", picture: "building",
      description: "Build a Just the Docs tutorial site from a simple form.",
      url: "https://github.com/martinsolent/JTD-builder",
      site: "https://martinsolent.github.io/JTD-builder/" },

    { title: "lesson_plan_app", category: "apps", tag: "Web app", picture: "clock",
      description: "Plan a class as timed activities, then run it with a timer.",
      url: "https://github.com/martinsolent/lesson_plan_app",
      site: "https://martinsolent.github.io/lesson_plan_app/" },

    { title: "markdown-editor-app", category: "apps", tag: "Web app", picture: "keyboard",
      description: "Markdown editor with a visual view and a source view.",
      url: "https://github.com/martinsolent/markdown-editor-app",
      site: "https://martinsolent.github.io/markdown-editor-app/" },

    { title: "Module-average-grade-calculator", category: "apps", tag: "Web app", picture: "calculator",
      description: "Work out module and year grade averages.",
      url: "https://github.com/martinsolent/Module-average-grade-calculator",
      site: "https://martinsolent.github.io/Module-average-grade-calculator/" },

    { title: "Perceptron-Bench", category: "apps", tag: "Web app", picture: "gauge",
      description: "Flip switches and turn weight knobs to watch a single neuron learn.",
      url: "https://github.com/martinsolent/Perceptron-Bench",
      site: "https://martinsolent.github.io/Perceptron-Bench/" },

    { title: "Pi5Lab", category: "apps", tag: "Web app", picture: "chip",
      description: "Explore, wire and code a Raspberry Pi 5.",
      url: "https://github.com/martinsolent/Pi5Lab",
      site: "https://martinsolent.github.io/Pi5Lab/" },

    { title: "primer_links_dash_board", category: "apps", tag: "Web app", picture: "apps",
      description: "Card dashboard template for links or projects, updated from one data file.",
      url: "https://github.com/martinsolent/primer_links_dash_board",
      site: "https://martinsolent.github.io/primer_links_dash_board/" },

    { title: "solent-degree-class", category: "apps", tag: "Web app", picture: "cap",
      description: "Rough guide to degree classification for Solent undergraduates.",
      url: "https://github.com/martinsolent/solent-degree-class",
      site: "https://martinsolent.github.io/solent-degree-class/" },

    { title: "uml_board", category: "apps", tag: "Web app", picture: "board",
      description: "UMLboard, for drawing UML diagrams in the browser.",
      url: "https://github.com/martinsolent/uml_board",
      site: "https://martinsolent.github.io/uml_board/" },

    { title: "washing_machine_embedded_system", category: "apps", tag: "Web app", picture: "gauge",
      description: "A washing machine as an embedded system, for teaching systems design.",
      url: "https://github.com/martinsolent/washing_machine_embedded_system",
      site: "https://martinsolent.github.io/washing_machine_embedded_system/" },

    { title: "Beatbench_Groovebox", category: "play", tag: "Music", picture: "music",
      description: "Beatbench 12, a sampler and groovebox in the browser.",
      url: "https://github.com/martinsolent/Beatbench_Groovebox",
      site: "https://martinsolent.github.io/Beatbench_Groovebox/" },

    { title: "cosmo_raider", category: "play", tag: "Game", picture: "game",
      description: "A retro VFD-style handheld space shooter.",
      url: "https://github.com/martinsolent/cosmo_raider",
      site: "https://martinsolent.github.io/cosmo_raider/" },

    { title: "crossfade_dj_app", category: "play", tag: "Music", picture: "music",
      description: "Two-deck DJ controller with four practice tracks.",
      url: "https://github.com/martinsolent/crossfade_dj_app",
      site: "https://martinsolent.github.io/crossfade_dj_app/" },

    { title: "driftwire_air_synth", category: "play", tag: "Music", picture: "wave",
      description: "An air synth you play in the browser.",
      url: "https://github.com/martinsolent/driftwire_air_synth",
      site: "https://martinsolent.github.io/driftwire_air_synth/" },

    { title: "pool-sub", category: "play", tag: "Game", picture: "game",
      description: "Side-on radio-controlled submarine game.",
      url: "https://github.com/martinsolent/pool-sub",
      site: "https://martinsolent.github.io/pool-sub/" },

    { title: "tessera-chord-synth", category: "play", tag: "Music", picture: "keyboard",
      description: "A hands-on chord instrument in the browser.",
      url: "https://github.com/martinsolent/tessera-chord-synth",
      site: "https://martinsolent.github.io/tessera-chord-synth/" },

    { title: "VFD-Visualizer", category: "play", tag: "Music", picture: "wave",
      description: "VFD-style music visualiser.",
      url: "https://github.com/martinsolent/VFD-Visualizer",
      site: "https://martinsolent.github.io/VFD-Visualizer/" },
  ]
};
