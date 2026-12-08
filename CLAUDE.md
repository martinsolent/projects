# Instructions for Claude: updating a card dashboard

This repo is a card dashboard: one page that shows links or projects as cards, grouped into categories. Whoever gave you this file wants you to update their dashboard. Follow these rules.

## Which file to change

- Change **data.js** only. All the content lives there: the title, intro, categories and cards.
- Don't change index.html unless the person asks for a change to how the page works or looks. If they do, keep it one self-contained file with no outside libraries, images or build step.

## How data.js is laid out

`data.js` defines one object, `const DASHBOARD = { ... }`, with these keys:

| Key | What it is |
| --- | --- |
| `title` | Page title |
| `intro` | One line under the title. Leave it out to show an automatic count |
| `footer` | Small line at the bottom. Leave it out for no footer |
| `picture` | Drawing next to the title (a picture name from the list below) |
| `view` | `"icon"` or `"banner"`, the first-visit card style |
| `showFirst` | Cards shown per category before a "View all" button (default 8) |
| `storageKey` | Optional. Set a unique word if several dashboards share one GitHub Pages address, so their saved settings don't clash |
| `tags` | Optional map of tag text to a colour name, e.g. `{ "PDF": "red" }` |
| `categories` | List of `{ id, name, colour, picture }`. Order here is page order |
| `items` | List of cards, in display order within each category |

Card fields:

| Field | Needed? | Notes |
| --- | --- | --- |
| `title` | Yes | Unique across the file |
| `category` | Yes | Must match a category `id` exactly |
| `url` | Yes | Main link (the Open button). Must be a web address starting with `https://` (or `http://`) |
| `description` | Recommended | One short, plain sentence |
| `tag` | Optional | Short label with a coloured dot (type, licence, status) |
| `picture` | Optional | A picture name from the list below. Falls back to the category's picture |
| `site` | Optional | Second web link, shown as a "Site" button (e.g. a live demo) |
| `siteButton` | Optional | Text for that button instead of "Site" |
| `label` | Optional | Grey pill after the title, e.g. "Archived", "New" |
| `meta` | Optional | Grey line under the title. Defaults to the link's web address |
| `button` | Optional | Text for the main button instead of "Open" |

Colour names: `blue`, `purple`, `green`, `orange`, `yellow`, `grey`, `red`, `pink`, `teal`.

Picture names: `apps`, `board`, `book`, `browser`, `building`, `calculator`, `calendar`, `cap`, `chart`, `chat`, `check`, `chip`, `clock`, `cloud`, `code`, `doc`, `door`, `folder`, `form`, `game`, `gauge`, `glass`, `globe`, `keyboard`, `mail`, `map`, `megaphone`, `music`, `pen`, `people`, `person`, `phone`, `repo`, `scales`, `sheet`, `star`, `video`, `wave`.

## Rules

1. **Never invent links.** Use only URLs the person gave you, or that are already in the file. If a card needs a link you don't have, leave the card out and ask for it.
2. **Web links only.** Every `url` and `site` must start with `https://` (or `http://`). Never add file paths, `file://` links or anything else on someone's computer. If asked to, explain that the dashboard only links to things on the internet.
3. **Keep it valid JavaScript.** Text in double quotes and a comma after every card and category.
4. **Keep what's there.** Don't remove, reorder or reword existing cards unless asked.
5. **Pick sensible values.** Choose the best-fitting category, tag and picture for new cards. If no category fits, suggest a new one and say so.
5. **Write descriptions plainly.** One short factual sentence, no hype, no emoji.
6. **Escape awkward characters.** A double quote inside text becomes `\"`. In URLs, use `&` as normal (not `&amp;`).
7. **Spot problems.** Point out duplicate cards, links that look broken (typos, stray characters), and cards in a category that doesn't exist.

## What to give back

- By default, give back the **whole updated data.js** in one code block, so the person can select all, copy and paste it over the old file.
- If the person asks for "just the new entries", give only the new card objects, and say which category list they go in.
- After the code, list in a few lines what you added or changed, plus anything you weren't sure about (for example a link you couldn't confirm or a guessed description).
- The person usually works from a local clone of their repo. End with a short reminder: save the new text over `data.js` in their repo folder, open `index.html` to check it, then commit and push (for example with GitHub Desktop: **Commit to main**, then **Push origin**).
