# Recipe Finder (TheMealDB)

A clean, no-build, **vanilla HTML/CSS/JS** app you can run directly in **VS Code**.  
Search recipes, view details, and save favorites (stored in LocalStorage). Uses **TheMealDB** public API (no key required).

## 🚀 Quick Start in VS Code

1. **Install** VS Code (if not already).
2. Install the extension **Live Server** by *Ritwick Dey*.
3. **Clone or unzip** this project into a folder, then open the folder in VS Code.
4. Right–click `index.html` → **Open with Live Server** (or click the “Go Live” button).  
   Your app runs at `http://127.0.0.1:5500` (port may vary).

> If you don’t want Live Server, you can also just double–click `index.html` to open in a browser.

## 🧩 Features

- 🔎 Search recipes by name
- 🎲 Get a random recipe
- ⭐ Save/remove favorites (LocalStorage)
- 🥣 Detailed view with ingredients, measures, instructions, YouTube link (if available)
- ⚡ No framework, no build step—just open and use
- 📱 Responsive, modern UI

## 🗂️ Project Structure

```
recipe-finder/
├── index.html      # App shell & UI
├── style.css       # Styling (dark, modern)
└── app.js          # API calls & interactivity
```

## 🧪 How to Test

- Try quick chips like **chicken**, **pasta**, **paneer**, **biryani**.
- Click **View** on any card to open the details modal.
- Use **★** to add/remove favorites, then click **Favorites** to see them.

## 🧰 Tech Notes

- API: https://www.themealdb.com/api.php  
  Endpoints used:
  - `search.php?s=term`
  - `lookup.php?i=id`
  - `random.php`
- CORS: TheMealDB supports CORS for client-side fetch.
- Storage: Favorites kept under `localStorage["favorites"]` as an array of `idMeal`.

## 📝 Internship Submission Tips

- Add a **README** section explaining **what you built** and **how to run**.
- Take 2–3 **screenshots** of the app in action for your report.
- Initialize a Git repo and push to GitHub:
  ```bash
  git init
  git add .
  git commit -m "Recipe Finder: initial version"
  git branch -M main
  git remote add origin https://github.com/<your-username>/recipe-finder.git
  git push -u origin main
  ```
- Optional improvements you can implement:
  - Category & area filters (use `list.php?c=list` and `list.php?a=list`)
  - Pagination or infinite scroll
  - Offline caching with a Service Worker (PWA)
  - Unit tests for helper functions (e.g., ingredient extraction)

## ❓Troubleshooting

- **Network errors**: Check your internet connection and browser console (F12 → Console).
- **CORS issues**: Use Live Server or a simple static server; avoid file:// protocol if fetch is blocked.
- **Nothing shows up**: The API returns `meals: null` when there are no results—this app handles that and shows an empty state.

---

Built with ❤️ for quick demos and internships.
