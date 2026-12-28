# Yukari's Kitchen — Editorial Trilingual Recipe Explorer & Visual Cooking Guide

An editorial, NYT-Cooking-inspired trilingual recipe explorer (`English`, `فارسی`, `日本語`, and `EN + فارسی`) built around [Yukari's Kitchen (@yukariskitchen3689)](https://www.youtube.com/@yukariskitchen3689).

- **Live Website (GitHub Pages):** https://smorad993.github.io/yukari-kitchen/

## Key Features
- **Editorial Food & Video Hero:** High-resolution dish photography with glassmorphic YouTube video guide links and a clean 4-metric spec strip (`Prep`, `Cook`, `Servings`, `Difficulty`).
- **Trilingual Typography & RTL Support:** Pairs `Fraunces` + `Plus Jakarta Sans` for English with `Vazirmatn` (`dir="rtl"`) for Persian and `Noto Sans JP` for Japanese.
- **Interactive Visual Cooking Process Stepper:** Stage-by-stage timeline (`Prep` → `Mix & Marinate` → `Cook & Heat` → `Finish & Serve`) with timing and temperature callouts.
- **2-Column Kitchen Workspace:** Sticky checkable **Ingredients Checklist** alongside synchronized **Step-by-Step Execution** cards.
- **Hands-Free Fullscreen Cook Mode:** Counter-readable large typography modal with `←` / `→` arrow-key navigation.
- **Unified Command Search (`/` or `⌘K`):** Instant search across dishes and ingredients in all 3 languages with a 1-click YouTube search fallback.

---

## How to Run or Open on Another Laptop

Because **Yukari's Kitchen** is a pure static web app (`HTML` + `CSS` + `JS` + local `images/`, with zero database or npm dependencies), you have **3 easy ways** to run or open it on another laptop:

---

### Option 1: Access It Instantly Over Your Home Wi-Fi (No Copying Needed)
If the other laptop is on the **same Wi-Fi network** as your Mac:

1. Start the server (e.g., on port `8091` or via `python3 server.py` on port `8080`) and find your Mac's local IP address by running in Terminal:
   ```bash
   ipconfig getifaddr en0
   ```
   *(For example, it will print something like `192.168.1.45`.)*
2. When the server is running on port `8091`, just open a browser on your **other laptop** and go to:
   ```text
   http://<YOUR-MAC-IP>:8091
   ```
   *(e.g., `http://192.168.1.45:8091` — or `:8080` if started with `python3 server.py`)*

---

### Option 2: Copy or Clone the Folder to the Other Laptop (USB / AirDrop / Git)
Clone or copy the entire folder (make sure the `images/` subfolder is inside it) to the other laptop:

```bash
git clone https://github.com/smorad993/yukari-kitchen.git
cd yukari-kitchen
```

- **With Python installed (Mac / Linux / Windows):**
  Open Terminal / Command Prompt inside the project folder and run:
  ```bash
  python3 server.py
  ```
  *(On Windows, use `python server.py`.)* It will automatically open `http://localhost:8080`.
- **Even without Python:**
  Because there are no backend API calls, you can literally double-click `index.html` directly in Finder / File Explorer and it will open and work right inside Chrome, Safari, or Edge.

---

### Option 3: Host It Free Online (GitHub Pages / Netlify / Vercel)
When pushed to GitHub with **GitHub Pages** enabled (Settings → Pages → Deploy from `main` branch), or by dragging and dropping the folder onto **app.netlify.com/drop**, you get a permanent public `https://...` link you can open on any laptop or phone anywhere:

- **Live Hosted Link:** https://smorad993.github.io/yukari-kitchen/

---

## Automated YouTube Recipe Importer (`import_youtube_recipes.py`)
Want to add more of Yukari's `3,500+` YouTube videos into `recipes.js` with full **English + فارسی + 日本語** translations, HD thumbnails, and Visual Cooking Process diagrams? Run the built-in zero-dependency importer (see **[QUICKSTART.md](QUICKSTART.md)** for full macOS / Windows / Linux details):

```bash
# Import a single YouTube video URL:
GEMINI_API_KEY="your_key" python3 import_youtube_recipes.py --url "https://www.youtube.com/watch?v=VIDEO_ID"

# Search @yukariskitchen3689 by keyword and bulk-import top 5 videos:
GEMINI_API_KEY="your_key" python3 import_youtube_recipes.py --search "エビチリ" --limit 5
```
