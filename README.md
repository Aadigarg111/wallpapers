# My Wallpaper Collection — Static Site

This is a simple static gallery that displays the wallpapers inside the `aesthetic-wallpapers` folder.

Files added:

- `index.html` — main gallery page
- `styles.css` — styling for grid and lightbox
- `script.js` — loads `images.json`, renders the gallery and lightbox interactions
- `images.json` — manifest of image paths (relative to repository root)

How to run locally

Option A — Python (quick):

```powershell
# from repository root (where index.html lives)
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Option B — VS Code Live Server extension: right-click `index.html` and choose "Open with Live Server".

Notes

- The site reads `images.json` and expects image files to be in `aesthetic-wallpapers/` relative to `index.html`.
- If you add or remove images, update `images.json` (or I can add a small script to auto-generate it).

Want improvements?

- Auto-generate `images.json` from the filesystem
- Add pagination or lazy infinite loading for very large collections
- Add download and resolution info for each wallpaper

Tell me which of the above you'd like and I can implement it next.