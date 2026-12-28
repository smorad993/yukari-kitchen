# Yukari's Kitchen — Editorial Trilingual Recipe Explorer & Visual Cooking Guide

An editorial, NYT-Cooking-inspired trilingual recipe explorer (`English`, `فارسی`, `日本語`, and `EN + فارسی`) built around [Yukari's Kitchen (@yukariskitchen3689)](https://www.youtube.com/@yukariskitchen3689).

## Key Features
- **Editorial Food & Video Hero:** High-resolution dish photography with glassmorphic YouTube video guide links and a clean 4-metric spec strip (`Prep`, `Cook`, `Servings`, `Difficulty`).
- **Trilingual Typography & RTL Support:** Pairs `Fraunces` + `Plus Jakarta Sans` for English with `Vazirmatn` (`dir="rtl"`) for Persian and `Noto Sans JP` for Japanese.
- **Interactive Visual Cooking Process Stepper:** Stage-by-stage timeline (`Prep` → `Mix & Marinate` → `Cook & Heat` → `Finish & Serve`) with timing and temperature callouts.
- **2-Column Kitchen Workspace:** Sticky checkable **Ingredients Checklist** alongside synchronized **Step-by-Step Execution** cards.
- **Hands-Free Fullscreen Cook Mode:** Counter-readable large typography modal with `←` / `→` arrow-key navigation.
- **Unified Command Search (`/` or `⌘K`):** Instant search across dishes and ingredients in all 3 languages with a 1-click YouTube search fallback.

## Run Locally on Any Laptop

### Option 1: Python Local Server
```bash
git clone https://github.com/smorad993/yukari-kitchen.git
cd yukari-kitchen
python3 server.py
```
Then open `http://localhost:8080` in your browser.

### Option 2: Direct Browser Open (Zero Dependencies)
Double-click `index.html` in Finder / File Explorer to open directly in Chrome, Safari, Firefox, or Edge.
