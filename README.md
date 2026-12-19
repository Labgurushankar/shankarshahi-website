# Shankar Shahi Website (GitHub Pages Ready)

## Files Included
- `index.html` — Home page with the navy/cyan hero banner (**"Visit Virtual Lab"** button removed).
- `mcq.html` — LAB MCQ Practice page (**"Import Additional Question Bank"** removed, replaced with a live **Subject-wise Performance Graph**).
- `css/style.css` — Shared responsive stylesheet matching the banner color palette.
- `js/questions.js` — Easy-to-edit MCQ question bank.
- `js/mcq.js` — Quiz logic and dynamic bar graph renderer.
- `assets/` — Place your portrait image here as `profile.jpg`.

## How to Upload to GitHub Pages
1. Create a new repository on GitHub (e.g., `shankarshahi-site`).
2. Extract this ZIP and upload all files/folders (`index.html`, `mcq.html`, `css/`, `js/`, `assets/`).
3. Go to **Settings → Pages → Branch: `main` → Folder: `/ (root)` → Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## How to Add Your Banner Photo
- Save your photo as `assets/profile.jpg` inside the `assets` folder.

## How to Add More MCQs
- Open `js/questions.js` and add new question objects inside `window.MCQ_DATA` using the same format (`id`, `subject`, `question`, `options`, `correctIndex`, `explanation`).
