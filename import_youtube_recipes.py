#!/usr/bin/env python3
"""
Automated YouTube Recipe Importer for Yukari's Kitchen (@yukariskitchen3689)
=============================================================================
Fetches any Yukari's Kitchen YouTube video (by URL, video ID, or search keyword),
downloads its high-resolution thumbnail into `images/`, extracts its Japanese title
and description ingredients/notes, uses Gemini AI (if `GEMINI_API_KEY` is set) to
produce a structured Trilingual Recipe object (English + Persian/Farsi + Japanese)
with full Visual Cooking Process stages & Chef Tips, and appends it directly into `recipes.js`.

Usage Examples:
  1. Import a specific YouTube video URL:
     GEMINI_API_KEY="your_key" python3 import_youtube_recipes.py --url "https://www.youtube.com/watch?v=eocgW8MaC9Q"

  2. Search @yukariskitchen3689 by keyword and import the top N videos automatically:
     GEMINI_API_KEY="your_key" python3 import_youtube_recipes.py --search "エビチリ" --limit 3

  3. Dry-run / preview JSON without modifying recipes.js:
     GEMINI_API_KEY="your_key" python3 import_youtube_recipes.py --search "カルボナーラ" --dry-run
"""

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
RECIPES_JS_PATH = BASE_DIR / "recipes.js"
IMAGES_DIR = BASE_DIR / "images"
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
)


def http_get(url: str, timeout: int = 15) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept-Language": "ja,en-US;q=0.9"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def extract_video_id(url_or_id: str) -> str:
    url_or_id = url_or_id.strip()
    if re.fullmatch(r"[A-Za-z0-9_-]{11}", url_or_id):
        return url_or_id
    parsed = urllib.parse.urlparse(url_or_id)
    if parsed.hostname in ("youtu.be",):
        return parsed.path.lstrip("/")[:11]
    qs = urllib.parse.parse_qs(parsed.query)
    if "v" in qs:
        return qs["v"][0][:11]
    m = re.search(r"([A-Za-z0-9_-]{11})", url_or_id)
    if not m:
        raise ValueError(f"Could not extract 11-char YouTube video ID from: {url_or_id}")
    return m.group(1)


def search_yukari_channel(query: str, limit: int = 1) -> list[str]:
    search_url = "https://www.youtube.com/@yukariskitchen3689/search?query=" + urllib.parse.quote(query)
    html = http_get(search_url).decode("utf-8", "ignore")
    seen = []
    for vid in re.findall(r'"videoId":"([A-Za-z0-9_-]{11})"', html):
        if vid not in seen:
            seen.append(vid)
        if len(seen) >= limit:
            break
    return seen


def fetch_video_metadata(video_id: str) -> dict:
    watch_url = f"https://www.youtube.com/watch?v={video_id}"
    html = http_get(watch_url).decode("utf-8", "ignore")

    title_match = re.search(r'"title":\{"runs":\[\{"text":"(.*?)"\}\],"accessibility"', html)
    desc_match = re.search(r'"attributedDescriptionBodyText":\{"content":"(.*?)"', html)
    short_desc_match = re.search(r'"shortDescription":"(.*?)"', html)

    title = title_match.group(1) if title_match else ""
    if not title:
        og_title = re.search(r'<meta property="og:title" content="(.*?)">', html)
        title = og_title.group(1) if og_title else f"Yukari Recipe {video_id}"

    raw_desc = ""
    if desc_match:
        raw_desc = desc_match.group(1)
    elif short_desc_match:
        raw_desc = short_desc_match.group(1)

    try:
        description = json.loads(f'"{raw_desc}"')
    except Exception:
        description = raw_desc.replace("\\n", "\n")

    return {
        "videoId": video_id,
        "youtubeUrl": watch_url,
        "title": title,
        "description": description[:4000],
    }


def download_thumbnail(video_id: str, slug: str) -> str:
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    out_file = IMAGES_DIR / f"{slug}.jpg"
    for variant in ("maxresdefault.jpg", "sddefault.jpg", "hqdefault.jpg"):
        url = f"https://i.ytimg.com/vi/{video_id}/{variant}"
        try:
            data = http_get(url)
            if len(data) > 5000:
                out_file.write_bytes(data)
                return f"images/{slug}.jpg"
        except Exception:
            continue
    return "images/karaage.jpg"


