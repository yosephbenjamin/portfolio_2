# Yoseph Benjamin: portfolio

An archival "show-through" print site: cream paper, graphite ink, and faint blurred
type and drawings bleeding through from the back of the page.

Built with [Astro](https://astro.build). All the text lives in plain content files, so you
can change copy without touching any layout code.

---

## Edit the content

Everything you'd normally want to change is in **`src/content/`**:

| What | File |
| --- | --- |
| Name, the "elec/quantum student" line, section names | `src/content/site.json` |
| Landing-page background phrases and symbols (the faint text) | `src/content/site.json` → `ghost` |
| CV (education, experience, awards, languages, skills) | `src/content/cv.json` |
| LinkedIn / GitHub links | `src/content/connect.json` |
| Projects (one file per project) | `src/content/projects/*.md` |
| Writing (one file per piece) | `src/content/writing/*.md` |

**JSON files** (`.json`): only change the text inside the quotes after a colon. Keep the
quotes, commas and brackets as they are. If the site stops building after an edit, a missing
comma or quote is almost always the reason.

**Markdown files** (`.md`): the part between the two `---` lines is the settings ("frontmatter").
Everything below the second `---` is the text, written as normal paragraphs.

### Coming soon → published

Projects and Writing show "Coming soon" until at least one file in them is published.
Every placeholder file starts with `draft: true`, which keeps it hidden. Change it to
`draft: false` when the file is ready to go live.

### Add a project

1. Copy `src/content/projects/project-01.md` and rename the copy, e.g. `my-robot.md`.
2. Set `draft: false`, then change `order`, `title`, `year`, `summary`, `role`, `tags` and `links`.
3. Write the longer description below the second `---`.
4. Photos (optional): put them in `src/assets/projects/` and list them under `images:`, e.g.
   ```yaml
   images:
     - src: "../../assets/projects/my-robot.jpg"
       alt: "The robot on the workbench"
   ```
   They're resized and compressed automatically, and shown in greyscale to match the print look.

### Add a piece of writing

1. Copy `src/content/writing/writing-01.md` and rename it. The file name becomes the web
   address: `on-attention.md` → `/writing/on-attention/`.
2. Set `draft: false` and `title`, and optionally `date` (format `2027-01-15`) and `blurb`.
3. Write the text below the second `---`. Use `## A heading` for section headings,
   `> a quote` for quotes, and a blank line between paragraphs.

### Tweak the look

The colours, the thinning of the serif and the ghost blur levels are variables at the top of
`src/styles/global.css`. Where each ghost item sits on each page is set in
`src/components/Ghost.astro`.

---

## Run it on your computer (Windows)

You only need to do steps 1–3 once.

1. **Install Node.js** (version 22.23.4 or newer): download the "LTS" installer from
   [nodejs.org](https://nodejs.org) and click through it.
2. **Open a terminal in the project folder**: in File Explorer, open the folder, click the
   address bar, type `powershell` and press Enter.
3. Download the project's building blocks into a `node_modules` folder (takes a minute):
   ```bash
   npm install
   ```
4. Start a local preview that refreshes every time you save a file:
   ```bash
   npm run dev
   ```
   Then open <http://localhost:4321> in your browser. Press `Ctrl + C` in the terminal to stop it.

Before publishing, you can check that the real site builds without errors:

```bash
npm run build
```

And view that built version locally:

```bash
npm run preview
```

---

## Deploy (Vercel)

The repo is already connected to Vercel. `vercel.json` tells Vercel to build with Astro, so there
are no settings to change.

- **Publishing**: whatever is on the `main` branch is the live site. Merge or push to `main` and
  Vercel rebuilds it in about a minute.
- **Previews**: every other branch gets its own preview link from Vercel, so you can check
  changes before they go live.

Save your changes to GitHub from the terminal, one command at a time:

Mark every changed file to be saved:

```bash
git add -A
```

Save them as a snapshot with a short note:

```bash
git commit -m "Update CV"
```

Upload the snapshot to GitHub, which triggers Vercel:

```bash
git push
```

### GitHub Pages instead (optional)

1. In `astro.config.mjs`, set `site` to `https://<your-username>.github.io` (and add
   `base: '/portfolio_2'` if the site lives at `.../portfolio_2/`).
2. In the GitHub repo, go to **Settings → Pages** and choose **GitHub Actions**.
3. Use Astro's official deploy action. The steps are in
   [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/).

---

## What's in here

```
src/
  content/        ← all the text (edit these)
  assets/         ← project photos
  components/     ← Ghost.astro (the blurred background layer), ComingSoon.astro
  layouts/        ← Base.astro: paper, background layers and the top bar on every page
  pages/          ← one file per page (index, projects, cv, writing, connect)
  styles/         ← global.css: colours, type, paper texture, motion
  scripts/        ← tiny script for the scroll parallax and the hover effect
public/           ← files served as-is (favicon)
```

## Credits

All typefaces are free under the SIL Open Font License and served from this site, with no
third-party font requests:
Syne Mono (The Syne Project Authors / Bonjour Monde), Sedan (The Sedan Project Authors) and
Redaction (The Redaction Project Authors). All textures are generated in code (SVG noise and CSS gradients).
