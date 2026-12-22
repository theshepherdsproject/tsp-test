# TSP newsletter guide

**Logos:** `assets/logos/tsp-logo.png` (rectangle) and `tsp-logo-square.png`.
**Photos:** copy to `assets/images/` (JPG, about 1600 px wide, under 400 KB). In content.js write `photo: "name.jpg"`; galleries: `gallery: ["a.jpg","b.jpg"]`. Names are case-sensitive.
**Videos:** `video: "clip.mp4"` (file in assets/videos/, under 25 MB) or a YouTube link.
**Text:** edit `newsletters/<edition>/content.js` with any plain text editor. Leave a blank line between paragraphs. Avoid backticks inside your text.

## New month
1. Copy a newsletter folder, e.g. `newsletters/draft` to `newsletters/YYYY-MM`.
2. In its index.html change `data-edition="draft"` to `data-edition="YYYY-MM"`.
3. Edit its content.js.
4. In `newsletters/editions.js` add a line at the TOP with the same id, a label and a title.
Before the first release, rename `draft` the same way, so its address never changes afterwards.
Use new photo file names each month so old editions keep their pictures.

## Publish free on GitHub Pages (only after your review)
1. Create a free account at github.com and a new **public** repository, e.g. `tsp-newsletter`.
2. "Add file" > "Upload files": drag the CONTENTS of this folder, then Commit (100 files per upload at most).
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a few minutes your address appears there: `https://USERNAME.github.io/tsp-newsletter/`
Email your subscribers the permanent edition link: `.../newsletters/YYYY-MM/`
The repository is public: upload only what may be seen by anyone.