def generate_trilingual_recipe_with_gemini(meta: dict, api_key: str) -> dict:
    prompt = f"""
You are a trilingual culinary editor (English, Persian/Farsi, Japanese) for Yukari's Kitchen (@yukariskitchen3689).
Convert the following YouTube video metadata into a single strict JSON recipe object matching our exact schema.

Video URL: {meta['youtubeUrl']}
Video Title: {meta['title']}
Video Description:
{meta['description']}

Required JSON Schema:
{{
  "id": "kebab-case-english-slug",
  "emoji": "single food emoji",
  "category": "one of: soups | chicken | egg-tofu | rice | sides | sweets",
  "titleEn": "Appetizing editorial English title",
  "titleFa": "Natural Persian (Farsi) title",
  "titleJp": "Concise authentic Japanese title",
  "prepTime": "e.g. 5 min",
  "cookTime": "e.g. 10 min",
  "servings": "e.g. 2–3",
  "difficulty": "Easy / آسان / 簡単  OR  Medium / متوسط / 普通",
  "youtubeUrl": "{meta['youtubeUrl']}",
  "tags": ["english", "persian", "japanese", "search", "keywords"],
  "ingredientsEn": ["list of ingredients in English (exact row count must match Fa and Jp)"],
  "ingredientsFa": ["matching row-by-row Persian translation with Persian numerals"],
  "ingredientsJp": ["matching row-by-row Japanese ingredients"],
  "steps": [
    {{
      "stage": "one of: prep | mix | cook | finish",
      "time": "e.g. 3 min",
      "heat": "English / فارسی / 日本語 (e.g. Medium / حرارت متوسط / 中火)",
      "shortEn": "Short 3-5 word action title",
      "shortFa": "Short Persian stage title",
      "shortJp": "Short Japanese stage title",
      "detailEn": "Clear 1-2 sentence cooking instruction",
      "detailFa": "Natural fluent Persian cooking instruction",
      "detailJp": "Natural Japanese cooking instruction"
    }}
  ],
  "tips": [
    {{
      "tag": "English Tag / تگ فارسی / 日本語タグ",
      "en": "Yukari's key culinary secret from this dish in English",
      "fa": "Yukari's key culinary secret in Persian",
      "jp": "Yukari's key culinary secret in Japanese"
    }}
  ]
}}
Return ONLY valid raw JSON with 3–5 steps and 1–3 tips.
""".strip()

    endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    body = json.dumps(
        {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.25},
        }
    ).encode("utf-8")

    req = urllib.request.Request(endpoint, data=body, method="POST", headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=45) as resp:
        payload = json.loads(resp.read().decode("utf-8"))

    raw_text = payload["candidates"][0]["content"]["parts"][0]["text"]
    return json.loads(raw_text)


def build_fallback_stub(meta: dict) -> dict:
    """Fallback metadata-only recipe card if GEMINI_API_KEY is not provided."""
    vid = meta["videoId"]
    clean_jp = re.sub(r"【.*?】", "", meta["title"]).strip() or meta["title"]
    slug = f"yukari-{vid.lower()}"
    return {
        "id": slug,
        "emoji": "🍲",
        "category": "sides",
        "titleEn": f"Yukari's Kitchen: {clean_jp}",
        "titleFa": f"دستور آشپزخانه یوکاری: {clean_jp}",
        "titleJp": clean_jp,
        "prepTime": "10 min",
        "cookTime": "10 min",
        "servings": "2",
        "difficulty": "Easy / آسان / 簡単",
        "youtubeUrl": meta["youtubeUrl"],
        "tags": [clean_jp, vid, "yukari"],
        "ingredientsEn": ["See full ingredient measurements in the linked YouTube video description."],
        "ingredientsFa": ["مقادیر دقیق مواد لازم را در توضیحات ویدیوی یوتیوب مشاهده کنید."],
        "ingredientsJp": ["詳しい分量はYouTube動画の概要欄をご覧ください。"],
        "steps": [
            {
                "stage": "cook",
                "time": "10 min",
                "heat": "Medium / حرارت متوسط / 中火",
                "shortEn": "Watch Step-by-Step Video Guide",
                "shortFa": "مشاهده راهنمای ویدیویی مرحله به مرحله",
                "shortJp": "動画で手順を確認",
                "detailEn": meta["description"].splitlines()[0] if meta["description"] else clean_jp,
                "detailFa": "برای ترجمه خودکار کامل مراحل و نکات، متغیر GEMINI_API_KEY را هنگام اجرای اسکریپت تنظیم کنید.",
                "detailJp": clean_jp,
            }
        ],
        "tips": [
            {
                "tag": "Video Guide / ویدیوی اصلی / 公式動画",
                "en": "Click 'Watch on Yukari's Kitchen' above to follow Yukari's exact visual demonstration.",
                "fa": "روی دکمه تماشای ویدیو کلیک کنید تا آموزش کامل یوکاری را ببینید.",
                "jp": "上のボタンから公式YouTube動画をご覧ください。",
            }
        ],
    }


