(() => {
  // Crisp Lucide-style Stroke Icons (Zero Emoji UI Icons)
  const ICONS = {
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
    drumstick: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23"/><path d="m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"/></svg>`,
    egg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z"/></svg>`,
    bowl: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16a1 1 0 0 1 1 1v.5a8 8 0 0 1-16 0V12a1 1 0 0 1 1-1Z"/><path d="M8 21h8"/><path d="M7 7c0-1.5 1.5-2 1.5-3.5"/><path d="M12 7c0-1.5 1.5-2 1.5-3.5"/><path d="M17 7c0-1.5 1.5-2 1.5-3.5"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    dessert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    gauge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
    workflow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`,
    utensils: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
    listChecks: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><path d="M20 6 9 17l-5-5"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="m15 18-6-6 6-6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="m9 18 6-6-6-6"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" width="24" height="24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    maximize: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    soup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M19.5 12 22 6"/><path d="M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"/><path d="M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62"/></svg>`
  };

  const CATEGORIES = [
    { id: "all", icon: "grid", en: "All Recipes", fa: "همه دستورها", jp: "すべて" },
    { id: "soups", icon: "soup", en: "Soups & Noodles", fa: "سوپ و نودل", jp: "スープ・麺" },
    { id: "chicken", icon: "drumstick", en: "Chicken & Meat", fa: "مرغ و گوشت", jp: "肉料理" },
    { id: "egg-tofu", icon: "egg", en: "Eggs & Tofu", fa: "تخم‌مرغ و توفو", jp: "卵・豆腐" },
    { id: "rice", icon: "bowl", en: "Rice & Bowls", fa: "برنج و کاسه‌ای", jp: "ご飯・丼" },
    { id: "sides", icon: "leaf", en: "Sides & Veggies", fa: "پیش‌غذا و سبزیجات", jp: "副菜・野菜" },
    { id: "sweets", icon: "dessert", en: "Sweets & Desserts", fa: "دسر و شیرینی", jp: "スイーツ" }
  ];

  const UI_COPY = {
    prep: { en: "Prep", fa: "آماده‌سازی", jp: "下準備" },
    cook: { en: "Cook", fa: "زمان پخت", jp: "調理時間" },
    servings: { en: "Servings", fa: "تعداد نفرات", jp: "分量" },
    level: { en: "Difficulty", fa: "سطح سختی", jp: "難易度" },
    watchVideo: { en: "Watch on Yukari's Kitchen", fa: "تماشا در یوتیوب یوکاری", jp: "YouTubeで動画を見る" },
    cookMode: { en: "Start Cook Mode", fa: "حالت آشپزی تمام‌صفحه", jp: "クッキングモード" },
    processTitle: { en: "Visual Cooking Process", fa: "نمودار تعاملی مراحل پخت", jp: "調理プロセス図" },
    processHint: { en: "Select any stage to inspect timing & heat", fa: "برای مشاهده جزئیات روی هر مرحله کلیک کنید", jp: "ステップをクリックして詳細を表示" },
    tipsTitle: { en: "Chef Yukari's Secrets", fa: "نکات و ترفندهای ویژه یوکاری", jp: "ゆかりさんの料理のコツ" },
    ingredientsTitle: { en: "Ingredients Checklist", fa: "چک‌لیست مواد لازم", jp: "材料チェックリスト" },
    instructionsTitle: { en: "Step-by-Step Execution", fa: "دستور پخت مرحله به مرحله", jp: "作り方・手順" },
    clearChecks: { en: "Reset", fa: "پاک کردن", jp: "リセット" },
    markDone: { en: "Done", fa: "انجام شد", jp: "完了" }
  };

  // DOM References
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const kbdHint = document.getElementById("kbdHint");
  const youtubeChannelSearchBtn = document.getElementById("youtubeChannelSearchBtn");
  const categoryPillsEl = document.getElementById("categoryPills");
  const resultsCountEl = document.getElementById("resultsCount");
  const recipeListEl = document.getElementById("recipeList");
  const recipeDetailEl = document.getElementById("recipeDetail");
  const emptySearchStateEl = document.getElementById("emptySearchState");
  const workspaceGridEl = document.getElementById("workspaceGrid");
  const cookModeModalEl = document.getElementById("cookModeModal");
  const brandResetLink = document.getElementById("brandResetLink");
  const langButtons = document.querySelectorAll(".lang-btn");

  // Application State
  let langMode = "both"; // 'both' | 'en' | 'fa' | 'jp'
  let activeCategory = "all";
  let searchQuery = "";
  let selectedRecipeId = YUKARI_RECIPES[0].id;
  let selectedStepIndex = 0;
  let isCookModeOpen = false;

  // Interactive Kitchen Persistence (Checked Ingredients & Completed Steps per Recipe)
  const checkedIngredients = {}; // { [recipeId]: Set<number> }
  const completedSteps = {};     // { [recipeId]: Set<number> }

  function getCheckedSet(recipeId) {
    if (!checkedIngredients[recipeId]) checkedIngredients[recipeId] = new Set();
    return checkedIngredients[recipeId];
  }

  function getCompletedStepSet(recipeId) {
    if (!completedSteps[recipeId]) completedSteps[recipeId] = new Set();
    return completedSteps[recipeId];
  }

  // Split "A / B / C" composite strings cleanly by active language
  function pickSlashPart(rawStr, targetLang) {
    const parts = String(rawStr || "").split("/").map((s) => s.trim());
    if (parts.length < 2) return rawStr;
    if (targetLang === "en") return parts[0];
    if (targetLang === "fa") return parts[1] || parts[0];
    if (targetLang === "jp") return parts[2] || parts[0];
    // 'both' mode: clean primary EN + concise FA
    return `${parts[0]} · ${parts[1]}`;
  }

  function t(key) {
    const entry = UI_COPY[key];
    if (!entry) return "";
    if (langMode === "fa") return entry.fa;
    if (langMode === "jp") return entry.jp;
    return entry.en;
  }

  // Keyboard shortcuts ('/' or Cmd+K for Search, Esc for Cook Mode, Left/Right for Steps)
  document.addEventListener("keydown", (e) => {
    if ((e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }
    if (e.key === "Escape") {
      if (isCookModeOpen) {
        closeCookMode();
      } else if (document.activeElement === searchInput && searchQuery) {
        resetSearch();
      }
      return;
    }
    if (isCookModeOpen && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const recipe = YUKARI_RECIPES.find((r) => r.id === selectedRecipeId);
      if (!recipe) return;
      if (e.key === "ArrowRight" && selectedStepIndex < recipe.steps.length - 1) {
        selectedStepIndex++;
        renderDetail();
        renderCookMode();
      } else if (e.key === "ArrowLeft" && selectedStepIndex > 0) {
        selectedStepIndex--;
        renderDetail();
        renderCookMode();
      }
    }
  });

  // Brand Reset
  brandResetLink.addEventListener("click", (e) => {
    e.preventDefault();
    activeCategory = "all";
    resetSearch();
  });

  // Language Switcher
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      langButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      langMode = btn.dataset.lang;
      document.body.classList.remove("lang-both", "lang-en", "lang-fa", "lang-jp");
      document.body.classList.add(`lang-${langMode}`);
      renderCategories();
      renderWorkspace();
    });
  });

  // Search Input
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    clearSearchBtn.classList.toggle("hidden", !searchQuery);
    kbdHint.classList.toggle("hidden", Boolean(searchQuery));
    youtubeChannelSearchBtn.href = `https://www.youtube.com/@yukariskitchen3689/search?query=${encodeURIComponent(searchQuery)}`;
    renderCategories();
    renderWorkspace();
  });

  function resetSearch() {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    kbdHint.classList.remove("hidden");
    youtubeChannelSearchBtn.href = "https://www.youtube.com/@yukariskitchen3689/search?query=";
    renderCategories();
    renderWorkspace();
  }

  clearSearchBtn.addEventListener("click", () => {
    resetSearch();
    searchInput.focus();
  });

  function matchesQuery(recipe, q) {
    if (!q) return true;
    const haystack = [
      recipe.titleEn,
      recipe.titleFa,
      recipe.titleJp,
      ...recipe.tags,
      ...recipe.ingredientsEn,
      ...recipe.ingredientsFa,
      ...(recipe.ingredientsJp || [])
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function getFilteredRecipes() {
    const q = searchQuery.toLowerCase();
    return YUKARI_RECIPES.filter((r) => {
      const catMatch = activeCategory === "all" || r.category === activeCategory;
      return catMatch && matchesQuery(r, q);
    });
  }

  // Render Horizontal Category Rail with Dynamic Recipe Counts
  function renderCategories() {
    const q = searchQuery.toLowerCase();
    categoryPillsEl.innerHTML = CATEGORIES.map((cat) => {
      const count = YUKARI_RECIPES.filter(
        (r) => (cat.id === "all" || r.category === cat.id) && matchesQuery(r, q)
      ).length;

      let label = cat.en;
      if (langMode === "fa") label = cat.fa;
      else if (langMode === "jp") label = cat.jp;
      else if (langMode === "both") label = cat.id === "all" ? "All · همه" : `${cat.en}`;

      return `
        <button class="pill ${cat.id === activeCategory ? "active" : ""}" type="button" data-category="${cat.id}">
          ${ICONS[cat.icon]}
          <span>${escapeHtml(label)}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join("");

    categoryPillsEl.querySelectorAll(".pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.dataset.category;
        renderCategories();
        renderWorkspace();
      });
    });
  }

  // Render Main Workspace (Fixes Disconnected Empty Search Sidebar)
  function renderWorkspace() {
    const filtered = getFilteredRecipes();

    if (langMode === "fa") {
      resultsCountEl.textContent = `${filtered.length} دستور پخت`;
    } else if (langMode === "jp") {
      resultsCountEl.textContent = `${filtered.length} 件のレシピ`;
    } else {
      resultsCountEl.textContent = `${filtered.length} recipe${filtered.length === 1 ? "" : "s"}`;
    }

    // Unified Empty State Takeover when 0 local matches
    if (filtered.length === 0) {
      workspaceGridEl.classList.add("hidden");
      emptySearchStateEl.classList.remove("hidden");
      const ytUrl = `https://www.youtube.com/@yukariskitchen3689/search?query=${encodeURIComponent(searchQuery)}`;
      emptySearchStateEl.innerHTML = `
        <div class="empty-icon-circle" aria-hidden="true">${ICONS.search}</div>
        <h2>No local recipe matched "${escapeHtml(searchQuery)}"</h2>
        <p>We couldn't find "${escapeHtml(searchQuery)}" in your saved local collection, or inside the selected category filter.</p>
        <p class="fa" dir="rtl">دستور پختی با عبارت «${escapeHtml(searchQuery)}» در مجموعه محلی پیدا نشد. می‌توانید مستقیماً در کانال یوتیوب یوکاری جستجو کنید.</p>
        <div class="empty-actions">
          <a class="btn-primary" href="${ytUrl}" target="_blank" rel="noopener noreferrer">
            ${ICONS.play}
            <span>Search "${escapeHtml(searchQuery)}" on Yukari's YouTube</span>
          </a>
          <button class="btn-secondary" type="button" id="resetEmptySearchBtn">
            Browse All ${YUKARI_RECIPES.length} Local Recipes
          </button>
        </div>
      `;
      document.getElementById("resetEmptySearchBtn").addEventListener("click", () => {
        activeCategory = "all";
        resetSearch();
      });
      return;
    }

    emptySearchStateEl.classList.add("hidden");
    workspaceGridEl.classList.remove("hidden");

    if (!filtered.some((r) => r.id === selectedRecipeId)) {
      selectedRecipeId = filtered[0].id;
      selectedStepIndex = 0;
    }

    // Render Left Selector Rail with Food Photography Thumbnails
    recipeListEl.innerHTML = filtered
      .map((r) => {
        let primaryTitle = r.titleEn;
        let secondaryTitle = "";
        let primaryDir = "ltr";

        if (langMode === "fa") {
          primaryTitle = r.titleFa;
          primaryDir = "rtl";
        } else if (langMode === "jp") {
          primaryTitle = r.titleJp;
        } else if (langMode === "both") {
          primaryTitle = r.titleEn;
          secondaryTitle = r.titleFa;
        }

        return `
          <button class="recipe-card ${r.id === selectedRecipeId ? "active" : ""}" type="button" data-id="${r.id}">
            <img class="card-thumb" src="${escapeHtml(r.image)}" alt="${escapeHtml(r.titleEn)}" loading="lazy" />
            <div class="card-body">
              <div class="card-title-primary" dir="${primaryDir}">${escapeHtml(primaryTitle)}</div>
              ${secondaryTitle ? `<div class="card-title-secondary fa" dir="rtl">${escapeHtml(secondaryTitle)}</div>` : ""}
              <div class="card-meta-strip">
                <span class="card-meta-item">${ICONS.clock} ${escapeHtml(r.prepTime)}</span>
                <span class="card-meta-item">${ICONS.users} ${escapeHtml(r.servings)}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    recipeListEl.querySelectorAll(".recipe-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (selectedRecipeId !== card.dataset.id) {
          selectedRecipeId = card.dataset.id;
          selectedStepIndex = 0;
          renderWorkspace();
        }
      });
    });

    renderDetail();
  }

  // Render Right Editorial Detail Panel
  function renderDetail() {
    const recipe = YUKARI_RECIPES.find((r) => r.id === selectedRecipeId);
    if (!recipe) return;

    const activeStep = recipe.steps[selectedStepIndex] || recipe.steps[0];
    const checkedSet = getCheckedSet(recipe.id);
    const doneStepsSet = getCompletedStepSet(recipe.id);

    // Language-aware Hero Titles
    let heroMainTitle = recipe.titleEn;
    let heroMainRtl = false;
    let heroSubHtml = "";

    if (langMode === "both") {
      heroMainTitle = recipe.titleEn;
      heroSubHtml = `<div class="hero-title-sub fa" dir="rtl">${escapeHtml(recipe.titleFa)}</div>`;
    } else if (langMode === "fa") {
      heroMainTitle = recipe.titleFa;
      heroMainRtl = true;
    } else if (langMode === "jp") {
      heroMainTitle = recipe.titleJp;
    }

    const catObj = CATEGORIES.find((c) => c.id === recipe.category) || CATEGORIES[0];
    const catLabel = langMode === "fa" ? catObj.fa : langMode === "jp" ? catObj.jp : catObj.en;

    // 1. Stepper Nodes HTML
    const stepperNodesHtml = recipe.steps
      .map((step, idx) => {
        let titlePrimary = step.shortEn;
        let titleSecondary = "";
        let dirAttr = "ltr";

        if (langMode === "fa") {
          titlePrimary = step.shortFa;
          dirAttr = "rtl";
        } else if (langMode === "jp") {
          titlePrimary = step.shortJp || step.shortEn;
        } else if (langMode === "both") {
          titlePrimary = step.shortEn;
          titleSecondary = step.shortFa;
        }

        const heatClean = pickSlashPart(step.heat, langMode === "both" ? "en" : langMode);

        const stepPad = String(idx + 1).padStart(2, "0");
        return `
          <button
            type="button"
            class="flow-node stage-${step.stage} ${idx === selectedStepIndex ? "selected" : ""}"
            data-step-index="${idx}"
            aria-pressed="${idx === selectedStepIndex}"
          >
            <div>
              <div class="node-top">
                <span class="node-index-pill">${stepPad}</span>
                <span class="node-time">${escapeHtml(step.time)}</span>
              </div>
              <div class="node-title-primary" dir="${dirAttr}">${escapeHtml(titlePrimary)}</div>
              ${titleSecondary ? `<div class="node-title-secondary fa" dir="rtl">${escapeHtml(titleSecondary)}</div>` : ""}
            </div>
            <div class="node-heat-footer">
              ${ICONS.flame}
              <span>${escapeHtml(heatClean)}</span>
            </div>
          </button>
        `;
      })
      .join("");

    // Active Drawer Details
    let drawerPrimary = "";
    let drawerSecondary = "";
    if (langMode === "fa") {
      drawerPrimary = `<div class="drawer-body-primary fa" dir="rtl"><strong>${escapeHtml(activeStep.shortFa)}:</strong> ${escapeHtml(activeStep.detailFa)}</div>`;
    } else if (langMode === "jp") {
      drawerPrimary = `<div class="drawer-body-primary jp"><strong>${escapeHtml(activeStep.shortJp || activeStep.shortEn)}:</strong> ${escapeHtml(activeStep.detailJp || activeStep.detailEn)}</div>`;
    } else if (langMode === "en") {
      drawerPrimary = `<div class="drawer-body-primary"><strong>${escapeHtml(activeStep.shortEn)}:</strong> ${escapeHtml(activeStep.detailEn)}</div>`;
    } else {
      drawerPrimary = `<div class="drawer-body-primary"><strong>${escapeHtml(activeStep.shortEn)}:</strong> ${escapeHtml(activeStep.detailEn)}</div>`;
      drawerSecondary = `<div class="drawer-body-secondary fa" dir="rtl"><strong>${escapeHtml(activeStep.shortFa)}:</strong> ${escapeHtml(activeStep.detailFa)}</div>`;
    }

    // 2. Chef's Tips HTML
    const tipsHtml = recipe.tips
      .map((tip) => {
        const tagLabel = pickSlashPart(tip.tag, langMode);
        let bodyHtml = "";
        if (langMode === "fa") {
          bodyHtml = `<p class="tip-text-primary fa" dir="rtl">${escapeHtml(tip.fa)}</p>`;
        } else if (langMode === "jp") {
          bodyHtml = `<p class="tip-text-primary jp">${escapeHtml(tip.jp || tip.en)}</p>`;
        } else if (langMode === "en") {
          bodyHtml = `<p class="tip-text-primary">${escapeHtml(tip.en)}</p>`;
        } else {
          bodyHtml = `
            <p class="tip-text-primary">${escapeHtml(tip.en)}</p>
            <p class="tip-text-secondary fa" dir="rtl">${escapeHtml(tip.fa)}</p>
          `;
        }
        return `
          <div class="tip-card">
            <span class="tip-tag-pill">${ICONS.sparkles} <span>${escapeHtml(tagLabel)}</span></span>
            ${bodyHtml}
          </div>
        `;
      })
      .join("");

    // 3. Row-Aligned Interactive Ingredients Checklist HTML
    const totalIngCount = recipe.ingredientsEn.length;
    const ingRowsHtml = recipe.ingredientsEn
      .map((enItem, idx) => {
        const faItem = recipe.ingredientsFa[idx] || "";
        const jpItem = (recipe.ingredientsJp && recipe.ingredientsJp[idx]) || enItem;
        const isChecked = checkedSet.has(idx);

        let textHtml = "";
        if (langMode === "fa") {
          textHtml = `<div class="ing-primary fa" dir="rtl">${escapeHtml(faItem)}</div>`;
        } else if (langMode === "jp") {
          textHtml = `<div class="ing-primary jp">${escapeHtml(jpItem)}</div>`;
        } else if (langMode === "en") {
          textHtml = `<div class="ing-primary">${escapeHtml(enItem)}</div>`;
        } else {
          textHtml = `
            <div class="ing-primary">${escapeHtml(enItem)}</div>
            <div class="ing-secondary fa" dir="rtl">${escapeHtml(faItem)}</div>
          `;
        }

        return `
          <li class="ing-row ${isChecked ? "checked" : ""}" data-ing-index="${idx}" role="checkbox" aria-checked="${isChecked}" tabindex="0">
            <span class="ing-checkbox" aria-hidden="true">${ICONS.check}</span>
            <div class="ing-texts">${textHtml}</div>
          </li>
        `;
      })
      .join("");

    // 4. Execution Instructions HTML
    const instructionsHtml = recipe.steps
      .map((step, idx) => {
        const isSelected = idx === selectedStepIndex;
        const isDone = doneStepsSet.has(idx);
        const stepTitle =
          langMode === "fa"
            ? step.shortFa
            : langMode === "jp"
            ? step.shortJp || step.shortEn
            : step.shortEn;

        const heatText = pickSlashPart(step.heat, langMode === "both" ? "en" : langMode);

        let stepBody = "";
        if (langMode === "fa") {
          stepBody = `<p class="inst-body-primary is-rtl fa" dir="rtl">${escapeHtml(step.detailFa)}</p>`;
        } else if (langMode === "jp") {
          stepBody = `<p class="inst-body-primary jp">${escapeHtml(step.detailJp || step.detailEn)}</p>`;
        } else if (langMode === "en") {
          stepBody = `<p class="inst-body-primary">${escapeHtml(step.detailEn)}</p>`;
        } else {
          stepBody = `
            <p class="inst-body-primary">${escapeHtml(step.detailEn)}</p>
            <p class="inst-body-secondary fa" dir="rtl">${escapeHtml(step.detailFa)}</p>
          `;
        }

        return `
          <div class="instruction-card ${isSelected ? "active-stage" : ""} ${isDone ? "step-done" : ""}" data-step-index="${idx}">
            <div class="inst-top">
              <div class="inst-num-title">
                <span class="inst-num-badge">${isDone ? ICONS.check : String(idx + 1).padStart(2, "0")}</span>
                <h4 class="inst-heading" ${langMode === "fa" ? 'dir="rtl"' : ""}>${escapeHtml(stepTitle)}</h4>
              </div>
              <div class="inst-meta-pills">
                <span class="meta-chip">${ICONS.clock} ${escapeHtml(step.time)}</span>
                <span class="meta-chip">${ICONS.flame} ${escapeHtml(heatText)}</span>
                <button type="button" class="step-complete-btn" data-complete-step="${idx}" title="Mark step complete">
                  ${ICONS.check}
                  <span>${escapeHtml(t("markDone"))}</span>
                </button>
              </div>
            </div>
            ${stepBody}
          </div>
        `;
      })
      .join("");

    // Assemble Full Editorial View
    recipeDetailEl.innerHTML = `
      <!-- Editorial 2-Column Hero -->
      <div class="editorial-hero">
        <div class="hero-copy">
          <div class="hero-eyebrow">
            <span>${escapeHtml(catLabel)}</span>
            ${langMode !== "jp" ? `<span class="hero-jp-badge">${escapeHtml(recipe.titleJp)}</span>` : ""}
          </div>
          <h2 class="hero-title-main ${heroMainRtl ? "is-rtl" : ""}" ${heroMainRtl ? 'dir="rtl"' : ""}>
            ${escapeHtml(heroMainTitle)}
          </h2>
          ${heroSubHtml}

          <div class="hero-specs-bar">
            <div class="spec-item">
              <span class="spec-label">${ICONS.clock} ${escapeHtml(t("prep"))}</span>
              <span class="spec-value">${escapeHtml(recipe.prepTime)}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">${ICONS.flame} ${escapeHtml(t("cook"))}</span>
              <span class="spec-value">${escapeHtml(recipe.cookTime)}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">${ICONS.users} ${escapeHtml(t("servings"))}</span>
              <span class="spec-value">${escapeHtml(recipe.servings)}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">${ICONS.gauge} ${escapeHtml(t("level"))}</span>
              <span class="spec-value">${escapeHtml(pickSlashPart(recipe.difficulty, langMode === "both" ? "en" : langMode))}</span>
            </div>
          </div>

          <div class="hero-actions">
            <a class="btn-primary" href="${recipe.youtubeUrl}" target="_blank" rel="noopener noreferrer">
              ${ICONS.play}
              <span>${escapeHtml(t("watchVideo"))}</span>
            </a>
            <button class="btn-secondary" type="button" id="openCookModeBtn">
              ${ICONS.maximize}
              <span>${escapeHtml(t("cookMode"))}</span>
            </button>
          </div>
        </div>

        <a class="hero-media-card" href="${recipe.youtubeUrl}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${escapeHtml(recipe.titleEn)} video on YouTube">
          <img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.titleEn)}" />
          <div class="hero-media-overlay">
            <span class="glass-play-pill">
              <span class="glass-play-dot">${ICONS.play}</span>
              <span>Watch Video Guide</span>
            </span>
          </div>
        </a>
      </div>

      <!-- Interactive Visual Cooking Process Stepper -->
      <section class="section-block" aria-label="Visual cooking process">
        <div class="section-header-bar">
          <div class="section-title-group">
            <span class="section-icon-box" aria-hidden="true">${ICONS.workflow}</span>
            <h3>${escapeHtml(t("processTitle"))}</h3>
          </div>
          ${langMode === "both" ? `<span class="section-subtitle-rtl fa-inline" dir="rtl">${escapeHtml(UI_COPY.processHint.fa)}</span>` : ""}
        </div>

        <div class="stepper-surface">
          <div class="stepper-top-bar">
            <div class="diagram-legend">
              <span class="legend-item"><span class="dot dot-prep"></span> ${langMode === "fa" ? "آماده‌سازی" : "Prep"}</span>
              <span class="legend-item"><span class="dot dot-mix"></span> ${langMode === "fa" ? "مرینیت و ترکیب" : "Mix & Marinate"}</span>
              <span class="legend-item"><span class="dot dot-cook"></span> ${langMode === "fa" ? "پخت و حرارت" : "Cook & Heat"}</span>
              <span class="legend-item"><span class="dot dot-finish"></span> ${langMode === "fa" ? "تکمیل و سرو" : "Finish & Serve"}</span>
            </div>
            <div class="stepper-nav-btns">
              <button type="button" class="step-nav-btn" id="prevStepBtn" aria-label="Previous step" ${selectedStepIndex === 0 ? "disabled" : ""}>
                ${ICONS.chevronLeft}
              </button>
              <button type="button" class="step-nav-btn" id="nextStepBtn" aria-label="Next step" ${selectedStepIndex === recipe.steps.length - 1 ? "disabled" : ""}>
                ${ICONS.chevronRight}
              </button>
            </div>
          </div>

          <div class="flowchart">${stepperNodesHtml}</div>

          <div class="active-step-drawer">
            <div class="drawer-eyebrow">
              <span>Stage 0${selectedStepIndex + 1} of 0${recipe.steps.length}</span>
              <span>${escapeHtml(activeStep.time)} · ${escapeHtml(pickSlashPart(activeStep.heat, langMode))}</span>
            </div>
            ${drawerPrimary}
            ${drawerSecondary}
          </div>
        </div>
      </section>

      <!-- Chef Yukari's Secrets -->
      <section class="section-block" aria-label="Chef tips">
        <div class="section-header-bar">
          <div class="section-title-group">
            <span class="section-icon-box" aria-hidden="true">${ICONS.sparkles}</span>
            <h3>${escapeHtml(t("tipsTitle"))}</h3>
          </div>
          ${langMode === "both" ? `<span class="section-subtitle-rtl fa-inline" dir="rtl">${escapeHtml(UI_COPY.tipsTitle.fa)}</span>` : ""}
        </div>
        <div class="tips-grid">${tipsHtml}</div>
      </section>

      <!-- 2-Column Kitchen Workspace: Sticky Ingredients + Execution Steps -->
      <div class="kitchen-workspace">
        <!-- Left Sticky Checklist -->
        <section class="ingredients-sticky-col" aria-label="Ingredients checklist">
          <div class="section-header-bar" style="margin-bottom: 10px;">
            <div class="section-title-group">
              <span class="section-icon-box" aria-hidden="true">${ICONS.utensils}</span>
              <h3>${escapeHtml(t("ingredientsTitle"))}</h3>
            </div>
          </div>
          <div class="ing-header-meta">
            <span class="ing-progress-pill">${checkedSet.size} / ${totalIngCount} prepped</span>
            ${checkedSet.size > 0 ? `<button type="button" class="reset-checks-btn" id="resetIngBtn">${escapeHtml(t("clearChecks"))}</button>` : ""}
          </div>
          <ul class="ingredient-checklist">${ingRowsHtml}</ul>
        </section>

        <!-- Right Step-by-Step Instructions -->
        <section aria-label="Step by step instructions">
          <div class="section-header-bar">
            <div class="section-title-group">
              <span class="section-icon-box" aria-hidden="true">${ICONS.listChecks}</span>
              <h3>${escapeHtml(t("instructionsTitle"))}</h3>
            </div>
            ${langMode === "both" ? `<span class="section-subtitle-rtl fa-inline" dir="rtl">${escapeHtml(UI_COPY.instructionsTitle.fa)}</span>` : ""}
          </div>
          <div class="instructions-list">${instructionsHtml}</div>
        </section>
      </div>
    `;

    // Bind Stepper Selection
    recipeDetailEl.querySelectorAll(".flow-node").forEach((node) => {
      node.addEventListener("click", () => {
        selectedStepIndex = Number(node.dataset.stepIndex);
        renderDetail();
      });
    });

    // Bind Prev / Next Stepper Buttons
    const prevBtn = document.getElementById("prevStepBtn");
    const nextBtn = document.getElementById("nextStepBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (selectedStepIndex > 0) {
          selectedStepIndex--;
          renderDetail();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (selectedStepIndex < recipe.steps.length - 1) {
          selectedStepIndex++;
          renderDetail();
        }
      });
    }

    // Bind Ingredient Checkboxes
    recipeDetailEl.querySelectorAll(".ing-row").forEach((row) => {
      const toggleIng = () => {
        const idx = Number(row.dataset.ingIndex);
        if (checkedSet.has(idx)) checkedSet.delete(idx);
        else checkedSet.add(idx);
        renderDetail();
      };
      row.addEventListener("click", toggleIng);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleIng();
        }
      });
    });

    const resetIngBtn = document.getElementById("resetIngBtn");
    if (resetIngBtn) {
      resetIngBtn.addEventListener("click", () => {
        checkedSet.clear();
        renderDetail();
      });
    }

    // Bind Instruction Card Selection & Completion Toggle
    recipeDetailEl.querySelectorAll(".instruction-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        const completeBtn = e.target.closest("[data-complete-step]");
        if (completeBtn) {
          e.stopPropagation();
          const idx = Number(completeBtn.dataset.completeStep);
          if (doneStepsSet.has(idx)) doneStepsSet.delete(idx);
          else doneStepsSet.add(idx);
          renderDetail();
          return;
        }
        selectedStepIndex = Number(card.dataset.stepIndex);
        renderDetail();
      });
    });

    // Bind Cook Mode Trigger
    const openCookModeBtn = document.getElementById("openCookModeBtn");
    if (openCookModeBtn) {
      openCookModeBtn.addEventListener("click", () => {
        isCookModeOpen = true;
        renderCookMode();
      });
    }
  }

  // Distraction-Free Fullscreen Cook Mode
  function renderCookMode() {
    if (!isCookModeOpen) {
      cookModeModalEl.classList.add("hidden");
      return;
    }
    const recipe = YUKARI_RECIPES.find((r) => r.id === selectedRecipeId);
    if (!recipe) return;
    const step = recipe.steps[selectedStepIndex] || recipe.steps[0];

    cookModeModalEl.classList.remove("hidden");
    cookModeModalEl.innerHTML = `
      <div class="cook-modal">
        <div class="cook-modal-top">
          <div>
            <div class="cook-step-counter">Cook Mode · Step 0${selectedStepIndex + 1} of 0${recipe.steps.length}</div>
            <div style="font-size: 0.9rem; font-weight: 600; color: var(--ink-secondary);">${escapeHtml(recipe.titleEn)}</div>
          </div>
          <button type="button" class="step-nav-btn" id="closeCookModeBtn" aria-label="Close Cook Mode">
            ${ICONS.close}
          </button>
        </div>

        <div class="cook-modal-body">
          <div style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
            <span class="meta-chip">${ICONS.clock} ${escapeHtml(step.time)}</span>
            <span class="meta-chip">${ICONS.flame} ${escapeHtml(pickSlashPart(step.heat, langMode))}</span>
          </div>
          <h3 class="cook-modal-title" id="cookModalTitle">${escapeHtml(langMode === "fa" ? step.shortFa : langMode === "jp" ? step.shortJp : step.shortEn)}</h3>
          ${
            langMode === "fa"
              ? `<p class="cook-modal-text fa" dir="rtl">${escapeHtml(step.detailFa)}</p>`
              : langMode === "jp"
              ? `<p class="cook-modal-text jp">${escapeHtml(step.detailJp || step.detailEn)}</p>`
              : `<p class="cook-modal-text">${escapeHtml(step.detailEn)}</p>`
          }
          ${
            langMode === "both"
              ? `<p class="cook-modal-fa fa" dir="rtl"><strong>${escapeHtml(step.shortFa)}:</strong> ${escapeHtml(step.detailFa)}</p>`
              : ""
          }
        </div>

        <div class="cook-modal-footer">
          <button type="button" class="btn-secondary" id="cookPrevBtn" ${selectedStepIndex === 0 ? "disabled" : ""}>
            ${ICONS.chevronLeft}
            <span>Previous</span>
          </button>
          <span style="font-size: 0.82rem; font-weight: 600; color: var(--ink-muted);">Use ← / → arrow keys</span>
          <button type="button" class="btn-primary" id="cookNextBtn">
            <span>${selectedStepIndex === recipe.steps.length - 1 ? "Finish Cooking" : "Next Step"}</span>
            ${selectedStepIndex === recipe.steps.length - 1 ? ICONS.check : ICONS.chevronRight}
          </button>
        </div>
      </div>
    `;

    document.getElementById("closeCookModeBtn").addEventListener("click", closeCookMode);
    cookModeModalEl.onclick = (e) => {
      if (e.target === cookModeModalEl) closeCookMode();
    };
    document.getElementById("cookPrevBtn").addEventListener("click", () => {
      if (selectedStepIndex > 0) {
        selectedStepIndex--;
        renderDetail();
        renderCookMode();
      }
    });
    document.getElementById("cookNextBtn").addEventListener("click", () => {
      if (selectedStepIndex < recipe.steps.length - 1) {
        selectedStepIndex++;
        renderDetail();
        renderCookMode();
      } else {
        closeCookMode();
      }
    });
  }

  function closeCookMode() {
    isCookModeOpen = false;
    cookModeModalEl.classList.add("hidden");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Initial Boot
  renderCategories();
  renderWorkspace();
})();
