const MENU_ITEMS = [
  {
    id: "csirke-pita",
    cat: "wraps",
    price: "2 190 Ft",
    img: "assets/menu/gyros-sandwich.webp",
    badge: { hu: "Kedvenc", en: "Popular", tr: "Popüler" },
    title: { hu: "Csirke gyros pita", en: "Chicken Gyros Pita", tr: "Tavuk Döner Pide" },
    desc: {
      hu: "Frissen vágott csirkehús, jégsaláta, paradicsom, lilahagyma, joghurtos és csípős szósz meleg pitában.",
      en: "Freshly carved chicken, iceberg lettuce, tomato, red onion, yogurt & hot sauce in warm pita.",
      tr: "Taze kesilmiş tavuk döner, marul, domates, mor soğan, yoğurtlu ve acılı sos sıcak pidede."
    }
  },
  {
    id: "csirke-durum",
    cat: "wraps",
    price: "2 190 Ft",
    img: "assets/menu/adana-durum.webp",
    badge: { hu: "Friss tekercs", en: "Street Favorite", tr: "Lavaş Dürüm" },
    title: { hu: "Csirke gyros tortilla (Dürüm)", en: "Chicken Gyros Dürüm Wrap", tr: "Tavuk Döner Dürüm" },
    desc: {
      hu: "Bőséges csirkehús, roppanós friss zöldségek, lilakáposzta és házi szószok pirított tortillában.",
      en: "Generous grilled chicken, crisp lettuce, red cabbage and house sauces rolled in toasted tortilla.",
      tr: "Bol tavuk döner, taze salata, mor lahana ve özel soslar ince sıcak lavaşta."
    }
  },
  {
    id: "csirke-tal",
    cat: "platters",
    price: "3 790 Ft",
    img: "assets/menu/gyros-plate.webp",
    badge: { hu: "Kiadós tál", en: "Full Platter", tr: "Doyurucu Porsiyon" },
    title: { hu: "Csirke gyros tál", en: "Chicken Gyros Platter", tr: "Porsiyon Tavuk Döner" },
    desc: {
      hu: "Fűszeres csirkehús, friss saláta, köret, meleg pita és külön csomagolt joghurtos + csípős szósz.",
      en: "Seasoned chicken platter served with fresh salad, sides, warm pita and sauces packed on the side.",
      tr: "Baharatlı tavuk döner, taze salata, garnitür, sıcak pide ve yanında soslarıyla tam tabak."
    }
  },
  {
    id: "falafel-pita",
    cat: "platters",
    price: "2 090 Ft",
    img: "assets/menu/falafel-sandwich.webp",
    badge: { hu: "Vegetáriánus", en: "Vegetarian", tr: "Vejetaryen" },
    title: { hu: "Falafel pita", en: "Crispy Falafel Pita", tr: "Çıtır Falafel Pide" },
    desc: {
      hu: "Kívül ropogós csicseriborsó-golyók friss zöldségekkel és krémes joghurtos szósszal meleg pitában.",
      en: "Golden chickpea falafel balls with fresh vegetables and creamy yogurt sauce in warm pita.",
      tr: "Altın rengi çıtır nohut köfteleri, taze sebzeler ve yoğurtlu sos ile sıcak pidede."
    }
  },
  {
    id: "falafel-durum",
    cat: "wraps",
    price: "2 090 Ft",
    img: "assets/menu/falafel-sandwich.webp",
    badge: { hu: "Könnyű választás", en: "Vegan-Friendly", tr: "Hafif Seçim" },
    title: { hu: "Falafel tortilla", en: "Falafel Dürüm Wrap", tr: "Falafel Dürüm" },
    desc: {
      hu: "Aranybarnára sült fűszeres falafel friss salátával és szószokkal puha tortilla tekercsben.",
      en: "Spiced chickpea falafel wrapped with crunchy vegetables and house dressings in soft flatbread.",
      tr: "Baharatlı falafel, taze yeşillik ve soslarla yumuşak lavaş dürüm içinde."
    }
  },
  {
    id: "falafel-tal",
    cat: "platters",
    price: "3 490 Ft",
    img: "assets/menu/falafel-plate.webp",
    badge: { hu: "Vegetáriánus tál", en: "Veggie Platter", tr: "Vejetaryen Tabak" },
    title: { hu: "Falafel tál", en: "Falafel Platter", tr: "Falafel Porsiyon" },
    desc: {
      hu: "Ropogós falafel tál friss zöldségágyon, körettel, meleg pitával és választható szószokkal.",
      en: "Hearty falafel platter with crisp seasonal salad, sides, warm pita and signature sauces.",
      tr: "Çıtır falafel köfteleri, taze salata, garnitür, sıcak pide ve özel soslarla."
    }
  },
  {
    id: "baklava",
    cat: "desserts",
    price: "1 390 Ft",
    img: "assets/menu/baklava.webp",
    badge: { hu: "Antalya klasszikus", en: "Turkish Classic", tr: "Geleneksel Tatlı" },
    title: { hu: "Baklava (Pisztáciás / Diós)", en: "Baklava (Pistachio / Walnut)", tr: "Fıstıklı / Cevizli Baklava" },
    desc: {
      hu: "Roppanós rétestészta rétegek bő pisztáciával vagy dióval, könnyű mézes szirupban.",
      en: "Crisp hand-layered filo pastry generously filled with pistachio or walnut and light syrup.",
      tr: "İnce açılmış çıtır yufka katları, bol Antep fıstığı veya ceviz ve hafif şerbet ile."
    }
  },
  {
    id: "tejberizs",
    cat: "desserts",
    price: "1 290 Ft",
    img: "assets/menu/rice-pudding.webp",
    badge: { hu: "Hagyományos", en: "Oven-Baked", tr: "Fırın Sütlaç" },
    title: { hu: "Tejberizs (Sütlaç)", en: "Turkish Rice Pudding", tr: "Fırın Sütlaç" },
    desc: {
      hu: "Krémes, kemencében pirított török tejberizs egy leheletnyi vaníliával.",
      en: "Silky, caramelized oven-baked Turkish rice pudding lightly scented with vanilla.",
      tr: "Üzeri kızarmış, kremamsı geleneksel Türk fırın sütlacı."
    }
  },
  {
    id: "ayran",
    cat: "desserts",
    price: "600 Ft",
    img: null,
    artLabel: "Ayran · 0.25L",
    badge: { hu: "Frissítő", en: "Chilled", tr: "Soğuk İçecek" },
    title: { hu: "Ayran (0,25 l)", en: "Ayran (0.25L)", tr: "Ayran (0.25L)" },
    desc: {
      hu: "Klasszikus, hidegen tálalt sós török joghurtital — tökéletes párja a gyrosnak.",
      en: "Chilled traditional salted Turkish yogurt drink — the classic match for grilled kebab.",
      tr: "Soğuk servis edilen geleneksel tuzlu yayık ayran — dönerin vazgeçilmezi."
    }
  },
  {
    id: "drinks",
    cat: "desserts",
    price: "690 Ft",
    img: null,
    artLabel: "Cola · Fanta · Víz",
    badge: { hu: "Italok", en: "Cold Drinks", tr: "İçecekler" },
    title: { hu: "Üdítők & Ásványvíz", en: "Soft Drinks & Water", tr: "Meşrubat & Su" },
    desc: {
      hu: "Jéghideg szénsavas üdítők (0,33 l) és szénsavas / mentes ásványvíz (0,5 l).",
      en: "Ice-cold canned sodas (0.33L) and still or sparkling mineral water (0.5L).",
      tr: "Buz gibi kutu içecekler (0.33L) ve maden suyu / doğal su (0.5L)."
    }
  }
];

