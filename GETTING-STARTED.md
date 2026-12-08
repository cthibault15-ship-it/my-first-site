# Getting started with your website

This is a plain-English guide to the files in this project and how to see your site.

## What each file does

| File | What it is | Analogy |
|------|-----------|---------|
| `index.html` | The **content** of your page: headings, paragraphs, links. HTML is the language browsers read. Browsers always look for a file named `index.html` first. | The well file: what is actually there. |
| `style.css` | The **look** of your page: colors, fonts, spacing. CSS stands for "Cascading Style Sheets." | The formatting on a report. Same data, different presentation. |
| `GETTING-STARTED.md` | This guide. `.md` means Markdown, a simple way to write formatted text. GitHub shows it nicely. | A procedure document. |
| `greeter/` | A small **app**: type your name, get an oilfield phrase. It has its own `index.html`, plus `greeter.css` and `greeter.js`. See `greeter/HOW-IT-WORKS.md`. | A tool on the location, separate from the office. |
| `README.md` | The front-page description GitHub shows for the repository. | The cover sheet. |

There is also a tiny bit of **JavaScript** (the language that makes pages *do* things) at the bottom of `index.html`. It just puts the current year in the footer.

## How to edit your text

1. Open `index.html`.
2. Find every piece of text in `[square brackets]`, like `[Project name]`.
3. Replace it with your own words. Delete the brackets too.
4. Leave the parts in `<angle brackets>` alone for now. Those are **tags**, the instructions that tell the browser "this is a heading" or "this is a paragraph."

**Easiest way to edit on GitHub:** open the file on github.com, click the pencil icon (Edit), make your change, then click **Commit changes**. A **commit** is a saved snapshot of your change, with a short note about what you did.

**Change the colors:** open `style.css`. The first block, `:root`, has the colors as codes like `#2a3439` (that one is the gunmetal gray background). Search "color picker" on Google to get codes for any color you like.

## How to see your site

### Option A: on your own computer (instant, private)
1. On the GitHub page for this repository, click the green **Code** button, then **Download ZIP**.
2. Unzip it.
3. Double-click `index.html`. It opens in your web browser. That's your site.
4. If you edit the files on your computer, save, then refresh the browser to see the change.

### Option B: live on the internet with GitHub Pages (free)
GitHub Pages is a free GitHub feature that turns a repository into a public website.

**Step 0: your repository is currently private.** On a free GitHub account, Pages only works on public repositories (paid GitHub Pro allows private ones). To make it public: **Settings** > **General** > scroll to the bottom **Danger Zone** > **Change visibility** > **Public**. Only do this once you're happy with what's in the files, because everyone can then see the code and its history.

1. Go to your repository on github.com: `cthibault15-ship-it/my-first-site`.
2. Click **Settings** (top row of tabs, far right).
3. In the left sidebar, click **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Under **Branch**, choose **main** and folder **/ (root)**, then click **Save**.
6. Wait 1 to 2 minutes and refresh that page. A link appears at the top, which should be:
   **https://cthibault15-ship-it.github.io/my-first-site/**

Every time you commit a change to `main`, the live site updates within a minute or two.

**Heads up:** a GitHub Pages site is **public**. Anyone with the link can see it. Don't put anything on it you wouldn't put on LinkedIn. Also, Pages on a *private* repository requires a paid GitHub plan; on a free account the repository must be public.

## Words you'll see

- **Repository (repo):** the project folder on GitHub, with its full history.
- **Branch:** a separate copy of the project where changes can be made without touching the main version. `main` is the official version.
- **Commit:** a saved snapshot of changes, with a note.
- **Pull request (PR):** a request to merge changes from one branch into `main`. It shows exactly what changed so you can review it first.
- **Merge:** accepting a pull request, so its changes become part of `main`.
