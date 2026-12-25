# Savory Oasis website

## Test on your computer
Unzip the folder and double-click `index.html`. `admin.html` opens the admin panel.
Everything works offline except the online stock photos, map, WhatsApp and GitHub publishing.
Photos you upload in the admin panel are stored inside `data.js`, so they also show offline.

## Put it online with GitHub Pages
1. On github.com create a new public repository, for example `savory-oasis`.
2. Choose "uploading an existing file" and drag in everything INSIDE this folder, including `assets`.
3. Commit, then open Settings > Pages. Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a few minutes the site is at `https://YOUR-USERNAME.github.io/savory-oasis/`.

## Change the website
Open `admin.html`, edit, and press "Preview site". Changes stay on your device until you publish:
either download `data.js` and upload it into `assets`, or use the Publish tab.

The admin sign-in keeps casual visitors out. On a static site it can be bypassed, but visitors can then only change
their own preview. Publishing to the live site needs your GitHub token.