const I18N = {
  hu: {
    nav_menu: "Étlap",
    nav_about: "Rólunk",
    nav_delivery: "Rendelés",
    nav_visit: "Kapcsolat",
    hero_eyebrow: "BUDAPEST · SZENT ISTVÁN KÖRÚT 22",
    hero_badge: "Nyugati · 2 perc séta",
    hero_title_1: "Török ízek,",
    hero_title_2: "frissen vágva.",
    hero_lead: "Szaftos csirke gyros pitában vagy dürümben, ropogós házi falafel és tradicionális török desszertek a Nagykörút szívében.",
    cta_menu: "Étlap megtekintése",
    cta_wolt: "Rendelés Wolton",
    stat_rating: "Vendégértékelés",
    stat_halal: "Válogatott alapanyagok",
    stat_price: "Pita & Dürüm menü",
    hero_tag: "Mindennap frissen",
    hero_float_text: "Helyben fogyasztás · Elvitel · Wolt",
    about_label: "ANTALYA KONYHÁJA",
    about_title_1: "Hagyományos recept,",
    about_title_2: "gyors kiszolgálás.",
    about_p1: "A Szent István körúton, két percre a Nyugati pályaudvartól minden nap frissen fűszerezett húsból, roppanós zöldségekkel és házi szószokkal készítjük a klasszikus török fogásokat.",
    about_p2: "Legyen szó gyors ebédről munka között, kiadós gyros tálról vagy esti desszertről, nálunk mindig melegen és bőséges adaggal várunk.",
    pillar_1_t: "Friss fűszerezés",
    pillar_1_d: "Naponta pácolt csirkehús, meleg pita és friss tortilla lap.",
    pillar_2_t: "Házi szószok",
    pillar_2_d: "Krémes fokhagymás joghurtszósz és karakteres csípős szósz.",
    pillar_3_t: "Nyugati · 2 perc",
    pillar_3_d: "Gyors személyes átvétel pultnál vagy kiszállítás a Wolton.",
    menu_label: "KÍNÁLATUNK",
    menu_title_1: "Friss ételek",
    menu_title_2: "& árak",
    demo_notice: "Demo előnézet — a végleges verzióra közvetlenül az Antalya Kebab helyszíni ételfotói kerülnek fel.",
    tab_all: "Összes",
    tab_wraps: "Gyros & Dürüm",
    tab_platters: "Tálak & Falafel",
    tab_desserts: "Desszertek & Italok",
    deliv_wolt_tag: "Kiszállítás házhoz",
    deliv_wolt_t: "Rendelj kényelmesen Wolton",
    deliv_wolt_d: "Közvetlen belvárosi kiszállítás a VI., VII. és XIII. kerületbe frissen csomagolva.",
    deliv_wolt_btn: "Megnyitás Wolton",
    deliv_pick_tag: "Közvetlen átvétel",
    deliv_pick_t: "Gyere be a Szent István körútra",
    deliv_pick_d: "Gyors kiszolgálás közvetlenül a pultnál, nulla kiszállítási díjjal.",
    deliv_call_btn: "Hívás most",
    deliv_map_btn: "Útvonal",
    visit_label: "TALÁLJ MEG MINKET",
    visit_title_1: "Szent István",
    visit_title_2: "körút 22.",
    c_addr_k: "Cím",
    c_phone_k: "Telefon",
    c_email_k: "Email",
    c_hours_k: "Elérhetőség",
    c_hours_v: "Hétfő – Vasárnap · Helyben & Wolt",
    visit_gmaps_btn: "Megnyitás Google Térképen",
    footer_note: "Mobilbarát weboldal előnézet · Készült Budapesten",
    dock_call: "Hívás",
    dock_menu: "Étlap",
    dock_wolt: "Wolt",
    card_tap: "Részletek & rendelés →"
  },
  en: {
    nav_menu: "Menu",
    nav_about: "About",
    nav_delivery: "Order",
    nav_visit: "Visit",
    hero_eyebrow: "BUDAPEST · SZENT ISTVÁN KÖRÚT 22",
    hero_badge: "Nyugati · 2 min walk",
    hero_title_1: "Turkish grill,",
    hero_title_2: "carved fresh daily.",
    hero_lead: "Juicy chicken gyros in warm pita or dürüm wrap, crispy homemade falafel and traditional Turkish desserts steps from Nyugati.",
    cta_menu: "Explore Menu",
    cta_wolt: "Order on Wolt",
    stat_rating: "Guest Rating",
    stat_halal: "Selected Ingredients",
    stat_price: "Pita & Dürüm Wraps",
    hero_tag: "Fresh every hour",
    hero_float_text: "Dine-in · Takeaway · Wolt",
    about_label: "ANTALYA KITCHEN",
    about_title_1: "Traditional recipes,",
    about_title_2: "fast counter service.",
    about_p1: "Two minutes from Nyugati railway station on Szent István körút, we prepare classic Turkish gyros, platters and falafel daily with fresh vegetables and house sauces.",
    about_p2: "Whether it is a quick lunch between meetings, a full platter or late-day baklava, every portion is served warm and generous.",
    pillar_1_t: "Daily Marinade",
    pillar_1_d: "Freshly seasoned chicken, warm pita bread and toasted wraps.",
    pillar_2_t: "House Sauces",
    pillar_2_d: "Creamy garlic yogurt dressing and signature spiced hot sauce.",
    pillar_3_t: "Nyugati · 2 min",
    pillar_3_d: "Fast walk-in pickup with zero fees or doorstep delivery via Wolt.",
    menu_label: "OUR MENU",
    menu_title_1: "Fresh Dishes",
    menu_title_2: "& HUF Prices",
    demo_notice: "Demo preview — final launch uses authentic on-site dish photography from Antalya Kebab.",
    tab_all: "All Items",
    tab_wraps: "Gyros & Dürüm",
    tab_platters: "Platters & Falafel",
    tab_desserts: "Desserts & Drinks",
    deliv_wolt_tag: "Fast Delivery",
    deliv_wolt_t: "Order Straight via Wolt",
    deliv_wolt_d: "Direct central Budapest delivery to Districts V, VI, VII and XIII, packed hot.",
    deliv_wolt_btn: "Open on Wolt",
    deliv_pick_tag: "Counter Pickup",
    deliv_pick_t: "Drop by Szent István körút",
    deliv_pick_d: "Quick walk-in counter service near Nyugati with zero delivery markup.",
    deliv_call_btn: "Call Now",
    deliv_map_btn: "Directions",
    visit_label: "FIND US",
    visit_title_1: "Szent István",
    visit_title_2: "körút 22.",
    c_addr_k: "Address",
    c_phone_k: "Phone",
    c_email_k: "Email",
    c_hours_k: "Service",
    c_hours_v: "Monday – Sunday · Walk-in & Wolt",
    visit_gmaps_btn: "Open in Google Maps",
    footer_note: "Mobile-first website preview · Built in Budapest",
    dock_call: "Call",
    dock_menu: "Menu",
    dock_wolt: "Wolt",
    card_tap: "Details & order →"
  },
  tr: {
    nav_menu: "Menü",
    nav_about: "Hakkımızda",
    nav_delivery: "Sipariş",
    nav_visit: "İletişim",
    hero_eyebrow: "BUDAPEŞTE · SZENT ISTVÁN KÖRÚT 22",
    hero_badge: "Nyugati · 2 dk yürüme",
    hero_title_1: "Gerçek lezzet,",
    hero_title_2: "taze ve sıcak servis.",
    hero_lead: "Nyugati'ye iki dakika mesafede sıcak pide ve dürümde sulu tavuk döner, çıtır falafel ve geleneksel Türk tatlıları.",
    cta_menu: "Menüyü Gör",
    cta_wolt: "Wolt'tan Sipariş Ver",
    stat_rating: "Müşteri Puanı",
    stat_halal: "Helal & Taze Ürün",
    stat_price: "Pide & Dürüm Menü",
    hero_tag: "Her gün taze",
    hero_float_text: "Restoran · Gel-Al · Wolt",
    about_label: "ANTALYA MUTFAĞI",
    about_title_1: "Geleneksel tarif,",
    about_title_2: "hızlı ve sıcak servis.",
    about_p1: "Szent István körút üzerinde, Nyugati istasyonuna birkaç adım mesafede her gün taze marine edilmiş tavuk döner, salata ve ev yapımı soslarla servis veriyoruz.",
    about_p2: "Öğle arası hızlı bir dürüm ya da doyurucu bir porsiyon tabak için her zaman taze ve bol porsiyonlarla bekliyoruz.",
    pillar_1_t: "Günlük Marine",
    pillar_1_d: "Özel baharatlı tavuk döner, sıcak pide ve taze lavaş.",
    pillar_2_t: "Ev Yapımı Soslar",
    pillar_2_d: "Kremamsı yoğurt sosu ve tam kıvamında acılı sos.",
    pillar_3_t: "Nyugati · 2 dk",
    pillar_3_d: "Tezgahtan komisyonsuz gel-al veya Wolt ile kapıya teslim.",
    menu_label: "MENÜMÜZ",
    menu_title_1: "Günün Lezzetleri",
    menu_title_2: "& Fiyatlar",
    demo_notice: "Demo önizleme — yayına geçerken Antalya Kebab restoranınızın kendi gerçek yemek fotoğrafları eklenecektir.",
    tab_all: "Tümü",
    tab_wraps: "Döner & Dürüm",
    tab_platters: "Porsiyon & Falafel",
    tab_desserts: "Tatlı & İçecek",
    deliv_wolt_tag: "Adrese Teslim",
    deliv_wolt_t: "Wolt Üzerinden Hemen Sipariş",
    deliv_wolt_d: "Merkez bölgelere sıcak ve hızlı paket servisi.",
    deliv_wolt_btn: "Wolt'ta Aç",
    deliv_pick_tag: "Gel-Al Servis",
    deliv_pick_t: "Szent István körút'a Bekleriz",
    deliv_pick_d: "Komisyonsuz, doğrudan tezgahtan hızlı ve sıcak servis.",
    deliv_call_btn: "Hemen Ara",
    deliv_map_btn: "Yol Tarifi",
    visit_label: "ADRESİMİZ",
    visit_title_1: "Szent István",
    visit_title_2: "körút 22.",
    c_addr_k: "Adres",
    c_phone_k: "Telefon",
    c_email_k: "E-posta",
    c_hours_k: "Hizmet",
    c_hours_v: "Pazartesi – Pazar · Restoran & Wolt",
    visit_gmaps_btn: "Google Haritalar'da Aç",
    footer_note: "Mobil uyumlu web sitesi önizlemesi · Budapeşte",
    dock_call: "Ara",
    dock_menu: "Menü",
    dock_wolt: "Wolt",
    card_tap: "Detay & sipariş →"
  }
};

