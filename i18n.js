/* Translations for 15 languages. Keys and strings per language are in the same order. */
(function () {
  var KEYS = [
    "tagline",
    "wLine",
    "now",
    "autoUpdated",
    "langLabel"
  ];

  // [code, native name, direction, strings]
  var LANGS = [
    ["de", "Deutsch", "ltr", [
      "Dein Fenster zur Steiermark & der Welt",
      "Graz aktuell: {t} (Gefühlt: {f}) - {c}",
      "Aktuell",
      "Automatisch aktualisiert",
      "Sprache"
    ]],
    ["en", "English", "ltr", [
      "Your window to Styria & the world",
      "Graz now: {t} (Feels like: {f}) - {c}",
      "Latest",
      "Automatically updated",
      "Language"
    ]],
    ["es", "Español", "ltr", [
      "Tu ventana a Estiria y al mundo",
      "Graz ahora: {t} (Sensación: {f}) - {c}",
      "Última hora",
      "Actualizado automáticamente",
      "Idioma"
    ]],
    ["fr", "Français", "ltr", [
      "Votre fenêtre sur la Styrie et le monde",
      "Graz maintenant : {t} (Ressenti : {f}) - {c}",
      "À la une",
      "Mis à jour automatiquement",
      "Langue"
    ]],
    ["pt", "Português", "ltr", [
      "Sua janela para a Estíria e o mundo",
      "Graz agora: {t} (Sensação: {f}) - {c}",
      "Últimas",
      "Atualizado automaticamente",
      "Idioma"
    ]],
    ["it", "Italiano", "ltr", [
      "La tua finestra sulla Stiria e sul mondo",
      "Graz ora: {t} (Percepita: {f}) - {c}",
      "Ultim'ora",
      "Aggiornato automaticamente",
      "Lingua"
    ]],
    ["pl", "Polski", "ltr", [
      "Twoje okno na Styrię i świat",
      "Graz teraz: {t} (Odczuwalna: {f}) - {c}",
      "Najnowsze",
      "Aktualizowane automatycznie",
      "Język"
    ]],
    ["ru", "Русский", "ltr", [
      "Ваше окно в Штирию и мир",
      "Грац сейчас: {t} (ощущается как {f}) — {c}",
      "Сейчас",
      "Обновляется автоматически",
      "Язык"
    ]],
    ["uk", "Українська", "ltr", [
      "Ваше вікно у Штирію та світ",
      "Грац зараз: {t} (відчувається як {f}) — {c}",
      "Зараз",
      "Оновлюється автоматично",
      "Мова"
    ]],
    ["tr", "Türkçe", "ltr", [
      "Steiermark ve dünyaya açılan pencereniz",
      "Graz şu an: {t} (Hissedilen: {f}) - {c}",
      "Güncel",
      "Otomatik güncellenir",
      "Dil"
    ]],
    ["ar", "العربية", "rtl", [
      "نافذتك على شتايمارك والعالم",
      "غراتس الآن: {t} (الإحساس: {f}) - {c}",
      "الآن",
      "يُحدَّث تلقائيًا",
      "اللغة"
    ]],
    ["hi", "हिन्दी", "ltr", [
      "स्टायरिया और दुनिया की आपकी खिड़की",
      "ग्राज़ अभी: {t} (महसूस: {f}) - {c}",
      "ताज़ा",
      "स्वचालित रूप से अपडेट",
      "भाषा"
    ]],
    ["zh", "中文", "ltr", [
      "你了解施泰尔马克与世界的窗口",
      "格拉茨当前：{t}（体感 {f}）——{c}",
      "最新",
      "自动更新",
      "语言"
    ]],
    ["ja", "日本語", "ltr", [
      "シュタイアーマルクと世界への窓",
      "グラーツ現在: {t}（体感 {f}）- {c}",
      "最新",
      "自動更新",
      "言語"
    ]],
    ["ko", "한국어", "ltr", [
      "슈타이어마르크와 세계로 향하는 창",
      "그라츠 현재: {t} (체감 {f}) - {c}",
      "최신",
      "자동 업데이트",
      "언어"
    ]]
  ];

  var map = {}, dirs = {};
  LANGS.forEach(function (l) {
    dirs[l[0]] = l[2];
    var o = {};
    for (var i = 0; i < KEYS.length; i++) o[KEYS[i]] = l[3][i];
    map[l[0]] = o;
  });

  var STORE = "grazNewsLang";
  var current = "de";

  function detect() {
    try {
      var saved = localStorage.getItem(STORE);
      if (saved && map[saved]) return saved;
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "de";
    var base = String(nav).toLowerCase().split("-")[0];
    return map[base] ? base : "de";
  }

  function t(key, vars) {
    var s = map[current] ? map[current][key] : null;
    if (s == null) s = map[de][key];
    if (s == null) s = key;
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, name) {
        return vars[name] != null ? vars[name] : m;
      });
    }
    return s;
  }

  function applyWithin(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.hasAttribute && root.hasAttribute("data-i18n")) root.textContent = t(root.getAttribute("data-i18n"));
    if (root.hasAttribute && root.hasAttribute("data-i18n-ph")) root.setAttribute("placeholder", t(root.getAttribute("data-i18n-ph")));
    if (root.hasAttribute && root.hasAttribute("data-i18n-title")) root.setAttribute("title", t(root.getAttribute("data-i18n-title")));
    if (root.hasAttribute && root.hasAttribute("data-i18n-aria")) root.setAttribute("aria-label", t(root.getAttribute("data-i18n-aria")));
    root.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    root.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    root.querySelectorAll("[data-i18n-title]").forEach(function (el) { el.setAttribute("title", t(el.getAttribute("data-i18n-title"))); });
    root.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
  }

  function apply() {
    document.documentElement.lang = current;
    document.documentElement.dir = dirs[current] || "ltr";
    applyWithin(document);
    var sel = document.getElementById("lang");
    if (sel && sel.value !== current) sel.value = current;
    if (typeof window.__newsOnLang === "function") {
      try { window.__newsOnLang(); } catch (e) {}
    }
  }

  function setLang(code) {
    if (!map[code]) return;
    current = code;
    try { localStorage.setItem(STORE, code); } catch (e) {}
    apply();
  }

  function init() {
    current = detect();
    var sel = document.getElementById("lang");
    if (sel) {
      sel.innerHTML = "";
      LANGS.forEach(function (l) {
        var o = document.createElement("option");
        o.value = l[0];
        o.textContent = l[1];
        sel.appendChild(o);
      });
      sel.value = current;
      sel.addEventListener("change", function () { setLang(sel.value); });
    }
    apply();
  }

  window.NEWS_I18N = {
    t: t,
    apply: apply,
    applyWithin: applyWithin,
    setLang: setLang,
    current: function () { return current; },
    languages: LANGS.map(function (l) { return [l[0], l[1]]; }),
    keys: KEYS
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

(function () {
  var COND = {"bedeckt": {"de": "Bedeckt", "en": "Cloudy", "es": "Nublado", "fr": "Couvert", "pt": "Nublado", "it": "Coperto", "pl": "Zachmurzone", "ru": "Облачно", "uk": "Хмарно", "tr": "Kapalı", "ar": "غائم", "hi": "बादल", "zh": "多云", "ja": "曇り", "ko": "흐림"}, "bewölkt": {"de": "Bewölkt", "en": "Cloudy", "es": "Nuboso", "fr": "Nuageux", "pt": "Nublado", "it": "Nuvoloso", "pl": "Pochmurnie", "ru": "Облачно", "uk": "Хмарно", "tr": "Bulutlu", "ar": "غائم", "hi": "बादल", "zh": "阴", "ja": "くもり", "ko": "구름 많음"}, "sonnig": {"de": "Sonnig", "en": "Sunny", "es": "Soleado", "fr": "Ensoleillé", "pt": "Ensolarado", "it": "Soleggiato", "pl": "Słonecznie", "ru": "Солнечно", "uk": "Сонячно", "tr": "Güneşli", "ar": "مشمس", "hi": "धूप", "zh": "晴", "ja": "晴れ", "ko": "맑음"}, "klar": {"de": "Klar", "en": "Clear", "es": "Despejado", "fr": "Dégagé", "pt": "Limpo", "it": "Sereno", "pl": "Bezchmurnie", "ru": "Ясно", "uk": "Ясно", "tr": "Açık", "ar": "صافٍ", "hi": "साफ़", "zh": "晴", "ja": "快晴", "ko": "개임"}, "nebel": {"de": "Nebel", "en": "Fog", "es": "Niebla", "fr": "Brouillard", "pt": "Nevoeiro", "it": "Nebbia", "pl": "Mgła", "ru": "Туман", "uk": "Туман", "tr": "Sis", "ar": "ضباب", "hi": "कोहरा", "zh": "雾", "ja": "霧", "ko": "안개"}, "leichter regen": {"de": "Leichter Regen", "en": "Light rain", "es": "Lluvia ligera", "fr": "Pluie légère", "pt": "Chuva fraca", "it": "Pioggia leggera", "pl": "Lekki deszcz", "ru": "Небольшой дождь", "uk": "Невеликий дощ", "tr": "Hafif yağmur", "ar": "مطر خفيف", "hi": "हल्की बारिश", "zh": "小雨", "ja": "小雨", "ko": "약한 비"}, "regen": {"de": "Regen", "en": "Rain", "es": "Lluvia", "fr": "Pluie", "pt": "Chuva", "it": "Pioggia", "pl": "Deszcz", "ru": "Дождь", "uk": "Дощ", "tr": "Yağmur", "ar": "مطر", "hi": "बारिश", "zh": "雨", "ja": "雨", "ko": "비"}, "starker regen": {"de": "Starker Regen", "en": "Heavy rain", "es": "Lluvia fuerte", "fr": "Forte pluie", "pt": "Chuva forte", "it": "Pioggia forte", "pl": "Ulewa", "ru": "Сильный дождь", "uk": "Сильний дощ", "tr": "Şiddetli yağmur", "ar": "مطر غزير", "hi": "भारी बारिश", "zh": "大雨", "ja": "大雨", "ko": "폭우"}, "leichter schnee": {"de": "Leichter Schnee", "en": "Light snow", "es": "Nevada ligera", "fr": "Neige légère", "pt": "Neve fraca", "it": "Neve leggera", "pl": "Lekki śnieg", "ru": "Небольшой снег", "uk": "Невеликий сніг", "tr": "Hafif kar", "ar": "ثلج خفيف", "hi": "हल्की बर्फ़बारी", "zh": "小雪", "ja": "小雪", "ko": "약한 눈"}, "schnee": {"de": "Schnee", "en": "Snow", "es": "Nieve", "fr": "Neige", "pt": "Neve", "it": "Neve", "pl": "Śnieg", "ru": "Снег", "uk": "Сніг", "tr": "Kar", "ar": "ثلج", "hi": "बर्फ़बारी", "zh": "雪", "ja": "雪", "ko": "눈"}, "gewitter": {"de": "Gewitter", "en": "Thunderstorm", "es": "Tormenta", "fr": "Orage", "pt": "Trovoada", "it": "Temporale", "pl": "Burza", "ru": "Гроза", "uk": "Гроза", "tr": "Fırtına", "ar": "عاصفة رعدية", "hi": "आंधी", "zh": "雷暴", "ja": "雷雨", "ko": "뇌우"}, "windig": {"de": "Windig", "en": "Windy", "es": "Ventoso", "fr": "Venteux", "pt": "Ventoso", "it": "Ventoso", "pl": "Wietrznie", "ru": "Ветрено", "uk": "Вітряно", "tr": "Rüzgarlı", "ar": "عاصف", "hi": "हवादार", "zh": "有风", "ja": "風が強い", "ko": "바람"}};
  // Rebuilds the weather line (which the news bot rewrites every update) in the chosen language.
  window.NEWS_WEATHER = function (raw) {
    try {
      var I = window.NEWS_I18N;
      if (!I) return raw;
      var m = /^Graz aktuell:\s*(.+?)\s*\(Gefühlt:\s*(.+?)\)\s*-\s*(.+)$/.exec(String(raw || "").trim());
      if (!m) return raw;
      var key = m[3].trim().toLowerCase(), entry = COND[key];
      var cond = entry ? (entry[I.current()] || entry[0]) : m[3].trim();
      return I.t("wLine", { t: m[1], f: m[2], c: cond });
    } catch (e) { return raw; }
  };
})();
