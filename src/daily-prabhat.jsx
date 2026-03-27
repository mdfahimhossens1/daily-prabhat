import { useState } from "react";

// ─── Google Fonts ───────────────────────────────────────────────────────────
const FontLoader = () => (
  <link
    href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&family=Noto+Serif+Bengali:wght@400;600;700;900&family=Merriweather:wght@400;700;900&family=Playfair+Display:wght@700;900&display=swap"
    rel="stylesheet"
  />
);

// ─── INITIAL NEWS DATA ───────────────────────────────────────────────────────
const INITIAL_NEWS = [
  {
    id: 1, category: "national", featured: true, breaking: true,
    titleBn: "জাতীয় বাজেট ঘোষণা: নতুন অর্থবছরে উন্নয়নের প্রতিশ্রুতি",
    titleEn: "National Budget Announced: Promises of Development in New Fiscal Year",
    summaryBn: "সরকার আগামী অর্থবছরের জন্য ৭ লাখ ৯৭ হাজার কোটি টাকার বাজেট ঘোষণা করেছে। শিক্ষা ও স্বাস্থ্যখাতে বরাদ্দ বাড়ানো হয়েছে।",
    summaryEn: "The government announced a budget of BDT 7.97 lakh crore for the upcoming fiscal year, with increased allocation for education and health.",
    contentBn: "সরকার আগামী অর্থবছরের জন্য ৭ লাখ ৯৭ হাজার কোটি টাকার বাজেট ঘোষণা করেছে। অর্থমন্ত্রী জাতীয় সংসদে এই বাজেট উপস্থাপন করেন। শিক্ষা ও স্বাস্থ্যখাতে বরাদ্দ বাড়ানো হয়েছে। নতুন কর্মসংস্থান সৃষ্টির লক্ষ্যে বেসরকারি খাতে বিনিয়োগ উৎসাহিত করা হবে। অবকাঠামো উন্নয়নে সর্বোচ্চ গুরুত্ব দেওয়া হয়েছে এই বাজেটে।",
    contentEn: "The government has announced a massive budget of BDT 7.97 lakh crore for the upcoming fiscal year. The Finance Minister presented this budget in the National Parliament. Allocation for education and health sectors has been increased significantly. Private sector investment will be encouraged to create new employment opportunities.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    author: "নিজস্ব প্রতিবেদক", authorEn: "Staff Reporter",
    date: "২৫ মার্চ ২০২৫", dateEn: "March 25, 2025", views: 4821,
  },
  {
    id: 2, category: "world", featured: true, breaking: false,
    titleBn: "মধ্যপ্রাচ্যে শান্তি আলোচনা: নতুন আশার আলো",
    titleEn: "Middle East Peace Talks: A New Ray of Hope",
    summaryBn: "আন্তর্জাতিক মধ্যস্থতায় মধ্যপ্রাচ্যের দুই পক্ষের মধ্যে শান্তি আলোচনা শুরু হয়েছে।",
    summaryEn: "Peace negotiations have begun between two Middle Eastern parties under international mediation.",
    contentBn: "আন্তর্জাতিক মধ্যস্থতায় মধ্যপ্রাচ্যের দুই পক্ষের মধ্যে শান্তি আলোচনা শুরু হয়েছে। জাতিসংঘের তত্ত্বাবধানে এই আলোচনা চলছে। বিশ্ব নেতারা এই উদ্যোগকে স্বাগত জানিয়েছেন।",
    contentEn: "Peace negotiations have begun between two Middle Eastern parties under international mediation. The talks are being held under UN supervision. World leaders have welcomed this initiative.",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80",
    author: "আন্তর্জাতিক ডেস্ক", authorEn: "International Desk",
    date: "২৫ মার্চ ২০২৫", dateEn: "March 25, 2025", views: 3102,
  },
  {
    id: 3, category: "sports", featured: true, breaking: false,
    titleBn: "বাংলাদেশ ক্রিকেট দল টেস্ট সিরিজে ঐতিহাসিক জয় পেয়েছে",
    titleEn: "Bangladesh Cricket Team Achieves Historic Test Series Win",
    summaryBn: "বাংলাদেশ ক্রিকেট দল প্রথমবারের মতো ওয়েস্ট ইন্ডিজের বিপক্ষে টেস্ট সিরিজ জিতেছে।",
    summaryEn: "Bangladesh cricket team has won a Test series against West Indies for the first time.",
    contentBn: "বাংলাদেশ ক্রিকেট দল প্রথমবারের মতো ওয়েস্ট ইন্ডিজের বিপক্ষে টেস্ট সিরিজ জিতেছে। শাকিব আল হাসানের অসাধারণ পারফরম্যান্স এই জয়ের নায়ক। দেশজুড়ে আনন্দের বন্যা বইছে। দলের অধিনায়ক জানান, এই জয় বাংলাদেশ ক্রিকেটের নতুন অধ্যায়ের শুরু।",
    contentEn: "Bangladesh cricket team has won a Test series against West Indies for the first time in history. Shakib Al Hasan's outstanding performance was the key to this victory. Celebrations are spreading across the country.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80",
    author: "ক্রীড়া প্রতিবেদক", authorEn: "Sports Reporter",
    date: "২৪ মার্চ ২০২৫", dateEn: "March 24, 2025", views: 6540,
  },
  {
    id: 4, category: "tech", featured: false, breaking: false,
    titleBn: "কৃত্রিম বুদ্ধিমত্তায় বাংলাদেশের নতুন স্টার্টআপ বৈশ্বিক স্বীকৃতি পেল",
    titleEn: "Bangladeshi AI Startup Gains Global Recognition",
    summaryBn: "ঢাকাভিত্তিক একটি প্রযুক্তি প্রতিষ্ঠান আন্তর্জাতিক মঞ্চে সেরা এআই স্টার্টআপ পুরস্কার পেয়েছে।",
    summaryEn: "A Dhaka-based tech firm has won the Best AI Startup award on an international stage.",
    contentBn: "ঢাকাভিত্তিক একটি প্রযুক্তি প্রতিষ্ঠান আন্তর্জাতিক মঞ্চে সেরা এআই স্টার্টআপ পুরস্কার পেয়েছে। সিলিকন ভ্যালির বার্ষিক টেক সামিটে এই পুরস্কার প্রদান করা হয়। বাংলাদেশের তরুণ উদ্যোক্তাদের এই সাফল্য দেশের প্রযুক্তি খাতে নতুন সম্ভাবনার দ্বার উন্মোচন করেছে।",
    contentEn: "A Dhaka-based tech firm has won the Best AI Startup award at the annual Silicon Valley Tech Summit. This achievement by young Bangladeshi entrepreneurs opens new possibilities in the country's tech sector.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    author: "প্রযুক্তি ডেস্ক", authorEn: "Tech Desk",
    date: "২৪ মার্চ ২০২৫", dateEn: "March 24, 2025", views: 2890,
  },
  {
    id: 5, category: "entertainment", featured: false, breaking: false,
    titleBn: "ঢাকা আন্তর্জাতিক চলচ্চিত্র উৎসবে বাংলাদেশি ছবির জয়জয়কার",
    titleEn: "Bangladeshi Films Triumph at Dhaka International Film Festival",
    summaryBn: "এবারের ঢাকা চলচ্চিত্র উৎসবে বাংলাদেশি পরিচালকদের ছবি সেরা পুরস্কার জিতেছে।",
    summaryEn: "Films by Bangladeshi directors have won top awards at this year's Dhaka Film Festival.",
    contentBn: "এবারের ঢাকা চলচ্চিত্র উৎসবে বাংলাদেশি পরিচালকদের ছবি সেরা পুরস্কার জিতেছে। ৩০টি দেশের ছবির সাথে প্রতিযোগিতা করে বাংলাদেশ সেরা পরিচালক ও সেরা ছবির পুরস্কার জিতেছে। এই সাফল্যে দেশের চলচ্চিত্র শিল্পে নতুন উৎসাহ তৈরি হয়েছে।",
    contentEn: "Films by Bangladeshi directors have won top awards at this year's Dhaka Film Festival, competing against films from 30 countries. Bangladesh won Best Director and Best Film awards, bringing new enthusiasm to the country's film industry.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
    author: "বিনোদন ডেস্ক", authorEn: "Entertainment Desk",
    date: "২৩ মার্চ ২০২৫", dateEn: "March 23, 2025", views: 3210,
  },
  {
    id: 6, category: "business", featured: false, breaking: false,
    titleBn: "রেমিট্যান্স প্রবাহ বেড়েছে ২২ শতাংশ: বাংলাদেশ ব্যাংক",
    titleEn: "Remittance Flow Increases by 22 Percent: Bangladesh Bank",
    summaryBn: "চলতি অর্থবছরের প্রথম নয় মাসে রেমিট্যান্স প্রবাহ গত বছরের তুলনায় ২২ শতাংশ বেড়েছে।",
    summaryEn: "Remittance inflow has increased by 22% in the first nine months of the current fiscal year compared to last year.",
    contentBn: "চলতি অর্থবছরের প্রথম নয় মাসে রেমিট্যান্স প্রবাহ গত বছরের তুলনায় ২২ শতাংশ বেড়েছে। বাংলাদেশ ব্যাংকের তথ্য অনুযায়ী, এই সময়ে মোট রেমিট্যান্স এসেছে ১৮ বিলিয়ন মার্কিন ডলার। প্রবাসীদের এই অবদান দেশের অর্থনীতিকে আরও শক্তিশালী করছে।",
    contentEn: "Remittance inflow has increased by 22% in the first nine months of the current fiscal year. According to Bangladesh Bank data, total remittance received during this period was USD 18 billion, strengthening the national economy.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    author: "অর্থনীতি ডেস্ক", authorEn: "Business Desk",
    date: "২৩ মার্চ ২০২৫", dateEn: "March 23, 2025", views: 1980,
  },
];