let currentLang = "hu";
let currentCat = "all";

function getWoltUrl(lang) {
  return lang === "hu"
    ? "https://wolt.com/hu/hun/budapest/restaurant/antalya-kebab"
    : "https://wolt.com/en/hun/budapest/restaurant/antalya-kebab";
}

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const dict = I18N[currentLang];
  const filtered = currentCat === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.cat === currentCat);

  grid.innerHTML = filtered.map((item) => {
    const mediaHtml = item.img
      ? `<img src="${item.img}" alt="${item.title[currentLang]}" loading="lazy" width="600" height="400" />`
      : `<div class="dish-drink-art"><span>${item.artLabel}</span></div>`;

    return `
      <article class="dish-card" data-id="${item.id}" tabindex="0">
        <div class="dish-media">
          ${mediaHtml}
          <span class="dish-badge">${item.badge[currentLang]}</span>
        </div>
        <div class="dish-body">
          <div class="dish-top">
            <h3>${item.title[currentLang]}</h3>
            <span class="dish-price">${item.price}</span>
          </div>
          <p class="dish-desc">${item.desc[currentLang]}</p>
          <span class="dish-foot">${dict.card_tap}</span>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".dish-card").forEach((card) => {
    card.addEventListener("click", () => openItemModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openItemModal(card.dataset.id);
      }
    });
  });

  attachCardTilt();
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const woltHref = getWoltUrl(lang);
  document.getElementById("woltLink").href = woltHref;
  document.getElementById("heroWolt").href = woltHref;
  document.getElementById("dockWolt").href = woltHref;
  document.getElementById("modalWolt").href = woltHref;

  renderMenu();
}

function openItemModal(itemId) {
  const item = MENU_ITEMS.find((x) => x.id === itemId);
  if (!item) return;
  document.getElementById("modalCat").textContent = item.badge[currentLang];
  document.getElementById("modalTitle").textContent = item.title[currentLang];
  document.getElementById("modalPrice").textContent = item.price;
  document.getElementById("modalDesc").textContent = item.desc[currentLang];
  document.getElementById("itemModal").hidden = false;
}

function closeItemModal() {
  document.getElementById("itemModal").hidden = true;
}

function attachCardTilt() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduced) return;

  document.querySelectorAll(".card-tilt, .dish-card").forEach((el) => {
    if (el.dataset.tiltBound) return;
    el.dataset.tiltBound = "1";
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage("hu");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentCat = tab.dataset.cat;
      document.querySelectorAll(".tab-btn").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderMenu();
    });
  });

  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  menuBtn.addEventListener("click", () => {
    const nextHidden = !drawer.hidden;
    drawer.hidden = nextHidden;
    menuBtn.setAttribute("aria-expanded", String(!nextHidden));
  });
  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      drawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("modalClose").addEventListener("click", closeItemModal);
  document.getElementById("itemModal").addEventListener("click", (e) => {
    if (e.target.id === "itemModal") closeItemModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeItemModal();
  });

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    document.getElementById("scrollProgress").style.width = `${Math.min(100, pct)}%`;
  }, { passive: true });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  attachCardTilt();
});
