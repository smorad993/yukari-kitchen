const YUKARI_RECIPES = [
  {
    id: "karaage",
    image: "images/karaage.jpg",
    emoji: "🍗",
    category: "chicken",
    titleEn: "Crispy Japanese Fried Chicken (Karaage)",
    titleFa: "مرغ سوخاری ترد ژاپنی (کاراآگه)",
    titleJp: "絶品！鶏もも唐揚げ",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: "2–3",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/@yukariskitchen3689/search?query=%E5%94%90%E6%8F%9A%E3%81%92",
    tags: ["chicken", "fried", "karaage", "crispy", "مرغ", "سوخاری", "کاراآگه", "唐揚げ", "鶏肉"],
    ingredientsEn: [
      "350g boneless chicken thigh, cut into bite-sized pieces",
      "1.5 tbsp soy sauce",
      "1 tbsp sake (or cooking wine)",
      "1 tsp grated ginger & 1 tsp grated garlic",
      "1/2 tsp sesame oil & pinch of sugar",
      "3 tbsp potato starch (katakuriko) + 1 tbsp all-purpose flour",
      "Vegetable oil for frying"
    ],
    ingredientsFa: [
      "۳۵۰ گرم ران مرغ بدون استخوان، خرد شده به قطعات لقمه‌ای",
      "۱.۵ قاشق غذاخوری سس سویا",
      "۱ قاشق غذاخوری ساکی یا سرکه برنج ملایم",
      "۱ قاشق چای‌خوری زنجبیل رنده‌شده و ۱ قاشق چای‌خوری سیر رنده‌شده",
      "نصف قاشق چای‌خوری روغن کنجد و کمی شکر",
      "۳ قاشق غذاخوری نشاسته سیب‌زمینی + ۱ قاشق غذاخوری آرد سفید",
      "روغن مایع برای سرخ کردن"
    ],
    ingredientsJp: [
      "鶏もも肉 350g（一口大に切る）",
      "醤油 大さじ1.5",
      "酒 大さじ1",
      "おろし生姜・おろしにんにく 各小さじ1",
      "ごま油 小さじ1/2・砂糖 少々",
      "片栗粉 大さじ3 ＋ 薄力粉 大さじ1",
      "揚げ油 適量"
    ],
    steps: [
      {
        stage: "prep",
        time: "5 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Cut & Pat Dry Chicken",
        shortFa: "خرد و خشک کردن مرغ",
        shortJp: "鶏肉を切り水気を拭く",
        detailEn: "Trim excess fat from chicken thighs, cut into uniform bite-sized pieces, and pat completely dry with paper towels.",
        detailFa: "چربی‌های اضافی ران مرغ را جدا کرده، به قطعات هم‌اندازه خرد کنید و با دستمال کاغذی کاملاً خشک نمایید.",
        detailJp: "鶏もも肉の余分な脂を取り除き、均等な一口大に切ってキッチンペーパーで水気をしっかり拭き取ります。"
      },
      {
        stage: "mix",
        time: "10 min",
        heat: "Room Temp / دمای محیط / 常温",
        shortEn: "Massage Marinade",
        shortFa: "مرینیت و ماساژ مرغ",
        shortJp: "下味を揉み込む",
        detailEn: "Rub soy sauce, sake, ginger, garlic, sugar, and sesame oil into the chicken for 1 minute, then rest 10 minutes.",
        detailFa: "سس سویا، سیر، زنجبیل، شکر و روغن کنجد را به مدت ۱ دقیقه روی مرغ ماساژ دهید و ۱۰ دقیقه استراحت دهید.",
        detailJp: "醤油、酒、生姜、にんにく、砂糖、ごま油を1分ほどよく揉み込み、10分置いて味をなじませます。"
      },
      {
        stage: "prep",
        time: "3 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Coat with Starch Mix",
        shortFa: "غلطاندن در نشاسته و آرد",
        shortJp: "片栗粉と薄力粉をまぶす",
        detailEn: "Coat each piece evenly in the potato starch and flour blend, shaking off any excess powder.",
        detailFa: "هر تکه مرغ را به‌طور یکنواخت در مخلوط نشاسته سیب‌زمینی و آرد بغلطانید و آرد اضافه را بتکانید.",
        detailJp: "片栗粉と薄力粉を混ぜた衣をまんべんなくまぶし、余分な粉を軽く落とします。"
      },
      {
        stage: "cook",
        time: "4 min",
        heat: "170°C Medium / حرارت متوسط / 中温",
        shortEn: "First Fry & Rest",
        shortFa: "سرخ کردن مرحله اول و استراحت",
        shortJp: "1度目の揚げと余熱",
        detailEn: "Fry at 170°C for 3–4 minutes until pale golden. Remove and rest on a wire rack for 2 minutes so residual heat cooks the center.",
        detailFa: "مرغ‌ها را در روغن ۱۷۰ درجه به مدت ۳ تا ۴ دقیقه سرخ کنید، سپس ۲ دقیقه روی توری استراحت دهید تا مغزپخت شود.",
        detailJp: "170℃の油で3〜4分揚げ、一度網に取り出して2分ほど休ませ、余熱で中まで火を通します。"
      },
      {
        stage: "finish",
        time: "1.5 min",
        heat: "190°C High / حرارت بالا / 高温",
        shortEn: "Second High-Heat Fry",
        shortFa: "سرخ کردن دوم برای تردی",
        shortJp: "高温で二度揚げ",
        detailEn: "Raise oil to 190°C and fry again for 60–90 seconds until deeply golden and ultra-crispy. Serve with lemon.",
        detailFa: "دمای روغن را به ۱۹۰ درجه برسانید و ۶۰ تا ۹۰ ثانیه دیگر سرخ کنید تا کاملاً طلایی و بسیار ترد شود.",
        detailJp: "油を190℃に上げ、60〜90秒ほど二度揚げしてカリッと香ばしく仕上げます。"
      }
    ],
    tips: [
      {
        tag: "Crispiness Secret / راز ترد شدن / カリカリの秘訣",
        en: "Yukari emphasizes double-frying (170°C then 190°C) with a 2-minute rest in between — this locks in juices while evaporating surface moisture for a long-lasting crunch.",
        fa: "یوکاری تأکید می‌کند که دوبار سرخ کردن (اول ۱۷۰ درجه و بعد ۱۹۰ درجه) با ۲ دقیقه استراحت، باعث می‌شود مغز مرغ آبدار بماند و پوسته‌اش تا مدت‌ها ترد بماند.",
        jp: "170℃と190℃の二度揚げと間の2分間の休ませがポイント。肉汁を閉じ込めつつ表面の水分を飛ばし、冷めてもサクサクに仕上がります。"
      },
      {
        tag: "Starch Ratio / نسبت نشاسته / 衣の黄金比",
        en: "Using mostly potato starch (katakuriko) with a little flour gives a light, shatteringly crisp crust instead of a heavy doughy coating.",
        fa: "استفاده بیشتر از نشاسته سیب‌زمینی در کنار کمی آرد سفید باعث می‌شود روکش مرغ سبک و بسیار ترد شود و حالت خمیری نگیرد.",
        jp: "片栗粉を多めにして薄力粉を少し加えることで、重くならず軽やかでザクッとした食感になります。"
      },
      {
        tag: "Even Cooking / پخت یکنواخت / ジューシー仕上げ",
        en: "Adding a pinch of sugar to the marinade helps tenderize the meat and creates a richer golden-brown color.",
        fa: "اضافه کردن مقدار کمی شکر به مواد مرینیت، هم بافت مرغ را لطیف‌تر می‌کند و هم رنگ طلایی زیباتری به آن می‌دهد.",
        jp: "下味に砂糖を少し加えることで、お肉がやわらかくなり、揚げ色もきれいなきつね色になります。"
      }
    ]
  },
  {
    id: "tofu-tiramisu",
    image: "images/tofu-tiramisu.jpg",
    emoji: "🍰",
    category: "sweets",
    titleEn: "Healthy Tofu & Yogurt Tiramisu",
    titleFa: "تیرامیسو رژیمی با توفو و ماست",
    titleJp: "豆腐とヨーグルトのヘルシーティラミス",
    prepTime: "15 min",
    cookTime: "0 min (No-Bake)",
    servings: "2–4",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=R98V3n5K2-0",
    tags: ["tiramisu", "tofu", "yogurt", "dessert", "healthy", "sweet", "تیرامیسو", "توفو", "ماست", "دسر", "ティラミス", "豆腐"],
    ingredientsEn: [
      "150g silken tofu (kinugoshi), well-drained",
      "150g Greek yogurt (or strained plain yogurt)",
      "3 tbsp sugar or honey",
      "1/2 tsp vanilla extract",
      "6–8 ladyfinger biscuits or sponge cake slices",
      "80ml strong brewed coffee (cooled)",
      "Unsweetened cocoa powder for dusting"
    ],
    ingredientsFa: [
      "۱۵۰ گرم توفوی نرم (ابریشمی)، کاملاً آب‌گرفته",
      "۱۵۰ گرم ماست یونانی یا ماست چکیده",
      "۳ قاشق غذاخوری شکر یا عسل",
      "نصف قاشق چای‌خوری عصاره وانیل",
      "۶ تا ۸ عدد بیسکویت لیدی‌فینگر یا کیک اسفنجی",
      "۸۰ میلی‌لیتر قهوه غلیظ دم‌کرده (خنک شده)",
      "پودر کاکائو تلخ برای تزیین"
    ],
    ingredientsJp: [
      "絹ごし豆腐 150g（しっかり水切り）",
      "ギリシャヨーグルト（または水切りヨーグルト） 150g",
      "砂糖またははちみつ 大さじ3",
      "バニラエッセンス 小さじ1/2",
      "ビスケットまたはスポンジケーキ 6〜8枚",
      "濃いめのコーヒー 80ml（冷ます）",
      "無糖ココアパウダー 適量"
    ],
    steps: [
      {
        stage: "prep",
        time: "5 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Drain Tofu Thoroughly",
        shortFa: "آب‌گیری کامل توفو",
        shortJp: "豆腐をしっかり水切り",
        detailEn: "Wrap silken tofu in paper towels and press gently for 5 minutes to remove excess water so the cream stays thick.",
        detailFa: "توفوی نرم را در دستمال کاغذی بپیچید و ۵ دقیقه به آرامی فشار دهید تا آب اضافی آن گرفته شود و کرم شل نشود.",
        detailJp: "絹ごし豆腐をキッチンペーパーで包み、5分ほど軽く重しをして水気をしっかり切ります。"
      },
      {
        stage: "mix",
        time: "4 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Blend Silky Cream",
        shortFa: "میکس کردن کرم لطیف",
        shortJp: "なめらかクリームを作る",
        detailEn: "Whisk or blend drained tofu, Greek yogurt, sugar, and vanilla until completely smooth with zero lumps.",
        detailFa: "توفوی آب‌گرفته، ماست یونانی، شکر و وانیل را با همزن یا مخلوط‌کن بزنید تا کاملاً یکدست و مخملی شود.",
        detailJp: "水切りした豆腐、ヨーグルト、砂糖、バニラエッセンスをダマがなくなるまでなめらかに混ぜ合わせます。"
      },
      {
        stage: "prep",
        time: "2 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Soak Biscuits in Coffee",
        shortFa: "آغشته کردن بیسکویت به قهوه",
        shortJp: "コーヒーにビスケットを浸す",
        detailEn: "Quickly dip biscuits into cooled strong coffee (1–2 seconds per side) and arrange at the bottom of your dish.",
        detailFa: "بیسکویت‌ها را خیلی سریع (۱ تا ۲ ثانیه) در قهوه خنک بزنید و کف ظرف بچینید.",
        detailJp: "冷ました濃いコーヒーにビスケットをサッと（1〜2秒）くぐらせ、器の底に並べます。"
      },
      {
        stage: "finish",
        time: "30 min chill",
        heat: "Chill / یخچال / 冷やす",
        shortEn: "Layer, Chill & Dust Cocoa",
        shortFa: "لایه‌چینی، استراحت و پودر کاکائو",
        shortJp: "重ねて冷やしココアを振る",
        detailEn: "Alternate layers of coffee-soaked biscuits and tofu cream. Chill at least 30 minutes, then dust generously with cocoa powder right before serving.",
        detailFa: "لایه‌های بیسکویت و کرم را روی هم بچینید، حداقل ۳۰ دقیقه در یخچال بگذارید و دقیقاً قبل از سرو پودر کاکائو بپاشید.",
        detailJp: "ビスケットとクリームを交互に重ね、冷蔵庫で30分以上冷やします。食べる直前にココアをたっぷり振って完成です。"
      }
    ],
    tips: [
      {
        tag: "No Tofu Taste / حذف بوی توفو / 豆腐臭さを消すコツ",
        en: "Yukari's trick: combining Greek yogurt's tanginess with vanilla and strong coffee completely masks the soy aroma, mimicking real mascarpone.",
        fa: "ترفند یوکاری: ترکیب طعم ترش ملایم ماست یونانی با وانیل و قهوه غلیظ، بوی توفو را کاملاً از بین می‌برد و طعمی شبیه پنیر ماسکارپونه می‌سازد.",
        jp: "ギリシャヨーグルトの酸味とバニラ、濃いコーヒーを合わせることで豆腐の香りが消え、マスカルポーネのようなコクが生まれます。"
      },
      {
        tag: "Prevent Sogginess / جلوگیری از خیس شدن / 水っぽさ防止",
        en: "Never soak the biscuits too long in coffee — a quick 1-second dip keeps the dessert structured instead of watery.",
        fa: "بیسکویت‌ها را زیاد در قهوه نگه ندارید؛ یک ثانیه کافی است تا دسر آب نیندازد و فرم خود را حفظ کند.",
        jp: "ビスケットをコーヒーに長く浸しすぎないのがコツ。1秒ほどサッとくぐらせると水っぽくなりません。"
      }
    ]
  },
  {
    id: "tofu-pancakes",
    image: "images/tofu-pancakes.jpg",
    emoji: "🥞",
    category: "sweets",
    titleEn: "4-Ingredient Fluffy Tofu Pancakes",
    titleFa: "پنکیک پفکی و نرم با توفو (۴ ماده‌ای)",
    titleJp: "材料4つ！ふわふわお豆腐ホットケーキ",
    prepTime: "5 min",
    cookTime: "8 min",
    servings: "2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=OXD-jTQTBX0",
    tags: ["pancake", "tofu", "breakfast", "fluffy", "sweet", "پنکیک", "توفو", "صبحانه", "ホットケーキ", "パンケーキ"],
    ingredientsEn: [
      "150g silken tofu",
      "150g pancake mix (hotcake mix)",
      "1 large egg",
      "50ml milk (or soy milk)",
      "Butter & maple syrup for serving"
    ],
    ingredientsFa: [
      "۱۵۰ گرم توفوی نرم",
      "۱۵۰ گرم پودر پنکیک (یا آرد + بیکینگ پودر + کمی شکر)",
      "۱ عدد تخم‌مرغ بزرگ",
      "۵۰ میلی‌لیتر شیر (یا شیر سویا)",
      "کره و شربت افرا یا عسل برای سرو"
    ],
    ingredientsJp: [
      "絹ごし豆腐 150g",
      "ホットケーキミックス 150g",
      "卵 1個",
      "牛乳（または豆乳） 50ml",
      "バター・メープルシロップ 適量"
    ],
    steps: [
      {
        stage: "mix",
        time: "3 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Whisk Tofu Until Smooth",
        shortFa: "هم زدن توفو تا یکدست شود",
        shortJp: "豆腐をなめらかに混ぜる",
        detailEn: "Beat the silken tofu with a whisk until creamy and completely smooth before adding other ingredients.",
        detailFa: "ابتدا توفوی نرم را با همزن دستی خوب بزنید تا کاملاً کرمی و بدون گلوله شود.",
        detailJp: "まず絹ごし豆腐を泡立て器でクリーム状になるまでしっかり混ぜます。"
      },
      {
        stage: "mix",
        time: "2 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Fold Egg, Milk & Mix",
        shortFa: "افزودن تخم‌مرغ، شیر و پودر پنکیک",
        shortJp: "卵・牛乳・粉を加える",
        detailEn: "Whisk in the egg and milk, then gently fold in the pancake mix without overmixing.",
        detailFa: "تخم‌مرغ و شیر را اضافه کنید، سپس پودر پنکیک را ریخته و به آرامی مخلوط کنید (بیش از حد هم نزنید).",
        detailJp: "卵と牛乳を加えて混ぜ、ホットケーキミックスを加えて粉っぽさがなくなるまでさっくり混ぜます。"
      },
      {
        stage: "cook",
        time: "4 min",
        heat: "Low Heat / حرارت ملایم / 弱火",
        shortEn: "Cook Covered on Low",
        shortFa: "پخت با درب بسته و حرارت کم",
        shortJp: "弱火で蓋をして焼く",
        detailEn: "Pour batter into a lightly oiled pan, cover with a lid, and cook on low heat for 3–4 minutes until bubbles form.",
        detailFa: "مایه را در تابه کمی چرب شده بریزید، درب تابه را بگذارید و ۳ تا ۴ دقیقه با حرارت کم بپزید تا حباب بزند.",
        detailJp: "薄く油をひいたフライパンに生地を流し、蓋をして弱火で3〜4分、表面にプツプツと穴が出るまで焼きます。"
      },
      {
        stage: "finish",
        time: "3 min",
        heat: "Low Heat / حرارت ملایم / 弱火",
        shortEn: "Flip & Steam-Finish",
        shortFa: "برگرداندن و پخت طرف دوم",
        shortJp: "裏返して蒸し焼き",
        detailEn: "Flip carefully, cover again, and cook 2–3 more minutes until tall, springy, and golden brown.",
        detailFa: "پنکیک را با احتیاط برگردانید، دوباره درب را بگذارید و ۲ تا ۳ دقیقه دیگر بپزید تا پفکی و طلایی شود.",
        detailJp: "裏返して再び蓋をし、2〜3分蒸し焼きにしてふっくら焼き上げます。"
      }
    ],
    tips: [
      {
        tag: "Cool Pan Trick / ترفند خنک کردن کف تابه / 濡れ布巾のワザ",
        en: "Yukari places the hot frying pan briefly on a damp towel before pouring batter so the surface cooks evenly golden without burning.",
        fa: "یوکاری قبل از ریختن مایه، کف تابه داغ را ۲ ثانیه روی یک دستمال نمدار می‌گذارد تا دمای تابه یکنواخت شود و سطح پنکیک نسوزد.",
        jp: "生地を流す前に温めたフライパンを濡れ布巾の上に2秒ほど置くと、焼き色が均一できれいなきつね色になります。"
      },
      {
        tag: "Mochi-Soft Texture / بافت نرم و پفکی / もちふわ食感",
        en: "Silken tofu keeps the pancakes super moist and chewy even after they cool down.",
        fa: "توفوی نرم باعث می‌شود پنکیک‌ها حتی بعد از سرد شدن هم نرم، مرطوب و پفکی باقی بمانند.",
        jp: "絹ごし豆腐を入れることで、冷めてもしっとり・もっちりした食感が続きます。"
      }
    ]
  },
  {
    id: "chawanmushi",
    image: "images/chawanmushi.jpg",
    emoji: "🍮",
    category: "egg-tofu",
    titleEn: "Silky Steamed Egg Custard (Chawanmushi)",
    titleFa: "کاستارد تخم‌مرغ بخارپز ژاپنی (چاوانموشی)",
    titleJp: "なめらか茶碗蒸し",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2–3",
    difficulty: "Medium / متوسط / 普通",
    youtubeUrl: "https://www.youtube.com/@yukariskitchen3689/search?query=%E8%8C%B6%E7%A2%97%E8%92%B8%E3%81%97",
    tags: ["egg", "custard", "steamed", "chawanmushi", "تخم‌مرغ", "بخارپز", "چاوانموشی", "茶碗蒸し", "卵"],
    ingredientsEn: [
      "2 large eggs",
      "300ml dashi broth (cooled to room temp)",
      "1 tsp soy sauce & 1 tsp mirin",
      "1/4 tsp salt",
      "Chicken thigh bites, shiitake mushrooms, kamaboko or spinach"
    ],
    ingredientsFa: [
      "۲ عدد تخم‌مرغ بزرگ",
      "۳۰۰ میلی‌لیتر عصاره داشی یا آب مرغ ملایم (خنک شده)",
      "۱ قاشق چای‌خوری سس سویا و ۱ قاشق چای‌خوری میرین",
      "یک‌چهارم قاشق چای‌خوری نمک",
      "تکه‌های کوچک مرغ، قارچ شیتاکه یا اسفناج"
    ],
    ingredientsJp: [
      "卵 2個",
      "だし汁 300ml（冷ます）",
      "醤油・みりん 各小さじ1",
      "塩 小さじ1/4",
      "鶏もも肉・しいたけ・かまぼこ・ほうれん草など 適量"
    ],
    steps: [
      {
        stage: "mix",
        time: "3 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Beat Eggs Gently (No Foam)",
        shortFa: "هم زدن آرام تخم‌مرغ بدون کف",
        shortJp: "泡立てずに卵液を作る",
        detailEn: "Slice through the eggs with chopsticks rather than whipping to avoid air bubbles, then mix with cooled dashi and seasonings.",
        detailFa: "تخم‌مرغ‌ها را به آرامی مخلوط کنید تا کف نکند، سپس با عصاره خنک و چاشنی‌ها ترکیب کنید.",
        detailJp: "泡立てないように菜箸で卵白を切るように混ぜ、冷ましただし汁と調味料を加えます。"
      },
      {
        stage: "prep",
        time: "2 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Strain Through Fine Sieve",
        shortFa: "صاف کردن از صافی ریز",
        shortJp: "茶こしで2回こす",
        detailEn: "Strain the egg mixture through a fine mesh sieve twice for a restaurant-grade silky texture.",
        detailFa: "مخلوط تخم‌مرغ را دو بار از صافی ریز رد کنید تا بافت آن کاملاً ابریشمی و یکدست شود.",
        detailJp: "卵液を細かいザルや茶こしで2回こすと、お店のようななめらかな口当たりになります。"
      },
      {
        stage: "cook",
        time: "12 min",
        heat: "Gentle Steam / بخار ملایم / ごく弱火",
        shortEn: "Steam Gently in Pot",
        shortFa: "بخارپز کردن با حرارت بسیار ملایم",
        shortJp: "ごく弱火でじっくり蒸す",
        detailEn: "Place toppings in heatproof cups, pour egg liquid, cover with foil, and steam in a pan with 2cm gently simmering water on very low heat for 12–15 minutes.",
        detailFa: "مواد را کف فنجان‌های نسوز بگذارید، مایه را بریزید، روی آن فویل بکشید و در قابلمه‌ای با ۲ سانتی‌متر آب روی حرارت بسیار کم ۱۲ تا ۱۵ دقیقه بخارپز کنید.",
        detailJp: "器に具材と卵液を入れてアルミホイルで蓋をし、2cmほどお湯を張った鍋で極弱火12〜15分蒸します。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Off / خاموش / 火を止める",
        shortEn: "Jiggle Test & Serve",
        shortFa: "تست پخت و سرو گرم",
        shortJp: "透明な汁が出たら完成",
        detailEn: "Tilt the cup slightly: if clear broth rises and the custard jiggles smoothly without raw egg, it's ready!",
        detailFa: "فنجان را کمی کج کنید؛ اگر مایع شفاف بالا آمد و بافت آن مانند ژله نرم بود، آماده سرو است.",
        detailJp: "器を軽く傾けて澄んだだし汁が出てきて、プルプルに固まっていれば完成です。"
      }
    ],
    tips: [
      {
        tag: "Egg Sommelier Tip / نکته تخصصی تخم‌مرغ / たまごソムリエのコツ",
        en: "As a certified Egg Sommelier, Yukari stresses keeping steam heat LOW — high heat creates ugly holes ('su') inside the custard.",
        fa: "یوکاری به عنوان متخصص تخم‌مرغ تأکید می‌کند حرارت بخار باید کاملاً ملایم باشد؛ حرارت زیاد باعث ایجاد حفره‌های ریز در بافت کاستارد می‌شود.",
        jp: "たまごソムリエのゆかりさん流のポイントは「極弱火」。火が強すぎると「す」が入って食感が悪くなります。"
      },
      {
        tag: "1:3 Egg-to-Liquid Ratio / نسبت طلایی ۱ به ۳ / 黄金比 1:3",
        en: "Roughly 100ml egg to 300ml broth gives the ideal pudding-soft consistency.",
        fa: "نسبت تقریبی ۱ واحد تخم‌مرغ به ۳ واحد عصاره، بهترین لطافت را ایجاد می‌کند.",
        jp: "卵1に対してだし汁3（約100ml：300ml）の割合が、一番ぷるぷるに固まる黄金比です。"
      }
    ]
  },
  {
    id: "taco-rice",
    image: "images/taco-rice.jpg",
    emoji: "🍚",
    category: "rice",
    titleEn: "10-Minute Japanese Taco Rice",
    titleFa: "تاکو رایس سریع ۱۰ دقیقه‌ای",
    titleJp: "10分で絶品！タコライス",
    prepTime: "4 min",
    cookTime: "6 min",
    servings: "2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=d8J1j5c6gxs",
    tags: ["rice", "beef", "taco", "quick", "10 minute", "برنج", "گوشت", "تاکو", "タコライス", "ご飯"],
    ingredientsEn: [
      "200g ground beef (or beef/pork mix)",
      "1/2 onion, finely chopped",
      "2 tbsp ketchup + 1 tbsp Worcestershire sauce",
      "1 tsp curry powder & 1/2 tsp garlic paste",
      "2 bowls warm steamed rice",
      "Shredded lettuce, diced tomato, shredded cheese"
    ],
    ingredientsFa: [
      "۲۰۰ گرم گوشت چرخ‌کرده",
      "نصف عدد پیاز نگینی خرد شده",
      "۲ قاشق غذاخوری سس کچاپ + ۱ قاشق غذاخوری سس ووسترشایر (یا سویا)",
      "۱ قاشق چای‌خوری پودر کاری و نصف قاشق چای‌خوری سیر رنده‌شده",
      "۲ کاسه برنج گرم پخته شده",
      "کاهو خرد شده، گوجه‌فرنگی نگینی و پنیر پیتزا یا چدار رنده‌شده"
    ],
    ingredientsJp: [
      "合いびき肉（または牛ひき肉） 200g",
      "玉ねぎ 1/2個（みじん切り）",
      "ケチャップ 大さじ2 ＋ ウスターソース 大さじ1",
      "カレー粉 小さじ1・おろしにんにく 小さじ1/2",
      "温かいご飯 茶碗2杯分",
      "レタス（千切り）・トマト（角切り）・ピザ用チーズ 適量"
    ],
    steps: [
      {
        stage: "prep",
        time: "4 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Chop Veggies & Mix Sauce",
        shortFa: "خرد کردن سبزیجات و سس",
        shortJp: "野菜を刻みソースを混ぜる",
        detailEn: "Finely dice the onion and tomato, shred the lettuce, and pre-mix ketchup, sauce, and curry powder.",
        detailFa: "پیاز و گوجه را نگینی خرد کنید، کاهو را رشته‌ای برش بزنید و سس‌ها و ادویه کاری را آماده کنید.",
        detailJp: "玉ねぎとトマトを刻み、レタスを千切りにして、ケチャップ・ソース・カレー粉を混ぜておきます。"
      },
      {
        stage: "cook",
        time: "4 min",
        heat: "Medium-High / حرارت متوسط رو به بالا / 中強火",
        shortEn: "Brown Meat & Onion",
        shortFa: "تفت دادن گوشت و پیاز",
        shortJp: "ひき肉と玉ねぎを炒める",
        detailEn: "Sauté ground meat and onion in a skillet until browned and fragrant.",
        detailFa: "گوشت چرخ‌کرده و پیاز را در تابه تفت دهید تا رنگ گوشت تغییر کند و عطر آن بلند شود.",
        detailJp: "フライパンでひき肉と玉ねぎの色が変わるまで香ばしく炒めます。"
      },
      {
        stage: "cook",
        time: "2 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Glaze with Taco Sauce",
        shortFa: "اضافه کردن سس و طعم‌دهی",
        shortJp: "ソースを絡める",
        detailEn: "Pour in the sauce mixture and stir-fry 1–2 minutes until glossy and slightly thickened.",
        detailFa: "مخلوط سس و ادویه را اضافه کنید و ۱ تا ۲ دقیقه تفت دهید تا به خورد گوشت برود.",
        detailJp: "合わせ調味料を加えて1〜2分炒め、照りが出て少し煮詰まったら火を止めます。"
      },
      {
        stage: "finish",
        time: "1 min",
        heat: "Warm / گرم / 温かいまま",
        shortEn: "Assemble Bowls",
        shortFa: "چیدمان کاسه تاکو رایس",
        shortJp: "ご飯に盛り付ける",
        detailEn: "Top warm rice with shredded lettuce, hot spiced meat, cheese (so it melts!), and fresh tomatoes.",
        detailFa: "روی برنج داغ ابتدا کاهو، سپس گوشت داغ، پنیر (تا ذوب شود) و در آخر گوجه تازه بریزید.",
        detailJp: "温かいご飯にレタス、熱々のタコミート、チーズ、トマトの順に盛り付けます。"
      }
    ],
    tips: [
      {
        tag: "Pantry Taco Spice / ادویه خانگی / 家にある調味料で",
        en: "No taco seasoning packet needed — Yukari's combo of ketchup, Worcestershire sauce, and curry powder nails the savory-spiced Okinawan flavor.",
        fa: "نیازی به ادویه آماده تاکو نیست؛ ترکیب سس کچاپ، سس تیره و پودر کاری دقیقاً همان طعم محبوب ژاپنی را می‌سازد.",
        jp: "タコスシーズニング不要！ケチャップ・ウスターソース・カレー粉の組み合わせで本格的な味になります。"
      },
      {
        tag: "Melting Cheese / ذوب شدن پنیر / チーズをとろけさせる",
        en: "Place the cheese directly onto the piping hot meat so it melts naturally without needing an oven.",
        fa: "پنیر را مستقیماً روی گوشت داغ بریزید تا بدون نیاز به فر به زیبایی آب شود.",
        jp: "熱々のひき肉の上に直接チーズをのせることで、オーブンなしでも自然にとろけます。"
      }
    ]
  },
  {
    id: "pork-cabbage-braise",
    image: "images/pork-cabbage-braise.jpg",
    emoji: "🥬",
    category: "sides",
    titleEn: "Tender Braised Napa Cabbage & Meat",
    titleFa: "خوراک نرم کلم چینی و گوشت",
    titleJp: "切って煮るだけ！白菜のトロトロ煮",
    prepTime: "5 min",
    cookTime: "15 min",
    servings: "2–3",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/@yukariskitchen3689/search?query=%E7%99%BD%E8%8F%9C",
    tags: ["cabbage", "napa", "braised", "stew", "healthy", "کلم", "خوراک", "سبزیجات", "白菜", "煮物"],
    ingredientsEn: [
      "1/4 head napa cabbage, chopped into chunks",
      "150g thinly sliced meat (beef, chicken, or pork)",
      "200ml water + 1 tsp chicken bouillon",
      "1 tbsp soy sauce & 1 tbsp mirin",
      "1 tsp grated ginger",
      "1 tbsp potato starch dissolved in 2 tbsp water (for thickening)"
    ],
    ingredientsFa: [
      "یک‌چهارم کلم چینی، خرد شده به قطعات درشت",
      "۱۵۰ گرم گوشت یا مرغ ورقه‌ای نازک",
      "۲۰۰ میلی‌لیتر آب + ۱ قاشق چای‌خوری عصاره مرغ",
      "۱ قاشق غذاخوری سس سویا و ۱ قاشق غذاخوری میرین",
      "۱ قاشق چای‌خوری زنجبیل رنده‌شده",
      "۱ قاشق غذاخوری نشاسته حل شده در ۲ قاشق آب (برای لعاب)"
    ],
    ingredientsJp: [
      "白菜 1/4個（ざく切り）",
      "薄切り肉（豚・牛・鶏お好みで） 150g",
      "水 200ml ＋ 鶏がらスープの素 小さじ1",
      "醤油・みりん 各大さじ1",
      "おろし生姜 小さじ1",
      "水溶き片栗粉（片栗粉 大さじ1 ＋ 水 大さじ2）"
    ],
    steps: [
      {
        stage: "prep",
        time: "5 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Separate Stems & Leaves",
        shortFa: "جدا کردن ساقه و برگ کلم",
        shortJp: "芯と葉に分けて切る",
        detailEn: "Cut napa cabbage into chunks, keeping the thicker white stems separate from the leafy tops.",
        detailFa: "کلم را خرد کنید و قسمت‌های سفید و ضخیم ساقه را از برگ‌های نازک جدا بگذارید.",
        detailJp: "白菜をざく切りにし、火の通りにくい白い芯の部分と柔らかい葉の部分を分けておきます。"
      },
      {
        stage: "cook",
        time: "3 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Sauté Meat & Stems",
        shortFa: "تفت دادن گوشت و ساقه‌ها",
        shortJp: "肉と芯をさっと炒める",
        detailEn: "Lightly sear the meat and cabbage stems with ginger in a deep pan.",
        detailFa: "گوشت و ساقه‌های کلم را با کمی زنجبیل در تابه گود تفت دهید.",
        detailJp: "深めのフライパンでお肉と白菜の芯、生姜をさっと炒めます。"
      },
      {
        stage: "cook",
        time: "10 min",
        heat: "Low-Medium / حرارت ملایم / 弱中火",
        shortEn: "Simmer Covered",
        shortFa: "پخت با درب بسته",
        shortJp: "蓋をして10分煮込む",
        detailEn: "Add leafy tops, broth, soy sauce, and mirin. Cover and simmer 10 minutes until cabbage is melt-in-your-mouth tender.",
        detailFa: "برگ‌ها، آب، عصاره و سس سویا را اضافه کنید، درب را بگذارید و ۱۰ دقیقه بپزید تا کلم کاملاً نرم شود.",
        detailJp: "葉と調味料を加えて蓋をし、白菜がトロトロになるまで10分ほど煮込みます。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Low / حرارت کم / 弱火",
        shortEn: "Thicken with Starch Slurry",
        shortFa: "لعاب انداختن با نشاسته",
        shortJp: "水溶き片栗粉でとろみ付け",
        detailEn: "Turn heat to low, drizzle in the starch slurry while stirring gently, then simmer 1 minute until glossy.",
        detailFa: "حرارت را کم کنید، مخلوط نشاسته و آب را آرام اضافه کرده هم بزنید تا سس براق و غلیظ شود.",
        detailJp: "弱火にして水溶き片栗粉を回し入れ、優しく混ぜながら1分ほど加熱してとろみをつけます。"
      }
    ],
    tips: [
      {
        tag: "No Clumps / جلوگیری از گلوله شدن نشاسته / ダマにならないコツ",
        en: "Always turn the heat down to very low (or off) when adding starch slurry, stir well, then bring back to a gentle boil for 30 seconds.",
        fa: "هنگام اضافه کردن نشاسته حتماً حرارت را خیلی کم یا خاموش کنید، هم بزنید و سپس ۳۰ ثانیه بجوشانید تا کاملاً شفاف شود.",
        jp: "水溶き片栗粉を入れるときは一度火を極弱火（または止める）にして混ぜ、その後30秒ほどしっかり沸かすとダマになりません。"
      }
    ]
  },
  {
    id: "crispy-potatoes",
    image: "images/crispy-potatoes.jpg",
    emoji: "🍟",
    category: "sides",
    titleEn: "Ultra-Crispy Pan-Fried Potatoes",
    titleFa: "سیب‌زمینی سرخ‌شده فوق‌العاده ترد در تابه",
    titleJp: "カリカリ！フライパンで簡単フライドポテト",
    prepTime: "10 min",
    cookTime: "10 min",
    servings: "2–3",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/@yukariskitchen3689/search?query=%E3%81%98%E3%82%83%E3%81%8C%E3%81%84%E3%82%82",
    tags: ["potato", "fries", "crispy", "snack", "side", "سیب‌زمینی", "ترد", "اسنک", "じゃがいも", "フライドポテト"],
    ingredientsEn: [
      "2–3 medium potatoes, cut into wedges or sticks",
      "2 tbsp potato starch or cornstarch",
      "1 tbsp all-purpose flour",
      "1/2 tsp salt & black pepper",
      "3–4 tbsp vegetable oil (shallow fry)"
    ],
    ingredientsFa: [
      "۲ تا ۳ عدد سیب‌زمینی متوسط، خلالی یا قاچ شده",
      "۲ قاشق غذاخوری نشاسته سیب‌زمینی یا ذرت",
      "۱ قاشق غذاخوری آرد سفید",
      "نصف قاشق چای‌خوری نمک و فلفل سیاه",
      "۳ تا ۴ قاشق غذاخوری روغن مایع"
    ],
    ingredientsJp: [
      "じゃがいも 2〜3個（くし切りまたはスティック状）",
      "片栗粉 大さじ2",
      "薄力粉 大さじ1",
      "塩・黒こしょう 小さじ1/2",
      "サラダ油 大さじ3〜4"
    ],
    steps: [
      {
        stage: "prep",
        time: "8 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Soak & Dry Potatoes",
        shortFa: "خیساندن و خشک کردن سیب‌زمینی",
        shortJp: "水にさらして水気を拭く",
        detailEn: "Soak cut potatoes in cold water for 5 minutes to remove surface starch, then pat thoroughly dry.",
        detailFa: "سیب‌زمینی‌های خرد شده را ۵ دقیقه در آب سرد بخیسانید و سپس با دستمال کاملاً خشک کنید.",
        detailJp: "切ったじゃがいもを5分水にさらしてデンプンを落とし、キッチンペーパーでしっかり水気を拭き取ります。"
      },
      {
        stage: "mix",
        time: "2 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Dust with Starch & Flour",
        shortFa: "آغشته کردن به نشاسته و آرد",
        shortJp: "ポリ袋で粉をまぶす",
        detailEn: "Toss dry potatoes in a bag with starch and flour until lightly and evenly coated.",
        detailFa: "سیب‌زمینی‌های خشک را در کیسه با نشاسته و آرد تکان دهید تا لایه نازکی روی آن‌ها بنشیند.",
        detailJp: "ポリ袋にじゃがいも・片栗粉・薄力粉を入れて振り、全体に薄くまぶします。"
      },
      {
        stage: "cook",
        time: "8 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Cold-Oil Shallow Fry",
        shortFa: "سرخ کردن از روغن سرد",
        shortJp: "冷たい油から揚げ焼き",
        detailEn: "Place potatoes in a pan with cold oil, then turn heat to medium. Fry undisturbed 4 minutes, then flip until crisp on all sides.",
        detailFa: "سیب‌زمینی‌ها را در روغن سرد بچینید و سپس شعله را متوسط کنید. ۴ دقیقه هم نزنید و بعد برگردانید تا همه‌طرف ترد شود.",
        detailJp: "冷たい油を入れたフライパンに並べてから中火にかけ、4分ほど触らずに焼き、返しながら全面をカリッと揚げ焼きにします。"
      },
      {
        stage: "finish",
        time: "1 min",
        heat: "Off / خاموش / 火を止める",
        shortEn: "Drain & Season Hot",
        shortFa: "روغن‌گیری و نمک‌پاشی داغ",
        shortJp: "熱いうちに塩を振る",
        detailEn: "Drain on paper towels and immediately sprinkle with salt while piping hot.",
        detailFa: "روی دستمال کاغذی بگذارید و تا داغ است نمک و فلفل بپاشید.",
        detailJp: "油を切って熱いうちに塩・こしょうを振って完成です。"
      }
    ],
    tips: [
      {
        tag: "Cold Oil Start / شروع با روغن سرد / 冷たい油からスタート",
        en: "Starting in cold oil gently cooks the inside of the potato fluffy while the outside crisps up without splattering or burning!",
        fa: "شروع سرخ کردن با روغن سرد باعث می‌شود مغز سیب‌زمینی نرم و پفکی بپزد و بیرون آن بدون پاشیدن روغن، کاملاً ترد شود.",
        jp: "冷たい油からじっくり温めることで、中はホクホク、外はカリカリに仕上がり、油ハネも防げます！"
      }
    ]
  },
  {
    id: "skillet-banana-cake",
    image: "images/skillet-banana-cake.jpg",
    emoji: "🍌",
    category: "sweets",
    titleEn: "No-Oven Skillet Banana Cake",
    titleFa: "کیک موز تابه‌ای بدون فر",
    titleJp: "フライパンで簡単！バナナケーキ",
    prepTime: "8 min",
    cookTime: "15 min",
    servings: "4",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/@yukariskitchen3689/search?query=%E3%83%90%E3%83%8A%E3%83%8A%E3%82%B1%E3%83%BC%E3%82%AD",
    tags: ["banana", "cake", "skillet", "no oven", "dessert", "کیک", "موز", "تابه‌ای", "دسر", "バナナケーキ", "フライパン"],
    ingredientsEn: [
      "2 ripe bananas (1 mashed, 1 sliced for topping)",
      "150g pancake mix",
      "1 egg & 60ml milk",
      "2 tbsp melted butter or oil",
      "1 tbsp sugar (for caramelizing the bottom)"
    ],
    ingredientsFa: [
      "۲ عدد موز رسیده (۱ عدد پوره شده، ۱ عدد حلقه‌ای)",
      "۱۵۰ گرم پودر پنکیک (یا آرد و بیکینگ پودر)",
      "۱ عدد تخم‌مرغ و ۶۰ میلی‌لیتر شیر",
      "۲ قاشق غذاخوری کره ذوب شده یا روغن",
      "۱ قاشق غذاخوری شکر (برای کاراملی کردن کف تابه)"
    ],
    ingredientsJp: [
      "完熟バナナ 2本（1本は潰す・1本は輪切り）",
      "ホットケーキミックス 150g",
      "卵 1個・牛乳 60ml",
      "溶かしバター（またはサラダ油） 大さじ2",
      "砂糖 大さじ1（キャラメリゼ用）"
    ],
    steps: [
      {
        stage: "mix",
        time: "5 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Mash Banana & Make Batter",
        shortFa: "پوره موز و آماده‌سازی مایه",
        shortJp: "バナナを潰し生地を作る",
        detailEn: "Mash 1 ripe banana with a fork, whisk in egg, milk, and melted butter, then fold in pancake mix.",
        detailFa: "یک موز را با چنگال له کنید، تخم‌مرغ، شیر و کره را اضافه کنید و در نهایت پودر پنکیک را مخلوط نمایید.",
        detailJp: "バナナ1本をフォークで潰し、卵・牛乳・溶かしバターを混ぜてからホットケーキミックスを加えます。"
      },
      {
        stage: "prep",
        time: "2 min",
        heat: "Low / حرارت کم / 弱火",
        shortEn: "Arrange Banana Slices",
        shortFa: "چیدن حلقه‌های موز کف تابه",
        shortJp: "輪切りバナナを並べる",
        detailEn: "Lightly butter a 20cm skillet, sprinkle 1 tbsp sugar, and arrange sliced bananas neatly on the bottom.",
        detailFa: "کف تابه ۲۰ سانتی را چرب کنید، ۱ قاشق شکر بپاشید و حلقه‌های موز را منظم کف تابه بچینید.",
        detailJp: "20cmのフライパンにバターを塗り、砂糖大さじ1を振って輪切りバナナをきれいに並べます。"
      },
      {
        stage: "cook",
        time: "12 min",
        heat: "Very Low / حرارت بسیار کم / 極弱火",
        shortEn: "Bake Covered on Stovetop",
        shortFa: "پخت روی گاز با درب بسته",
        shortJp: "極弱火で蓋をして焼く",
        detailEn: "Pour batter gently over the bananas, cover tightly with a lid, and cook on very low heat for 12–14 minutes.",
        detailFa: "مایه کیک را به آرامی روی موزها بریزید، درب تابه را محکم ببندید و ۱۲ تا ۱۴ دقیقه با حرارت بسیار ملایم بپزید.",
        detailJp: "生地をそっと流し入れ、蓋をして極弱火で12〜14分じっくり焼き上げます。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Off / خاموش / 火を止める",
        shortEn: "Flip Onto Plate",
        shortFa: "برگرداندن در بشقاب",
        shortJp: "お皿にひっくり返す",
        detailEn: "Check with a toothpick; when clean, invert onto a plate to reveal the glossy caramelized banana top!",
        detailFa: "با خلال دندان تست کنید؛ وقتی تمیز بیرون آمد، کیک را در بشقاب برگردانید تا لایه موز کاراملی روی آن نمایان شود.",
        detailJp: "竹串を刺して生地がつかなければ、お皿にひっくり返してキャラメルバナナ面を上にして完成です！"
      }
    ],
    tips: [
      {
        tag: "Ripe Bananas / موز رسیده / 完熟バナナがおすすめ",
        en: "Use bananas with brown spots — they are naturally sweeter and release a rich aroma when caramelized in the skillet.",
        fa: "از موزهای رسیده با لکه‌های قهوه‌ای استفاده کنید؛ شیرینی طبیعی بیشتری دارند و عطر فوق‌العاده‌ای به کیک می‌دهند.",
        jp: "シュガースポット（茶色い斑点）が出た完熟バナナを使うと、自然な甘みと香りがぐっと引き立ちます。"
      }
    ]
  },
  {
    id: "oyakodon",
    image: "images/oyakodon.jpg",
    emoji: "🍲",
    category: "rice",
    titleEn: "Fluffy Egg & Chicken Rice Bowl (Oyakodon)",
    titleFa: "کاسه برنج مرغ و تخم‌مرغ نرم (اویاکودون)",
    titleJp: "とろとろ親子丼",
    prepTime: "7 min",
    cookTime: "8 min",
    servings: "2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/@yukariskitchen3689/search?query=%E8%A6%AA%E5%AD%90%E4%B8%BC",
    tags: ["chicken", "egg", "rice", "oyakodon", "bowl", "مرغ", "تخم‌مرغ", "برنج", "親子丼", "卵"],
    ingredientsEn: [
      "200g chicken thigh, bite-sized",
      "1/2 onion, thinly sliced",
      "3 large eggs",
      "100ml dashi broth + 2 tbsp soy sauce + 2 tbsp mirin + 1 tsp sugar",
      "2 bowls steamed rice & chopped green onion"
    ],
    ingredientsFa: [
      "۲۰۰ گرم ران مرغ خرد شده",
      "نصف عدد پیاز خلالی نازک",
      "۳ عدد تخم‌مرغ بزرگ",
      "۱۰۰ میلی‌لیتر عصاره + ۲ قاشق سس سویا + ۲ قاشق میرین + ۱ قاشق چای‌خوری شکر",
      "۲ کاسه برنج گرم و پیازچه خرد شده"
    ],
    ingredientsJp: [
      "鶏もも肉 200g（一口大）",
      "玉ねぎ 1/2個（薄切り）",
      "卵 3個",
      "だし汁 100ml・醤油 大さじ2・みりん 大さじ2・砂糖 小さじ1",
      "温かいご飯 2杯分・刻みねぎ 適量"
    ],
    steps: [
      {
        stage: "cook",
        time: "5 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Simmer Onion & Chicken",
        shortFa: "پخت پیاز و مرغ در سس",
        shortJp: "玉ねぎと鶏肉を煮る",
        detailEn: "Bring broth, soy sauce, mirin, and sugar to a simmer. Add sliced onion and chicken, cooking 5 minutes until chicken is done.",
        detailFa: "عصاره، سس سویا، میرین و شکر را به جوش بیاورید، سپس پیاز و مرغ را ۵ دقیقه بپزید تا مرغ کامل پخته شود.",
        detailJp: "だし汁と調味料を煮立たせ、玉ねぎと鶏肉を加えて5分ほど火が通るまで煮ます。"
      },
      {
        stage: "cook",
        time: "1.5 min",
        heat: "Medium-Low / حرارت ملایم / 弱中火",
        shortEn: "Add 2/3 of Beaten Eggs",
        shortFa: "افزودن دوسوم تخم‌مرغ",
        shortJp: "溶き卵の2/3を回し入れる",
        detailEn: "Lightly beat eggs (don't over-whisk!). Pour 2/3 of the eggs in a spiral over the chicken and cover 1 minute.",
        detailFa: "تخم‌مرغ‌ها را خیلی کم هم بزنید. دوسوم آن را به شکل مارپیچ روی مرغ بریزید و ۱ دقیقه درب بگذارید.",
        detailJp: "卵は混ぜすぎず、まず2/3量を回し入れて蓋をし、1分ほど加熱します。"
      },
      {
        stage: "finish",
        time: "30 sec",
        heat: "Off / خاموش / 余熱",
        shortEn: "Pour Remaining 1/3 & Slide",
        shortFa: "افزودن یک‌سوم باقی‌مانده و سرو",
        shortJp: "残りの卵を入れて余熱仕上げ",
        detailEn: "Pour the last 1/3 of eggs, turn off heat immediately, cover 30 seconds for silky runny texture, and slide over hot rice.",
        detailFa: "یک‌سوم باقی‌مانده تخم‌مرغ را بریزید، شعله را خاموش کنید، ۳۰ ثانیه درب بگذارید تا نیم‌بند و نرم بماند و روی برنج بکشید.",
        detailJp: "残り1/3の卵を流し入れてすぐ火を止め、蓋をして30秒余熱で半熟とろとろに仕上げ、ご飯にのせます。"
      }
    ],
    tips: [
      {
        tag: "Two-Stage Egg Pour / ریختن تخم‌مرغ در دو مرحله / 卵は2回に分ける",
        en: "Yukari's signature egg technique: pouring eggs in two stages (2/3 cooked, 1/3 residual heat) creates that iconic restaurant-style fluffy and creamy Oyakodon!",
        fa: "تکنیک مشهور یوکاری: اضافه کردن تخم‌مرغ در دو مرحله باعث می‌شود بخشی از آن بافت بگیرد و بخش دوم کاملاً نرم و کرمی بماند.",
        jp: "卵を2回に分けて加えるのがお店級のとろとろ親子丼の秘訣！2回目を入れたら余熱で仕上げます。"
      }
    ]
  }
];
