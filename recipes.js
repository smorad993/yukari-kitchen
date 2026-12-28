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
  },
  {
    id: "miso-soup",
    image: "images/miso-soup.jpg",
    emoji: "🥣",
    category: "soups",
    titleEn: "Authentic Japanese Tofu & Wakame Miso Soup",
    titleFa: "سوپ میسو اصیل ژاپنی با توفو و جلبک واکامه",
    titleJp: "基本の絶品！豆腐とわかめの味噌汁",
    prepTime: "5 min",
    cookTime: "5 min",
    servings: "2–3",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=k-pY1vTdPUA",
    tags: ["soup", "miso", "tofu", "wakame", "broth", "سوپ", "میسو", "توفو", "آش", "味噌汁", "スープ"],
    ingredientsEn: [
      "400ml dashi stock (or 400ml water + 1 tsp dashi granules)",
      "150g silken tofu, cut into 1.5cm cubes",
      "1 tbsp dried wakame seaweed",
      "2 tbsp miso paste (awase or white/red blend)",
      "1 green onion (scallion), finely sliced"
    ],
    ingredientsFa: [
      "۴۰۰ میلی‌لیتر عصاره داشی (یا آب + ۱ قاشق چای‌خوری پودر داشی)",
      "۱۵۰ گرم توفوی نرم، خرد شده به مکعب‌های کوچک",
      "۱ قاشق غذاخوری جلبک خشک واکامه",
      "۲ قاشق غذاخوری خمیر میسو",
      "۱ ساقه پیازچه ریز خرد شده"
    ],
    ingredientsJp: [
      "だし汁 400ml",
      "絹ごし豆腐 150g（さいの目切り）",
      "乾燥わかめ 大さじ1",
      "味噌 大さじ2",
      "刻みねぎ 適量"
    ],
    steps: [
      {
        stage: "prep",
        time: "3 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Cube Tofu & Slice Scallion",
        shortFa: "خرد کردن توفو و پیازچه",
        shortJp: "豆腐とねぎを切る",
        detailEn: "Cut silken tofu gently on your palm or cutting board into uniform cubes and slice green onions thinly.",
        detailFa: "توفوی نرم را به مکعب‌های یکدست برش بزنید و پیازچه را حلقه‌ای نازک خرد کنید.",
        detailJp: "絹ごし豆腐を食べやすいさいの目切りにし、青ねぎを小口切りにします。"
      },
      {
        stage: "cook",
        time: "3 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Warm Tofu in Dashi",
        shortFa: "گرم کردن توفو در عصاره داشی",
        shortJp: "だし汁で豆腐を温める",
        detailEn: "Bring dashi stock to a gentle simmer, slide in tofu cubes and dried wakame, and warm 2 minutes without boiling aggressively.",
        detailFa: "عصاره داشی را به جوش ملایم برسانید، توفو و واکامه را اضافه کنید و ۲ دقیقه آرام گرم کنید.",
        detailJp: "だし汁を温め、豆腐とわかめを入れて沸騰させすぎないよう2分ほど温めます。"
      },
      {
        stage: "mix",
        time: "1 min",
        heat: "Off / خاموش / 火を止める",
        shortEn: "Turn Off Heat & Dissolve Miso",
        shortFa: "خاموش کردن شعله و حل کردن میسو",
        shortJp: "火を止めて味噌を溶く",
        detailEn: "Turn off the flame completely, place miso in a ladle with a bit of hot broth, whisk smooth, and stir into the pot.",
        detailFa: "شعله را کاملاً خاموش کنید، خمیر میسو را در ملاقه با کمی آب سوپ حل کنید و به قابلمه بیفزایید.",
        detailJp: "必ず一度火を止め、お玉の中で味噌をだし汁で溶きのばしてから鍋全体になじませます。"
      },
      {
        stage: "finish",
        time: "1 min",
        heat: "Gentle Warm / گرم ملایم / 沸騰直前",
        shortEn: "Bring Just Below Simmer",
        shortFa: "گرم کردن نهایی و افزودن پیازچه",
        shortJp: "煮기直前で止めて盛り付け",
        detailEn: "Warm for 15 seconds just until steam rises (never boil!), ladle into bowls, and garnish with scallions.",
        detailFa: "فقط ۱۵ ثانیه تا آستانه بخار کردن گرم کنید (اصلاً نجوشد!) و با پیازچه سرو نمایید.",
        detailJp: "沸騰する直前（湯気が立つ程度）で火を止め、器に盛ってねぎを散らします。"
      }
    ],
    tips: [
      {
        tag: "Never Boil Miso / نجوشاندن میسو / 味噌は沸騰させない",
        en: "Yukari stresses turning the heat OFF before adding miso — boiling evaporates the delicate fermented aroma and makes miso taste harsh.",
        fa: "یوکاری تأکید می‌کند قبل از افزودن میسو شعله را خاموش کنید؛ جوشیدن سوپ عطر لطیف میسو را از بین می‌برد.",
        jp: "味噌を入れた後にグラグラ沸騰させると風味と香りが飛んでしまうため、必ず火を止めてから溶き入れます。"
      }
    ]
  },
  {
    id: "tonjiru",
    image: "images/tonjiru.jpg",
    emoji: "🍲",
    category: "soups",
    titleEn: "Hearty Pork & Root Vegetable Miso Soup (Tonjiru)",
    titleFa: "سوپ مقوی گوشت و سبزیجات ریشه‌ای با میسو (تونجیرو)",
    titleJp: "具だくさん！至高の豚汁",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "3–4",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=sOpTkVWS_c0",
    tags: ["soup", "tonjiru", "pork", "meat", "miso", "winter", "سوپ", "گوشت", "سبزیجات", "میسو", "豚汁", "スープ"],
    ingredientsEn: [
      "150g thinly sliced pork belly (or beef/chicken thigh)",
      "100g daikon radish & 1/2 carrot, sliced into thin quarter-rounds",
      "1/2 onion or burdock root (gobo) & 2 shiitake mushrooms",
      "1 tsp sesame oil + 1/2 tsp grated ginger",
      "600ml dashi broth",
      "3 tbsp miso paste (divided: 1 tbsp mid-simmer, 2 tbsp at end)"
    ],
    ingredientsFa: [
      "۱۵۰ گرم گوشت یا مرغ ورقه‌ای نازک",
      "۱۰۰ گرم ترب سفید (دایکون) و نصف هویج ورقه‌ای نازک",
      "نصف پیاز و ۲ عدد قارچ شیتاکه یا دکمه‌ای",
      "۱ قاشق چای‌خوری روغن کنجد + نصف قاشق چای‌خوری زنجبیل رنده‌شده",
      "۶۰۰ میلی‌لیتر عصاره داشی یا آب مرغ رقیق",
      "۳ قاشق غذاخوری خمیر میسو (در دو مرحله اضافه می‌شود)"
    ],
    ingredientsJp: [
      "豚バラ薄切り肉 150g",
      "大根 100g・にんじん 1/2本（いちょう切り）",
      "玉ねぎ（またはごぼう） 1/2個・しいたけ 2枚",
      "ごま油 小さじ1・おろし生姜 小さじ1/2",
      "だし汁 600ml",
      "味噌 大さじ3（2回に分けて入れる）"
    ],
    steps: [
      {
        stage: "prep",
        time: "8 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Slice Root Vegetables Thin",
        shortFa: "برش نازک سبزیجات و گوشت",
        shortJp: "野菜と豚肉を切る",
        detailEn: "Slice daikon, carrot, and mushrooms evenly thin so they cook tender in 10 minutes, and cut meat into bite-sized strips.",
        detailFa: "ترب، هویج، پیاز و قارچ را نازک و یکدست برش بزنید تا سریع مغزپخت شوند.",
        detailJp: "大根とにんじんは火が通りやすい薄めのいちょう切りに、豚肉は一口大に切ります。"
      },
      {
        stage: "cook",
        time: "4 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Sauté in Sesame Oil",
        shortFa: "تفت دادن در روغن کنجد",
        shortJp: "ごま油で具材を炒める",
        detailEn: "Sauté meat and root vegetables in sesame oil until lightly coated and fragrant — this builds rich savory depth.",
        detailFa: "گوشت و سبزیجات را در روغن کنجد ۴ دقیقه تفت دهید تا عطر و طعم عمیقی آزاد کنند.",
        detailJp: "鍋にごま油を熱し、豚肉と根菜を炒めて油をまわし旨味を引き出します。"
      },
      {
        stage: "cook",
        time: "10 min",
        heat: "Low-Medium / حرارت ملایم / 弱中火",
        shortEn: "Simmer with 1/3 Miso",
        shortFa: "پخت با یک‌سوم میسو برای طعم‌گیری",
        shortJp: "味噌1/3を入れて煮込む",
        detailEn: "Pour in dashi, skim foam, stir in 1 tbsp miso, and simmer 10 minutes until daikon and carrots are tender.",
        detailFa: "عصاره را بریزید، کف روی آن را بگیرید، ۱ قاشق میسو حل کنید و ۱۰ دقیقه بپزید تا سبزیجات کاملاً نرم شوند.",
        detailJp: "だし汁を加えてアクを取り、味噌大さじ1を先に入れて10分ほど野菜が柔らかくなるまで煮ます。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Off / خاموش / 火を止める",
        shortEn: "Finish with Remaining Miso & Ginger",
        shortFa: "افزودن بقیه میسو و زنجبیل تازه",
        shortJp: "残りの味噌と生姜で仕上げ",
        detailEn: "Turn off heat, dissolve the remaining 2 tbsp miso plus grated ginger, and ladle into deep bowls.",
        detailFa: "شعله را خاموش کنید، ۲ قاشق باقی‌مانده میسو و زنجبیل تازه را حل کنید و داغ سرو نمایید.",
        detailJp: "火を止め、残りの味噌大さじ2とおろし生姜を溶き入れて香り高く仕上げます。"
      }
    ],
    tips: [
      {
        tag: "Two-Stage Miso Secret / افزودن میسو در دو مرحله / 味噌の二段仕込み",
        en: "Adding 1/3 of the miso during simmering infuses flavor deep into the daikon, while the final 2/3 off-heat preserves fresh miso aroma!",
        fa: "افزودن یک‌سوم میسو در حین پخت باعث نفوذ طعم به مغز سبزیجات می‌شود و دوسوم پایانی عطر تازه میسو را حفظ می‌کند.",
        jp: "味噌を煮込み用と香り付け用の2回に分けて入れることで、具材に味が染みつつ風味豊かな豚汁になります。"
      }
    ]
  },
  {
    id: "corn-potage",
    image: "images/corn-potage.jpg",
    emoji: "🌽",
    category: "soups",
    titleEn: "Velvety Japanese Café Corn Potage Soup",
    titleFa: "سوپ خامه‌ای و مخملی ذرت به سبک کافه‌های ژاپنی",
    titleJp: "濃厚クリーミー！喫茶店のコーンスープ",
    prepTime: "5 min",
    cookTime: "10 min",
    servings: "2–3",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=eocgW8MaC9Q",
    tags: ["soup", "corn", "potage", "creamy", "sweet corn", "سوپ", "ذرت", "خامه‌ای", "پوتاژ", "コーンスープ", "コーンポタージュ"],
    ingredientsEn: [
      "1 can (190g–200g) sweet corn kernels (drained) or cream-style corn",
      "1/4 onion, thinly sliced",
      "15g butter",
      "150ml water + 1 tsp chicken/vegetable bouillon",
      "200ml whole milk + 2 tbsp heavy cream (optional)",
      "Pinch of salt, white pepper, and parsley/croutons"
    ],
    ingredientsFa: [
      "۱ قوطی (۲۰۰ گرم) ذرت شیرین کنسروی آبکش‌شده",
      "یک‌چهارم پیاز نازک خرد شده",
      "۱۵ گرم کره",
      "۱۵۰ میلی‌لیتر آب + ۱ قاشق چای‌خوری عصاره مرغ یا سبزیجات",
      "۲۰۰ میلی‌لیتر شیر + ۲ قاشق غذاخوری خامه صبحانه",
      "کمی نمک، فلفل سفید و جعفری خرد شده"
    ],
    ingredientsJp: [
      "ホールコーン缶（水気を切る） 1缶（約190g）",
      "玉ねぎ 1/4個（薄切り）",
      "バター 15g",
      "水 150ml ＋ コンソメ 小さじ1",
      "牛乳 200ml（お好みで生クリーム 大さじ2）",
      "塩・こしょう・パセリ 少々"
    ],
    steps: [
      {
        stage: "cook",
        time: "4 min",
        heat: "Low-Medium / حرارت ملایم / 弱中火",
        shortEn: "Sweat Onion & Corn in Butter",
        shortFa: "تفت ملایم پیاز و ذرت با کره",
        shortJp: "バターで玉ねぎとコーンを炒める",
        detailEn: "Melt butter over low-medium heat and sweat sliced onion without browning until translucent, then stir in sweet corn for 1 minute.",
        detailFa: "پیاز را در کره با حرارت ملایم تفت دهید تا شفاف و شیرین شود (طلایی نشود)، سپس ذرت را ۱ دقیقه تفت دهید.",
        detailJp: "バターで玉ねぎを焦がさないよう透き通るまで炒め、コーンを加えてさっと炒め合わせます。"
      },
      {
        stage: "cook",
        time: "4 min",
        heat: "Low / حرارت کم / 弱火",
        shortEn: "Simmer in Broth",
        shortFa: "پخت کوتاه با عصاره",
        shortJp: "コンソメスープで煮る",
        detailEn: "Add water and bouillon, simmering gently for 4 minutes so the corn softens and releases natural sweetness.",
        detailFa: "آب و عصاره را اضافه کنید و ۴ دقیقه ملایم بجوشانید تا ذرت کاملاً نرم شود.",
        detailJp: "水とコンソメを加え、コーンが柔らかくなるまで弱火で4分ほど煮ます。"
      },
      {
        stage: "mix",
        time: "2 min",
        heat: "Off / خاموش / 火を止める",
        shortEn: "Blend & Strain Silky",
        shortFa: "میکس کردن و رد کردن از صافی",
        shortJp: "攪拌して裏ごしする",
        detailEn: "Blend until smooth with an immersion or countertop blender, then press through a sieve for café-grade velvet texture.",
        detailFa: "با گوشت‌کوب برقی یا مخلوط‌کن کاملاً پوره کنید و از صافی رد کنید تا پوست ذرت جدا و سوپ مخملی شود.",
        detailJp: "ブレンダーやミキサーで攪拌し、ザルでこすことでホテルや喫茶店のような滑らかな舌触りになります。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Low / حرارت کم / 弱火",
        shortEn: "Stir in Milk & Cream",
        shortFa: "افزودن شیر و خامه",
        shortJp: "牛乳を加えて温める",
        detailEn: "Return strained soup to pot, stir in milk and cream, warm gently without boiling, season with salt, and serve.",
        detailFa: "پوره صاف‌شده را به قابلمه برگردانید، شیر و خامه را بیفزایید، گرم کنید و با جعفری سرو نمایید.",
        detailJp: "鍋に戻して牛乳（と生クリーム）を加え、沸騰させないよう温めて塩こしょうで味を調えます。"
      }
    ],
    tips: [
      {
        tag: "Don't Brown the Onion / طلایی نکردن پیاز / 玉ねぎを焦がさない",
        en: "Sweating onions gently without browning draws out pure sweetness while keeping the soup's bright golden-yellow color.",
        fa: "تفت دادن آرام پیاز بدون تغییر رنگ، شیرینی طبیعی پیاز را آزاد می‌کند و رنگ زرد روشن و زیبای سوپ را حفظ می‌کند.",
        jp: "玉ねぎを焦がさずじっくり甘みを引き出すことで、鮮やかな黄色と濃厚な甘さに仕上がります。"
      }
    ]
  },
  {
    id: "egg-drop-soup",
    image: "images/egg-drop-soup.jpg",
    emoji: "🥚",
    category: "soups",
    titleEn: "5-Minute Silky Ribbon Egg Drop Soup (Kakitamajiru)",
    titleFa: "سوپ ابریشمی تخم‌مرغ ۵ دقیقه‌ای (کاکیتاماجیرو)",
    titleJp: "5分でふわふわ！絶品かきたま汁",
    prepTime: "2 min",
    cookTime: "3 min",
    servings: "2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=iPXWbacx5c0",
    tags: ["soup", "egg", "egg drop", "quick", "5 minute", "سوپ", "تخم‌مرغ", "فوری", "かきたま汁", "卵スープ"],
    ingredientsEn: [
      "2 large eggs, well beaten",
      "450ml water + 1.5 tsp chicken bouillon or dashi powder",
      "1 tsp soy sauce & 1/4 tsp salt",
      "1 tbsp potato starch dissolved in 2 tbsp water",
      "1/2 tsp toasted sesame oil & chopped green onions"
    ],
    ingredientsFa: [
      "۲ عدد تخم‌مرغ بزرگ، کاملاً هم‌زده",
      "۴۵۰ میلی‌لیتر آب + ۱.۵ قاشق چای‌خوری عصاره مرغ یا داشی",
      "۱ قاشق چای‌خوری سس سویا و کمی نمک",
      "۱ قاشق غذاخوری نشاسته سیب‌زمینی یا ذرت حل‌شده در ۲ قاشق آب",
      "نصف قاشق چای‌خوری روغن کنجد و پیازچه خرد شده"
    ],
    ingredientsJp: [
      "卵 2個（よく溶きほぐす）",
      "水 450ml ＋ 鶏がらスープの素（または和風だし） 小さじ1.5",
      "醤油 小さじ1・塩 小さじ1/4",
      "水溶き片栗粉（片栗粉 大さじ1 ＋ 水 大さじ2）",
      "ごま油 小さじ1/2・刻みねぎ 適量"
    ],
    steps: [
      {
        stage: "cook",
        time: "2 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Season & Thicken Broth First",
        shortFa: "قوام دادن به آب سوپ قبل از تخم‌مرغ",
        shortJp: "スープにとろみをつける",
        detailEn: "Bring broth, soy sauce, and salt to a simmer. Stir in starch slurry FIRST until lightly thickened — this keeps egg ribbons floating and feathery!",
        detailFa: "آب، عصاره و سس سویا را بجوشانید و ابتدا نشاسته حل‌شده را اضافه کنید تا سوپ کمی لعاب بیندازد.",
        detailJp: "卵を入れる前に水溶き片栗粉でスープにとろみをつけておくのが、卵をふわふわに浮かせる最大のコツです。"
      },
      {
        stage: "cook",
        time: "30 sec",
        heat: "Medium-High / جوش ملایم / 沸騰状態",
        shortEn: "Swirl & Stream Beaten Eggs",
        shortFa: "ایجاد گرداب و ریختن باریک تخم‌مرغ",
        shortJp: "渦を作って卵を回し入れる",
        detailEn: "Stir the simmering broth in one circular direction, then drizzle beaten eggs slowly in a thin stream AGAINST the swirl; wait 5 seconds untouched.",
        detailFa: "سوپ در حال قل زدن را در یک جهت بچرخانید، تخم‌مرغ را باریک بریزید و ۵ ثانیه اصلاً هم نزنید تا ورقه‌های ابریشمی شکل بگیرد.",
        detailJp: "スープを菜箸で一方向にかき混ぜて渦を作り、反対回りに溶き卵を細く回し入れ、5秒触らずに待ちます。"
      },
      {
        stage: "finish",
        time: "30 sec",
        heat: "Off / خاموش / 火を止める",
        shortEn: "Finish with Sesame Oil",
        shortFa: "عطر روغن کنجد و سرو",
        shortJp: "ごま油とねぎで仕上げ",
        detailEn: "Turn off heat immediately, drizzle toasted sesame oil, top with scallions, and serve.",
        detailFa: "فوراً شعله را خاموش کنید، چند قطره روغن کنجد و پیازچه اضافه کرده و داغ سرو نمایید.",
        detailJp: "卵がふんわり浮き上がったらすぐ火を止め、ごま油と刻みねぎを加えて完成です。"
      }
    ],
    tips: [
      {
        tag: "Starch Before Egg / اول نشاسته بعد تخم‌مرغ / 先にとろみ付け",
        en: "Egg Sommelier Yukari's golden rule: thickening the broth BEFORE pouring eggs prevents cloudy broth and creates restaurant-grade cloud-like ribbons.",
        fa: "قانون طلایی یوکاری: اضافه کردن نشاسته قبل از تخم‌مرغ مانع کدر شدن سوپ می‌شود و رشته‌های تخم‌مرغ را مثل ابر لطیف نگه می‌دارد.",
        jp: "先にスープにとろみをつけることでスープが濁らず、卵が雲のようにふんわり仕上がります。"
      }
    ]
  },
  {
    id: "shoyu-ramen",
    image: "images/shoyu-ramen.jpg",
    emoji: "🍜",
    category: "soups",
    titleEn: "10-Minute Homemade Tokyo Shoyu Ramen",
    titleFa: "رامن خانگی سس سویا به سبک توکیو (۱۰ دقیقه‌ای)",
    titleJp: "おうちで本格！10分で作る絶品醤油ラーメン",
    prepTime: "4 min",
    cookTime: "6 min",
    servings: "1–2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=PdVgj6-TnN8",
    tags: ["ramen", "noodles", "soup", "shoyu", "egg", "رامن", "نودل", "سوپ", "ラーメン", "醤油ラーメン", "麺"],
    ingredientsEn: [
      "2 portions fresh Chinese ramen noodles (chuka men)",
      "700ml water + 1 tbsp chicken soup stock paste (or bouillon) + 1 tsp dashi powder",
      "2.5 tbsp soy sauce + 1 tbsp mirin + 1/2 tsp grated garlic",
      "1 tbsp lard or toasted sesame oil",
      "Toppings: soft-boiled egg, nori sheet, sliced green onions, bamboo shoots"
    ],
    ingredientsFa: [
      "۲ بسته نودل تازه رامن (یا نودل ساده بدون ادویه)",
      "۷۰۰ میلی‌لیتر آب + ۱ قاشق غذاخوری عصاره مرغ + ۱ قاشق چای‌خوری پودر داشی",
      "۲.۵ قاشق غذاخوری سس سویا + ۱ قاشق غذاخوری میرین + نصف قاشق چای‌خوری سیر رنده‌شده",
      "۱ قاشق غذاخوری روغن کنجد",
      "مخلفات سرو: تخم‌مرغ عسلی، جلبک نوری و پیازچه خرد شده"
    ],
    ingredientsJp: [
      "中華生麺 2玉",
      "水 700ml ＋ 鶏がらスープの素 大さじ1 ＋ 和風だしの素 小さじ1",
      "醤油 大さじ2.5・みりん 大さじ1・おろしにんにく 小さじ1/2",
      "ごま油（またはラード） 大さじ1",
      "トッピング：半熟味玉・海苔・メンマ・刻みねぎ"
    ],
    steps: [
      {
        stage: "mix",
        time: "3 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Simmer Double-Stock Shoyu Tare",
        shortFa: "آماده‌سازی عصاره دوبل سوپ رامن",
        shortJp: "Wだしの醤油スープを作る",
        detailEn: "Combine water, chicken stock, dashi powder, soy sauce, mirin, and garlic in a pot; bring to a fragrant simmer and swirl in sesame oil.",
        detailFa: "آب، عصاره مرغ، داشی، سس سویا، میرین و سیر را روی حرارت به جوش ملایم برسانید و در پایان روغن کنجد بیفزایید.",
        detailJp: "鶏がらと和風だしの「Wスープ」に醤油・みりん・にんにくを合わせて温め、仕上げにごま油を加えます。"
      },
      {
        stage: "cook",
        time: "2 min",
        heat: "High Boil / آب جوش / 強火",
        shortEn: "Boil Noodles Separately",
        shortFa: "پخت جداگانه نودل در آب جوش",
        shortJp: "たっぷりのお湯で麺を茹でる",
        detailEn: "Boil ramen noodles in a separate pot of unsalted boiling water for 90–120 seconds until springy (al dente), then shake completely dry.",
        detailFa: "نودل‌ها را در قابلمه جداگانه ۹۰ تا ۱۲۰ ثانیه بجوشانید و آبکش کنید تا آب اضافی سوپ را رقیق نکند.",
        detailJp: "別鍋のたっぷりのお湯で麺を固めに茹で、しっかり湯切りしてスープが薄まるのを防ぎます。"
      },
      {
        stage: "finish",
        time: "1 min",
        heat: "Hot / سرو داغ / 熱々",
        shortEn: "Fold Noodles & Top",
        shortFa: "چیدمان نودل و مخلفات در کاسه داغ",
        shortJp: "麺を整えてトッピング",
        detailEn: "Pour piping-hot shoyu broth into warmed bowls, fold noodles neatly inside, and arrange jammy egg, nori, and scallions.",
        detailFa: "ابتدا عصاره داغ را در کاسه بریزید، نودل را مرتب داخل آن قرار دهید و با تخم‌مرغ عسلی و پیازچه تزیین کنید.",
        detailJp: "温めた丼に熱々スープを注ぎ、麺を綺麗に折りたたんで味玉・海苔・ねぎをのせます。"
      }
    ],
    tips: [
      {
        tag: "Double Umami Secret / راز ترکیب دو عصاره / Wスープの旨味",
        en: "Combining chicken stock (glutamates) with Japanese dashi (inosinates) multiplies umami 7x without hours of boiling bones!",
        fa: "ترکیب عصاره مرغ با پودر داشی دریایی، طعم اومامی سوپ را چندین برابر می‌کند؛ درست مثل رامن‌فروشی‌های حرفه‌ای ژاپن.",
        jp: "鶏がらスープと魚介の和風だしを掛け合わせることで、短時間でも専門店のような深いコクが生まれます。"
      }
    ]
  },
  {
    id: "chicken-teriyaki",
    image: "images/chicken-teriyaki.jpg",
    emoji: "🍗",
    category: "chicken",
    titleEn: "Crispy-Skin Juicy Chicken Teriyaki",
    titleFa: "مرغ تریاکی آبدار با سس براق کاراملی",
    titleJp: "皮パリッ中ジューシー！黄金比の鶏の照り焼き",
    prepTime: "5 min",
    cookTime: "12 min",
    servings: "2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=rRmYBjoMLB4",
    tags: ["chicken", "teriyaki", "glazed", "skillet", "مرغ", "تریاکی", "سس سویا", "鶏の照り焼き", "照り焼き", "鶏肉"],
    ingredientsEn: [
      "1 large boneless skin-on chicken thigh (approx. 300–350g)",
      "1 tbsp potato starch or flour (light dusting)",
      "2 tbsp soy sauce + 2 tbsp mirin + 2 tbsp sake + 1 tbsp sugar",
      "1 tsp neutral oil"
    ],
    ingredientsFa: [
      "۳۵۰ گرم ران مرغ بدون استخوان (ترجیحاً با پوست)",
      "۱ قاشق غذاخوری نشاسته یا آرد (لایه بسیار نازک)",
      "۲ قاشق غذاخوری سس سویا + ۲ قاشق میرین + ۲ قاشق آب/ساکی + ۱ قاشق شکر",
      "۱ قاشق چای‌خوری روغن مایع"
    ],
    ingredientsJp: [
      "鶏もも肉 1枚（300〜350g）",
      "片栗粉（または薄力粉） 薄く適量",
      "黄金比タレ：醤油 大さじ2・みりん 大さじ2・酒 大さじ2・砂糖 大さじ1",
      "サラダ油 小さじ1"
    ],
    steps: [
      {
        stage: "prep",
        time: "4 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Prick Skin & Dust Lightly",
        shortFa: "سوراخ کردن پوست و آردپاشی ملایم",
        shortJp: "フォークで刺して薄く粉を振る",
        detailEn: "Prick chicken skin with a fork to prevent shrinking, season with a pinch of salt, and dust very lightly with starch so the sauce clings.",
        detailFa: "روی مرغ را با چنگال چند سوراخ بزنید تا جمع نشود و لایه نازکی نشاسته بپاشید تا سس عالی به آن بچسبد.",
        detailJp: "皮目をフォークで数カ所刺して縮みを防ぎ、薄く片栗粉をまぶすことでタレがよく絡みます。"
      },
      {
        stage: "cook",
        time: "7 min",
        heat: "Medium-Low / حرارت ملایم / 弱中火",
        shortEn: "Crisp Skin Side Undisturbed",
        shortFa: "برشته کردن طرف پوست بدون درب",
        shortJp: "皮目からじっくりパリッと焼く",
        detailEn: "Place chicken skin-side down in a cold pan, turn to medium-low, and sear 6–7 minutes WITHOUT covering until golden and crisp; wipe excess fat.",
        detailFa: "مرغ را از سمت پوست در تابه بگذارید و ۶ تا ۷ دقیقه بدون درب سرخ کنید تا کاملاً طلایی شود؛ چربی اضافه تابه را با دستمال بگیرید.",
        detailJp: "皮目を下にして蓋をせず6〜7分じっくり焼いてパリッとさせ、出た余分な脂をキッチンペーパーで拭き取ります。"
      },
      {
        stage: "cook",
        time: "4 min",
        heat: "Low-Medium / حرارت ملایم / 弱中火",
        shortEn: "Flip & Glaze with 2:2:2:1 Sauce",
        shortFa: "برگرداندن و غلیظ کردن سس تریاکی",
        shortJp: "裏返して黄金比タレを絡める",
        detailEn: "Flip chicken, cook 2 minutes, then pour in the soy-mirin-sake-sugar sauce and spoon glossy bubbling glaze over the chicken.",
        detailFa: "مرغ را برگردانید، ۲ دقیقه بپزید، سپس مخلوط سس را اضافه کنید و با قاشق از سس حباب‌دار روی مرغ بریزید تا براق و کاراملی شود.",
        detailJp: "裏返して2分焼き、合わせ調味料を加えてスプーンでタレをかけながら照りが出るまで煮詰めます。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Rest / استراحت / 休ませる",
        shortEn: "Rest 2 Min & Slice",
        shortFa: "استراحت کوتاه و برش",
        shortJp: "少し休ませて切り分ける",
        detailEn: "Rest 2 minutes before slicing so juices stay locked inside, then drizzle remaining pan glaze on top.",
        detailFa: "۲ دقیقه صبر کنید تا آب مرغ درون بافت بماند، سپس برش زده و سس غلیظ را روی آن بریزید.",
        detailJp: "すぐ切らず2分ほど休ませて肉汁を落ち着かせてから切り分け、残ったタレをかけます。"
      }
    ],
    tips: [
      {
        tag: "Wipe Pan Fat First / گرفتن چربی اضافه تابه / 脂を拭き取るワザ",
        en: "Wiping out rendered chicken fat right before pouring the teriyaki sauce prevents greasy separation and makes the glaze stick like lacquer!",
        fa: "پاک کردن چربی خارج‌شده از مرغ با دستمال کاغذی قبل از ریختن سس، باعث می‌شود سس جدا نشود و مثل لعاب براق روی مرغ بنشیند.",
        jp: "タレを入れる前にフライパンの余分な脂を拭き取ることで、臭みがなくなりタレが美しく絡みます。"
      }
    ]
  },
  {
    id: "hambagu",
    image: "images/hambagu.jpg",
    emoji: "🥩",
    category: "chicken",
    titleEn: "Ultra-Juicy Japanese Hamburger Steak (Hambagu)",
    titleFa: "استیک همبرگر آبدار ژاپنی با سس دمی‌گلاس (هامباگو)",
    titleJp: "肉汁あふれる！ふっくら絶品ハンバーグ",
    prepTime: "12 min",
    cookTime: "12 min",
    servings: "2",
    difficulty: "Medium / متوسط / 普通",
    youtubeUrl: "https://www.youtube.com/watch?v=PgnJdMmNc1E",
    tags: ["beef", "hambagu", "hamburger steak", "meat", "گوشت", "همبرگر", "استیک", "ハンバーグ", "ひき肉"],
    ingredientsEn: [
      "300g ground beef (or 70% beef / 30% pork blend), well-chilled",
      "1/2 onion, finely minced",
      "3 tbsp panko breadcrumbs soaked in 3 tbsp cold milk",
      "1 egg, 1/2 tsp salt, black pepper & pinch of nutmeg",
      "Glaze sauce: 3 tbsp ketchup + 2 tbsp Worcestershire sauce + 1 tbsp red wine/water + 10g butter"
    ],
    ingredientsFa: [
      "۳۰۰ گرم گوشت چرخ‌کرده سرد",
      "نصف پیاز بسیار ریز نگینی شده",
      "۳ قاشق غذاخوری پودر سوخاری پانکو خیس‌خورده در ۳ قاشق شیر سرد",
      "۱ عدد تخم‌مرغ، نصف قاشق چای‌خوری نمک، فلفل سیاه و کمی جوز هندی",
      "سس مخصوص: ۳ قاشق کچاپ + ۲ قاشق سس ووسترشایر + ۱ قاشق آب + ۱۰ گرم کره"
    ],
    ingredientsJp: [
      "合いびき肉（よく冷やしたもの） 300g",
      "玉ねぎ 1/2個（みじん切り）",
      "パン粉 大さじ3 ＋ 牛乳 大さじ3",
      "卵 1個・塩 小さじ1/2・こしょう・ナツメグ 少々",
      "特製ソース：ケチャップ 大さじ3・ウスターソース 大さじ2・水（または赤ワイン） 大さじ1・バター 10g"
    ],
    steps: [
      {
        stage: "mix",
        time: "6 min",
        heat: "Cold Hands / ورز دادن سرد / 冷たい状態でこねる",
        shortEn: "Knead Cold Meat with Salt First",
        shortFa: "ورز دادن گوشت سرد ابتدا با نمک",
        shortJp: "冷たい肉に塩を入れて粘りを出す",
        detailEn: "Knead chilled meat with salt ONLY until sticky and pale pink (locks juices in), then mix in cooled onion, milk-soaked panko, egg, and spices.",
        detailFa: "ابتدا گوشت سرد را فقط با نمک ورز دهید تا چسبنده شود، سپس پیاز، پانکو خیس‌خورده در شیر، تخم‌مرغ و ادویه را بیفزایید.",
        detailJp: "まず冷たいひき肉と塩だけで粘りが出るまでこねてから、玉ねぎ・牛乳パン粉・卵を加えると肉汁が逃げません。"
      },
      {
        stage: "prep",
        time: "3 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Toss Air Out & Dimple Center",
        shortFa: "خارج کردن هوا و گود کردن مرکز",
        shortJp: "空気を抜いて中央をくぼませる",
        detailEn: "Shape into 2 thick oval patties, toss gently palm-to-palm to expel trapped air (prevents cracking!), and press a deep thumb dimple in the center.",
        detailFa: "مایه را بین دو دست پرتاب ملایم کنید تا هوای داخل خارج شود و ترک نخورد، سپس وسط آن را کمی گود کنید.",
        detailJp: "両手でキャッチボールして空気を抜き、焼いた時に膨らむ中央を指でしっかりくぼませます。"
      },
      {
        stage: "cook",
        time: "9 min",
        heat: "Med then Low / متوسط سپس ملایم / 中火→弱火蒸し焼き",
        shortEn: "Sear & Steam-Roast Covered",
        shortFa: "سرخ کردن و بخارپز در تابه",
        shortJp: "焼き色をつけて蒸し焼き",
        detailEn: "Sear 2 minutes until browned, flip, add 2 tbsp water, cover tightly, and steam-cook on low heat for 7 minutes until clear juices run.",
        detailFa: "۲ دقیقه سرخ کنید تا طلایی شود، برگردانید، ۲ قاشق آب بریزید و ۷ دقیقه با درب بسته روی شعله کم مغزپخت کنید.",
        detailJp: "片面2分焼いて裏返し、水大さじ2を入れて蓋をし、弱火で7分ふっくら蒸し焼きにします。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Make Pan-Juice Demi Sauce",
        shortFa: "تهیه سس براق با عصاره تابه",
        shortJp: "肉汁で特製ソースを作る",
        detailEn: "Plate the hambagu, add ketchup, Worcestershire sauce, water, and butter directly to the pan juices, bubble 1 minute, and pour over.",
        detailFa: "همبرگرها را در بشقاب بگذارید و در همان عصاره تابه، کچاپ، سس و کره را ۱ دقیقه بجوشانید و روی آن بریزید.",
        detailJp: "ハンバーグを取り出したフライパンの旨味に調味料とバターを加えて煮詰め、上からたっぷりかけます。"
      }
    ],
    tips: [
      {
        tag: "Keep Fat Cold / سرد نگه داشتن گوشت / 肉の温度を上げない",
        en: "If your hands warm the meat above 15°C during kneading, the fat melts early in the pan and leaks out — work fast with cold meat!",
        fa: "سرد بودن گوشت هنگام ورز دادن راز اصلی آبدار ماندن هامباگو است تا چربی گوشت قبل از رفتن به تابه ذوب نشود.",
        jp: "手の熱で肉の脂が溶けるとパサつく原因になるため、直前まで冷蔵庫で冷やし手早くこねるのが秘訣です。"
      }
    ]
  },
  {
    id: "tonkatsu",
    image: "images/tonkatsu.jpg",
    emoji: " cutlet",
    category: "chicken",
    titleEn: "Shatteringly Crisp Tonkatsu Cutlet",
    titleFa: "شنیتسل و کتلت سوخاری فوق‌العاده ترد ژاپنی (تونکاتسو)",
    titleJp: "サクッとジューシー！お店級のとんかつ",
    prepTime: "10 min",
    cookTime: "6 min",
    servings: "2",
    difficulty: "Medium / متوسط / 普通",
    youtubeUrl: "https://www.youtube.com/watch?v=IE55PKIVJpc",
    tags: ["tonkatsu", "cutlet", "crispy", "panko", "meat", "شنیتسل", "سوخاری", "گوشت", "مرغ", "とんかつ", "カツ"],
    ingredientsEn: [
      "2 thick loin cutlets (pork, veal, or flattened chicken breast, ~150g each)",
      "Salt & black pepper",
      "Batter: 1 egg + 3 tbsp flour + 1.5 tbsp water (whisked smooth!)",
      "1.5 cups coarse panko breadcrumbs (mist lightly with water)",
      "Oil for frying + finely shredded cabbage & tonkatsu sauce"
    ],
    ingredientsFa: [
      "۲ تکه گوشت فیله/راسته یا سینه مرغ ضخیم (هر کدام ۱۵۰ گرم)",
      "نمک و فلفل سیاه",
      "مایه میانی یک‌مرحله‌ای: ۱ تخم‌مرغ + ۳ قاشق غذاخوری آرد + ۱.۵ قاشق آب",
      "۱.۵ پیمانه پودر سوخاری درشت پانکو",
      "روغن برای سرخ کردن + کلم رشته‌ای نازک برای سرو"
    ],
    ingredientsJp: [
      "ロース肉（豚または鶏むね・牛） 2枚（各150g）",
      "塩・こしょう 少々",
      "バッター液：卵 1個 ＋ 薄力粉 大さじ3 ＋ 水 大さじ1.5",
      "生パン粉（または乾燥パン粉に霧吹き） 1.5カップ",
      "揚げ油・千切りキャベツ・とんかつソース"
    ],
    steps: [
      {
        stage: "prep",
        time: "4 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Score Tendons & Tenderize",
        shortFa: "برش رگه‌ها و کوبیدن ملایم",
        shortJp: "筋切りをして叩く",
        detailEn: "Make 4–5 small snips along the edge between meat and fat so the cutlet stays completely flat during frying, then pound lightly.",
        detailFa: "چند برش کوچک در لبه گوشت بزنید تا هنگام سرخ شدن جمع نشود و فرم صاف خود را حفظ کند.",
        detailJp: "赤身と脂身の境目に数カ所切り込み（筋切り）を入れることで、揚げた時に反り返らず真っ直ぐ揚がります。"
      },
      {
        stage: "mix",
        time: "4 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Dip in Batter & Fluffy Panko",
        shortFa: "غلطاندن در مایه تخم‌مرغی و پانکو",
        shortJp: "バッター液とパン粉をつける",
        detailEn: "Dip seasoned meat into the smooth flour-egg batter (replaces messy 3-bowl breading!), then press gently into airy panko so flakes stand upright.",
        detailFa: "گوشت را در مخلوط یکدست آرد و تخم‌مرغ بزنید و سپس به آرامی در پانکو فشار دهید تا پولک‌های پانکو پفکی بایستند.",
        detailJp: "バッター液にくぐらせてからパン粉をふんわり優しく押さえることで、衣が剥がれず剣立ち良く仕上がります。"
      },
      {
        stage: "cook",
        time: "4 min",
        heat: "170°C Medium / روغن ۱۷۰ درجه / 170℃",
        shortEn: "Fry Golden at 170°C",
        shortFa: "سرخ کردن طلایی در ۱۷۰ درجه",
        shortJp: "170℃の油でカリッと揚げる",
        detailEn: "Slide into 170°C oil and fry 2 minutes per side without touching early so the panko crust sets crisp and golden.",
        detailFa: "در روغن ۱۷۰ درجه هر طرف را ۲ دقیقه سرخ کنید و در دقیقه اول به آن دست نزنید تا روکش باز نشود.",
        detailJp: "170℃の油に入れ、衣が固まるまで最初の1分半は触らず、裏返して合計4分ほどきつね色に揚げます。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Wire Rack / استراحت روی توری / 油切り",
        shortEn: "Stand Upright to Drain & Slice",
        shortFa: "روغن‌گیری عمودی و برش",
        shortJp: "立てかけて油を切りカット",
        detailEn: "Rest upright on a wire rack for 2 minutes so excess oil drains and residual heat finishes the juicy pink-white center, then slice.",
        detailFa: "۲ دقیقه روی توری استراحت دهید تا روغن کاملاً چکیده و مغز گوشت با حرارت درونی آبدار بپزد.",
        detailJp: "網に立てかけて2分置き、油を切りつつ余熱で中までしっとり火を通してから切り分けます。"
      }
    ],
    tips: [
      {
        tag: "One-Bowl Batter Liquid / مایه سوخاری تک‌ظرفی / バッター液で衣剥がれゼロ",
        en: "Yukari's flour-egg-water batter creates an even adhesive coat so the panko never separates or puffs hollow away from the meat!",
        fa: "ترکیب هم‌زمان آرد، تخم‌مرغ و آب هم ظرف کمتری کثیف می‌کند و هم باعث می‌شود روکش سوخاری هرگز از گوشت جدا نشود.",
        jp: "小麦粉と卵を別々につけず「バッター液」にすることで、衣が肉にピタッと密着して絶対に剥がれません。"
      }
    ]
  },
  {
    id: "gyoza",
    image: "images/gyoza.jpg",
    emoji: "🥟",
    category: "chicken",
    titleEn: "Crispy Lace-Winged Pan-Fried Gyoza",
    titleFa: "دامپلینگ گیوزا تابه‌ای با بال ترد طلایی",
    titleJp: "パリッパリ！失敗しない羽根つき餃子",
    prepTime: "20 min",
    cookTime: "8 min",
    servings: "20 pieces (2–3 servings)",
    difficulty: "Medium / متوسط / 普通",
    youtubeUrl: "https://www.youtube.com/watch?v=gvi11DTveDc",
    tags: ["gyoza", "dumplings", "crispy", "cabbage", "دامپلینگ", "گیوزا", "ترد", "餃子", "羽根つき餃子"],
    ingredientsEn: [
      "20 round gyoza wrappers",
      "150g ground pork or chicken + 150g finely minced cabbage",
      "3 garlic chives (nira) or green onions, minced",
      "1 tsp grated ginger, 1/2 tsp grated garlic, 1 tbsp soy sauce, 1 tsp sesame oil",
      "Crispy wing liquid: 100ml water + 1 tsp flour (or potato starch)",
      "1 tbsp sesame oil for crisping"
    ],
    ingredientsFa: [
      "۲۰ عدد خمیر گرد گیوزا (یا دامپلینگ)",
      "۱۵۰ گرم گوشت یا مرغ چرخ‌کرده + ۱۵۰ گرم کلم بسیار ریز خرد شده",
      "۲ ساقه پیازچه یا تره ریز خرد شده",
      "۱ قاشق چای‌خوری زنجبیل، نصف قاشق چای‌خوری سیر، ۱ قاشق سس سویا و روغن کنجد",
      "مایع بال ترد: ۱۰۰ میلی‌لیتر آب + ۱ قاشق چای‌خوری آرد یا نشاسته",
      "۱ قاشق غذاخوری روغن کنجد برای ترد شدن نهایی"
    ],
    ingredientsJp: [
      "餃子の皮 20枚",
      "ひき肉 150g ＋ キャベツ（みじん切り） 150g",
      "ニラ（または青ねぎ） 3本",
      "生姜 小さじ1・にんにく 小さじ1/2・醤油 大さじ1・ごま油 小さじ1",
      "羽根の水：水 100ml ＋ 薄力粉（または片栗粉） 小さじ1",
      "仕上げ用ごま油 大さじ1"
    ],
    steps: [
      {
        stage: "mix",
        time: "15 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Mix Juicy Filling & Pleat",
        shortFa: "مخلوط مواد میانی و پیچیدن گیوزا",
        shortJp: "タネを混ぜて皮で包む",
        detailEn: "Knead meat with seasonings first until sticky, fold in cabbage and chives gently, spoon 1 tsp onto each wrapper, moisten edge, and pleat tightly.",
        detailFa: "ابتدا گوشت و چاشنی‌ها را ورز دهید، سپس کلم و پیازچه را اضافه کرده داخل خمیر بگذارید و لبه‌ها را چین‌دار ببندید.",
        detailJp: "ひき肉と調味料を先に練ってから野菜を混ぜ、皮の中央にのせてフチに水をつけヒダを寄せて包みます。"
      },
      {
        stage: "cook",
        time: "5 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Steam-Bake in Flour Water",
        shortFa: "بخارپز با آب و آرد در تابه",
        shortJp: "小麦粉水を注いで蒸し焼き",
        detailEn: "Arrange gyoza in a circle in a lightly oiled cold pan, turn to medium, pour in the flour-water mixture, cover immediately, and steam 5 minutes.",
        detailFa: "گیوزاها را دایره‌ای در تابه بچینید، محلول آب و آرد را بریزید، درب را ببندید و ۵ دقیقه با حرارت متوسط بخارپز کنید.",
        detailJp: "フライパンに餃子を丸く並べて火をつけ、小麦粉水を注いですぐ蓋をし、中火で5分蒸し焼きにします。"
      },
      {
        stage: "finish",
        time: "3 min",
        heat: "Medium / بدون درب / 蓋を外す",
        shortEn: "Crisp the Golden Lace Skirt",
        shortFa: "طلایی کردن لایه توری و برگرداندن",
        shortJp: "ごま油を回しかけ羽根を焼く",
        detailEn: "Remove lid, drizzle sesame oil around the edges, cook 2–3 minutes until water evaporates into a lacy golden web, and invert onto a plate!",
        detailFa: "درب را بردارید، دور تابه روغن کنجد بچکانید تا آب بخار شده و شبکه طلایی ترد شکل بگیرد، سپس در بشقاب برگردانید.",
        detailJp: "水分が減ったら蓋を外し、鍋肌からごま油を回しかけ、羽根がこんがりきつね色になったら皿にひっくり返します。"
      }
    ],
    tips: [
      {
        tag: "Arrange From Cold Pan / چیدن در تابه سرد / 冷たいフライパンに並べる",
        en: "Arranging gyoza neatly in a cold pan before turning on the burner prevents burnt bottoms and ensures every dumpling browns evenly.",
        fa: "چیدن گیوزاها در تابه خاموش قبل از روشن کردن گاز باعث می‌شود کف همه آن‌ها کاملاً یکنواخت طلایی شود و نسوزد.",
        jp: "火をつける前の冷たいフライパンに並べることで、焦らず綺麗に配置でき焼きムラも防げます。"
      }
    ]
  },
  {
    id: "ginger-pork",
    image: "images/ginger-pork.jpg",
    emoji: "🥘",
    category: "chicken",
    titleEn: "Tender Japanese Ginger Glazed Meat (Shogayaki)",
    titleFa: "خوراک سریع گوشت ورقه‌ای با سس زنجبیل و سویا (شوگایاکی)",
    titleJp: "お肉やわらか！黄金比の豚の生姜焼き",
    prepTime: "5 min",
    cookTime: "6 min",
    servings: "2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=lnDca-Kk7dQ",
    tags: ["ginger", "shogayaki", "meat", "pork", "beef", "quick", "گوشت", "زنجبیل", "سریع", "生姜焼き", "豚肉"],
    ingredientsEn: [
      "250g thinly sliced pork loin or beef/chicken strips",
      "1/2 onion, sliced into thin wedges",
      "1 tbsp flour (for dusting the meat)",
      "Ginger sauce: 2 tbsp soy sauce + 2 tbsp mirin + 1 tbsp sake + 1 tsp sugar + 1 tbsp freshly grated ginger",
      "Shredded cabbage for serving"
    ],
    ingredientsFa: [
      "۲۵۰ گرم گوشت یا مرغ ورقه‌ای نازک",
      "نصف پیاز خلالی خرد شده",
      "۱ قاشق غذاخوری آرد سفید (پاشیدن روی گوشت)",
      "سس زنجبیل: ۲ قاشق سس سویا + ۲ قاشق میرین + ۱ قاشق آب + ۱ قاشق چای‌خوری شکر + ۱ قاشق غذاخوری زنجبیل تازه رنده‌شده",
      "کلم رشته‌ای تازه برای کنار بشقاب"
    ],
    ingredientsJp: [
      "豚ロース薄切り肉 250g",
      "玉ねぎ 1/2個（薄切り）",
      "薄力粉 大さじ1",
      "黄金比タレ：醤油 大さじ2・みりん 大さじ2・酒 大さじ1・砂糖 小さじ1・おろし生姜 大さじ1",
      "千切りキャベツ 適量"
    ],
    steps: [
      {
        stage: "prep",
        time: "3 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Dust Meat Instead of Marinating",
        shortFa: "آردپاشی ملایم به جای خواباندن در سس",
        shortJp: "漬け込まずに薄力粉をまぶす",
        detailEn: "Do NOT pre-marinate in soy sauce (it draws moisture out and toughens meat!). Instead, dust dry meat slices lightly with flour.",
        detailFa: "گوشت را از قبل در سس نخوابانید (سفت می‌شود!)؛ فقط لایه بسیار نازکی آرد روی ورقه‌های گوشت بپاشید.",
        detailJp: "醤油に長時間漬けると肉が硬くなるため漬け込まず、焼く直前に薄く薄力粉をまぶして柔らかさを保ちます。"
      },
      {
        stage: "cook",
        time: "4 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Sear Meat & Onions Gently",
        shortFa: "تفت سریع گوشت و پیاز",
        shortJp: "お肉と玉ねぎをサッと焼く",
        detailEn: "Lay meat slices flat in a lightly oiled skillet with onions, searing quickly just until 80% cooked without over-browning.",
        detailFa: "ورقه‌های گوشت و پیاز را در تابه پهن کنید و فقط تا ۸۰ درصد تغییر رنگ تفت دهید تا خشک نشود.",
        detailJp: "フライパンにお肉を広げて玉ねぎと一緒に焼き、火を通しすぎないよう8割ほど色が変わったら次に進みます。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Medium-High / حرارت بالا / 中強火",
        shortEn: "Glaze with Fresh Ginger Sauce",
        shortFa: "افزودن سس زنجبیل تازه در دقیقه آخر",
        shortJp: "生姜ダレを一気に絡める",
        detailEn: "Pour in the ginger sauce at the end and toss 60 seconds until the flour coating thickens the sauce into a rich glossy coat.",
        detailFa: "سس زنجبیل را در پایان بریزید و ۶۰ ثانیه تفت دهید تا عطر تازه زنجبیل حفظ شود و سس غلیظ روی گوشت بنشیند.",
        detailJp: "最後に生姜ダレを加えて60秒ほど一気に絡めることで、生姜のフレッシュな香りと柔らかい食感が際立ちます。"
      }
    ],
    tips: [
      {
        tag: "Don't Pre-Marinate / نخواباندن گوشت در سس سویا / 事前の漬け込み不要",
        en: "Pre-soaking thin meat in salty soy sauce dehydrates the fibers via osmosis — dusting with flour and glazing at the end keeps it velvety soft!",
        fa: "نمک سس سویا آب بافت گوشت نازک را می‌کشد؛ آردپاشی و افزودن سس در دقیقه آخر گوشت را فوق‌العاده لطیف نگه می‌دارد.",
        jp: "薄切り肉を事前にタレに漬けると浸透圧で水分が抜けて硬くなります。薄力粉＋後入れダレが柔らかさの秘訣！"
      }
    ]
  },
  {
    id: "chicken-nanban",
    image: "images/chicken-nanban.jpg",
    emoji: "🍗",
    category: "chicken",
    titleEn: "Miyazaki Chicken Nanban with Homemade Egg Tartar",
    titleFa: "مرغ نانبان ترش و شیرین با سس تارتار تخم‌مرغ خانگی",
    titleJp: "タルタルたっぷり！絶品チキン南蛮",
    prepTime: "12 min",
    cookTime: "10 min",
    servings: "2–3",
    difficulty: "Medium / متوسط / 普通",
    youtubeUrl: "https://www.youtube.com/watch?v=JA83B6zou20",
    tags: ["chicken", "nanban", "tartar", "egg", "sweet sour", "مرغ", "تارتار", "ترش و شیرین", "チキン南蛮", "鶏肉"],
    ingredientsEn: [
      "350g boneless chicken thigh or breast, cut into large bite-sized pieces",
      "2 tbsp flour + 1 beaten egg (for soft golden egg-batter coat)",
      "Nanban sweet vinegar: 2.5 tbsp rice vinegar + 2 tbsp soy sauce + 2 tbsp sugar",
      "Egg Tartar: 2 hard-boiled eggs (mashed) + 3 tbsp mayonnaise + 2 tbsp finely minced onion + 1 tsp lemon juice"
    ],
    ingredientsFa: [
      "۳۵۰ گرم ران یا سینه مرغ خرد شده به قطعات درشت",
      "۲ قاشق غذاخوری آرد سفید + ۱ عدد تخم‌مرغ هم‌زده",
      "سس ترش و شیرین نانبان: ۲.۵ قاشق سرکه برنج (یا سیب ملایم) + ۲ قاشق سس سویا + ۲ قاشق شکر",
      "سس تارتار: ۲ تخم‌مرغ آب‌پز خرد شده + ۳ قاشق مایونز + ۲ قاشق پیاز ریز نگینی + ۱ قاشق چای‌خوری آب‌لیمو"
    ],
    ingredientsJp: [
      "鶏もも肉（またはむね肉） 350g",
      "薄力粉 大さじ2 ＋ 溶き卵 1個分",
      "南蛮酢：酢 大さじ2.5・醤油 大さじ2・砂糖 大さじ2",
      "特製タルタル：ゆで卵 2個・マヨネーズ 大さじ3・玉ねぎみじん切り 大さじ2・レモン汁 小さじ1"
    ],
    steps: [
      {
        stage: "mix",
        time: "5 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Mix Chunky Egg Tartar & Nanban Vinegar",
        shortFa: "آماده‌سازی سس تارتار و سس سرکه",
        shortJp: "タルタルと南蛮酢を作る",
        detailEn: "Mash hard-boiled eggs with mayo, soaked/squeezed minced onion, and lemon juice. In a shallow dish, whisk vinegar, soy sauce, and sugar.",
        detailFa: "تخم‌مرغ آب‌پز را با مایونز، پیاز آب‌گرفته و آب‌لیمو مخلوط کنید و در ظرفی دیگر سرکه، سس سویا و شکر را هم بزنید.",
        detailJp: "ゆで卵をフォークで粗く潰してマヨネーズ・玉ねぎと和え、バットに南蛮酢を合わせておきます。"
      },
      {
        stage: "prep",
        time: "3 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Coat in Flour Then Beaten Egg",
        shortFa: "غلطاندن مرغ در آرد و سپس تخم‌مرغ",
        shortJp: "小麦粉→溶き卵にくぐらせる",
        detailEn: "Dust chicken pieces evenly in flour, shake off excess, then dip directly into beaten egg — authentic Miyazaki style uses an egg coat so it drinks up the vinegar!",
        detailFa: "تکه‌های مرغ را ابتدا در آرد و بلافاصله در تخم‌مرغ هم‌زده بزنید تا روکش لطیفی بگیرد که سس را عالی جذب کند.",
        detailJp: "本場宮崎流は片栗粉ではなく「小麦粉→溶き卵」の衣！ふんわり揚がって南蛮酢がよく染み込みます。"
      },
      {
        stage: "cook",
        time: "6 min",
        heat: "170°C Shallow Fry / سرخ کردن متوسط / 170℃揚げ焼き",
        shortEn: "Shallow-Fry & Soak Hot in Vinegar",
        shortFa: "سرخ کردن و خواباندن داغ در سس نانبان",
        shortJp: "揚げたてを南蛮酢に漬ける",
        detailEn: "Shallow-fry in 1cm oil over medium heat for 3 minutes per side until golden, then plunge piping-hot chicken straight into the Nanban vinegar bath.",
        detailFa: "مرغ‌ها را هر طرف ۳ دقیقه سرخ کنید و تا داغ هستند مستقیماً داخل ظرف سس سرکه و سویا بیندازید تا طعم بگیرد.",
        detailJp: "フライパンで両面3分ずつ揚げ焼きにし、熱々のうちにそのまま南蛮酢にジュワッと浸します。"
      },
      {
        stage: "finish",
        time: "1 min",
        heat: "Serve / سرو / 盛り付け",
        shortEn: "Crown with Generous Egg Tartar",
        shortFa: "سرو با سس تارتار فراوان",
        shortJp: "タルタルをたっぷりかける",
        detailEn: "Plate the tangy glazed chicken and spoon mounds of creamy chunky egg tartar sauce over top.",
        detailFa: "مرغ‌های طعم‌دار را در بشقاب بچینید و سس تارتار تخم‌مرغی خامه‌ای را فراوان روی آن بریزید.",
        detailJp: "お皿に盛り付け、特製たまごタルタルソースをたっぷりとかけて完成です。"
      }
    ],
    tips: [
      {
        tag: "Dip While Piping Hot / خواباندن مرغ داغ در سس / 熱々のうちに南蛮酢へ",
        en: "Plunging the chicken into the sweet vinegar bath straight from the hot pan draws the glaze deep into the fluffy egg coating as it cools.",
        fa: "انداختن مرغ داغ بلافاصله از تابه داخل سس سرکه باعث می‌شود پوشش تخم‌مرغی مثل اسفنج طعم ترش و شیرین را جذب کند.",
        jp: "揚げたて熱々のうちに南蛮酢にくぐらせることで、温度が下がる瞬間に味が中までしっかり染み込みます。"
      }
    ]
  },
  {
    id: "tamagoyaki",
    image: "images/tamagoyaki.jpg",
    emoji: "🍳",
    category: "egg-tofu",
    titleEn: "Fluffy Juicy Rolled Dashi Omelet (Dashimaki Tamago)",
    titleFa: "املت رولی پفکی و آبدار ژاپنی (تاماکویاکی / داشی‌ماکی)",
    titleJp: "ぷるぷるジューシー！極上だし巻き卵",
    prepTime: "4 min",
    cookTime: "6 min",
    servings: "2",
    difficulty: "Medium / متوسط / 普通",
    youtubeUrl: "https://www.youtube.com/watch?v=Mt5o93yGlN8",
    tags: ["egg", "omelet", "tamagoyaki", "dashimaki", "breakfast", "تخم‌مرغ", "املت", "صبحانه", "だし巻き卵", "卵焼き"],
    ingredientsEn: [
      "3 large eggs",
      "3 tbsp dashi stock (45ml)",
      "1 tsp mirin + 1/2 tsp light soy sauce + pinch of sugar & salt",
      "1/2 tsp potato starch dissolved in 1 tsp water (Yukari's anti-tear trick!)",
      "Vegetable oil (applied with folded paper towel)"
    ],
    ingredientsFa: [
      "۳ عدد تخم‌مرغ بزرگ",
      "۳ قاشق غذاخوری عصاره داشی (یا آب مرغ ملایم)",
      "۱ قاشق چای‌خوری میرین + نصف قاشق چای‌خوری سس سویا + کمی شکر و نمک",
      "نصف قاشق چای‌خوری نشاسته حل‌شده در ۱ قاشق چای‌خوری آب (ترفند پاره نشدن رول!)",
      "روغن مایع برای چرب کردن تابه"
    ],
    ingredientsJp: [
      "卵 3個",
      "だし汁 大さじ3（45ml）",
      "みりん 小さじ1・薄口醤油 小さじ1/2・砂糖 少々",
      "水溶き片栗粉（片栗粉 小さじ1/2 ＋ 水 小さじ1）",
      "サラダ油 適量"
    ],
    steps: [
      {
        stage: "mix",
        time: "3 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Slice Egg Whites & Add Starch Trick",
        shortFa: "مخلوط کردن آرام با ترفند نشاسته",
        shortJp: "水溶き片栗粉を加えて混ぜる",
        detailEn: "Cut through egg whites with chopsticks without foaming, then stir in dashi, seasonings, and the tiny pinch of starch slurry so the juicy omelet rolls without tearing!",
        detailFa: "تخم‌مرغ را بدون کف کردن با عصاره و کمی نشاسته حل‌شده ترکیب کنید؛ نشاسته باعث می‌شود رول بسیار آبدار اصلاً پاره نشود.",
        detailJp: "少量の水溶き片栗粉を加えるのがゆかりさん流！だしが多くても破れにくく、ぷるぷるに巻けます。"
      },
      {
        stage: "cook",
        time: "2 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Pour First Layer & Pop Bubbles",
        shortFa: "لایه اول و جمع کردن رول پایه",
        shortJp: "1回目を流して芯を作る",
        detailEn: "Wipe a hot pan with an oiled paper towel, pour 1/3 of egg mixture, pop large bubbles, and roll from back to front while still slightly soft on top.",
        detailFa: "تابه داغ را با دستمال چرب کنید، یک‌سوم مایه را بریزید و تا سطح آن هنوز کمی نیم‌بند است از یک سمت لوله کنید.",
        detailJp: "しっかり温めたフライパンに油を塗り、卵液の1/3を流し入れ、半熟のうちに奥から手前へ巻いて芯を作ります。"
      },
      {
        stage: "cook",
        time: "3 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Lift Roll & Layer Twice More",
        shortFa: "لایه دوم و سوم زیر رول قبلی",
        shortJp: "芯の下にも卵液を流して巻く",
        detailEn: "Slide the roll to the back, re-oil the pan, pour the next 1/3 lifting the roll so liquid flows underneath, and roll forward; repeat once more.",
        detailFa: "رول را به انتهای تابه ببرید، مایه بعدی را بریزید و رول را کمی بلند کنید تا مایه به زیر آن هم برود و دوباره لوله کنید.",
        detailJp: "巻いた卵を奥に寄せ、油を塗って次の卵液を流し、芯を持ち上げて下にも卵液を流し込んでから手前に巻きます。"
      },
      {
        stage: "finish",
        time: "1 min",
        heat: "Rest / فرم‌دهی / 形を整える",
        shortEn: "Shape & Slice Thick Pillows",
        shortFa: "فرم‌دهی و برش ضخیم",
        shortJp: "形を整えて厚切りにする",
        detailEn: "Wrap briefly in paper towel or bamboo mat for 1 minute to plump into a clean rectangle, then slice into thick golden pieces.",
        detailFa: "۱ دقیقه استراحت دهید تا فرم مستطیلی منسجمی بگیرد و به قطعات ضخیم و طلایی برش بزنید.",
        detailJp: "キッチンペーパーや巻きすで1分ほど包んで形を整え、食べやすい厚さに切り分けます。"
      }
    ],
    tips: [
      {
        tag: "1/2 Tsp Starch Secret / راز نصف قاشق نشاسته / 片栗粉で破れ知らず",
        en: "Beginners struggle rolling high-dashi omelets because they tear easily — 1/2 tsp potato starch gives invisible elasticity while locking dashi inside!",
        fa: "اضافه کردن نصف قاشق چای‌خوری نشاسته به مایه تخم‌مرغ، خاصیت ارتجاعی نامرئی به املت می‌دهد تا حتی در تابه گرد هم راحت رول شود.",
        jp: "だしが多い卵焼きは破れやすいですが、片栗粉をほんの少し入れるだけで驚くほど巻きやすくなりだし汁も閉じ込めます。"
      }
    ]
  },
  {
    id: "ajitama",
    image: "images/ajitama.jpg",
    emoji: "🥚",
    category: "egg-tofu",
    titleEn: "Jammy Ramen Marinated Eggs (Ajitsuke Tamago)",
    titleFa: "تخم‌مرغ عسلی طعم‌دار مخصوص رامن (آجیتاما)",
    titleJp: "とろ〜り濃厚！究極の半熟味玉",
    prepTime: "5 min",
    cookTime: "6.5 min (+ chill)",
    servings: "4 eggs",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=JDte8bEdcgU",
    tags: ["egg", "ramen egg", "ajitama", "marinated", "meal prep", "تخم‌مرغ", "عسلی", "رامن", "味玉", "味付け卵", "半熟卵"],
    ingredientsEn: [
      "4 large refrigerator-cold eggs",
      "1 tsp vinegar or salt (for boiling water)",
      "Marinade: 3 tbsp soy sauce + 3 tbsp mirin + 3 tbsp water + 1 tsp sugar (boil 30s & cool)",
      "Ice bath bowl"
    ],
    ingredientsFa: [
      "۴ عدد تخم‌مرغ بزرگ (مستقیم از یخچال)",
      "۱ قاشق چای‌خوری سرکه یا نمک برای آب جوش",
      "ماریناد: ۳ قاشق سس سویا + ۳ قاشق میرین (یا آب) + ۳ قاشق آب + ۱ قاشق چای‌خوری شکر",
      "کاسه آب و یخ"
    ],
    ingredientsJp: [
      "冷蔵庫から出したての卵 4個",
      "醤油 大さじ3・みりん 大さじ3・水 大さじ3・砂糖 小さじ1（一度沸かして冷ます）",
      "氷水 たっぷり"
    ],
    steps: [
      {
        stage: "cook",
        time: "6.5 min",
        heat: "Gentle Boil / جوش ملایم دقیق / 中火6分半",
        shortEn: "Boil Cold Eggs Exactly 6 Min 30 Sec",
        shortFa: "جوشاندن دقیق ۶ دقیقه و ۳۰ ثانیه",
        shortJp: "沸騰したお湯で6分30秒茹でる",
        detailEn: "Lower fridge-cold eggs gently into boiling water, stir softly for the first 90 seconds (centers the yolk!), and boil exactly 6 minutes 30 seconds.",
        detailFa: "تخم‌مرغ‌های سرد را آرام در آب جوش بگذارید، ۹۰ ثانیه اول بچرخانید تا زرده وسط قرار بگیرد و دقیقاً ۶ دقیقه و ۳۰ ثانیه بجوشانید.",
        detailJp: "沸騰したお湯に冷たい卵をそっと入れ、最初の1分半は転がして黄身を中央に寄せ、きっちり6分30秒茹でます。"
      },
      {
        stage: "prep",
        time: "5 min",
        heat: "Ice Bath / شوک آب یخ / 氷水で急冷",
        shortEn: "Shock in Ice Water & Peel",
        shortFa: "شوک آب و یخ برای پوست‌کنی آسان",
        shortJp: "氷水でしっかり冷やして殻をむく",
        detailEn: "Plunge immediately into ice water for 5 minutes to halt cooking and shrink the white slightly so the shell slides right off.",
        detailFa: "بلافاصله ۵ دقیقه در آب و یخ قرار دهید تا پخت متوقف شود و پوست تخم‌مرغ بدون زخمی شدن سفیده جدا شود.",
        detailJp: "茹で上がったらすぐ氷水で5分急冷すると、余熱で火が通りすぎず殻もツルンと綺麗にむけます。"
      },
      {
        stage: "finish",
        time: "2+ hrs chill",
        heat: "Chill / استراحت در یخچال / 冷蔵庫で漬ける",
        shortEn: "Marinate Under Paper Towel",
        shortFa: "مزه‌دار کردن با ترفند دستمال کاغذی",
        shortJp: "キッチンペーパーをかぶせて漬ける",
        detailEn: "Place peeled eggs in a zip bag or bowl with cooled soy marinade, lay a paper towel over top so every spot colors evenly, and chill 2–12 hours.",
        detailFa: "تخم‌مرغ‌ها را در سس خنک بگذارید و یک دستمال کاغذی روی آن‌ها پهن کنید تا سس به تمام سطح تخم‌مرغ یکنواخت برسد.",
        detailJp: "冷ました漬けダレに卵を入れ、上からキッチンペーパーを密着させると少量のタレでもムラなく染まります。"
      }
    ],
    tips: [
      {
        tag: "6m30s Precision Rule / قانون دقیق ۶ دقیقه و نیم / 冷蔵庫から直行6分半",
        en: "Always start from refrigerator-cold eggs into boiling water — 6:30 yields molten jammy orange yolks every single time!",
        fa: "تخم‌مرغ حتماً باید مستقیم از یخچال وارد آب در حال جوش شود تا زمان ۶ دقیقه و نیم دقیقاً زرده ژله‌ای طلایی بدهد.",
        jp: "常温ではなく「冷蔵庫から出したての卵」を沸騰したお湯に入れることで、毎回ブレずに理想の半熟になります。"
      }
    ]
  },
  {
    id: "agedashi-tofu",
    image: "images/agedashi-tofu.jpg",
    emoji: "🍲",
    category: "egg-tofu",
    titleEn: "Skillet Crispy Agedashi Tofu in Savory Dashi",
    titleFa: "توفوی سوخاری ترد در عصاره گرم داشی (آگه‌داشی توفو)",
    titleJp: "フライパンで簡単！カリとろ揚げ出し豆腐",
    prepTime: "8 min",
    cookTime: "7 min",
    servings: "2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=tvVOBHWytPQ",
    tags: ["tofu", "agedashi", "dashi", "vegetarian", "crispy", "توفو", "گیاهی", "ترد", "揚げ出し豆腐", "豆腐"],
    ingredientsEn: [
      "1 block (300g) firm or silken tofu, cut into 6–8 blocks",
      "3 tbsp potato starch (katakuriko)",
      "3 tbsp oil for shallow frying",
      "Warm broth: 150ml dashi + 2 tbsp soy sauce + 2 tbsp mirin",
      "Grated daikon, grated ginger, scallions & bonito flakes"
    ],
    ingredientsFa: [
      "۳۰۰ گرم توفو، برش‌خورده به ۶ تا ۸ مکعب",
      "۳ قاشق غذاخوری نشاسته سیب‌زمینی یا ذرت",
      "۳ قاشق غذاخوری روغن برای سرخ کردن کم‌روغن",
      "سس گرم: ۱۵۰ میلی‌لیتر عصاره داشی + ۲ قاشق سس سویا + ۲ قاشق میرین",
      "زنجبیل رنده‌شده و پیازچه برای تزیین"
    ],
    ingredientsJp: [
      "木綿または絹ごし豆腐 1丁（300g・6〜8等分）",
      "片栗粉 大さじ3",
      "サラダ油 大さじ3（揚げ焼き用）",
      "つゆ：だし汁 150ml・醤油 大さじ2・みりん 大さじ2",
      "大根おろし・おろし生姜・刻みねぎ・かつお節"
    ],
    steps: [
      {
        stage: "prep",
        time: "6 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Drain Tofu & Coat Right Before Frying",
        shortFa: "آب‌گیری توفو و نشاسته‌پاشی لحظه آخر",
        shortJp: "水切りして直前に片栗粉をまぶす",
        detailEn: "Wrap tofu in paper towels for 5 minutes to remove surface moisture, then coat all 6 sides with potato starch immediately before hitting the pan.",
        detailFa: "توفو را ۵ دقیقه در دستمال بگذارید تا خشک شود و دقیقاً لحظه ورود به تابه از همه طرف در نشاسته بغلطانید.",
        detailJp: "しっかり水気を拭き取り、油に入れる直前に片栗粉をまぶすことでベタつかずカリッと揚がります。"
      },
      {
        stage: "cook",
        time: "5 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Shallow-Fry All Sides Crisp",
        shortFa: "سرخ کردن تمام وجوه توفو",
        shortJp: "フライパンで全面カリッと揚げ焼き",
        detailEn: "Shallow-fry in 3 tbsp hot oil, turning gently with tongs until every side develops a crisp, translucent-white starch shell.",
        detailFa: "توفوها را در روغن داغ بچرخانید تا تمام وجوه آن لایه ترد و پفکی بگیرد.",
        detailJp: "フライパンに大さじ3の油を熱し、全面がカリッとするまで転がしながら揚げ焼きにします。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Simmer / سس گرم / 温かいつゆ",
        shortEn: "Pour Hot Dashi Broth Around Tofu",
        shortFa: "ریختن سس داشی داغ در کاسه سرو",
        shortJp: "熱々のつゆを注いで薬味をのせる",
        detailEn: "Simmer dashi, soy sauce, and mirin for 1 minute. Arrange crisp tofu in shallow bowls, pour hot broth around the base, and crown with ginger and scallions.",
        detailFa: "سس داشی و سویا را بجوشانید، دور توفوهای ترد در کاسه بریزید و با زنجبیل تازه و پیازچه سرو نمایید.",
        detailJp: "温めたつゆを器の周りから注ぎ、大根おろし・生姜・ねぎを添えてカリとろ食感を楽しみます。"
      }
    ],
    tips: [
      {
        tag: "Mochi-Crisp Contrast / تضاد ترد و موچی‌مانند / 外カリッ中とろっ",
        en: "Potato starch turns slightly chewy like mochi where it touches the hot dashi while staying crisp on top!",
        fa: "روکش نشاسته سیب‌زمینی در تماس با سس داغ بافتی لطیف شبیه موچی پیدا می‌کند در حالی که بخش بالایی آن کاملاً ترد می‌ماند.",
        jp: "片栗粉の衣につゆが染みた部分はモチッと、上の部分はカリッとした絶妙なコントラストが楽しめます。"
      }
    ]
  },
  {
    id: "japanese-curry",
    image: "images/japanese-curry.jpg",
    emoji: "🍛",
    category: "rice",
    titleEn: "Rich Caramelized-Onion Japanese Curry Rice",
    titleFa: "کاری رایس غلیظ و معطر ژاپنی با مرغ و سبزیجات",
    titleJp: "一晩寝かせたコク！絶品おうちカレーライス",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: "4",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=9hPC7iXG2sQ",
    tags: ["curry", "rice", "chicken", "beef", "potato", "کاری", "برنج", "خورش", "مرغ", "カレーライス", "カレー"],
    ingredientsEn: [
      "300g bite-sized chicken thigh or stewing beef",
      "1.5 onions (1 thinly sliced for sweetness, 1/2 cut in wedges)",
      "1 carrot & 2 medium potatoes, cut into rounded chunks",
      "600ml water + 4 blocks Japanese curry roux (1/2 box)",
      "Secret depth boosters: 1 tsp honey/grated apple + 1 tsp soy sauce + 10g butter",
      "Warm steamed Japanese rice"
    ],
    ingredientsFa: [
      "۳۰۰ گرم گوشت خورشتی یا ران مرغ خرد شده",
      "۱.۵ عدد پیاز (۱ عدد خلالی نازک برای کاراملی شدن، نصف پیاز درشت)",
      "۱ عدد هویج و ۲ سیب‌زمینی متوسط خرد شده",
      "۶۰۰ میلی‌لیتر آب + ۴ قالب روکس کاری ژاپنی (یا ۲ قاشق آرد + ۱.۵ قاشق پودر کاری + کره)",
      "راز طعم عمیق یوکاری: ۱ قاشق چای‌خوری عسل + ۱ قاشق چای‌خوری سس سویا + ۱۰ گرم کره",
      "برنج سفید دم‌کشیده برای سرو"
    ],
    ingredientsJp: [
      "鶏もも肉（または牛肉） 300g",
      "玉ねぎ 1.5個（1個は薄切り・1/2個はくし切り）",
      "にんじん 1本・じゃがいも 2個",
      "水 600ml ＋ カレールウ 1/2箱（約4かけ）",
      "隠し味：はちみつ 小さじ1・醤油 小さじ1・バター 10g",
      "温かいご飯 4皿分"
    ],
    steps: [
      {
        stage: "cook",
        time: "6 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Caramelize Sliced Onion Fast",
        shortFa: "کاراملی کردن سریع پیاز",
        shortJp: "玉ねぎを飴色に炒める",
        detailEn: "Sauté thinly sliced onion with a pinch of salt and 1 tbsp water until golden-amber in half the usual time, then sear meat, carrots, and potatoes.",
        detailFa: "پیاز خلالی را با کمی نمک تفت دهید تا سریع طلایی و شیرین شود، سپس مرغ، هویج و سیب‌زمینی را ۲ دقیقه تفت دهید.",
        detailJp: "薄切り玉ねぎに塩少々を振って炒めると短時間で甘みとコクが出ます。お肉と野菜も加えて炒めます。"
      },
      {
        stage: "cook",
        time: "12 min",
        heat: "Low-Medium / جوش ملایم / 弱中火",
        shortEn: "Simmer Until Veggies Are Tender",
        shortFa: "پخت سبزیجات در آب",
        shortJp: "水を加えて野菜が柔らかくなるまで煮る",
        detailEn: "Add water, bring to a boil, skim off any surface foam thoroughly, and simmer partially covered for 12 minutes.",
        detailFa: "آب را اضافه کنید، کف روی قابلمه را کامل بگیرید و ۱۲ دقیقه با حرارت ملایم بپزید تا سیب‌زمینی و هویج نرم شوند.",
        detailJp: "水を加えて沸騰したらアクを丁寧に取り除き、野菜に竹串がスッと通るまで12分ほど煮込みます。"
      },
      {
        stage: "mix",
        time: "2 min",
        heat: "Off / خاموش کردن شعله! / 必ず火を止める",
        shortEn: "Turn Heat OFF to Dissolve Roux",
        shortFa: "خاموش کردن گاز و حل کردن قالب کاری",
        shortJp: "火を止めてカレールウを溶かす",
        detailEn: "Turn the burner completely OFF before dropping in curry roux blocks — roux starches clump if added to boiling liquid!",
        detailFa: "قبل از انداختن قالب‌های کاری حتماً شعله را خاموش کنید تا نشاسته کاری گلوله نشود و کاملاً مخملی حل شود.",
        detailJp: "沸騰したままルウを入れるとダマになるため、必ず一度火を止めてからルウを割り入れて溶かします。"
      },
      {
        stage: "finish",
        time: "4 min",
        heat: "Low / حرارت بسیار کم / 弱火",
        shortEn: "Glossy Simmer with Secret Boosters",
        shortFa: "غلیظ شدن نهایی با کره و سس سویا",
        shortJp: "隠し味を加えてとろみが出るまで煮る",
        detailEn: "Stir in soy sauce, honey, and butter; simmer gently on low 3–4 minutes until velvety thick, and serve half-and-half beside warm rice.",
        detailFa: "سس سویا، عسل و کره را اضافه کنید، ۳ دقیقه روی شعله کم هم بزنید تا غلیظ و براق شود و کنار برنج سرو کنید.",
        detailJp: "隠し味の醤油・はちみつ・バターを加えて弱火で3〜4分とろみがつくまで煮込み、ご飯にかけて完成です。"
      }
    ],
    tips: [
      {
        tag: "Overnight Flavor in 20 Min / طعم جاافتاده یک‌شبه / 一晩寝かせたコクの裏ワザ",
        en: "Adding 1 tsp soy sauce, honey, and a knob of butter at the end gives fresh 20-minute curry the rich umami of 'second-day' curry!",
        fa: "افزودن یک قاشق چای‌خوری سس سویا، کمی عسل و کره در پایان، طعمی جاافتاده مثل کاریِ روز دوم ایجاد می‌کند.",
        jp: "仕上げの「醤油・はちみつ・バター」のちょい足しで、作りたてでも一晩寝かせたような深いコクが出ます。"
      }
    ]
  },
  {
    id: "omurice",
    image: "images/omurice.jpg",
    emoji: "🍳",
    category: "rice",
    titleEn: "Café-Style Fluffy Omelet Rice (Torotoro Omurice)",
    titleFa: "امورایس کافه‌ای؛ برنج مرغ با املت نیم‌بند مخملی",
    titleJp: "洋食屋さんの味！ふわとろ絶品オムライス",
    prepTime: "8 min",
    cookTime: "10 min",
    servings: "2",
    difficulty: "Medium / متوسط / 普通",
    youtubeUrl: "https://www.youtube.com/watch?v=AO5FQXhyjoA",
    tags: ["omurice", "egg", "omelet", "rice", "chicken", "امورایس", "املت", "برنج", "تخم‌مرغ", "オムライス", "卵"],
    ingredientsEn: [
      "350g warm cooked rice",
      "120g chicken thigh (small dice) & 1/4 onion (finely chopped)",
      "3.5 tbsp ketchup + 1 tsp soy sauce + 10g butter (for chicken rice)",
      "Omelet (per plate): 2 eggs + 1 tbsp milk + pinch of salt + 10g butter"
    ],
    ingredientsFa: [
      "۳۵۰ گرم برنج گرم پخته شده",
      "۱۲۰ گرم ران مرغ ریز خرد شده و یک‌چهارم پیاز نگینی",
      "۳.۵ قاشق غذاخوری سس کچاپ + ۱ قاشق چای‌خوری سس سویا + ۱۰ گرم کره",
      "املت رویی (برای هر نفر): ۲ تخم‌مرغ + ۱ قاشق غذاخوری شیر + ۱۰ گرم کره"
    ],
    ingredientsJp: [
      "温かいご飯 350g",
      "鶏もも肉 120g（小さめ角切り）・玉ねぎ 1/4個（みじん切り）",
      "ケチャップ 大さじ3.5・醤油 小さじ1・バター 10g",
      "卵（1人分につき）：卵 2個 ＋ 牛乳 大さじ1 ＋ バター 10g"
    ],
    steps: [
      {
        stage: "cook",
        time: "5 min",
        heat: "Medium-High / تفت سس کچاپ / 中強火",
        shortEn: "Fry Ketchup Before Adding Rice!",
        shortFa: "تفت دادن سس کچاپ قبل از افزودن برنج!",
        shortJp: "ご飯を入れる前にケチャップを炒める",
        detailEn: "Sauté chicken and onion in butter, push aside, and sizzle ketchup + soy sauce directly on the pan for 30 seconds BEFORE tossing in rice so it isn't sour or soggy!",
        detailFa: "مرغ و پیاز را تفت دهید، سپس ابتدا سس کچاپ را ۳۰ ثانیه در تابه سرخ کنید تا ترشی آن گرفته شود و بعد برنج را مخلوط کنید تا شفته نشود.",
        detailJp: "ご飯を入れる前にケチャップを30秒炒めて水分と酸味を飛ばすことで、ベチャッとせず甘みとコクが際立ちます。"
      },
      {
        stage: "prep",
        time: "1 min",
        heat: "Plate / فرم‌دهی برنج / 盛り付け",
        shortEn: "Mold Oval Chicken Rice Mound",
        shortFa: "قالب زدن بیضی برنج در بشقاب",
        shortJp: "チキンライスを楕円形に盛る",
        detailEn: "Mound the savory chicken rice into a neat football/oval shape in the center of each serving plate.",
        detailFa: "برنج مرغ طعم‌دار را به شکل بیضی مرتب در مرکز بشقاب فرم دهید.",
        detailJp: "お皿の中央にチキンライスをラグビーボール型にこんもり盛り付けておきます。"
      },
      {
        stage: "cook",
        time: "90 sec",
        heat: "Medium / تابه نچسب داغ / 中火",
        shortEn: "Scramble Soft-Curd Omelet Blanket",
        shortFa: "پخت سریع املت نیم‌بند کرمی",
        shortJp: "半熟ふわとろ卵を作る",
        detailEn: "Melt butter in a nonstick pan, pour in egg-milk mixture, stir rapidly in circles with chopsticks for 20 seconds while shaking the pan, then stop while top is still glossy-soft.",
        detailFa: "کره را در تابه نچسب ذوب کنید، تخم‌مرغ و شیر را بریزید و ۲۰ ثانیه سریع هم بزنید؛ وقتی سطح آن هنوز براق و نیم‌بند است شعله را خاموش کنید.",
        detailJp: "バターを溶かしたフライパンに卵液を入れ、菜箸で素早く大きく混ぜ、表面がトロトロ半熟のうちに火を止めます。"
      },
      {
        stage: "finish",
        time: "30 sec",
        heat: "Serve / سرو فوری / 仕上げ",
        shortEn: "Drape Over Rice & Drizzle Ketchup",
        shortFa: "کشیدن املت روی برنج و تزیین",
        shortJp: "ライスの上に滑らせてケチャップ",
        detailEn: "Slide the silky omelet blanket right over the chicken rice mound and garnish with a ribbon of ketchup.",
        detailFa: "املت مخملی را به آرامی روی تپه برنج بکشید و با خطی از سس کچاپ تزیین کنید.",
        detailJp: "チキンライスの上に半熟卵を滑らせるようにのせ、ケチャップをかけて完成です。"
      }
    ],
    tips: [
      {
        tag: "Sizzle the Ketchup First / سرخ کردن کچاپ / ケチャップは先に焼く",
        en: "Cooking ketchup directly on the hot skillet evaporates excess vinegar acidity and concentrates tomato umami so your rice stays fluffy!",
        fa: "سرخ کردن کوتاه سس کچاپ قبل از اضافه کردن برنج، اسیدیته تند سرکه را تبخیر کرده و طعم گوجه را کاراملی و خوش‌عطر می‌کند.",
        jp: "ケチャップを直接フライパンで焼き付けることで酸味がまろやかになり、お店のような濃厚チキンライスになります。"
      }
    ]
  },
  {
    id: "yakisoba",
    image: "images/yakisoba.jpg",
    emoji: "🍝",
    category: "soups",
    titleEn: "Street-Festival Savory Japanese Yakisoba",
    titleFa: "یاکی‌سوبا؛ نودل سرخ‌شده ژاپنی با گوشت و سبزیجات ترد",
    titleJp: "麺がモチモチベチャつかない！屋台風ソース焼きそば",
    prepTime: "5 min",
    cookTime: "7 min",
    servings: "2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=Bhtcsj9Qrr4",
    tags: ["yakisoba", "noodles", "stir fry", "cabbage", "نودل", "یاکی‌سوبا", "تفت‌داده", "焼きそば", "麺"],
    ingredientsEn: [
      "2 packs pre-steamed yakisoba noodles",
      "120g thinly sliced pork or chicken",
      "3 cabbage leaves (bite-sized) + 1/3 carrot (julienned) + handful bean sprouts",
      "Sauce: 2.5 tbsp Worcestershire/tonkatsu sauce + 1 tbsp oyster sauce + 1 tsp soy sauce",
      "Aonori seaweed flakes & pickled red ginger (beni shoga)"
    ],
    ingredientsFa: [
      "۲ بسته نودل یاکی‌سوبا (یا نودل تخم‌مرغی پخته و آبکش‌شده)",
      "۱۲۰ گرم گوشت یا مرغ ورقه‌ای نازک",
      "۳ برگ کلم درشت خرد شده + یک‌سوم هویج خلالی",
      "سس یاکی‌سوبا: ۲.۵ قاشق سس ووسترشایر + ۱ قاشق سس اویستر (یا کچاپ) + ۱ قاشق چای‌خوری سس سویا",
      "پیازچه یا زنجبیل ترش برای تزیین"
    ],
    ingredientsJp: [
      "蒸し中華麺（焼きそば麺） 2玉",
      "豚バラ薄切り肉 120g",
      "キャベツ 3枚・にんじん 1/3本・もやし ひとつかみ",
      "特製ソース：ウスター（または中濃）ソース 大さじ2.5・オイスターソース 大さじ1・醤油 小さじ1",
      "青のり・紅しょうが 適量"
    ],
    steps: [
      {
        stage: "cook",
        time: "3 min",
        heat: "Medium-High / برشته کردن نودل / 中強火",
        shortEn: "Sear Noodles Alone First (No Water!)",
        shortFa: "برشته کردن نودل بدون افزودن آب!",
        shortJp: "水を加えず麺だけを先に焼き付ける",
        detailEn: "Microwave chilled noodles 40s to loosen, then sear undisturbed in 1 tsp oil for 2 minutes until lightly golden before removing to a plate — ZERO soggy noodles!",
        detailFa: "نودل‌ها را بدون ریختن آب ۲ دقیقه در تابه کمی برشته کنید و کنار بگذارید؛ ریختن آب نودل را خمیری می‌کند!",
        detailJp: "麺をレンジで40秒温めてほぐし、水を入れずにフライパンで焼き色をつけて一度取り出すと驚くほどモチモチになります。"
      },
      {
        stage: "cook",
        time: "3 min",
        heat: "High / تفت سریع سبزیجات / 強火",
        shortEn: "Stir-Fry Meat & Crisp Veggies",
        shortFa: "تفت تند گوشت و سبزیجات",
        shortJp: "お肉と野菜をシャキッと炒める",
        detailEn: "Stir-fry meat in the hot skillet until browned, toss in carrot and cabbage for 90 seconds so veggies stay crisp-tender.",
        detailFa: "گوشت را روی شعله تند تفت دهید و هویج و کلم را فقط ۹۰ ثانیه تفت دهید تا بافت ترد خود را حفظ کنند.",
        detailJp: "強火でお肉を炒め、にんじん・キャベツを加えて水分が出ないよう手早くシャキッと炒めます。"
      },
      {
        stage: "finish",
        time: "1 min",
        heat: "High / کاراملی کردن سس / 強火で香ばしく",
        shortEn: "Toss Noodles & Sizzle Sauce on Pan Edge",
        shortFa: "افزودن نودل و سس از لبه داغ تابه",
        shortJp: "麺を戻してソースを焦がし絡める",
        detailEn: "Return seared noodles, pour sauce around the hot pan rim so it sizzles smoky and fragrant, toss 30 seconds, and plate.",
        detailFa: "نودل برشته را برگردانید، سس را روی لبه داغ تابه بریزید تا عطر دودی آزاد کند و ۳۰ ثانیه مخلوط کنید.",
        detailJp: "麺を戻し入れ、鍋肌にソースをジュワッと当てて香ばしさを出してから全体をサッと絡めます。"
      }
    ],
    tips: [
      {
        tag: "Never Steam with Water / نریختن آب روی نودل / 麺をほぐす水は不要",
        en: "Packet instructions tell you to add water to loosen noodles, which makes them mushy — warming 40s first and pan-searing gives true street-stall chew!",
        fa: "برخلاف دستور روی بسته‌ها، ریختن آب نودل را شفته می‌کند؛ برشته کردن مستقیم در تابه راز بافت کشسان یاکی‌سوبای خیابانی است.",
        jp: "袋の裏に書いてある「水を入れてほぐす」をやめ、レンジ加熱＋焼き付けにすることで屋台の香ばしい麺になります。"
      }
    ]
  },
  {
    id: "teriyaki-salmon",
    image: "images/teriyaki-salmon.jpg",
    emoji: "🐟",
    category: "rice",
    titleEn: "Glossy Butter-Soy Teriyaki Salmon Rice Bowl",
    titleFa: "کاسه برنج و سالمون تریاکی با کره و سس سویا",
    titleJp: "ふっくら香ばしい！鮭のバター醤油照り焼き丼",
    prepTime: "5 min",
    cookTime: "8 min",
    servings: "2",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=S6DVWpnzPb0",
    tags: ["salmon", "fish", "teriyaki", "rice", "donburi", "سالمون", "ماهی", "برنج", "تریاکی", "鮭", "照り焼き"],
    ingredientsEn: [
      "2 fresh (unsalted) salmon fillets",
      "1 tbsp flour for light dusting",
      "Glaze: 1.5 tbsp soy sauce + 1.5 tbsp mirin + 1 tbsp sake + 1.5 tsp sugar",
      "10g butter + toasted white sesame seeds",
      "2 bowls warm steamed rice & blanched spinach or broccoli"
    ],
    ingredientsFa: [
      "۲ تکه فیله ماهی سالمون تازه",
      "۱ قاشق غذاخوری آرد سفید (لایه نازک)",
      "سس تریاکی: ۱.۵ قاشق سس سویا + ۱.۵ قاشق میرین + ۱ قاشق آب + ۱.۵ قاشق چای‌خوری شکر",
      "۱۰ گرم کره + کنجد سفید بوداده",
      "۲ کاسه برنج گرم و اسفناج یا بروکلی بخارپز"
    ],
    ingredientsJp: [
      "生鮭（甘塩ではなく生鮭） 2切れ",
      "薄力粉 大さじ1",
      "照り焼きダレ：醤油 大さじ1.5・みりん 大さじ1.5・酒 大さじ1・砂糖 小さじ1.5",
      "バター 10g・白いりごま 適量",
      "温かいご飯 2杯分・添え野菜"
    ],
    steps: [
      {
        stage: "prep",
        time: "4 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Pat Salmon Dry & Dust Flour",
        shortFa: "گرفتن رطوبت ماهی و آردپاشی",
        shortJp: "水気を拭いて薄力粉をまぶす",
        detailEn: "Sprinkle a tiny pinch of salt on salmon for 3 minutes, wipe away released moisture (eliminates fishiness!), and dust lightly with flour.",
        detailFa: "کمی نمک به سالمون بزنید و بعد از ۳ دقیقه رطوبت روی آن را با دستمال بگیرید تا هیچ بوی زخمی نماند، سپس آردپاشی ملایم کنید.",
        detailJp: "鮭に軽く塩を振って出た水分を拭き取ることで臭みが完全に消え、薄力粉が旨味を閉じ込めます。"
      },
      {
        stage: "cook",
        time: "5 min",
        heat: "Medium / حرارت متوسط / 中火",
        shortEn: "Sear Golden on Both Sides",
        shortFa: "سرخ کردن ملایم دو طرف فیله",
        shortJp: "両面をこんがり焼く",
        detailEn: "Sear salmon skin/presentation-side down in 1 tsp oil for 3 minutes until golden, flip gently, and cook 2 more minutes.",
        detailFa: "فیله‌ها را در تابه با کمی روغن هر طرف حدود ۲.۵ تا ۳ دقیقه سرخ کنید تا طلایی و لطیف بپزد.",
        detailJp: "フライパンに油を熱して片面3分、裏返して2分焼き、身が崩れないよう優しく火を通します。"
      },
      {
        stage: "finish",
        time: "2 min",
        heat: "Low-Medium / لعاب با کره / バター照り仕上げ",
        shortEn: "Glaze with Teriyaki & Butter over Rice",
        shortFa: "غلیظ کردن سس با کره و سرو روی برنج",
        shortJp: "タレとバターを絡めて丼にする",
        detailEn: "Wipe excess oil from pan, add teriyaki sauce and butter, spoon glossy glaze over salmon for 60 seconds, place on warm rice, and sprinkle sesame.",
        detailFa: "روغن اضافه تابه را پاک کنید، سس و کره را بیفزایید تا براق شود، فیله را روی برنج گرم بگذارید و کنجد بپاشید.",
        detailJp: "余分な油を拭いてからタレとバターを加え、ツヤツヤに絡めて温かいご飯にのせ白ごまを振ります。"
      }
    ],
    tips: [
      {
        tag: "Wipe Fish Moisture / گرفتن رطوبت سطح ماهی / 水分拭き取りで臭みゼロ",
        en: "All fishy odor lives in the surface moisture that beads up on raw fillets — blotting it dry with a paper towel makes salmon taste clean and sweet.",
        fa: "بوی زخم ماهی در قطرات رطوبت سطح فیله خام جمع می‌شود؛ خشک کردن آن با دستمال کاغذی طعم ماهی را فوق‌العاده لطیف می‌کند.",
        jp: "魚の表面に出る水分に臭みの原因があるため、焼く前にキッチンペーパーで拭き取るだけで驚くほど美味しくなります。"
      }
    ]
  },
  {
    id: "potato-salad",
    image: "images/potato-salad.jpg",
    emoji: "🥗",
    category: "sides",
    titleEn: "Creamy Delicatessen Japanese Potato Salad (Potesara)",
    titleFa: "سالاد سیب‌زمینی و تخم‌مرغ خامه‌ای ژاپنی (پوته‌سارا)",
    titleJp: "デパ地下の味！極上クリーミーポテトサラダ",
    prepTime: "10 min",
    cookTime: "12 min",
    servings: "3–4",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=n-VkqYCwppc",
    tags: ["potato salad", "potato", "salad", "egg", "side", "سالاد", "سیب‌زمینی", "پیش‌غذا", "ポテトサラダ", "ポテサラ"],
    ingredientsEn: [
      "3 medium potatoes (approx. 400g), peeled & quartered",
      "1 Japanese/Persian cucumber (thinly sliced, salted & squeezed dry)",
      "1/3 carrot (thinly sliced) & 2 slices diced ham or 2 boiled eggs",
      "Hot-potato seasoning: 2 tsp rice vinegar + 1/2 tsp sugar + pinch of salt",
      "4 tbsp Japanese mayonnaise (Kewpie) + black pepper"
    ],
    ingredientsFa: [
      "۳ عدد سیب‌زمینی متوسط پوست‌کنده و خرد شده",
      "۱ عدد خیار ورقه‌ای نازک (نمک‌زده و کاملاً آب‌گرفته)",
      "یک‌سوم هویج نازک پخته و ۲ عدد تخم‌مرغ آب‌پز خرد شده",
      "چاشنی سیب‌زمینی داغ: ۲ قاشق چای‌خوری سرکه ملایم + نصف قاشق چای‌خوری شکر + کمی نمک",
      "۴ قاشق غذاخوری سس مایونز + فلفل سیاه"
    ],
    ingredientsJp: [
      "じゃがいも 3個（約400g）",
      "きゅうり 1本（薄切りにして塩もみ・しっかり絞る）",
      "にんじん 1/3本・ゆで卵 2個（またはハム）",
      "下味（熱いうちに）：酢 小さじ2・砂糖 小さじ1/2・塩 少々",
      "マヨネーズ 大さじ4・黒こしょう"
    ],
    steps: [
      {
        stage: "cook",
        time: "12 min",
        heat: "Cold-Water Boil / پخت از آب سرد / 水から茹でる",
        shortEn: "Boil Potatoes & Dry Over Flame",
        shortFa: "پخت از آب سرد و تبخیر رطوبت",
        shortJp: "水から茹でて粉ふきいもにする",
        detailEn: "Boil potatoes starting from cold salted water until fork-tender, drain, then shake in the hot pot 30 seconds until powdery dry.",
        detailFa: "سیب‌زمینی را از آب سرد بجوشانید تا نرم شود، آبکش کنید و ۳۰ ثانیه در قابلمه گرم تکان دهید تا بخار اضافه خارج و پودری شود.",
        detailJp: "水からじっくり茹でて湯切りした後、鍋を火にかけて水分を飛ばす「粉ふき」にすると水っぽくなりません。"
      },
      {
        stage: "mix",
        time: "2 min",
        heat: "Hot Mash / طعم‌دهی داغ / 熱いうちに下味",
        shortEn: "Season Piping-Hot Potatoes First",
        shortFa: "افزودن سرکه و نمک تا داغ است (نه مایونز!)",
        shortJp: "熱いうちに酢と砂糖で下味をつけ冷ます",
        detailEn: "Coarsely mash hot potatoes with vinegar, sugar, and salt right away, then let cool completely BEFORE touching mayonnaise!",
        detailFa: "تا سیب‌زمینی داغ است سرکه، شکر و نمک را با آن له کنید و بگذارید کاملاً خنک شود (مایونز در گرما روغن می‌اندازد!).",
        detailJp: "熱いうちに酢・砂糖・塩で下味をつけ、しっかり冷ましてからマヨネーズを入れるのが分離させない鉄則です。"
      },
      {
        stage: "finish",
        time: "3 min",
        heat: "Cool / مخلوط خنک / 冷めてから和える",
        shortEn: "Fold in Squeezed Cucumber, Egg & Mayo",
        shortFa: "افزودن خیار آب‌گرفته، تخم‌مرغ و مایونز",
        shortJp: "具材とマヨネーズで和える",
        detailEn: "Once cool, fold in tightly squeezed cucumber, carrot, chunky boiled egg, and mayonnaise; finish with cracked black pepper.",
        detailFa: "پس از خنک شدن، خیار کاملاً فشرده‌شده، هویج، تخم‌مرغ خرد شده و مایونز را اضافه کرده با فلفل سیاه سرو کنید.",
        detailJp: "粗熱が取れたら水気を固く絞ったきゅうり・ゆで卵・マヨネーズをさっくり和えて完成です。"
      }
    ],
    tips: [
      {
        tag: "Cool Before Mayo / خنک کردن قبل از مایونز / 冷ましてからマヨネーズ",
        en: "Adding mayonnaise to hot potatoes melts the emulsion into oily grease — cooling after vinegar seasoning keeps potesara cloud-creamy!",
        fa: "اضافه کردن مایونز به سیب‌زمینی داغ باعث بریدن سس و چرب شدن سالاد می‌شود؛ خنک کردن کامل راز بافت خامه‌ای فروشگاه‌های ژاپن است.",
        jp: "温かいままマヨネーズを入れると油分が分離してベタつきます。下味をつけて冷ますだけでデパ地下の味に！"
      }
    ]
  },
  {
    id: "kinpira-gobo",
    image: "images/kinpira-gobo.jpg",
    emoji: "🥕",
    category: "sides",
    titleEn: "Glossy Sesame Braised Carrot & Root (Kinpira)",
    titleFa: "کینپیرا؛ هویج و ریشه ترد تفت‌داده با سس کنجد و سویا",
    titleJp: "シャキシャキ常備菜！絶品きんぴらごぼう",
    prepTime: "7 min",
    cookTime: "6 min",
    servings: "3–4",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=51MsCD8Xewc",
    tags: ["kinpira", "carrot", "burdock", "sesame", "side", "vegan", "هویج", "کنجد", "پیش‌غذا", "گیاهی", "きんぴらごぼう", "副菜"],
    ingredientsEn: [
      "150g burdock root (gobo) or lotus root/celery + 1 medium carrot, julienned into matchsticks",
      "1 tbsp toasted sesame oil",
      "Glaze: 2 tbsp soy sauce + 2 tbsp mirin + 1 tbsp sake + 1.5 tsp sugar",
      "1 tbsp toasted white sesame seeds & optional pinch of chili flakes"
    ],
    ingredientsFa: [
      "۲ عدد هویج بزرگ + ۱۵۰ گرم ریشه گوبو (یا کرفس ترد / سیب‌زمینی خلالی نازک چوب‌کبریتی)",
      "۱ قاشق غذاخوری روغن کنجد",
      "سس براق: ۲ قاشق سس سویا + ۲ قاشق میرین + ۱ قاشق آب + ۱.۵ قاشق چای‌خوری شکر",
      "۱ قاشق غذاخوری کنجد سفید بوداده و کمی پرک فلفل قرمز"
    ],
    ingredientsJp: [
      "ごぼう 1本（150g）・にんじん 1本（細切り）",
      "ごま油 大さじ1",
      "黄金比ダレ：醤油 大さじ2・みりん 大さじ2・酒 大さじ1・砂糖 小さじ1.5",
      "白いりごま 大さじ1（お好みで鷹の爪）"
    ],
    steps: [
      {
        stage: "prep",
        time: "5 min",
        heat: "No Heat / بدون حرارت / 加熱なし",
        shortEn: "Julienne Into Matchsticks",
        shortFa: "خلالی کردن باریک و یکدست",
        shortJp: "均一な細切りにする",
        detailEn: "Cut vegetables into uniform matchsticks (rinse burdock only 30 seconds — over-soaking washes away earthy aroma and polyphenols!).",
        detailFa: "سبزیجات را به شکل چوب‌کبریتی یکدست برش بزنید تا هم‌زمان و ترد بپزند.",
        detailJp: "ごぼうは水にさらしすぎると風味が逃げるためサッと洗う程度にし、にんじんと太さを揃えて細切りにします。"
      },
      {
        stage: "cook",
        time: "3 min",
        heat: "Medium-High / تفت با روغن کنجد / 中強火",
        shortEn: "Stir-Fry Crisp in Sesame Oil",
        shortFa: "تفت دادن در روغن کنجد",
        shortJp: "ごま油で香りよく炒める",
        detailEn: "Sauté matchsticks in fragrant sesame oil over medium-high heat for 3 minutes until slightly pliable yet still crisp.",
        detailFa: "خلال‌ها را ۳ دقیقه در روغن کنجد روی حرارت نسبتاً بالا تفت دهید تا کمی انعطاف‌پذیر اما کاملاً ترد بمانند.",
        detailJp: "ごま油で3分ほど炒め、しんなりしつつもシャキシャキ感が残る状態にします。"
      },
      {
        stage: "finish",
        time: "3 min",
        heat: "Medium-High / تبخیر کامل سس / 汁気を飛ばす",
        shortEn: "Reduce Glaze Dry & Toss Sesame",
        shortFa: "تبخیر کامل سس تا براق شدن و افزودن کنجد",
        shortJp: "タレを煮詰めて白ごまを振る",
        detailEn: "Add soy-mirin-sugar glaze, toss continuously until almost all liquid reduces into a shiny coat, and shower with toasted sesame seeds.",
        detailFa: "سس را اضافه کرده مدام هم بزنید تا آب آن کاملاً تبخیر و براق شود، سپس کنجد فراوان بپاشید.",
        detailJp: "調味料を加えて汁気がほぼなくなるまで照りよく炒め煮にし、仕上げに白ごまをたっぷり絡めます。"
      }
    ],
    tips: [
      {
        tag: "Meal-Prep Champion / ماندگاری عالی در یخچال / 作り置きに最適",
        en: "Reducing the glaze completely dry concentrates flavor and lets Kinpira stay crisp in the fridge for 4–5 days for quick bento lunches!",
        fa: "تبخیر کامل آبِ سس باعث می‌شود کینپیرا تا ۴–۵ روز در یخچال ترد و خوش‌طعم بماند؛ یک پیش‌غذای آماده عالی برای طول هفته.",
        jp: "汁気をしっかり飛ばして仕上げることで味がぼやけず、冷蔵庫で4〜5日美味しく保存できる定番常備菜になります。"
      }
    ]
  },
  {
    id: "spinach-gomaae",
    image: "images/spinach-gomaae.jpg",
    emoji: "🥬",
    category: "sides",
    titleEn: "5-Minute Emerald Spinach in Rich Toasted Sesame (Goma-ae)",
    titleFa: "اسفناج زمردی با سس غلیظ کنجد بوداده (گوماآئه ۵ دقیقه‌ای)",
    titleJp: "色鮮やか水っぽくならない！ほうれん草の胡麻和え",
    prepTime: "3 min",
    cookTime: "2 min",
    servings: "2–3",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=Hgk4ntAqUYE",
    tags: ["spinach", "sesame", "gomaae", "healthy", "side", "vegan", "اسفناج", "کنجد", "سالم", "پیش‌غذا", "ほうれん草", "胡麻和え"],
    ingredientsEn: [
      "1 bunch (200g) fresh spinach",
      "Sesame dressing: 3 tbsp freshly ground toasted white sesame + 1 tbsp soy sauce + 1 tbsp sugar (or honey) + 1 tsp mirin/dashi"
    ],
    ingredientsFa: [
      "۲۰۰ گرم اسفناج تازه",
      "سس کنجد: ۳ قاشق غذاخوری کنجد سفید بوداده نیم‌کوب + ۱ قاشق سس سویا + ۱ قاشق شکر یا عسل + ۱ قاشق چای‌خوری عصاره/آب"
    ],
    ingredientsJp: [
      "ほうれん草 1束（200g）",
      "胡麻衣：白すりごま 大さじ3・醤油 大さじ1・砂糖 大さじ1・だし汁（またはみりん） 小さじ1"
    ],
    steps: [
      {
        stage: "cook",
        time: "45 sec",
        heat: "Boiling Water / بلانچ سریع / さっと塩茹で",
        shortEn: "Blanch Stems First 30s, Leaves 15s",
        shortFa: "بلانچ ۴۵ ثانیه‌ای و شوک آب سرد",
        shortJp: "茎から30秒＋葉15秒茹でて急冷",
        detailEn: "Hold spinach upright into salted boiling water so stems cook 30s first, drop leaves in for just 15s, then plunge straight into cold water to lock emerald green!",
        detailFa: "ابتدا ساقه اسفناج را ۳۰ ثانیه و برگ‌ها را فقط ۱۵ ثانیه در آب جوش بزنید و فوراً وارد آب یخ کنید تا سبز زمردی بماند.",
        detailJp: "沸騰した塩湯に茎を30秒つけ、葉を沈めて15秒だけ茹でてすぐ冷水にとると鮮やかな緑色が保てます。"
      },
      {
        stage: "prep",
        time: "2 min",
        heat: "No Heat / آب‌گیری دو مرحله‌ای / 醤油洗い",
        shortEn: "Squeeze Dry & 'Soy-Wash' Trick",
        shortFa: "فشردن کامل آب اسفناج",
        shortJp: "しっかり絞って4cmに切る",
        detailEn: "Squeeze spinach firmly into a log, slice into 4cm lengths, and squeeze ONCE MORE in a paper towel (plus 2 drops soy sauce) so dressing never turns watery.",
        detailFa: "اسفناج را محکم بفشارید، ۴ سانتی برش بزنید و یک‌بار دیگر با دستمال آب آن را کامل بگیرید تا سس کنجد اصلاً آب نیندازد.",
        detailJp: "切ってからもう一度キッチンペーパーで水気を絞る（または醤油数滴で醤油洗いする）と絶対に水っぽくなりません。"
      },
      {
        stage: "finish",
        time: "1 min",
        heat: "Toss / سرو تازه / 直前に和える",
        shortEn: "Toss in Fragrant Ground Sesame",
        shortFa: "آغشته کردن به سس کنجد کوبیده",
        shortJp: "すりごま衣でふんわり和える",
        detailEn: "Mix ground sesame, soy sauce, and sugar into a thick fragrant paste and toss with spinach right before serving.",
        detailFa: "کنجد بوداده نیم‌کوب، سس سویا و شکر را ترکیب کنید و دقیقاً قبل از سرو با اسفناج مخلوط نمایید.",
        detailJp: "食べる直前にすりごま衣とふんわり和えることで、ごまの香ばしさが最大限に引き立ちます。"
      }
    ],
    tips: [
      {
        tag: "Squeeze Twice After Cutting / آب‌گیری دوباره بعد از برش / 切った後にもう一度絞る",
        en: "Cutting blanched spinach opens the stems and releases hidden water — squeezing a second time after slicing keeps Goma-ae rich and thick!",
        fa: "برش زدن اسفناج پخته باعث خروج آب پنهان ساقه‌ها می‌شود؛ فشردن مجدد بعد از خرد کردن راز غلیظ ماندن سس کنجد است.",
        jp: "切った断面からさらに水分が出るため、カットした後にもう一度絞るひと手間で仕上がりが劇的に変わります。"
      }
    ]
  },
  {
    id: "purin",
    image: "images/purin.jpg",
    emoji: "🍮",
    category: "sweets",
    titleEn: "Silky Retro Café Caramel Custard Pudding (Purin)",
    titleFa: "پودینگ کارامل ابریشمی به سبک کافه‌های کلاسیک توکیو (پورین)",
    titleJp: "すが入らない！喫茶店のなめらかカスタードプリン",
    prepTime: "10 min",
    cookTime: "15 min (+ chill)",
    servings: "3–4 cups",
    difficulty: "Medium / متوسط / 普通",
    youtubeUrl: "https://www.youtube.com/watch?v=mlnh1vM3lpc",
    tags: ["pudding", "purin", "caramel", "custard", "egg", "dessert", "پودینگ", "کرم کارامل", "دسر", "تخم‌مرغ", "プリン", "カスタードプリン"],
    ingredientsEn: [
      "Caramel: 3 tbsp sugar + 1 tbsp water (+ 1 tbsp hot water at the end)",
      "Custard: 2 whole eggs + 1 egg yolk",
      "250ml whole milk + 3.5 tbsp sugar + 1/2 tsp vanilla extract"
    ],
    ingredientsFa: [
      "سس کارامل: ۳ قاشق غذاخوری شکر + ۱ قاشق آب (+ ۱ قاشق آب جوش در پایان)",
      "مایه پودینگ: ۲ تخم‌مرغ کامل + ۱ زرده تخم‌مرغ",
      "۲۵۰ میلی‌لیتر شیر پرچرب + ۳.۵ قاشق غذاخوری شکر + نصف قاشق چای‌خوری وانیل"
    ],
    ingredientsJp: [
      "カラメル：砂糖 大さじ3 ＋ 水 大さじ1（仕上げにお湯 大さじ1）",
      "プリン液：全卵 2個 ＋ 卵黄 1個分",
      "牛乳 250ml・砂糖 大さじ3.5・バニラエッセンス 少々"
    ],
    steps: [
      {
        stage: "cook",
        time: "4 min",
        heat: "Medium / تهیه کارامل کهربایی / 中火",
        shortEn: "Swirl Amber Caramel & Pour in Cups",
        shortFa: "تهیه کارامل کهربایی کف قالب‌ها",
        shortJp: "ほろ苦カラメルを作って器へ",
        detailEn: "Boil sugar and 1 tbsp water WITHOUT stirring (just swirl the pan) until deep amber, turn off heat, carefully splash in 1 tbsp hot water, and divide into ramekins.",
        detailFa: "شکر و آب را بدون قاشق زدن (فقط با چرخش تابه) تا رنگ کهربایی بجوشانید، شعله را خاموش کرده ۱ قاشق آب جوش بریزید و کف فنجان‌ها پخش کنید.",
        detailJp: "鍋をゆすりながら濃い飴色になるまで加熱し、火を止めてお湯を加え（ハネ注意）、プリンの器の底に流します。"
      },
      {
        stage: "mix",
        time: "4 min",
        heat: "Warm Milk 50°C / شیر ولرم و صافی / 50℃の牛乳＋2回こす",
        shortEn: "Whisk Warm Milk into Eggs & Strain Twice",
        shortFa: "افزودن شیر ولرم به تخم‌مرغ و صاف کردن",
        shortJp: "泡立てずに混ぜて茶こしで2回こす",
        detailEn: "Dissolve sugar in warm (50°C, not hot!) milk, stream gently into lightly beaten eggs + vanilla without creating foam, and strain twice through a fine mesh.",
        detailFa: "شکر را در شیر ولرم حل کنید، آرام به تخم‌مرغ بدون کف زدن اضافه کنید و حتماً ۲ بار از صافی ریز رد نمایید.",
        detailJp: "泡立てないよう静かに混ぜて茶こしで2回こすことで、気泡のないシルクのような口当たりになります。"
      },
      {
        stage: "cook",
        time: "12 min",
        heat: "Gentle Stovetop Steam / بخارپز ملایم بدون فر / フライパン極弱火蒸し",
        shortEn: "Steam Gently in Towel-Lined Pan",
        shortFa: "بخارپز ملایم در تابه بدون نیاز به فر",
        shortJp: "布巾を敷いたフライパンで極弱火蒸し",
        detailEn: "Cover cups with foil, place on a folded paper towel in a skillet with 2cm simmering water, cover, and steam on VERY LOW heat 10–12 minutes, then rest 10m off-heat.",
        detailFa: "روی قالب‌ها فویل بکشید، کف تابه دستمال بگذارید و با ۲ سانت آب روی شعله بسیار کم ۱۰ دقیقه بخارپز کنید و ۱۰ دقیقه با شعله خاموش استراحت دهید.",
        detailJp: "フライパンの底にペーパーを敷いてお湯を張り、極弱火10分＋火を止めて余熱10分で「す」が入らず完璧に固まります。"
      },
      {
        stage: "finish",
        time: "2 hrs chill",
        heat: "Chill / یخچال و برگرداندن / しっかり冷やす",
        shortEn: "Chill Cold & Unmold onto Plate",
        shortFa: "خنک کردن در یخچال و برگرداندن",
        shortJp: "冷蔵庫で冷やしてお皿に出す",
        detailEn: "Chill thoroughly in the fridge at least 2 hours, run a thin knife gently along the rim, and invert onto a dessert plate.",
        detailFa: "حداقل ۲ ساعت در یخچال خنک کنید، دور قالب را با کارد آزاد کرده و در بشقاب برگردانید تا کارامل طلایی جاری شود.",
        detailJp: "冷蔵庫で2時間以上冷やし、竹串でフチを一周させてからお皿にひっくり返します。"
      }
    ],
    tips: [
      {
        tag: "Paper Towel Under Cups / دستمال کف تابه بخار / 底にペーパーを敷く",
        en: "Placing a folded kitchen towel under the pudding cups insulates them from direct bottom boiling so zero ugly air holes ('su') ever form!",
        fa: "گذاشتن یک لایه دستمال زیر قالب‌ها در تابه مانع انتقال حرارت مستقیم جوش به کف پودینگ می‌شود و بافت را ۱۰۰٪ یکدست و بدون حفره نگه می‌دارد.",
        jp: "フライパンの底にキッチンペーパーを敷くことで直接の沸騰熱が伝わらず、失敗ゼロのなめらかプリンになります。"
      }
    ]
  },
  {
    id: "basque-cheesecake",
    image: "images/basque-cheesecake.jpg",
    emoji: "🍰",
    category: "sweets",
    titleEn: "4-Ingredient Creamy Basque Burnt Cheesecake",
    titleFa: "چیزکیک باسک کاراملی و خامه‌ای (فقط با ۴ ماده اصلی)",
    titleJp: "混ぜて焼くだけ！濃厚とろけるバスクチーズケーキ",
    prepTime: "10 min",
    cookTime: "25 min (+ chill)",
    servings: "6 slices (15cm pan)",
    difficulty: "Easy / آسان / 簡単",
    youtubeUrl: "https://www.youtube.com/watch?v=UcFLOF-HzKs",
    tags: ["cheesecake", "basque", "cake", "cream cheese", "dessert", "چیزکیک", "کیک", "دسر", "پنیر خامه‌ای", "バスクチーズケーキ", "チーズケーキ"],
    ingredientsEn: [
      "200g cream cheese, softened at room temperature",
      "65g granulated sugar",
      "2 large eggs (room temperature)",
      "180ml heavy whipping cream + 1 tbsp cornstarch or cake flour"
    ],
    ingredientsFa: [
      "۲۰۰ گرم پنیر خامه‌ای نرم‌شده در دمای محیط",
      "۶۵ گرم شکر (حدود ۵ قاشق غذاخوری)",
      "۲ عدد تخم‌مرغ همدمای محیط",
      "۱۸۰ میلی‌لیتر خامه صبحانه یا خامه قنادی مایع + ۱ قاشق غذاخوری نشاسته ذرت یا آرد"
    ],
    ingredientsJp: [
      "クリームチーズ（常温に戻す） 200g",
      "砂糖 65g",
      "卵（常温） 2個",
      "生クリーム 180ml ＋ 薄力粉（またはコーンスターチ） 大さじ1"
    ],
    steps: [
      {
        stage: "prep",
        time: "2 min",
        heat: "Preheat 230°C / کاغذ روغنی خیس‌خورده / 230℃予熱",
        shortEn: "Crumple Wet Parchment into Cake Tin",
        shortFa: "ترفند خیس و مچاله کردن کاغذ روغنی",
        shortJp: "クッキングシートを濡らして敷く",
        detailEn: "Crumple parchment paper into a ball, wet lightly under the tap, wring dry, and press seamlessly into a 15cm round cake tin; preheat oven to 230°C.",
        detailFa: "کاغذ روغنی را مچاله و کمی مرطوب کنید و آب آن را بگیرید تا مثل پارچه نرم داخل قالب ۱۵ سانتی بنشیند؛ فر را روی ۲۳۰ درجه گرم کنید.",
        detailJp: "クッキングシートを丸めて水で濡らし絞ってから型に敷くと、隙間なく綺麗にフィットして焼き上がりの側面も美しくなります。"
      },
      {
        stage: "mix",
        time: "6 min",
        heat: "One Bowl / هم زدن تک‌ظرفی / ワンボウルで混ぜる",
        shortEn: "Whisk Cream Cheese, Eggs & Cream Smooth",
        shortFa: "مخلوط کردن یکدست مواد در یک کاسه",
        shortJp: "順番に滑らかに混ぜ合わせる",
        detailEn: "Cream softened cheese and sugar until silky, whisk in eggs one at a time, sift in 1 tbsp cornstarch/flour, and stir in heavy cream gently.",
        detailFa: "پنیر نرم و شکر را کرمی کنید، تخم‌مرغ‌ها را یکی‌یکی هم بزنید، نشاسته الک‌شده و در پایان خامه را به آرامی مخلوط نمایید.",
        detailJp: "クリームチーズと砂糖を練り、卵を1個ずつ混ぜ、粉をふるい入れて最後に生クリームを加えて滑らかにします。"
      },
      {
        stage: "cook",
        time: "24 min",
        heat: "230°C High Bake / پخت با دمای بالا / 230℃高温焼き",
        shortEn: "Bake High Until Deeply Caramelized & Jiggly",
        shortFa: "پخت با حرارت بالا تا سطح کاراملی و مرکز لرزان",
        shortJp: "230℃で表面を香ばしく焦がし焼く",
        detailEn: "Pour into lined tin, tap air bubbles out, and bake at 230°C for 22–25 minutes until the top is dark espresso-amber while the center still jiggles like custard!",
        detailFa: "در فر ۲۳۰ درجه ۲۲ تا ۲۵ دقیقه بپزید تا روی آن کاملاً قهوه‌ای کاراملی تیره شود در حالی که مرکز کیک هنوز مثل پودینگ لرزان است.",
        detailJp: "230℃の高温で22〜25分、表面が濃い焦げ茶色になり中央がまだフルフル揺れる状態で取り出すのがとろける秘訣です。"
      },
      {
        stage: "finish",
        time: "6+ hrs chill",
        heat: "Overnight Chill / استراحت در یخچال / 一晩冷やす",
        shortEn: "Cool & Chill Overnight for Custard Core",
        shortFa: "استراحت در یخچال برای بافت کرمی مرکز",
        shortJp: "冷蔵庫でしっかり冷やして完成",
        detailEn: "Cool completely in the tin at room temp, then refrigerate at least 6 hours (or overnight) so the molten center sets into fudgy velvet.",
        detailFa: "پس از خنک شدن در دمای محیط، حداقل ۶ ساعت در یخچال بگذارید تا مرکز نرم آن به بافت خامه‌ای بی‌نظیر برسد.",
        detailJp: "粗熱を取ってから冷蔵庫で一晩冷やすことで、香ばしい焦げ目と濃厚なとろける中心部が完成します。"
      }
    ],
    tips: [
      {
        tag: "Pull Out While Jiggly / خارج کردن وقتی مرکز لرزان است / 中心が揺れるうちに終了",
        en: "Never bake Basque cheesecake until firm in the oven — pulling it out while the middle wobbles ensures that signature molten custard heart once chilled!",
        fa: "هرگز صبر نکنید مرکز چیزکیک داخل فر سفت شود؛ بیرون آوردن در حالت لرزان راز اصلی بافت ذوب‌شونده و خامه‌ای آن پس از سرد شدن است.",
        jp: "オーブンの中で固まるまで焼くとパサつきます。中央がフルフル揺れるくらいで取り出すと冷やした時に感動の口溶けになります。"
      }
    ]
  }
];