const CATEGORIES = [
  { id: "all", bn: "সব খবর", en: "All News", color: "#c62828" },
  { id: "national", bn: "জাতীয়", en: "National", color: "#1565c0" },
  { id: "world", bn: "আন্তর্জাতিক", en: "World", color: "#1b5e20" },
  { id: "sports", bn: "খেলাধুলা", en: "Sports", color: "#e65100" },
  { id: "entertainment", bn: "বিনোদন", en: "Entertainment", color: "#6a1b9a" },
  { id: "tech", bn: "প্রযুক্তি", en: "Tech", color: "#004d40" },
  { id: "business", bn: "অর্থনীতি", en: "Business", color: "#01579b" },
];

const getCatColor = (id) => CATEGORIES.find(c => c.id === id)?.color || "#c62828";
const getCatLabel = (id, lang) => {
  const c = CATEGORIES.find(c => c.id === id);
  return c ? (lang === "bn" ? c.bn : c.en) : id;
};

function formatDate(news, lang) {
  return lang === "bn" ? news.date : news.dateEn;
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("bn");
  const [news, setNews] = useState(INITIAL_NEWS);
  const [activeCat, setActiveCat] = useState("all");
  const [selectedNews, setSelectedNews] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const filtered = news.filter(n => {
    const matchCat = activeCat === "all" || n.category === activeCat;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || n.titleBn.toLowerCase().includes(q) || n.titleEn.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const featured = filtered.filter(n => n.featured).slice(0, 4);
  const regular = filtered.filter(n => !n.featured);
  const breakingNews = news.filter(n => n.breaking);

  const bg = darkMode ? "#0f0f0f" : "#f5f5f0";
  const cardBg = darkMode ? "#1a1a1a" : "#ffffff";
  const textMain = darkMode ? "#f0f0e8" : "#1a1a1a";
  const textMuted = darkMode ? "#888" : "#555";
  const borderColor = darkMode ? "#2a2a2a" : "#e0ddd5";
  const headerBg = darkMode ? "#0a0a0a" : "#ffffff";

  if (showAdmin) return (
    <AdminPanel
      lang={lang} news={news} setNews={setNews}
      onClose={() => setShowAdmin(false)}
      darkMode={darkMode} cardBg={cardBg} textMain={textMain} borderColor={borderColor}
    />
  );

  if (selectedNews) return (
    <ArticlePage
      item={selectedNews} lang={lang}
      onBack={() => setSelectedNews(null)}
      news={news} setSelectedNews={setSelectedNews}
      darkMode={darkMode} bg={bg} cardBg={cardBg} textMain={textMain}
      textMuted={textMuted} borderColor={borderColor} headerBg={headerBg}
    />
  );

  return (
    <div style={{ background: bg, minHeight: "100vh", color: textMain, transition: "all 0.3s" }}>
      <FontLoader />

      {/* ── BREAKING NEWS TICKER ── */}
      {breakingNews.length > 0 && (
        <div style={{ background: "#c62828", color: "#fff", display: "flex", alignItems: "center", overflow: "hidden", height: 36 }}>
          <div style={{ background: "#8b0000", padding: "0 16px", height: "100%", display: "flex", alignItems: "center", fontWeight: 700, fontSize: 13, whiteSpace: "nowrap", flexShrink: 0, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia" }}>
            {lang === "bn" ? "🔴 ব্রেকিং" : "🔴 BREAKING"}
          </div>
          <div style={{ overflow: "hidden", flex: 1 }}>
            <div style={{ display: "flex", animation: "ticker 25s linear infinite", whiteSpace: "nowrap" }}>
              {[...breakingNews, ...breakingNews].map((n, i) => (
                <span key={i} onClick={() => setSelectedNews(n)} style={{ cursor: "pointer", padding: "0 40px", fontSize: 13, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia" }}>
                  {lang === "bn" ? n.titleBn : n.titleEn} &nbsp;●
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── HEADER ── */}
      <header style={{ background: headerBg, borderBottom: `3px solid #c62828`, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>
          {/* Top bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${borderColor}`, fontSize: 12, color: textMuted }}>
            <span style={{ fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia" }}>
              {lang === "bn" ? "মঙ্গলবার, ২৫ মার্চ ২০২৫" : "Tuesday, March 25, 2025"}
            </span>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <button onClick={() => setDarkMode(v => !v)} style={{ background: "none", border: `1px solid ${borderColor}`, borderRadius: 4, padding: "2px 10px", cursor: "pointer", color: textMuted, fontSize: 12 }}>
                {darkMode ? "☀️ Light" : "🌙 Dark"}
              </button>
              <button onClick={() => setLang("bn")} style={{ background: lang === "bn" ? "#c62828" : "none", color: lang === "bn" ? "#fff" : textMuted, border: `1px solid ${lang === "bn" ? "#c62828" : borderColor}`, borderRadius: 4, padding: "2px 10px", cursor: "pointer", fontFamily: "'Hind Siliguri'", fontSize: 12 }}>বাংলা</button>
              <button onClick={() => setLang("en")} style={{ background: lang === "en" ? "#c62828" : "none", color: lang === "en" ? "#fff" : textMuted, border: `1px solid ${lang === "en" ? "#c62828" : borderColor}`, borderRadius: 4, padding: "2px 10px", cursor: "pointer", fontSize: 12 }}>EN</button>
              <button onClick={() => setShowAdmin(true)} style={{ background: "#1a1a1a", color: "#fff", border: "none", borderRadius: 4, padding: "3px 12px", cursor: "pointer", fontSize: 12 }}>
                {lang === "bn" ? "⚙️ অ্যাডমিন" : "⚙️ Admin"}
              </button>
            </div>
          </div>
          {/* Logo + Search */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0 10px" }}>
            <div>
              <h1 style={{ margin: 0, fontFamily: lang === "bn" ? "'Noto Serif Bengali'" : "'Playfair Display'", fontSize: "clamp(24px, 5vw, 42px)", fontWeight: 900, color: "#c62828", lineHeight: 1, letterSpacing: lang === "en" ? "-1px" : "0" }}>
                {lang === "bn" ? "দৈনিক প্রভাত" : "Dainik Prabhat"}
              </h1>
              <p style={{ margin: "2px 0 0", fontSize: 11, color: textMuted, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", letterSpacing: "1px" }}>
                {lang === "bn" ? "সত্যের আলোয় আলোকিত" : "ILLUMINATED BY THE LIGHT OF TRUTH"}
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: darkMode ? "#222" : "#f5f5f0", border: `1px solid ${borderColor}`, borderRadius: 4, padding: "6px 12px", maxWidth: 280, width: "100%" }}>
              <span style={{ color: textMuted }}>🔍</span>
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={lang === "bn" ? "খবর খুঁজুন..." : "Search news..."}
                style={{ border: "none", background: "none", outline: "none", fontSize: 14, color: textMain, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", width: "100%" }}
              />
            </div>
          </div>
          {/* Category Nav */}
          <nav style={{ display: "flex", gap: 0, borderTop: `1px solid ${borderColor}`, overflowX: "auto" }}>
            {CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => setActiveCat(cat.id)} style={{
                background: "none", border: "none", borderBottom: activeCat === cat.id ? `3px solid ${cat.color}` : "3px solid transparent",
                padding: "10px 16px", cursor: "pointer", fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia",
                fontSize: 13, fontWeight: activeCat === cat.id ? 700 : 500,
                color: activeCat === cat.id ? cat.color : textMuted,
                whiteSpace: "nowrap", transition: "all 0.2s",
              }}>{lang === "bn" ? cat.bn : cat.en}</button>
            ))}
          </nav>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 16px" }}>

        {/* FEATURED GRID */}
        {featured.length > 0 && (
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 0, border: `1px solid ${borderColor}` }}>
              {featured.map((item, i) => (
                <div key={item.id} onClick={() => setSelectedNews(item)} style={{
                  cursor: "pointer", position: "relative", overflow: "hidden",
                  gridColumn: i === 0 ? "span 2" : "span 1",
                  gridRow: i === 0 ? "span 2" : "span 1",
                  borderRight: i % 2 === 0 && i < featured.length - 1 ? `1px solid ${borderColor}` : "none",
                  borderBottom: i < 2 ? `1px solid ${borderColor}` : "none",
                  minHeight: i === 0 ? 380 : 200,
                }}>
                  <img src={item.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "brightness(0.55)", position: "absolute", inset: 0 }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)" }} />
                  <div style={{ position: "relative", padding: i === 0 ? 24 : 16, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                    <div style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                      {item.breaking && <span style={{ background: "#c62828", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 2, fontFamily: "'Hind Siliguri'" }}>ব্রেকিং</span>}
                      <span style={{ background: getCatColor(item.category), color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 2, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia" }}>
                        {getCatLabel(item.category, lang)}
                      </span>
                    </div>
                    <h2 style={{ margin: "0 0 8px", color: "#fff", fontFamily: lang === "bn" ? "'Noto Serif Bengali'" : "'Playfair Display'", fontSize: i === 0 ? "clamp(16px,2.5vw,24px)" : 15, fontWeight: 700, lineHeight: 1.4 }}>
                      {lang === "bn" ? item.titleBn : item.titleEn}
                    </h2>
                    {i === 0 && <p style={{ margin: 0, color: "rgba(255,255,255,0.8)", fontSize: 13, lineHeight: 1.6, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia" }}>
                      {lang === "bn" ? item.summaryBn : item.summaryEn}
                    </p>}
                    <div style={{ marginTop: 10, fontSize: 11, color: "rgba(255,255,255,0.6)", fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", display: "flex", gap: 12 }}>
                      <span>✍️ {lang === "bn" ? item.author : item.authorEn}</span>
                      <span>📅 {formatDate(item, lang)}</span>
                      <span>👁 {item.views.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TWO-COLUMN LAYOUT */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
          {/* News List */}
          <div>
            {regular.length === 0 && featured.length === 0 && (
              <div style={{ textAlign: "center", padding: 60, color: textMuted, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia" }}>
                {lang === "bn" ? "কোনো সংবাদ পাওয়া যায়নি।" : "No news found."}
              </div>
            )}
            {regular.map((item, i) => (
              <div key={item.id} onClick={() => setSelectedNews(item)} style={{
                display: "grid", gridTemplateColumns: "140px 1fr", gap: 14,
                padding: "16px 0", borderBottom: `1px solid ${borderColor}`,
                cursor: "pointer",
              }}
                onMouseEnter={e => e.currentTarget.style.background = darkMode ? "#222" : "#fafaf7"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <img src={item.image} alt="" style={{ width: "100%", height: 95, objectFit: "cover", borderRadius: 2 }} />
                <div>
                  <span style={{ background: getCatColor(item.category), color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 2, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia" }}>
                    {getCatLabel(item.category, lang)}
                  </span>
                  <h3 style={{ margin: "6px 0 6px", fontFamily: lang === "bn" ? "'Noto Serif Bengali'" : "'Playfair Display'", fontSize: 15, fontWeight: 700, lineHeight: 1.4, color: textMain }}>
                    {lang === "bn" ? item.titleBn : item.titleEn}
                  </h3>
                  <p style={{ margin: "0 0 8px", color: textMuted, fontSize: 12, lineHeight: 1.5, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia" }}>
                    {lang === "bn" ? item.summaryBn.slice(0, 90) + "..." : item.summaryEn.slice(0, 90) + "..."}
                  </p>
                  <div style={{ fontSize: 11, color: textMuted, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", display: "flex", gap: 10 }}>
                    <span>✍️ {lang === "bn" ? item.author : item.authorEn}</span>
                    <span>📅 {formatDate(item, lang)}</span>
                    <span>👁 {item.views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <aside>
            {/* Most Read */}
            <div style={{ background: cardBg, border: `1px solid ${borderColor}`, marginBottom: 20 }}>
              <div style={{ background: "#c62828", color: "#fff", padding: "10px 16px", fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", fontWeight: 700, fontSize: 14 }}>
                {lang === "bn" ? "সর্বাধিক পঠিত" : "Most Read"}
              </div>
              {[...news].sort((a, b) => b.views - a.views).slice(0, 5).map((item, i) => (
                <div key={item.id} onClick={() => setSelectedNews(item)} style={{ display: "flex", gap: 12, padding: "12px 14px", borderBottom: `1px solid ${borderColor}`, cursor: "pointer", alignItems: "flex-start" }}
                  onMouseEnter={e => e.currentTarget.style.background = darkMode ? "#222" : "#fafaf7"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <span style={{ fontSize: 22, fontWeight: 900, color: i === 0 ? "#c62828" : borderColor, fontFamily: "'Playfair Display'", flexShrink: 0, lineHeight: 1 }}>{i + 1}</span>
                  <p style={{ margin: 0, fontSize: 13, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", lineHeight: 1.5, color: textMain, fontWeight: 600 }}>
                    {lang === "bn" ? item.titleBn : item.titleEn}
                  </p>
                </div>
              ))}
            </div>

            {/* Categories */}
            <div style={{ background: cardBg, border: `1px solid ${borderColor}` }}>
              <div style={{ background: "#1a1a1a", color: "#fff", padding: "10px 16px", fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", fontWeight: 700, fontSize: 14 }}>
                {lang === "bn" ? "বিভাগসমূহ" : "Categories"}
              </div>
              {CATEGORIES.filter(c => c.id !== "all").map(cat => {
                const count = news.filter(n => n.category === cat.id).length;
                return (
                  <div key={cat.id} onClick={() => setActiveCat(cat.id)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderBottom: `1px solid ${borderColor}`, cursor: "pointer" }}
                    onMouseEnter={e => e.currentTarget.style.background = darkMode ? "#222" : "#fafaf7"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <span style={{ fontSize: 13, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", color: textMain, fontWeight: 500 }}>▸ {lang === "bn" ? cat.bn : cat.en}</span>
                    <span style={{ background: cat.color, color: "#fff", fontSize: 11, padding: "1px 8px", borderRadius: 10, fontWeight: 700 }}>{count}</span>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </main>

      {/* FOOTER */}
      <footer style={{ background: "#0f0f0f", color: "#aaa", marginTop: 40, padding: "32px 16px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: lang === "bn" ? "'Noto Serif Bengali'" : "'Playfair Display'", color: "#c62828", fontSize: 28, margin: "0 0 6px" }}>
            {lang === "bn" ? "দৈনিক প্রভাত" : "Dainik Prabhat"}
          </h2>
          <p style={{ fontSize: 12, color: "#555", fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", letterSpacing: "2px" }}>
            {lang === "bn" ? "সত্যের আলোয় আলোকিত" : "ILLUMINATED BY THE LIGHT OF TRUTH"}
          </p>
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid #222", fontSize: 12, color: "#444" }}>
            © 2025 দৈনিক প্রভাত। সর্বস্বত্ব সংরক্ষিত।
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes ticker { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-thumb { background: #c62828; border-radius: 3px; }
        @media(max-width: 768px) {
          main > div:last-child { grid-template-columns: 1fr !important; }
          main > div:first-child > div { grid-template-columns: 1fr !important; }
          main > div:first-child > div > div { grid-column: span 1 !important; grid-row: span 1 !important; min-height: 200px !important; }
        }
      `}</style>
    </div>
  );
}

// ─── ARTICLE PAGE ─────────────────────────────────────────────────────────────
function ArticlePage({ item, lang, onBack, news, setSelectedNews, darkMode, bg, cardBg, textMain, textMuted, borderColor, headerBg }) {
  const related = news.filter(n => n.category === item.category && n.id !== item.id).slice(0, 3);
  return (
    <div style={{ background: bg, minHeight: "100vh", color: textMain }}>
      <FontLoader />
      <header style={{ background: headerBg, borderBottom: "3px solid #c62828", padding: "12px 16px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "#c62828", fontSize: 14, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", fontWeight: 600 }}>
            ← {lang === "bn" ? "ফিরে যান" : "Go Back"}
          </button>
          <span style={{ fontFamily: lang === "bn" ? "'Noto Serif Bengali'" : "'Playfair Display'", fontWeight: 900, color: "#c62828", fontSize: 20 }}>
            {lang === "bn" ? "দৈনিক প্রভাত" : "Dainik Prabhat"}
          </span>
          <div />
        </div>
      </header>
      <main style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px", display: "grid", gridTemplateColumns: "1fr 280px", gap: 32 }}>
        <article>
          <div style={{ marginBottom: 12 }}>
            <span style={{ background: getCatColor(item.category), color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 2, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia" }}>
              {getCatLabel(item.category, lang)}
            </span>
          </div>
          <h1 style={{ fontFamily: lang === "bn" ? "'Noto Serif Bengali'" : "'Playfair Display'", fontSize: "clamp(20px,4vw,32px)", fontWeight: 900, lineHeight: 1.35, margin: "0 0 14px", color: textMain }}>
            {lang === "bn" ? item.titleBn : item.titleEn}
          </h1>
          <p style={{ fontSize: 16, color: textMuted, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", lineHeight: 1.7, margin: "0 0 16px", borderLeft: "4px solid #c62828", paddingLeft: 14 }}>
            {lang === "bn" ? item.summaryBn : item.summaryEn}
          </p>
          <div style={{ display: "flex", gap: 16, fontSize: 12, color: textMuted, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", marginBottom: 20, flexWrap: "wrap" }}>
            <span>✍️ {lang === "bn" ? item.author : item.authorEn}</span>
            <span>📅 {lang === "bn" ? item.date : item.dateEn}</span>
            <span>👁 {item.views.toLocaleString()}</span>
          </div>
          <img src={item.image} alt="" style={{ width: "100%", maxHeight: 400, objectFit: "cover", borderRadius: 2, marginBottom: 24 }} />
          <div style={{ fontFamily: lang === "bn" ? "'Hind Siliguri'" : "'Merriweather'", fontSize: 16, lineHeight: 1.9, color: textMain }}>
            {(lang === "bn" ? item.contentBn : item.contentEn).split("\n").map((p, i) => <p key={i} style={{ margin: "0 0 16px" }}>{p}</p>)}
          </div>
        </article>
        <aside>
          <div style={{ background: cardBg, border: `1px solid ${borderColor}`, position: "sticky", top: 80 }}>
            <div style={{ background: "#c62828", color: "#fff", padding: "10px 14px", fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", fontWeight: 700, fontSize: 13 }}>
              {lang === "bn" ? "সম্পর্কিত খবর" : "Related News"}
            </div>
            {related.map(r => (
              <div key={r.id} onClick={() => setSelectedNews(r)} style={{ padding: 12, borderBottom: `1px solid ${borderColor}`, cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = darkMode ? "#222" : "#fafaf7"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <img src={r.image} alt="" style={{ width: "100%", height: 80, objectFit: "cover", marginBottom: 8 }} />
                <p style={{ margin: 0, fontSize: 13, fontFamily: lang === "bn" ? "'Hind Siliguri'" : "Georgia", lineHeight: 1.4, fontWeight: 600, color: textMain }}>
                  {lang === "bn" ? r.titleBn : r.titleEn}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </main>
      <style>{`* { box-sizing: border-box; } @media(max-width:768px){ main { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

// ─── ADMIN PANEL ─────────────────────────────────────────────────────────────
function AdminPanel({ lang, news, setNews, onClose, darkMode, cardBg, textMain, borderColor }) {
  const empty = { id: 0, category: "national", featured: false, breaking: false, titleBn: "", titleEn: "", summaryBn: "", summaryEn: "", contentBn: "", contentEn: "", image: "", author: "", authorEn: "", date: "২৫ মার্চ ২০২৫", dateEn: "March 25, 2025", views: 0 };
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!form.titleBn && !form.titleEn) return;
    if (editing !== null) {
      setNews(news.map(n => n.id === editing ? { ...form, id: editing } : n));
    } else {
      setNews([{ ...form, id: Date.now() }, ...news]);
    }
    setForm(empty); setEditing(null);
    setSaved(true); setTimeout(() => setSaved(false), 2000);
  };

  const handleEdit = (item) => { setForm(item); setEditing(item.id); };
  const handleDelete = (id) => setNews(news.filter(n => n.id !== id));
  const F = ({ label, field, rows }) => (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#888", marginBottom: 4, fontFamily: "'Hind Siliguri'" }}>{label}</label>
      {rows ? (
        <textarea rows={rows} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
          style={{ width: "100%", background: darkMode ? "#111" : "#f9f9f9", border: `1px solid ${borderColor}`, borderRadius: 4, padding: "8px 10px", color: textMain, fontFamily: "'Hind Siliguri'", fontSize: 13, resize: "vertical", outline: "none" }} />
      ) : (
        <input value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
          style={{ width: "100%", background: darkMode ? "#111" : "#f9f9f9", border: `1px solid ${borderColor}`, borderRadius: 4, padding: "8px 10px", color: textMain, fontFamily: "'Hind Siliguri'", fontSize: 13, outline: "none" }} />
      )}
    </div>
  );

  return (
    <div style={{ background: darkMode ? "#0f0f0f" : "#f0f0eb", minHeight: "100vh", color: textMain }}>
      <FontLoader />
      <header style={{ background: "#1a1a1a", color: "#fff", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <div>
          <span style={{ fontFamily: "'Noto Serif Bengali'", fontSize: 20, fontWeight: 900, color: "#c62828" }}>দৈনিক প্রভাত</span>
          <span style={{ marginLeft: 12, fontSize: 13, color: "#888" }}>Admin Panel</span>
        </div>
        <button onClick={onClose} style={{ background: "#c62828", color: "#fff", border: "none", borderRadius: 4, padding: "6px 16px", cursor: "pointer", fontSize: 13 }}>← পোর্টালে ফিরুন</button>
      </header>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 16px", display: "grid", gridTemplateColumns: "420px 1fr", gap: 24 }}>
        {/* Form */}
        <div style={{ background: cardBg, border: `1px solid ${borderColor}`, padding: 20, borderRadius: 4 }}>
          <h2 style={{ margin: "0 0 18px", fontFamily: "'Hind Siliguri'", fontSize: 16, fontWeight: 700, borderBottom: `2px solid #c62828`, paddingBottom: 8 }}>
            {editing ? "✏️ সংবাদ সম্পাদনা" : "➕ নতুন সংবাদ যোগ"}
          </h2>
          <F label="শিরোনাম (বাংলা) *" field="titleBn" />
          <F label="Title (English) *" field="titleEn" />
          <F label="সারসংক্ষেপ (বাংলা)" field="summaryBn" rows={2} />
          <F label="Summary (English)" field="summaryEn" rows={2} />
          <F label="সম্পূর্ণ বিবরণ (বাংলা)" field="contentBn" rows={4} />
          <F label="Full Content (English)" field="contentEn" rows={4} />
          <F label="ছবির URL (Image URL)" field="image" />
          <F label="প্রতিবেদক (বাংলা)" field="author" />
          <F label="Reporter (English)" field="authorEn" />
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#888", marginBottom: 4 }}>বিভাগ (Category)</label>
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} style={{ width: "100%", background: darkMode ? "#111" : "#f9f9f9", border: `1px solid ${borderColor}`, borderRadius: 4, padding: "8px 10px", color: textMain, fontFamily: "'Hind Siliguri'", fontSize: 13 }}>
              {CATEGORIES.filter(c => c.id !== "all").map(c => <option key={c.id} value={c.id}>{c.bn}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", gap: 20, marginBottom: 18 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer", fontFamily: "'Hind Siliguri'" }}>
              <input type="checkbox" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} /> ফিচার্ড
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer", fontFamily: "'Hind Siliguri'" }}>
              <input type="checkbox" checked={form.breaking} onChange={e => setForm(f => ({ ...f, breaking: e.target.checked }))} /> ব্রেকিং
            </label>
          </div>
          {saved && <div style={{ background: "#e8f5e9", color: "#2e7d32", padding: "8px 14px", borderRadius: 4, marginBottom: 12, fontSize: 13, fontFamily: "'Hind Siliguri'" }}>✅ সংরক্ষিত হয়েছে!</div>}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={handleSave} style={{ flex: 1, background: "#c62828", color: "#fff", border: "none", borderRadius: 4, padding: "10px 0", cursor: "pointer", fontFamily: "'Hind Siliguri'", fontWeight: 700, fontSize: 14 }}>
              {editing ? "আপডেট করুন" : "প্রকাশ করুন"}
            </button>
            {editing && <button onClick={() => { setForm(empty); setEditing(null); }} style={{ background: "#555", color: "#fff", border: "none", borderRadius: 4, padding: "10px 16px", cursor: "pointer", fontFamily: "'Hind Siliguri'", fontSize: 14 }}>বাতিল</button>}
          </div>
        </div>

        {/* News list */}
        <div>
          <h2 style={{ margin: "0 0 14px", fontFamily: "'Hind Siliguri'", fontSize: 16, fontWeight: 700, borderBottom: `2px solid #c62828`, paddingBottom: 8 }}>
            📰 সকল সংবাদ ({news.length}টি)
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {news.map(item => (
              <div key={item.id} style={{ background: cardBg, border: `1px solid ${borderColor}`, borderRadius: 4, padding: 14, display: "flex", gap: 14, alignItems: "center" }}>
                <img src={item.image} alt="" style={{ width: 80, height: 56, objectFit: "cover", borderRadius: 2, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", gap: 6, marginBottom: 4, flexWrap: "wrap" }}>
                    <span style={{ background: getCatColor(item.category), color: "#fff", fontSize: 10, padding: "1px 6px", borderRadius: 2, fontFamily: "'Hind Siliguri'" }}>{getCatLabel(item.category, "bn")}</span>
                    {item.featured && <span style={{ background: "#f57c00", color: "#fff", fontSize: 10, padding: "1px 6px", borderRadius: 2 }}>Featured</span>}
                    {item.breaking && <span style={{ background: "#c62828", color: "#fff", fontSize: 10, padding: "1px 6px", borderRadius: 2 }}>Breaking</span>}
                  </div>
                  <p style={{ margin: 0, fontFamily: "'Hind Siliguri'", fontWeight: 600, fontSize: 13, color: textMain, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.titleBn}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "#888", fontFamily: "'Hind Siliguri'" }}>👁 {item.views} · {item.date}</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, flexShrink: 0 }}>
                  <button onClick={() => handleEdit(item)} style={{ background: "#1565c0", color: "#fff", border: "none", borderRadius: 3, padding: "5px 14px", cursor: "pointer", fontSize: 12, fontFamily: "'Hind Siliguri'" }}>সম্পাদনা</button>
                  <button onClick={() => handleDelete(item.id)} style={{ background: "#c62828", color: "#fff", border: "none", borderRadius: 3, padding: "5px 14px", cursor: "pointer", fontSize: 12, fontFamily: "'Hind Siliguri'" }}>মুছুন</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`* { box-sizing: border-box; } @media(max-width: 768px) { main { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
