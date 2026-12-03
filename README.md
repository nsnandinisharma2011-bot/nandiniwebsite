# Nandini Sharma — Portfolio Website

A fast, static portfolio site (plain HTML, CSS and a tiny bit of JavaScript). No build step, no frameworks, no dependencies.

## What's in this folder

```
nandini-sharma-website/
├── index.html          Home + Selected work + all project pages
├── about.html          About page
├── contact.html        Contact page
├── press.html          Press page
├── favicon.svg         Browser-tab icon
├── robots.txt          Lets search engines index the site
├── .nojekyll           Tells GitHub Pages to serve files as-is (optional)
├── .gitignore          Keeps junk files out of Git (optional)
└── assets/
    ├── css/style.css   All styles (shared by every page)
    ├── js/main.js      Menu + "Back to top" behaviour
    └── images/         All photos, compressed as .webp
```

Keep this structure exactly as it is. The pages find the CSS, JS and images using relative paths.

## 1. Test it on your computer

- **VS Code:** open the folder (File → Open Folder), install the "Live Server" extension, right-click `index.html` → "Open with Live Server".
- **Or:** just double-click `index.html`.

## 2. Upload to GitHub

### Option A: in the browser (no Git needed)

1. Sign in at https://github.com and click **New repository** (the green button or the + menu).
2. Name it, for example `portfolio`. Choose **Public**. Click **Create repository**.
3. On the empty repo page click **uploading an existing file**.
4. Open the `nandini-sharma-website` folder on your computer, select **everything inside it** (`index.html`, `about.html`, `contact.html`, `press.html`, `favicon.svg`, `robots.txt` and the `assets` folder) and drag it into the browser window. Dragging the `assets` folder keeps its sub-folders.
5. Wait for the upload to finish, then click **Commit changes**.

`.nojekyll` and `.gitignore` start with a dot, so your computer may hide them. They are optional, so skip them if you can't see them.

### Option B: with Git in the terminal

```bash
cd nandini-sharma-website
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

Create the empty `portfolio` repository on GitHub first, and replace `YOUR-USERNAME` with your GitHub username.

## 3. Deploy it live (free)

### GitHub Pages (simplest)

1. In your repository go to **Settings → Pages**.
2. Under **Build and deployment → Source** choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**. Click **Save**.
4. After 1–2 minutes your site is live at `https://YOUR-USERNAME.github.io/portfolio/`.

If you name the repository exactly `YOUR-USERNAME.github.io`, the site goes live at `https://YOUR-USERNAME.github.io/` with no extra path.

### Alternatives (also free, with custom-domain support)

- **Netlify:** go to https://app.netlify.com/drop and drag the whole `nandini-sharma-website` folder onto the page. It is live in seconds. To update it later, drag the folder again, or connect your GitHub repo (build command: *none*, publish directory: `.`).
- **Vercel:** "Add New → Project", import the GitHub repo, set Framework Preset to **Other**, leave the build command empty, and set the output directory to `.`. Click Deploy.
- **Cloudflare Pages:** "Create a project → Connect to Git", select the repo, leave the build command empty, and set the output directory to `/`.

## 4. Use your own domain (optional)

1. Buy a domain (GoDaddy, Namecheap, Google Domains and similar).
2. **GitHub Pages:** in Settings → Pages, type your domain under **Custom domain** and Save.
3. At your domain provider add these DNS records:
   - Four `A` records for the root domain (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One `CNAME` record: name `www`, value `YOUR-USERNAME.github.io`
4. Wait for DNS to update (can take up to a few hours), then tick **Enforce HTTPS** in Settings → Pages.

Netlify, Vercel and Cloudflare each have a "Domains" section that shows the exact records to add.

## 5. Updating the site later

- **Text:** open the `.html` file in VS Code, change the words, save.
- **Photos:** replace the file in `assets/images/` with a new one **with the same file name**. Export it as `.webp` at the same pixel size, ideally under 200 KB (https://squoosh.app is free).
- **Publish the change:** on GitHub click **Add file → Upload files** and drop the changed files, or in the terminal run `git add . && git commit -m "Update" && git push`. The live site updates in a minute or two.
- If a new image doesn't show up, clear the browser cache or hard-refresh (Ctrl/Cmd + Shift + R).

## Notes

- Everything loads from this folder. There are no external fonts, scripts or trackers.
- Images below the first screen load lazily, and the home photo comes in two sizes so phones download a smaller file.
- Your Wix site is not affected by anything in this folder.
- Once you have a live address you can add a social-share preview image: put a 1200×630 image in `assets/images/` and add `<meta property="og:image" content="https://YOUR-DOMAIN/assets/images/share.jpg">` inside the `<head>` of `index.html`.
# nandiniwebsite
# nandiniwebsite
