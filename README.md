# Card dashboard

A one-page dashboard that shows your links or projects as cards, grouped into categories. You can use it as a browser start page, a home for your bookmarks, or an overview of your GitHub projects.

**▶ [Watch the walkthrough video](https://martinsolent.github.io/primer_links_dash_board/walkthrough/)** (under two minutes, with narration)

It's plain HTML with no build step and nothing to install. Your content sits in one file, `data.js`, and you can update it by hand or ask Claude to do it for you. The free version of Claude is enough.

**What you get**

- Search box (press `/` to jump to it)
- Category buttons to show or hide groups of cards
- Two card styles: a small icon, or a coloured banner with a line drawing
- Light and dark mode, following your device setting
- The page remembers your hidden categories and card style
- A warning box at the top if something in `data.js` doesn't look right

## What's in the repo

| File | What it does | Do you edit it? |
| --- | --- | --- |
| `index.html` | The page itself | No |
| `data.js` | Your title, categories and cards | **Yes, this is the one** |
| `CLAUDE.md` | Instructions for Claude, so it updates `data.js` the right way | No |
| `walkthrough/` | The walkthrough video and the page that plays it | No. Delete the folder if you don't want it in your copy |
| `LICENSE` | MIT licence | No |

## Get your own copy

There are three steps: make your own repo from the template, switch on GitHub Pages, then fetch (clone) the repo to your computer so you can work on it.

**1. Make your own repo**

Click **Use this template** at the top of this repo, then **Create a new repository**. Give it a name, e.g. `my-links`. This copies everything into a fresh repo on your own GitHub account.

**2. Switch on GitHub Pages**

In your new repo, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**. Wait a minute or two, and your dashboard will be at `https://your-username.github.io/my-links/`.

**3. Fetch the repo to your computer**

You'll update the dashboard from a copy on your computer, so clone your new repo (not this template).

- **With GitHub Desktop (easiest):** on your repo's page, click **Code → Open with GitHub Desktop**, choose where to keep the folder (e.g. `Documents/GitHub/my-links`), and click **Clone**.
- **With the command line:**
  ```
  git clone https://github.com/your-username/my-links.git
  ```

You now have a folder on your computer with `index.html`, `data.js`, `CLAUDE.md` and the rest in it. This is your **local repo**. Double-click `index.html` to see the dashboard in your browser, with no internet needed.

**No GitHub account?** Click **Code → Download ZIP** on this page and unzip it instead. Keep `index.html` and `data.js` in the same folder. You can do everything below except publish it online.

To use the dashboard as your browser's start page, set your home page to its GitHub Pages address, or to the local file (e.g. `file:///C:/Users/you/Documents/GitHub/my-links/index.html`).

## Update it with Claude (free version)

You don't need to know any code. Claude edits `data.js`, you save the result in your local repo, then push it to GitHub.

1. **Get up to date.** If you've changed anything on GitHub itself, fetch it first: in GitHub Desktop click **Fetch origin**, then **Pull origin**, or run `git pull` in your repo folder.
2. **Attach the files.** Go to [claude.ai](https://claude.ai) and start a new chat. Click the attach button and pick `data.js` and `CLAUDE.md` from your local repo folder (e.g. `Documents/GitHub/my-links`). If you want to change how the page looks or works, not just what's on it, attach `index.html` too.
3. **Say what you want.** Use one of the prompts below, or your own words.
4. **Save the new file.** Claude gives you a new `data.js`. Copy all of it, open `data.js` from your repo folder in a text editor (Notepad, TextEdit in plain-text mode, or VS Code), select everything, paste over it and save.
5. **Check it.** Double-click `index.html` in your repo folder, or refresh it if it's already open. If something's wrong, a yellow box at the top tells you what.
6. **Commit and push.** In GitHub Desktop, type a short summary (e.g. "Add Spotify and BBC Sport"), click **Commit to main**, then **Push origin**. On the command line:
   ```
   git add data.js
   git commit -m "Add Spotify and BBC Sport"
   git push
   ```
7. **See it live.** Give GitHub Pages a minute, then refresh your dashboard's web address.

**Quick change without your computer:** for a small fix, you can also edit `data.js` straight on GitHub. Open the file, click the pencil icon (**Edit this file**), make the change or paste Claude's version over everything, and click **Commit changes**. Do a **Pull** in GitHub Desktop afterwards so your local copy doesn't fall behind.

**Tip:** If your Claude plan includes Projects, make a project for your dashboard and add `CLAUDE.md` and `data.js` from your local repo to its files. Then you only have to say what you want in each new chat. Swap in your latest `data.js` after each change, so Claude isn't working from an old copy.

### Prompts you can copy

Adding links:

```
Follow CLAUDE.md. Add these links to my dashboard:
- Spotify, https://open.spotify.com, music
- BBC Sport, https://www.bbc.co.uk/sport
Give me the whole updated data.js.
```

Saving your usage on big files (you paste the new entries in yourself):

```
Follow CLAUDE.md. Give me just the new card entries for these links,
and tell me where they go: [your links]
```

Starting from an old page or your bookmarks (attach the old HTML page or a bookmarks export file instead of `data.js`):

```
Follow CLAUDE.md. Turn the links in this file into a new data.js.
Group them into sensible categories and write a short description for each.
List anything you weren't sure about.
```

Making a projects overview:

```
Follow CLAUDE.md. Make a data.js for a projects overview from these
GitHub repos. Use the repo link as the url and the live site as "site"
where I've given one: [list of repos]
```

Tidying up:

```
Follow CLAUDE.md. Add a label "Archived" to these cards: ...
Move the Figma cards into a new category called Design, coloured pink.
```

Fixing a broken page (when the page says it couldn't read `data.js`):

```
My dashboard says it couldn't read data.js. Find the mistake and give
me the corrected file.
```

## Update it by hand

Open `data.js` from your local repo folder in any text editor. A card looks like this:

```js
{ title: "Met Office", category: "everyday", tag: "Web app", picture: "cloud",
  description: "Weather forecasts for the UK.",
  url: "https://www.metoffice.gov.uk/" },
```

Copy an existing card, paste it where you want the new one, and change the text. Things to watch:

- Text goes inside `"double quotes"`.
- Every card ends with `},` (the comma matters).
- `category` must match one of the category `id`s at the top of the file.
- Links must be web addresses starting with `https://` (or `http://`). File paths on your computer won't work, and the page flags them.

Save the file and refresh `index.html` to check it. If you get something wrong, the page will either show a yellow box listing the problems or say it couldn't read `data.js`. Undo your last change, or ask Claude to fix it. When it looks right, commit and push it (step 6 above).

## Settings and fields

The top of `data.js` sets up the page:

| Setting | What it does |
| --- | --- |
| `title` | Page title |
| `intro` | One line under the title. Leave it out for an automatic count |
| `footer` | Small line at the bottom. Leave it out for none |
| `picture` | Drawing next to the title |
| `view` | `"icon"` or `"banner"`, how cards look on a first visit |
| `showFirst` | How many cards a category shows before a **View all** button (default 8) |
| `storageKey` | Only needed if you have several dashboards on the same GitHub account. Give each a different word so their saved settings stay separate |
| `tags` | Fixes the dot colour for a tag, e.g. `{ "PDF": "red" }` |

Each category has an `id` (a short word the cards point to), a `name` (shown on the page), a `colour` and a default `picture`.

Each card can have:

| Field | Needed? | What it does |
| --- | --- | --- |
| `title` | Yes | Card name |
| `category` | Yes | Which category it goes in |
| `url` | Yes | Where the **Open** button goes. Must start with `https://` (or `http://`) |
| `description` | Recommended | One short sentence |
| `tag` | No | Small label with a coloured dot |
| `picture` | No | The card's line drawing |
| `site` | No | A second link, shown as a **Site** button |
| `label` | No | A grey pill next to the title, e.g. "Archived" |
| `meta` | No | The grey line under the title (normally the web address) |
| `button` | No | Change the **Open** button's text |

**Colours:** blue, purple, green, orange, yellow, grey, red, pink, teal.

**Pictures:** apps, board, book, browser, building, calculator, calendar, cap, chart, chat, check, chip, clock, cloud, code, doc, door, folder, form, game, gauge, glass, globe, keyboard, mail, map, megaphone, music, pen, people, person, phone, repo, scales, sheet, star, video, wave.

Switch to banner view to see them all on your cards.

## Questions

**Can I put private links in it?** A GitHub Pages site on a free account is public, and so is a public repo. Anyone with the address can see your links, though they still need their own login to open anything behind a sign-in. If that bothers you, keep your copy on your computer instead of GitHub Pages.

**Can I link to files or folders on my computer?** No. The dashboard only links to things on the internet, so nobody using it is pointed at anything on their own machine. A card with a file path gets no Open button and shows up in the yellow problems box.

**Can I have more than one dashboard?** Yes. Make a new repo from the template for each one, and give each a different `storageKey`.

## Licence

MIT licensed. See [LICENSE](LICENSE). The page design follows GitHub's Primer design system and its colour scale; no Primer files are bundled.
