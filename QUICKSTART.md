# Quickstart Guide — Yukari's Kitchen

Because **Yukari's Kitchen** is a zero-dependency static web application (`HTML` + `CSS` + `JavaScript` + optimized local `images/`), you can open or run it on **any laptop (macOS, Windows, or Linux)**, tablet, or phone in seconds.

---

## 1. Open Instantly Online (Zero Setup)
Open the live hosted GitHub Pages deployment directly in any browser on any device:

- **Live App:** https://smorad993.github.io/yukari-kitchen/

---

## 2. Clone & Run Locally on Another Laptop

### Step 1: Clone the Repository
```bash
git clone https://github.com/smorad993/yukari-kitchen.git
cd yukari-kitchen
```

### Step 2A: Run with Python (Recommended Local Server)
- **macOS / Linux:**
  ```bash
  python3 server.py
  ```
- **Windows (PowerShell / Command Prompt):**
  ```powershell
  python server.py
  ```
This automatically opens **`http://localhost:8080`** in your default web browser.

*(Or run on any custom port, e.g. `8091`:)*
```bash
python3 -m http.server 8091
```

### Step 2B: Open Without Python or Terminal
If Python is not installed on the other laptop, simply open the `yukari-kitchen` folder in **Finder** (macOS) or **File Explorer** (Windows) and **double-click `index.html`** to launch it directly in Chrome, Safari, Edge, or Firefox.

---

## 3. Share Across Devices on the Same Wi-Fi Network
To view the running server from another laptop, iPad, or phone connected to the same Wi-Fi:

1. Start the server on your main laptop:
   ```bash
   python3 -m http.server 8080
   ```
2. Find your laptop's local Wi-Fi IP address:
   - **macOS:** `ipconfig getifaddr en0`
   - **Linux:** `hostname -I`
   - **Windows:** `ipconfig` *(look for IPv4 Address, e.g. `192.168.1.45`)*
3. On the second laptop or phone, open a browser and visit:
   ```text
   http://<YOUR-LAPTOP-IP>:8080
   ```
   *(Example: `http://192.168.1.45:8080`)*

---

## 4. Keyboard Shortcuts Inside the App
- **`/`** or **`⌘K` / `Ctrl+K`** — Focus the instant recipe & ingredient search bar
- **`Esc`** — Clear active search or exit fullscreen **Cook Mode**
- **`←` / `→` Arrow Keys** — Navigate backward and forward between steps while in **Cook Mode**

---

## 5. Automated YouTube Recipe Importer (`import_youtube_recipes.py`)
To import more of Yukari's **`3,500+` YouTube videos** from `@yukariskitchen3689` at any time, use the built-in `import_youtube_recipes.py` script.

### What It Does Automatically
- Requires **zero `pip` packages** (uses only the built-in Python 3 standard library).
- Fetches the video's Japanese title, ingredient list, and description directly from YouTube.
- Downloads the video's high-resolution thumbnail straight into `images/<recipe-slug>.jpg`.
- Uses **Gemini AI** (`GEMINI_API_KEY`) to translate and structure a full trilingual recipe (**English + فارسی + 日本語**), including **row-aligned ingredients**, **Visual Cooking Process stages** (`prep` / `mix` / `cook` / `finish` with time & temperature), and **Chef Yukari's Tips**.
- Skips duplicates automatically and appends new recipes directly into `recipes.js`.

### Usage Commands

#### A. Import Any Single Yukari YouTube Video by URL (or 11-char Video ID)
- **macOS / Linux:**
  ```bash
  GEMINI_API_KEY="your_gemini_api_key" python3 import_youtube_recipes.py --url "https://www.youtube.com/watch?v=VIDEO_ID"
  ```
- **Windows (PowerShell):**
  ```powershell
  $env:GEMINI_API_KEY="your_gemini_api_key"
  python import_youtube_recipes.py --url "https://www.youtube.com/watch?v=VIDEO_ID"
  ```

#### B. Search `@yukariskitchen3689` by Keyword & Bulk-Import Top N Videos
```bash
# Search in Japanese or English and import the top 5 matching recipes:
GEMINI_API_KEY="your_gemini_api_key" python3 import_youtube_recipes.py --search "エビチリ" --limit 5
```

#### C. Preview (`--dry-run`) Without Modifying `recipes.js`
```bash
GEMINI_API_KEY="your_gemini_api_key" python3 import_youtube_recipes.py --search "カルボナーラ" --dry-run
```

#### D. Publish Newly Imported Recipes to Your Live GitHub Pages Site
After importing new recipes, refresh your local browser (`⌘ + Shift + R` / `Ctrl + Shift + R`) to verify them, then push to update your live website everywhere:
```bash
git add recipes.js images/
git commit -m "feat: import new Yukari recipes"
git push
```
*(Tip: If you run the script without `GEMINI_API_KEY`, it still works in fallback mode — creating a linked video card and downloading the HD thumbnail.)*
