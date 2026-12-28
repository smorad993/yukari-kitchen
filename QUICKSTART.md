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

## 5. Automatically Import More Recipes from Yukari's YouTube (`3,500+` Videos)
The repository includes `import_youtube_recipes.py` (zero `pip` installs needed — uses Python standard library) to import any video or search batch from `@yukariskitchen3689`, download its HD thumbnail into `images/`, translate it into **English + فارسی + 日本語** with visual cooking process steps via Gemini AI, and append it straight into `recipes.js`:

```bash
# Import a specific Yukari YouTube video URL:
GEMINI_API_KEY="your_gemini_key" python3 import_youtube_recipes.py --url "https://www.youtube.com/watch?v=VIDEO_ID"

# Search @yukariskitchen3689 by keyword and bulk-import the top 5 matching recipes:
GEMINI_API_KEY="your_gemini_key" python3 import_youtube_recipes.py --search "エビチリ" --limit 5
```