def append_recipe_to_js(recipe: dict) -> bool:
    js_text = RECIPES_JS_PATH.read_text(encoding="utf-8")
    if f'id: "{recipe["id"]}"' in js_text or f'"id": "{recipe["id"]}"' in js_text:
        print(f"  [skip] Recipe id '{recipe['id']}' already exists in recipes.js")
        return False

    closing_idx = js_text.rfind("];")
    if closing_idx == -1:
        raise RuntimeError("Could not locate closing '];' in recipes.js")

    formatted = json.dumps(recipe, ensure_ascii=False, indent=2)
    indented = "\n".join("  " + line for line in formatted.splitlines())

    prefix = js_text[:closing_idx].rstrip()
    if not prefix.endswith(","):
        prefix += ","
    updated = f"{prefix}\n{indented}\n];\n"
    RECIPES_JS_PATH.write_text(updated, encoding="utf-8")
    return True


def main() -> None:
    parser = argparse.ArgumentParser(description="Import any @yukariskitchen3689 YouTube recipe into recipes.js")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--url", help="YouTube video URL or 11-character video ID")
    group.add_argument("--search", help="Keyword (JP or EN) to search on @yukariskitchen3689")
    parser.add_argument("--limit", type=int, default=1, help="Number of search results to import (default: 1)")
    parser.add_argument("--dry-run", action="store_true", help="Print generated recipe JSON without editing recipes.js")
    args = parser.parse_args()

    api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("API_KEY") or ""

    if args.url:
        video_ids = [extract_video_id(args.url)]
    else:
        print(f"Searching @yukariskitchen3689 for '{args.search}'...")
        video_ids = search_yukari_channel(args.search, limit=args.limit)
        if not video_ids:
            print("No matching videos found on @yukariskitchen3689.", file=sys.stderr)
            sys.exit(1)

    for vid in video_ids:
        print(f"\nFetching YouTube metadata for video {vid}...")
        meta = fetch_video_metadata(vid)
        print(f"  Found: {meta['title']}")

        if api_key:
            print("  Translating & structuring trilingual recipe + cooking diagram via Gemini AI...")
            recipe = generate_trilingual_recipe_with_gemini(meta, api_key)
        else:
            print("  [note] GEMINI_API_KEY not set — creating metadata card (set GEMINI_API_KEY for full AI translation).")
            recipe = build_fallback_stub(meta)

        slug = re.sub(r"[^a-z0-9-]+", "-", recipe["id"].lower()).strip("-") or f"yukari-{vid.lower()}"
        recipe["id"] = slug
        recipe["youtubeUrl"] = meta["youtubeUrl"]

        if args.dry_run:
            recipe["image"] = f"images/{slug}.jpg"
            print(json.dumps(recipe, ensure_ascii=False, indent=2))
            continue

        img_rel = download_thumbnail(vid, slug)
        # Keep image right after id for readability
        ordered = {"id": recipe["id"], "image": img_rel}
        for k, v in recipe.items():
            if k not in ("id", "image"):
                ordered[k] = v

        if append_recipe_to_js(ordered):
            print(f"  [ok] Added '{ordered['titleEn']}' ({ordered['id']}) + thumbnail '{img_rel}' to recipes.js!")


if __name__ == "__main__":
    main()
