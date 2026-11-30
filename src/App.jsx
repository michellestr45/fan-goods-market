import { useState, useRef, useEffect, createContext, useContext } from "react";

// ─── Design Tokens (faithful to screenshots) ─────────────────────────────
const C = {
  bg: "#F2F0EB",
  surface: "#FFFFFF",
  surfaceAlt: "#F2F0EB",
  card: "#EBEBE6",
  border: "#E4E2DC",
  borderLight: "#EEECE8",
  text: "#1A1917",
  textSec: "#767370",
  textTert: "#AEACA8",
  green: "#3A7D54",
  greenLight: "#E8F4EE",
  orange: "#C87533",
  orangeLight: "#FBF0E6",
  blue: "#4A6FA5",
  blueLight: "#EBF0F8",
  purple: "#8B6FA8",
  purpleLight: "#F2EEF8",
  pill: "#1A1917",
  pillText: "#FFFFFF",
};

// ─── Mock Data ─────────────────────────────────────────────────────────────
const ITEMS = [
  {
    id: 7, name: "Sungchan · RIIZE 1st · ver. A", group: "RIIZE", member: "Sungchan",
    album: "RIIZE 1st", version: "ver. A", releaseDate: "2024.03.15",
    avgPrice: 800, trend: "normal", inMarket: 0,
    ready: 9, interested: 34, watching: 52,
    condition: "S",
    bidHistory: [740, 750, 760, 755, 770, 780, 790, 800],
    demandTrend: [8, 10, 14, 18, 22, 25, 28, 30, 31, 33, 34, 34],
    readyBuyers: [
      { initials: "SC", user: "starcard99", trades: 14, joined: 2023, offer: 820, location: "Taoyuan" },
      { initials: "NJ", user: "nj_collector", trades: 12, joined: 2023, offer: 790, location: "Tainan" },
    ],
    similar: [
      { price: 620, label: "ver. B" }, { price: 760, label: "ver. C" },
      { price: 580, label: "ver. D" }, { price: 800, label: "ver. A" },
    ],
  },
  {
    id: 1, name: "Wonbin · RIIZE 1st · ver. A", group: "RIIZE", member: "Wonbin",
    album: "RIIZE 1st", version: "ver. A", releaseDate: "2024.03.15",
    avgPrice: 800, trend: "trending", inMarket: 0,
    ready: 12, interested: 47, watching: 73,
    condition: "A",
    bidHistory: [680, 700, 720, 710, 730, 750, 770, 790, 800, 820, 840],
    demandTrend: [10, 15, 20, 30, 38, 42, 50, 55, 60, 68, 75, 82],
    readyBuyers: [
      { initials: "KM", user: "kim_merch", trades: 32, joined: 2022, offer: 900, location: "Taipei" },
      { initials: "SY", user: "soyeon_fan", trades: 18, joined: 2023, offer: 850, location: "Taichung" },
      { initials: "PJ", user: "pjcollects", trades: 5, joined: 2024, offer: 800, location: "Kaohsiung" },
    ],
    similar: [
      { price: 780, label: "ver. B" }, { price: 920, label: "signed" },
      { price: 750, label: "ver. C" }, { price: 840, label: "ver. A" },
    ],
  },
  {
    id: 2, name: "Karina · Armageddon · ver. B", group: "aespa", member: "Karina",
    album: "Armageddon", version: "ver. B", releaseDate: "2024.05.22",
    avgPrice: 1200, trend: "trending", inMarket: 7,
    ready: 28, interested: 91, watching: 120,
    condition: "S",
    bidHistory: [900, 950, 980, 1000, 1050, 1100, 1150, 1200],
    demandTrend: [30, 40, 55, 65, 75, 85, 91],
    readyBuyers: [
      { initials: "AR", user: "aespa_rare", trades: 45, joined: 2022, offer: 1250, location: "Taipei" },
      { initials: "KF", user: "karina_forever", trades: 22, joined: 2023, offer: 1200, location: "Hsinchu" },
    ],
    similar: [
      { price: 1100, label: "ver. A" }, { price: 980, label: "ver. C" },
      { price: 1300, label: "signed" }, { price: 950, label: "ver. D" },
    ],
  },
  {
    id: 3, name: "Haerin · OMG · ver. C", group: "NewJeans", member: "Haerin",
    album: "OMG", version: "ver. C", releaseDate: "2023.01.02",
    avgPrice: 650, trend: "normal", inMarket: 2,
    ready: 5, interested: 22, watching: 48,
    condition: "B",
    bidHistory: [700, 690, 680, 665, 655, 650],
    demandTrend: [25, 22, 20, 19, 20, 22],
    readyBuyers: [
      { initials: "NJ", user: "nj_collector", trades: 12, joined: 2023, offer: 650, location: "Tainan" },
    ],
    similar: [
      { price: 620, label: "ver. A" }, { price: 680, label: "ver. B" },
      { price: 710, label: "signed" }, { price: 600, label: "ver. D" },
    ],
  },
  {
    id: 4, name: "Wonyoung · I've IVE · ver. A", group: "IVE", member: "Wonyoung",
    album: "I've IVE", version: "ver. A", releaseDate: "2023.04.10",
    avgPrice: 980, trend: "trending", inMarket: 1,
    ready: 19, interested: 63, watching: 95,
    condition: "A",
    bidHistory: [800, 820, 840, 870, 900, 940, 980],
    demandTrend: [35, 42, 50, 55, 60, 63],
    readyBuyers: [
      { initials: "IW", user: "ive_wonyoung", trades: 28, joined: 2022, offer: 990, location: "New Taipei" },
      { initials: "SC", user: "starcard99", trades: 14, joined: 2023, offer: 970, location: "Taoyuan" },
    ],
    similar: [
      { price: 920, label: "ver. B" }, { price: 950, label: "ver. C" },
      { price: 1050, label: "signed" }, { price: 900, label: "ver. D" },
    ],
  },
];

const COLLECTION_FOLDERS = [
  {
    id: "riize", name: "RIIZE",
    items: [
      { id: 101, group: "RIIZE", member: "Wonbin", name: "RIIZE 1st ver. A", avgPrice: 800, status: "ready" },
      { id: 102, group: "RIIZE", member: "Sungchan", name: "RIIZE 1st ver. B", avgPrice: 620, status: "private" },
      { id: 103, group: "RIIZE", member: "Wonbin", name: "RIIZE 1st ver. C", avgPrice: 750, status: "considering" },
      { id: 104, group: "RIIZE", member: "Eunseok", name: "RIIZE 1st ver. D", avgPrice: 580, status: "private" },
      { id: 105, group: "RIIZE", member: "Sungchan", name: "RIIZE 1st ver. A", avgPrice: 800, status: "private" },
    ],
  },
  {
    id: "aespa", name: "aespa",
    items: [
      { id: 201, group: "aespa", member: "Karina", name: "Armageddon ver. B", avgPrice: 1200, status: "considering" },
      { id: 202, group: "aespa", member: "Winter", name: "Girls ver. A", avgPrice: 850, status: "private" },
    ],
  },
  {
    id: "ive", name: "IVE",
    items: [
      { id: 301, group: "IVE", member: "Wonyoung", name: "I've IVE ver. A", avgPrice: 980, status: "ready" },
      { id: 302, group: "IVE", member: "Rei", name: "After Like", avgPrice: 620, status: "private" },
    ],
  },
  {
    id: "newjeans", name: "NewJeans",
    items: [
      { id: 401, group: "NewJeans", member: "Haerin", name: "OMG ver. C", avgPrice: 650, status: "private" },
    ],
  },
];

const ARTIST_FILTERS = ["All", "RIIZE", "aespa", "NewJeans", "IVE", "BTS", "Stray Kids"];

// ─── Helpers ────────────────────────────────────────────────────────────
const StatusDot = ({ status, size = 10 }) => {
  const col = { ready: C.green, considering: C.orange, private: "#C8C6C2" };
  return <span style={{ width: size, height: size, borderRadius: "50%", background: col[status] || C.textTert, display: "inline-block", flexShrink: 0 }} />;
};

const Pill = ({ children, active, onClick, style = {} }) => (
  <button onClick={onClick} style={{
    padding: "6px 14px", borderRadius: 99, border: "none", cursor: "pointer", fontFamily: "inherit",
    background: active ? C.pill : C.surface, color: active ? C.pillText : C.text,
    fontSize: 13, fontWeight: active ? 600 : 400, whiteSpace: "nowrap", ...style
  }}>
    {children}
  </button>
);

// ─── Tab Bar (faithful to screenshots) ───────────────────────────────────
const TabBar = ({ active, setPage, inboxBadge = 7 }) => {
  const tabs = [
    { id: "home", label: "Home", icon: (a) => <HomeIcon active={a} /> },
    { id: "search", label: "Search", icon: (a) => <SearchIcon active={a} /> },
    { id: "collection", label: "Collection", icon: (a) => <CollectionIcon active={a} /> },
    { id: "inbox", label: "Inbox", icon: (a) => <InboxIcon active={a} badge={!a && inboxBadge ? inboxBadge : null} /> },
    { id: "profile", label: "Profile", icon: (a) => <ProfileIcon active={a} /> },
  ];
  return (
    <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "min(390px, 100vw)", background: C.surface, borderTop: `1px solid ${C.border}`, display: "flex", zIndex: 100, paddingBottom: 20 }}>
      {tabs.map(t => {
        const isActive = active === t.id;
        return (
          <button key={t.id} onClick={() => setPage(t.id)}
            style={{ flex: 1, background: "none", border: "none", padding: "10px 0 4px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, position: "relative" }}>
            {t.icon(isActive)}
            <span style={{ fontSize: 10, color: isActive ? C.text : C.textTert, fontWeight: isActive ? 600 : 400, letterSpacing: 0.1, fontFamily: "inherit" }}>{t.label}</span>
            {isActive && <span style={{ position: "absolute", bottom: -2, width: 4, height: 4, borderRadius: "50%", background: C.text }} />}
          </button>
        );
      })}
    </div>
  );
};

// SVG Icons — matched to screenshot tab bar exactly
// Home: square outline, Search: magnifier, Collection: heart, Inbox: chat bubble, Profile: circle
const HomeIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="3" y="3" width="16" height="16" rx="2" stroke={active ? C.text : C.textTert} strokeWidth="1.8" fill="none" />
  </svg>
);
const SearchIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="9.5" cy="9.5" r="5.5" stroke={active ? C.text : C.textTert} strokeWidth="1.8" />
    <line x1="13.5" y1="13.5" x2="18.5" y2="18.5" stroke={active ? C.text : C.textTert} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const CollectionIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M11 18.5C11 18.5 3 13.5 3 8a4 4 0 0 1 8-0.5A4 4 0 0 1 19 8c0 5.5-8 10.5-8 10.5z"
      stroke={active ? C.text : C.textTert} strokeWidth="1.8" fill={active ? C.text : "none"} strokeLinejoin="round" />
  </svg>
);
const InboxIcon = ({ active, badge }) => (
  <div style={{ position: "relative", display: "inline-flex" }}>
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M4 4h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"
        stroke={active ? C.text : C.textTert} strokeWidth="1.8" fill="none" />
      <path d="M3 5l8 7 8-7" stroke={active ? C.text : C.textTert} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
    {badge && (
      <span style={{ position: "absolute", top: -4, right: -5, width: 14, height: 14, borderRadius: "50%", background: "#E84040", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: "#fff", fontWeight: 700 }}>
        {badge}
      </span>
    )}
  </div>
);
const ProfileIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="8.5" stroke={active ? C.text : C.textTert} strokeWidth="1.8" />
  </svg>
);

// ─── Page: SEARCH ────────────────────────────────────────────────────────
const RECENT_SEARCHES = ["Wonbin RIIZE 1st", "Karina Armageddon", "Haerin OMG ver. C"];

const SearchPage = ({ setPage, setSelectedItem }) => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const inputRef = useRef();

  const showResults = query.trim().length > 0 || filter !== "All";
  const results = showResults
    ? ITEMS.filter(i =>
        (i.name.toLowerCase().includes(query.toLowerCase()) ||
        i.group.toLowerCase().includes(query.toLowerCase()) ||
        i.member.toLowerCase().includes(query.toLowerCase())) &&
        (filter === "All" || i.group === filter)
      )
    : [];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      {/* Search bar */}
      <div style={{ padding: `${DESK ? "40px" : "56px"} ${PADX()} ${DESK ? "24px" : "14px"}`, background: C.bg }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.surface, border: `1px solid ${C.border}`, borderRadius: DESK ? 16 : 12, padding: DESK ? "16px 20px" : "10px 14px" }}>
          <svg width="16" height="16" viewBox="0 0 22 22" fill="none">
            <circle cx="10" cy="10" r="6" stroke={C.textTert} strokeWidth="1.8" />
            <line x1="14.5" y1="14.5" x2="19" y2="19" stroke={C.textTert} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Artist, album, member..."
            style={{ flex: 1, border: "none", background: "none", fontSize: DESK ? 17 : 14, outline: "none", fontFamily: "inherit", color: C.text }} />
          {query.length > 0 && (
            <button onClick={() => setQuery("")} style={{ background: "none", border: "none", cursor: "pointer", color: C.textTert, fontSize: 14, padding: 0, lineHeight: 1 }}>✕</button>
          )}
        </div>

        {/* Artist filter pills */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", marginTop: 12, scrollbarWidth: "none", paddingBottom: 2 }}>
          {ARTIST_FILTERS.map(f => <Pill key={f} active={filter === f} onClick={() => setFilter(f)}>{f}</Pill>)}
        </div>
      </div>

      <div style={{ padding: `0 ${PADX()}` }}>
        {/* Search results — only shown when user is typing */}
        {showResults ? (
          results.length > 0 ? (
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "4px 0 12px" }}>RESULTS</p>
              {DESK ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
                  {results.map(item => <TrendingCard key={item.id} big item={item} onClick={() => { setSelectedItem(item); setPage("item"); }} />)}
                </div>
              ) : (
              <div style={{ display: "flex", flexDirection: "column" }}>
                {results.map((item, i) => (
                  <div key={item.id} onClick={() => { setSelectedItem(item); setPage("item"); }}
                    style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < results.length - 1 ? `1px solid ${C.borderLight}` : "none", cursor: "pointer" }}>
                    <div style={{ width: 44, height: 44, background: C.surfaceAlt, borderRadius: 8, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ width: 26, height: 36, background: imgBg(item), borderRadius: 4, border: `1px solid ${C.border}` }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, margin: 0, color: C.text }}>{item.name}</p>
                      <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>{item.group} · avg. ${item.avgPrice.toLocaleString()}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontSize: 11, color: C.green, margin: 0, fontWeight: 600 }}>● {item.ready} ready</p>
                      <p style={{ fontSize: 11, color: C.orange, margin: "2px 0 0" }}>● {item.interested} interested</p>
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "60px 0", color: C.textTert }}>
              <p style={{ fontSize: 32, margin: "0 0 10px" }}>🔍</p>
              <p style={{ fontSize: 14 }}>No results for "{query}"</p>
            </div>
          )
        ) : (
          /* Empty state — clean, no products */
          <div style={DESK ? { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" } : undefined}>
            <div>
            {RECENT_SEARCHES.length > 0 && (
              <div style={{ marginBottom: 28 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "4px 0 10px" }}>RECENT</p>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {RECENT_SEARCHES.map((r, i) => (
                    <button key={r} onClick={() => setQuery(r)}
                      style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", background: "none", border: "none", borderBottom: i < RECENT_SEARCHES.length - 1 ? `1px solid ${C.borderLight}` : "none", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
                      <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><path d="M10 3v7l4 4" stroke={C.textTert} strokeWidth="1.6" strokeLinecap="round"/><circle cx="10" cy="10" r="7.5" stroke={C.textTert} strokeWidth="1.6"/></svg>
                      <span style={{ fontSize: 13, color: C.text }}>{r}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            </div>
            <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 12px" }}>POPULAR</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["RIIZE Wonbin", "aespa Karina", "IVE Wonyoung", "NewJeans Haerin", "BTS Jimin", "Stray Kids Felix"].map(p => (
                <button key={p} onClick={() => setQuery(p)}
                  style={{ padding: "7px 14px", borderRadius: 99, background: C.surface, border: `1px solid ${C.border}`, fontSize: 13, color: C.text, cursor: "pointer", fontFamily: "inherit" }}>
                  {p}
                </button>
              ))}
            </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Page: ITEM DETAIL ────────────────────────────────────────────────────
const INTENT_LABEL = { watching: "Watching", considering: "Considering", ready: "Ready to Buy" };

const ItemPage = ({ item, goBack, navigate, watchIntent, desktop }) => {
  const [sellOpen, setSellOpen] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);
  if (!item) return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", color: C.textSec, padding: 40 }}>
        <p style={{ fontSize: 48, margin: "0 0 12px" }}>📸</p>
        <p style={{ fontSize: 15 }}>Select an item from Search to view details</p>
      </div>
    </div>
  );

  const chartH = 72;
  const bids = item.bidHistory;
  const dem = item.demandTrend;
  const minB = Math.min(...bids), maxB = Math.max(...bids), rB = maxB - minB || 1;
  const bidPts = bids.map((v, i) => `${(i / (bids.length - 1)) * 280},${chartH - ((v - minB) / rB) * (chartH - 8) - 4}`).join(" ");
  const minD = 0, maxD = Math.max(...dem), rD = maxD - minD || 1;
  const demPts = dem.map((v, i) => `${(i / (dem.length - 1)) * 280},${chartH - ((v - minD) / rD) * (chartH - 8) - 4}`).join(" ");

  const backEl = (<>
      <div style={{ padding: "52px 16px 10px", background: C.bg, display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={goBack} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", color: C.text }}>‹</button>
      </div>
  </>);
  const titleEl = (<>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
          {[item.group, "Photocard", item.album, item.version, "2024"].map(t => (
            <span key={t} style={{ padding: "4px 12px", borderRadius: 99, border: `1px solid ${C.border}`, fontSize: 12, color: C.text, background: C.surface }}>{t}</span>
          ))}
        </div>

        {/* Title */}
        <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 4px", color: C.text, letterSpacing: -0.3 }}>{item.member} — {item.album}</h2>
        <p style={{ fontSize: 14, color: C.textSec, margin: "0 0 16px" }}>Photocard · {item.version}</p>

  </>);
  const statsEl = (<>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
          <div style={{ background: C.surface, borderRadius: 12, padding: "12px 12px" }}>
            <p style={{ fontSize: 11, color: C.textSec, margin: "0 0 4px" }}>Avg. price</p>
            <p style={{ fontSize: 18, fontWeight: 700, margin: 0, color: C.text }}>${item.avgPrice.toLocaleString()}</p>
          </div>
          <div style={{ background: C.surface, borderRadius: 12, padding: "12px 12px" }}>
            <p style={{ fontSize: 11, color: C.textSec, margin: "0 0 4px" }}>Trend</p>
            <p style={{ fontSize: 14, fontWeight: 700, margin: 0, color: item.trend === "trending" ? C.green : C.textSec }}>
              {item.trend === "trending" ? "↑ trending" : "→ normal"}
            </p>
          </div>
          <div style={{ background: C.surface, borderRadius: 12, padding: "12px 12px" }}>
            <p style={{ fontSize: 11, color: C.textSec, margin: "0 0 4px" }}>In market</p>
            <p style={{ fontSize: 18, fontWeight: 700, margin: 0, color: C.orange }}>{item.inMarket} selling</p>
          </div>
        </div>

  </>);
  const descEl = (<>
        <p style={{ fontSize: 13, fontWeight: 700, color: C.text, letterSpacing: 0.5, margin: "0 0 10px" }}>DESCRIPTION</p>
        <div style={{ background: C.surface, borderRadius: 12, overflow: "hidden", marginBottom: 20 }}>
          {[
            { l: "Album", v: item.album },
            { l: "Member", v: item.member },
            { l: "Version", v: item.version },
            { l: "Release date", v: item.releaseDate },
          ].map((row, i, arr) => (
            <div key={row.l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 16px", borderBottom: i < arr.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
              <span style={{ fontSize: 14, color: C.text }}>{row.l}</span>
              <span style={{ fontSize: 14, fontWeight: 500, color: C.text }}>{row.v}</span>
            </div>
          ))}
        </div>

  </>);
  const bidEl = (<>
        <p style={{ fontSize: 13, fontWeight: 700, color: C.text, letterSpacing: 0.5, margin: "0 0 10px" }}>BID HISTORY</p>
        <div style={{ background: C.surface, borderRadius: 12, padding: "16px 16px 12px", marginBottom: 20 }}>
          {/* Y-axis labels (price, low→high bottom to top) */}
          <div style={{ display: "flex", gap: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", paddingBottom: 20, marginRight: 6 }}>
              <span style={{ fontSize: 10, color: C.textTert }}>${maxB}</span>
              <span style={{ fontSize: 10, color: C.textTert }}>${Math.round((minB + maxB) / 2)}</span>
              <span style={{ fontSize: 10, color: C.textTert }}>${minB}</span>
            </div>
            <div style={{ flex: 1 }}>
              <svg width="100%" height={chartH} viewBox={`0 0 240 ${chartH}`} preserveAspectRatio="none">
                {/* Grid lines */}
                {[0, 0.5, 1].map(t => (
                  <line key={t} x1={0} y1={t * (chartH - 4) + 2} x2={240} y2={t * (chartH - 4) + 2} stroke={C.borderLight} strokeWidth={1} />
                ))}
                <polyline points={bidPts.replace(/(\d+\.?\d*),(\d+\.?\d*)/g, (_, x, y) => `${parseFloat(x) * 240/280},${y}`)} fill="none" stroke={C.green} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
                {bids.map((v, i) => {
                  const x = (i / (bids.length - 1)) * 240;
                  const y = chartH - ((v - minB) / rB) * (chartH - 8) - 4;
                  return <circle key={i} cx={x} cy={y} r={i === bids.length - 1 ? 4 : 2.5} fill={C.green} />;
                })}
              </svg>
              {/* X-axis dates */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                {["Feb 17", "Feb 22", "Feb 27", "Mar 3", "Mar 8", "Mar 13", "Mar 17"].map((d, i) => (
                  <span key={i} style={{ fontSize: 9, color: C.textTert }}>{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

  </>);
  const demandEl = (<>
        <p style={{ fontSize: 13, fontWeight: 700, color: C.text, letterSpacing: 0.5, margin: "0 0 10px" }}>DEMAND TREND (30 DAYS)</p>
        <div style={{ background: C.surface, borderRadius: 12, padding: "16px 16px 12px", marginBottom: 20 }}>
          <div style={{ display: "flex", gap: 0 }}>
            {/* Y-axis: demand count, 0 at bottom → max at top */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", paddingBottom: 20, marginRight: 6 }}>
              <span style={{ fontSize: 10, color: C.textTert }}>{Math.max(...dem)}</span>
              <span style={{ fontSize: 10, color: C.textTert }}>{Math.round(Math.max(...dem) / 2)}</span>
              <span style={{ fontSize: 10, color: C.textTert }}>0</span>
            </div>
            <div style={{ flex: 1 }}>
              <svg width="100%" height={chartH} viewBox={`0 0 240 ${chartH}`} preserveAspectRatio="none">
                <defs>
                  <linearGradient id="demGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={C.purple} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={C.purple} stopOpacity={0} />
                  </linearGradient>
                </defs>
                {[0, 0.5, 1].map(t => (
                  <line key={t} x1={0} y1={t * (chartH - 4) + 2} x2={240} y2={t * (chartH - 4) + 2} stroke={C.borderLight} strokeWidth={1} />
                ))}
                {(() => {
                  const pts = dem.map((v, i) => `${(i / (dem.length - 1)) * 240},${chartH - ((v - minD) / rD) * (chartH - 8) - 4}`).join(" ");
                  return (
                    <>
                      <polygon points={`0,${chartH} ${pts} 240,${chartH}`} fill="url(#demGrad2)" />
                      <polyline points={pts} fill="none" stroke={C.purple} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
                    </>
                  );
                })()}
              </svg>
              {/* X-axis dates */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                {["Feb 17", "Feb 22", "Feb 27", "Mar 3", "Mar 8", "Mar 13", "Mar 17"].map((d, i) => (
                  <span key={i} style={{ fontSize: 9, color: C.textTert }}>{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

  </>);
  const similarEl = (<>
        <p style={{ fontSize: 13, fontWeight: 700, color: C.text, letterSpacing: 0.5, margin: "0 0 10px" }}>SEE OTHER SIMILAR</p>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", scrollbarWidth: "none", marginBottom: 24 }}>
          {item.similar.map((s, i) => (
            <div key={i} style={{ flexShrink: 0, width: 90, background: C.surface, borderRadius: 12, overflow: "hidden" }}>
              <div style={{ height: 80, background: C.surfaceAlt, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 44, height: 62, background: "#E0DED8", borderRadius: 5, border: `1px solid ${C.border}` }} />
              </div>
              <div style={{ padding: "8px 10px" }}>
                <p style={{ fontSize: 14, fontWeight: 700, margin: 0, color: C.text }}>${s.price}</p>
                <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>{s.label}</p>
              </div>
            </div>
          ))}
        </div>
  </>);
  const ctaEl = (<>
        {watchIntent ? (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 6 }}>
              <button onClick={() => navigate("set-intent")}
                style={{ padding: "13px", background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, fontSize: 14, fontWeight: 700, color: C.text, cursor: "pointer", fontFamily: "inherit" }}>
                Change intent
              </button>
              {item.inMarket > 0 ? (
                <button onClick={() => navigate("buy-listings")}
                  style={{ padding: "13px", background: C.text, border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>
                  View listings
                </button>
              ) : (
                <div style={{ padding: "13px", background: C.surfaceAlt, border: `1.5px solid ${C.border}`, borderRadius: 12, fontSize: 14, fontWeight: 700, color: C.textTert, textAlign: "center" }}>
                  No listings yet
                </div>
              )}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <p style={{ fontSize: 11, color: C.textSec, margin: 0, textAlign: "center" }}>Current: {INTENT_LABEL[watchIntent]}</p>
              <p style={{ fontSize: 11, color: C.textSec, margin: 0, textAlign: "center" }}>
                {item.inMarket > 0 ? `${item.inMarket} listing${item.inMarket !== 1 ? "s" : ""} available` : watchIntent === "watching" ? "Turn on the bell to get notified" : "We'll notify you when listed"}
              </p>
            </div>
          </>
        ) : (
          <>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 6 }}>
          <button onClick={() => navigate("sell-buyers")}
            style={{ padding: "13px", background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, fontSize: 14, fontWeight: 700, color: C.text, cursor: "pointer", fontFamily: "inherit" }}>
            I want to sell
          </button>
          <button onClick={() => navigate("buy-listings")}
            style={{ padding: "13px", background: C.text, border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>
            I want to buy
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <p style={{ fontSize: 11, color: C.textSec, margin: 0, textAlign: "center" }}>{item.ready} buyer{item.ready !== 1 ? "s" : ""} ready</p>
          <p style={{ fontSize: 11, color: C.textSec, margin: 0, textAlign: "center" }}>{item.inMarket} listing{item.inMarket !== 1 ? "s" : ""} available</p>
        </div>
          </>
        )}
  </>);

  if (desktop) return (
    <div style={{ background: C.bg, minHeight: "100%", padding: "28px 40px 72px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <button onClick={goBack} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, padding: "8px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600, color: C.text, fontFamily: "inherit", marginBottom: 24 }}>‹ Back</button>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 5fr) minmax(0, 6fr)", gap: 48, alignItems: "start" }}>
          <div style={{ background: C.surfaceAlt, borderRadius: 24, border: `1px solid ${C.border}`, padding: "48px 24px 32px", display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
            <div style={{ width: 240, height: 336, background: imgBg(item), borderRadius: 14, border: `1px solid ${C.border}`, boxShadow: "0 18px 40px rgba(26,25,23,0.12)" }} />
            <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 99, padding: "10px 22px", display: "flex", gap: 16, whiteSpace: "nowrap" }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.green }}>● {item.ready} ready</span>
              <span style={{ color: C.border }}>|</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.orange }}>● {item.interested} interested</span>
              <span style={{ color: C.border }}>|</span>
              <span style={{ fontSize: 13, color: C.textSec }}>● {item.watching} watching</span>
            </div>
          </div>
          <div>
            {titleEl}
            {statsEl}
            <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 16 }}>
              {ctaEl}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 32, marginTop: 48 }}>
          <div>{descEl}{similarEl}</div>
          <div>{bidEl}{demandEl}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 190 }}>
      {backEl}

      {/* Image area */}
      <div style={{ background: C.surfaceAlt, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 0 16px", position: "relative" }}>
        <div style={{ width: 140, height: 196, background: imgBg(item), borderRadius: 10, border: `1px solid ${C.border}` }} />
        {/* Demand pills below image */}
        <div style={{ position: "absolute", bottom: -18, left: "50%", transform: "translateX(-50%)", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 99, padding: "8px 18px", display: "flex", gap: 14, whiteSpace: "nowrap", boxShadow: "0 2px 10px rgba(0,0,0,0.08)" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: C.green }}>● {item.ready} ready</span>
          <span style={{ color: C.border }}>|</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: C.orange }}>● {item.interested} interested</span>
          <span style={{ color: C.border }}>|</span>
          <span style={{ fontSize: 12, color: C.textSec }}>● {item.watching} watching</span>
        </div>
      </div>

      <div style={{ padding: "32px 16px 0" }}>
        {titleEl}
        {statsEl}
        {descEl}
        {bidEl}
        {demandEl}
        {similarEl}
      </div>

      {/* Bottom CTAs */}
      <div style={{ position: "fixed", bottom: NAV_H, left: "50%", transform: "translateX(-50%)", width: FRAME_W, background: C.surface, borderTop: `1px solid ${C.border}`, padding: "12px 16px 12px", zIndex: 50 }}>
        {ctaEl}
      </div>
    </div>
  );
};

// ─── Page: COLLECTION (folders view) ──────────────────────────────────────
const CollectionPage = ({ setPage, setSelectedFolder, collBgPreset, setCollBgPreset, collBgPhoto, setCollBgPhoto, collPhotoZoom, setCollPhotoZoom, collPhotoY, setCollPhotoY, collPhotoOpacity, setCollPhotoOpacity }) => {
  const [showCustomise, setShowCustomise] = useState(false);
  const folders = useDemo().folders;
  const [bgMode, setBgMode] = useState("presets");
  const fileRef = useRef();

  // Aliases for readability inside this component
  const bgPreset = collBgPreset; const setBgPreset = setCollBgPreset;
  const bgPhoto = collBgPhoto;   const setBgPhoto = setCollBgPhoto;
  const photoZoom = collPhotoZoom; const setPhotoZoom = setCollPhotoZoom;
  const photoY = collPhotoY;       const setPhotoY = setCollPhotoY;
  const photoOpacity = collPhotoOpacity; const setPhotoOpacity = setCollPhotoOpacity;

  const presets = {
    pink: { bg: "linear-gradient(180deg, #F9E4EE 0%, #FAEEF5 100%)", patternColor: "#E8B4CB" },
    blue: { bg: "linear-gradient(180deg, #E4EEF9 0%, #EEF2FA 100%)", patternColor: "#B4C8E8" },
    green: { bg: "linear-gradient(180deg, #E4F9EE 0%, #EEF9F2 100%)", patternColor: "#B4E8C8" },
    dark: { bg: "linear-gradient(180deg, #2A2826 0%, #1A1816 100%)", patternColor: "#555" },
  };

  const isDark = bgPreset === "dark" && !bgPhoto;
  const textOnBg = isDark ? "#fff" : C.text;
  const textSecOnBg = isDark ? "rgba(255,255,255,0.65)" : C.textSec;
  const cardBg = isDark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.80)";
  const cardBorder = isDark ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.6)";

  const pageBgStyle = bgPhoto
    ? {
        backgroundImage: `url(${bgPhoto})`,
        backgroundSize: `${photoZoom}%`,
        backgroundPosition: `center ${photoY}%`,
        backgroundRepeat: "no-repeat",
        backgroundColor: C.bg,
      }
    : { background: presets[bgPreset].bg };

  // Overlay to reduce photo opacity (white overlay at inverse opacity)
  const photoOverlayOpacity = bgPhoto ? (1 - photoOpacity / 100) : 0;

  return (
    <div style={{ ...pageBgStyle, minHeight: "100vh", paddingBottom: 90, position: "relative" }}>
      {/* Opacity overlay — dims the background photo */}
      {bgPhoto && <div style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)", width: FRAME_W, height: "100vh", background: C.bg, opacity: photoOverlayOpacity, zIndex: 0, pointerEvents: "none" }} />}
      <CollBgHearts patternColor={presets[bgPreset].patternColor} bgPhoto={bgPhoto} isDark={isDark} />
      <div style={{ position: "relative", zIndex: 1, padding: `${DESK ? "36px" : "52px"} ${PADX()} 0` }}>
        {/* Header row */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.09)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: textOnBg }}>{ini(CUR)}</div>
          <div>
            <p style={{ fontSize: 16, fontWeight: 700, margin: 0, color: textOnBg }}>{nm(CUR)}</p>
            <p style={{ fontSize: 12, color: textSecOnBg, margin: "2px 0 0" }}>{folders.length} folders · 24 items</p>
          </div>
          <button onClick={() => setShowCustomise(!showCustomise)}
            style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 5, padding: "7px 14px", borderRadius: 20, background: isDark ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.85)", border: `1px solid ${cardBorder}`, cursor: "pointer", fontSize: 12, fontWeight: 600, color: textOnBg, fontFamily: "inherit", backdropFilter: "blur(8px)" }}>
            ✏ Customise
          </button>
        </div>

        {/* Customise Panel */}
        {showCustomise && (
          <div style={{ background: "rgba(255,255,255,0.93)", backdropFilter: "blur(16px)", borderRadius: 16, padding: "16px", marginBottom: 16 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
              <button onClick={() => setBgMode("presets")}
                style={{ padding: "6px 16px", borderRadius: 99, border: "none", background: bgMode === "presets" ? C.surface : "transparent", fontWeight: bgMode === "presets" ? 600 : 400, fontSize: 13, cursor: "pointer", fontFamily: "inherit", boxShadow: bgMode === "presets" ? "0 1px 4px rgba(0,0,0,0.12)" : "none", color: C.text }}>
                Presets
              </button>
              <button onClick={() => setBgMode("myphoto")}
                style={{ padding: "6px 16px", borderRadius: 99, border: "none", background: bgMode === "myphoto" ? C.text : "transparent", color: bgMode === "myphoto" ? "#fff" : C.text, fontWeight: bgMode === "myphoto" ? 600 : 400, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>
                My photo
              </button>
            </div>

            {bgMode === "presets" ? (
              <div style={{ display: "flex", gap: 10 }}>
                {Object.entries(presets).map(([key, p]) => (
                  <button key={key} onClick={() => { setBgPreset(key); setBgPhoto(null); }}
                    style={{ width: 44, height: 44, borderRadius: 10, background: p.bg, border: `3px solid ${bgPreset === key && !bgPhoto ? C.text : "transparent"}`, cursor: "pointer" }} />
                ))}
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                  <button onClick={() => fileRef.current.click()}
                    style={{ width: 80, height: 80, borderRadius: 10, border: `2px dashed ${C.border}`, background: C.surfaceAlt, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", gap: 4 }}>
                    <span style={{ fontSize: 18 }}>📷</span>
                    <span style={{ fontSize: 11, color: C.textSec }}>Add photo</span>
                  </button>
                {bgPhoto && <div style={{ width: 80, height: 80, borderRadius: 10, overflow: "hidden", border: `3px solid ${C.text}`, position: "relative" }}>
                  <img src={bgPhoto} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: photoOpacity / 100 }} alt="" />
                  <button onClick={() => setBgPhoto(null)} style={{ position: "absolute", top: 3, right: 3, width: 18, height: 18, borderRadius: "50%", background: "rgba(0,0,0,0.6)", border: "none", color: "#fff", fontSize: 10, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
                </div>}
                  <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => {
                    const f = e.target.files[0];
                    if (f) { const r = new FileReader(); r.onload = ev => { setBgPhoto(ev.target.result); setPhotoZoom(100); setPhotoY(50); setPhotoOpacity(100); }; r.readAsDataURL(f); }
                  }} />
                </div>
                {bgPhoto && (
                  <div>
                    {[
                      { label: "Zoom", value: photoZoom, min: 50, max: 200, onChange: v => setPhotoZoom(v), display: `${photoZoom}%` },
                      { label: "Move up/down", value: photoY, min: 0, max: 100, onChange: v => setPhotoY(v), display: null },
                      { label: "Opacity", value: photoOpacity, min: 10, max: 100, onChange: v => setPhotoOpacity(v), display: `${photoOpacity}%` },
                    ].map(s => (
                      <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                        <span style={{ fontSize: 12, color: C.text, width: 88, flexShrink: 0 }}>{s.label}</span>
                        <input type="range" min={s.min} max={s.max} value={s.value}
                          onChange={e => s.onChange(Number(e.target.value))}
                          style={{ flex: 1, accentColor: C.text }} />
                        {s.display && <span style={{ fontSize: 11, color: C.textSec, width: 30, textAlign: "right", flexShrink: 0 }}>{s.display}</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* See all */}
        <div onClick={() => setPage("see-all")} style={{ background: cardBg, border: `1px solid ${cardBorder}`, backdropFilter: "blur(10px)", borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, marginBottom: 20, cursor: "pointer" }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "#F5E6EA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🤍</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 15, fontWeight: 600, margin: 0, color: C.text }}>See all</p>
            <p style={{ fontSize: 12, color: C.textSec, margin: "2px 0 0" }}>24 items</p>
          </div>
          <span style={{ color: C.textTert, fontSize: 16 }}>›</span>
        </div>

        {/* Folders */}
        <p style={{ fontSize: 12, fontWeight: 700, color: textSecOnBg, letterSpacing: 0.8, margin: "0 0 12px" }}>FOLDERS</p>
        <div style={{ display: "grid", gridTemplateColumns: DESK ? "repeat(auto-fill, minmax(220px, 1fr))" : "1fr 1fr", gap: DESK ? 16 : 12 }}>
          {folders.map(folder => (
            <div key={folder.id} onClick={() => { setSelectedFolder(folder); setPage("folder"); }}
              style={{ background: cardBg, border: `1px solid ${cardBorder}`, backdropFilter: "blur(10px)", borderRadius: 14, overflow: "hidden", cursor: "pointer" }}>
              <div style={{ padding: 10, display: "grid", gridTemplateColumns: "1fr auto", gap: 6, height: 80 }}>
                <div style={{ background: imgBg(folder.items[0], "rgba(0,0,0,0.07)"), borderRadius: 8 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 36 }}>
                  <div style={{ flex: 1, background: imgBg(folder.items[1], "rgba(0,0,0,0.07)"), borderRadius: 6 }} />
                  <div style={{ flex: 1, background: imgBg(folder.items[2], "rgba(0,0,0,0.07)"), borderRadius: 6 }} />
                </div>
              </div>
              <div style={{ padding: "4px 12px 14px" }}>
                <p style={{ fontSize: 15, fontWeight: 700, margin: 0, color: C.text }}>{folder.name}</p>
                <p style={{ fontSize: 12, color: C.textSec, margin: "3px 0 0" }}>{folder.items.length} items</p>
              </div>
            </div>
          ))}
          <div onClick={() => setPage("new-folder")} style={{ background: "rgba(255,255,255,0.45)", border: `1.5px dashed ${cardBorder}`, backdropFilter: "blur(8px)", borderRadius: 14, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 130, cursor: "pointer" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 18, color: C.textTert, lineHeight: 1 }}>+</span>
            </div>
            <span style={{ fontSize: 13, color: C.textTert }}>New folder</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Page: COLLECTION INNER (items grid) ─────────────────────────────────
const FolderPage = ({ folder, goBack, collBgPreset, collBgPhoto, collPhotoZoom, collPhotoY, collPhotoOpacity }) => {
  const [filter, setFilter] = useState("All");
  if (!folder) return null;

  const filters = ["All", "Private", "Considering", "Ready to sell"];
  const filtered = filter === "All" ? folder.items : folder.items.filter(i => {
    if (filter === "Private") return i.status === "private";
    if (filter === "Considering") return i.status === "considering";
    if (filter === "Ready to sell") return i.status === "ready";
    return true;
  });

  const { pageBgStyle, photoOverlayOpacity, patternColor, cardBg, cardBorder, textOnBg, textSecOnBg, bgPhoto, isDark } = useCollBg({ collBgPreset, collBgPhoto, collPhotoZoom, collPhotoY, collPhotoOpacity });

  return (
    <div style={{ ...pageBgStyle, minHeight: "100vh", paddingBottom: 110, position: "relative" }}>
      {bgPhoto && <div style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)", width: FRAME_W, height: "100vh", background: C.bg, opacity: photoOverlayOpacity, zIndex: 0, pointerEvents: "none" }} />}
      <CollBgHearts patternColor={patternColor} bgPhoto={bgPhoto} isDark={isDark} />
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ padding: `${DESK ? "28px" : "52px"} ${PADX()} 12px`, background: isDark ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.7)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${cardBorder}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <button onClick={goBack} style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", color: textOnBg }}>‹</button>
            <p style={{ fontSize: 16, fontWeight: 700, margin: 0, color: textOnBg }}>{folder.name}</p>
          </div>
          {/* User row */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: textOnBg }}>{ini(CUR)}</div>
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, margin: 0, color: textOnBg }}>{nm(CUR)}</p>
              <p style={{ fontSize: 11, color: textSecOnBg, margin: "2px 0 0" }}>{folder.items.length} items · {folder.name}</p>
            </div>
          </div>
          {/* Filter tabs */}
          <div style={{ display: "flex", gap: 4 }}>
            {filters.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ padding: "6px 12px", borderRadius: 99, border: "none", fontFamily: "inherit", fontSize: 12, cursor: "pointer", background: filter === f ? (isDark ? "#fff" : C.text) : "transparent", color: filter === f ? (isDark ? C.text : "#fff") : textOnBg, fontWeight: filter === f ? 600 : 400 }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: 14, padding: `12px ${PADX()} 8px`, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: textSecOnBg, display: "flex", alignItems: "center", gap: 4 }}><StatusDot status="private" size={8} /> Private</span>
          <span style={{ fontSize: 12, color: textSecOnBg, display: "flex", alignItems: "center", gap: 4 }}><StatusDot status="considering" size={8} /> Considering</span>
          <span style={{ fontSize: 12, color: textSecOnBg, display: "flex", alignItems: "center", gap: 4 }}><StatusDot status="ready" size={8} /> Ready to sell</span>
        </div>

        {/* Grid */}
        <div style={{ padding: `0 ${PADX()}`, display: "grid", gridTemplateColumns: DESK ? "repeat(auto-fill, minmax(150px, 1fr))" : "1fr 1fr 1fr", gap: 10 }}>
          {filtered.map(item => (
            <div key={item.id} style={{ background: cardBg, border: `1px solid ${cardBorder}`, backdropFilter: "blur(8px)", borderRadius: 12, overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}>
                <StatusDot status={item.status} size={10} />
              </div>
              <div style={{ background: "rgba(0,0,0,0.05)", aspectRatio: "3/4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: "60%", height: "75%", background: imgBg(item), borderRadius: 6, border: `1px solid ${C.border}` }} />
              </div>
              <div style={{ padding: "8px 8px 10px" }}>
                <p style={{ fontSize: 10, color: textSecOnBg, margin: "0 0 2px" }}>{item.group} · {item.member}</p>
                <p style={{ fontSize: 12, fontWeight: 700, margin: "0 0 3px", color: textOnBg, lineHeight: 1.25 }}>{item.name}</p>
                <p style={{ fontSize: 12, color: textSecOnBg, margin: 0 }}>avg. ${item.avgPrice}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Total value banner — follows current filter */}
        {(() => {
          const displayItems = filtered;
          const displayValue = displayItems.reduce((s, i) => s + i.avgPrice, 0);
          const filterLabel = filter === "All" ? `All ${folder.items.length} items` : `${displayItems.length} ${filter.toLowerCase()} items`;
          return (
            <div style={{ margin: `20px ${PADX()} 0`, background: cardBg, border: `1px solid ${cardBorder}`, backdropFilter: "blur(8px)", borderRadius: 14, padding: "16px 18px" }}>
              <p style={{ fontSize: 12, color: textSecOnBg, margin: "0 0 4px", fontWeight: 500 }}>{folder.name} · {filterLabel}</p>
              <p style={{ fontSize: 22, fontWeight: 800, margin: 0, color: textOnBg }}>
                ${displayValue.toLocaleString()}
              </p>
              {filter === "All" && (
                <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
                  {[
                    { label: "Private", status: "private", color: C.textTert },
                    { label: "Considering", status: "considering", color: C.orange },
                    { label: "Ready", status: "ready", color: C.green },
                  ].map(s => {
                    const items = folder.items.filter(i => i.status === s.status);
                    return (
                      <div key={s.status}>
                        <p style={{ fontSize: 10, color: textSecOnBg, margin: "0 0 2px" }}>{s.label}</p>
                        <p style={{ fontSize: 13, fontWeight: 700, margin: 0, color: s.color }}>${items.reduce((sum, i) => sum + i.avgPrice, 0).toLocaleString()}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
};

// ─── Page: INBOX ──────────────────────────────────────────────────────────
const InboxPage = ({ setPage, openActivity, openChat }) => {
  const dx = useDemo();

  const activityCards = [
    { id: "trades", label: "Trades", icon: "✅", badge: dx.badge("trades"), color: "#E8F4EE", iconBg: "#C8EED8" },
    { id: "watchlist", label: "Watchlist", icon: "🤍", badge: dx.badge("watchlist"), color: "#FEE8F0", iconBg: "#FBCEDE" },
    { id: "system", label: "System", icon: "🔔", badge: dx.badge("system"), color: "#E8F0FB", iconBg: "#C8D8F5" },
  ];

  const last = dx.chatMsgs[dx.chatMsgs.length - 1];
  const liveConv = last ? [{ id: dx.other, initials: ini(dx.other), color: USERS[dx.other].bg, textColor: USERS[dx.other].fg, user: nm(dx.other),
    msg: (last.from === CUR ? "You: " : "") + last.text, time: relTime(last.ts), unread: dx.chatUnread > 0 }] : [];
  const staticMsgs = CUR !== "yujin" ? [] : [
    { initials: "KM", color: "#E8EAF6", textColor: C.blue, user: "kim_merch", msg: "Ok sounds good, I'll transfer now", time: "2m ago", unread: true },
    { initials: "SY", color: "#E8F4EE", textColor: C.green, user: "soyeon_fan", msg: "Is the condition really A? Can you send ...", time: "1h ago", unread: true },
    { initials: "PJ", color: "#FDF0E6", textColor: C.orange, user: "pjcollects", msg: "Sure, let me check my collection first", time: "3h ago", unread: false },
    { initials: "YR", color: "#F4EBF9", textColor: C.purple, user: "yerin_cards", msg: "Thanks for the trade!", time: "Yesterday", unread: false },
    { initials: "MJ", color: "#F0F0EF", textColor: C.textSec, user: "mj_riize_fan", msg: "Do you have the ver. C as well?", time: "2 days ago", unread: false },
  ];
  const messages = [...liveConv, ...staticMsgs];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ padding: "56px 16px 0" }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 20px", letterSpacing: -0.4 }}>Inbox</h2>

        {/* Activity cards */}
        <div style={{ background: C.surface, borderRadius: 16, padding: "16px", marginBottom: 24 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 12px" }}>ACTIVITY</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {activityCards.map(a => (
              <button key={a.id} onClick={() => openActivity(a.id)}
                style={{ background: a.color, borderRadius: 12, padding: "14px 12px", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, position: "relative", fontFamily: "inherit" }}>
                {a.badge && (
                  <div style={{ position: "absolute", top: 8, right: 8, width: 18, height: 18, borderRadius: "50%", background: "#E84040", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 10, color: "#fff", fontWeight: 700 }}>{a.badge}</span>
                  </div>
                )}
                <div style={{ width: 42, height: 42, borderRadius: 10, background: a.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                  {a.icon}
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{a.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <p style={{ fontSize: 12, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 10px" }}>MESSAGES</p>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {messages.map((m, i) => (
            <div key={m.user} onClick={() => openChat(m.id || m.user)} style={{ display: "flex", gap: 12, padding: "14px 0", borderBottom: i < messages.length - 1 ? `1px solid ${C.borderLight}` : "none", alignItems: "center", cursor: "pointer" }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: m.textColor, flexShrink: 0 }}>
                {m.initials}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 3 }}>
                  <span style={{ fontSize: 14, fontWeight: m.unread ? 700 : 600, color: C.text }}>{m.user}</span>
                  <span style={{ fontSize: 11, color: C.textTert, flexShrink: 0, marginLeft: 8 }}>{m.time}</span>
                </div>
                <p style={{ fontSize: 13, color: m.unread ? C.text : C.textSec, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.msg}</p>
              </div>
              {m.unread && <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.blue, flexShrink: 0 }} />}
            </div>
          ))}
          {messages.length === 0 && <p style={{ fontSize: 13, color: C.textSec, margin: "6px 0 0" }}>No messages yet.</p>}
        </div>
      </div>
    </div>
  );
};

// ─── Page: HOME ───────────────────────────────────────────────────────────
// ─── Layout helpers (desktop vs mobile) ───────────────────────────────────
let NAV_H = 72; // height of the bottom tab bar on mobile; 0 on desktop (set by App)
let DESK = false; // true on desktop layout (set by App)
let FRAME_W = "min(390px, 100vw)"; // width of fixed bars / backgrounds (set by App)
const PADX = () => (DESK ? "max(40px, calc((100% - 1280px) / 2))" : "16px");

// ─── Demo users & simulated trading (saved in this browser) ───────────────
const USERS = {
  yujin: { name: "yujin", initials: "YJ", bg: "#F2EEF8", fg: "#8B6FA8" },
  minji: { name: "minji", initials: "MJ", bg: "#E8F4EE", fg: "#3A7D54" },
};
let CUR = "yujin"; // current demo user (set by App)
const DEMO_KEY = "fgm-demo-v1";
const freshDemo = () => ({ user: "yujin", listings: [demoSeedListing(), ...MY_LISTINGS_DATA.map(l => ({ ...l, seller: "yujin" }))], chats: {}, chatRead: { yujin: 0, minji: 0 }, seedV: 2, intents: { yujin: {}, minji: {} }, notes: { yujin: [], minji: [] }, seen: { yujin: {}, minji: {} }, orders: [] });
const svgUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg).replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/'/g, "%27")}`;
const DEMO_FRONT = svgUrl('<svg xmlns="http://www.w3.org/2000/svg" width="330" height="510" viewBox="0 0 330 510"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CDBBE6"/><stop offset="1" stop-color="#F4C9B4"/></linearGradient></defs><rect width="330" height="510" rx="22" fill="url(#g)"/><circle cx="165" cy="200" r="78" fill="#fff" fill-opacity="0.45"/><rect x="95" y="290" width="140" height="150" rx="70" fill="#fff" fill-opacity="0.45"/><text x="28" y="476" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="700" fill="#fff">SUNGCHAN</text><text x="28" y="56" font-family="Helvetica, Arial, sans-serif" font-size="20" font-weight="700" fill="#fff" letter-spacing="3">RIIZE</text></svg>');
const DEMO_BACK = svgUrl('<svg xmlns="http://www.w3.org/2000/svg" width="330" height="510" viewBox="0 0 330 510"><rect width="330" height="510" rx="22" fill="#F3EEE8"/><rect x="18" y="18" width="294" height="474" rx="14" fill="none" stroke="#D9CCE8" stroke-width="3"/><text x="165" y="245" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="34" font-weight="800" fill="#8B6FA8" letter-spacing="4">RIIZE</text><text x="165" y="285" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="18" fill="#8B6FA8">1st · ver. A</text></svg>');
const demoSeedListing = () => ({ id: "L-demo-sungchan", itemId: 7, name: "Sungchan · RIIZE 1st · ver. A", group: "RIIZE", seller: "minji", price: 780, condition: "S",
  note: "Pulled from my own album, kept in a sleeve since day one.", ships: ["711"], front: DEMO_FRONT, back: DEMO_BACK, status: "active", watching: 52, interested: 34, ready: 9, createdAt: Date.now() });
const chatKey = (a, b) => [a, b].sort().join("|");
const otherOf = (u) => (u === "yujin" ? "minji" : "yujin");
const todayStr = () => new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
const notify = (d, to, type, text) => ({ ...d, notes: { ...d.notes, [to]: [{ id: `N-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, type, text, ts: Date.now(), unread: true }, ...(d.notes[to] || [])] } });
const intentLevel = (d, u, id) => {
  const live = d.intents[u] && d.intents[u][id];
  if (live) return live.level;
  if (u === "yujin") { const w = WATCHLIST_ITEMS.find(x => x.id === id); return w ? w.intent : null; }
  return null;
};
const rowFromItem = (it, level) => ({ id: it.id, group: it.group, member: it.member, name: `${it.album} ${it.version}`, avgPrice: it.avgPrice, supply: it.inMarket || 0, intent: level, trend: it.trend, ready: it.ready, interested: it.interested });
const loadDemo = () => {
  try {
    const raw0 = window.localStorage.getItem(DEMO_KEY);
    const raw = raw0 && raw0.replace(/Seunghan/g, "Sungchan").replace(/SEUNGHAN/g, "SUNGCHAN").replace(/seunghan/g, "sungchan"); // name fix (RIIZE has no Seunghan)
    if (raw) { const d = JSON.parse(raw); if (d && d.user && USERS[d.user]) { const m = { ...freshDemo(), ...d }; if (!d.seedV) { m.listings = [demoSeedListing(), ...(d.listings || [])]; m.seedV = 2; } return m; } }
  } catch (e) { /* storage unavailable */ }
  return freshDemo();
};
const relTime = (ts) => {
  const m = Math.floor((Date.now() - ts) / 60000);
  if (m < 1) return "Just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
};
let NAMES = {}; // display names chosen in Settings (set by App)
const nm = (u) => (u && NAMES[u]) || u;
const ini = (u) => (USERS[u] && NAMES[u] && NAMES[u] !== u ? (NAMES[u].replace(/[^a-z0-9]/gi, "").slice(0, 2) || "?").toUpperCase() : USERS[u] ? USERS[u].initials : "?");
// card images come from photos sellers uploaded (newest first)
let CARD_IMG = {};
const norm = (t) => (t || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const ckey = (x) => norm((x.name || "").includes("·") ? x.name : (x.member || "") + (x.name || ""));
const imgBg = (x, fallback = "#E0DED8") => { const u = x && CARD_IMG[ckey(x)]; return u ? `center / cover no-repeat url(${u})` : fallback; };
// price change vs. 7 days ago (bid history is one point per day)
const priceChange = (it) => {
  const h = it.bidHistory || [];
  const prev = h.length ? (h.length >= 8 ? h[h.length - 8] : h[0]) : it.avgPrice;
  const diff = it.avgPrice - prev;
  return { prev, diff, pct: prev ? Math.round((diff / prev) * 100) : 0 };
};
const HERO_PRESETS = {
  blush: { label: "Blush", bg: "linear-gradient(120deg, #EEE7F5 0%, #F8E9DF 52%, #E5EFE7 100%)" },
  lilac: { label: "Lilac", bg: "linear-gradient(120deg, #E6DDF3 0%, #F1EAF8 100%)" },
  peach: { label: "Peach", bg: "linear-gradient(120deg, #FBE3D6 0%, #FDF0E8 100%)" },
  mint: { label: "Mint", bg: "linear-gradient(120deg, #DCEFE3 0%, #EEF7F1 100%)" },
  night: { label: "Night", bg: "linear-gradient(120deg, #2A2826 0%, #3A3340 100%)", dark: true },
};
const DemoCtx = createContext(null);
const useDemo = () => useContext(DemoCtx);

// shrink an uploaded photo so it fits in browser storage
const shrinkImage = (dataUrl, max = 480) => new Promise(resolve => {
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    try { resolve(c.toDataURL("image/jpeg", 0.8)); } catch (e) { resolve(dataUrl); }
  };
  img.onerror = () => resolve(dataUrl);
  img.src = dataUrl;
});

// ─── Floating demo switcher ───────────────────────────────────────────────
const DemoSwitcher = ({ user, onSwitch, onReset }) => {
  const [open, setOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const u = USERS[user];
  const pos = DESK
    ? { right: 152, top: 10 }
    : { right: "calc(50vw - min(195px, 50vw) + 12px)", top: 10 };
  return (
    <div style={{ position: "fixed", zIndex: 300, ...pos, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
      <button onClick={() => { setOpen(o => !o); setConfirmReset(false); }}
        style={{ display: "flex", alignItems: "center", gap: 8, padding: DESK ? "8px 14px 8px 8px" : "5px 10px 5px 5px", borderRadius: 99, border: `1px solid ${C.border}`, background: C.surface, boxShadow: "0 6px 20px rgba(26,25,23,0.14)", cursor: "pointer", fontFamily: "inherit" }}>
        <span style={{ width: DESK ? 28 : 22, height: DESK ? 28 : 22, borderRadius: "50%", background: u.bg, color: u.fg, fontSize: DESK ? 11 : 9, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{ini(user)}</span>
        <span style={{ fontSize: DESK ? 13 : 11, color: C.text }}><span style={{ color: C.textSec }}>Demo · </span><b>{nm(user)}</b> ⇄</span>
      </button>
      {open && (
        <div style={{ width: 240, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, boxShadow: "0 12px 32px rgba(26,25,23,0.16)", overflow: "hidden" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: 0, padding: "12px 14px 6px" }}>SWITCH USER</p>
          {Object.values(USERS).map(x => (
            <button key={x.name} onClick={() => { setOpen(false); if (x.name !== user) onSwitch(x.name); }}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: x.name === user ? C.surfaceAlt : "none", border: "none", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: x.bg, color: x.fg, fontSize: 11, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{ini(x.name)}</span>
              <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: C.text }}>{nm(x.name)}</span>
              {x.name === user && <span style={{ fontSize: 13, color: C.green }}>✓</span>}
            </button>
          ))}
          <div style={{ borderTop: `1px solid ${C.borderLight}`, padding: "10px 14px 12px" }}>
            {!confirmReset ? (
              <button onClick={() => setConfirmReset(true)} style={{ background: "none", border: "none", padding: 0, fontSize: 13, fontWeight: 600, color: C.orange, cursor: "pointer", fontFamily: "inherit" }}>Reset demo</button>
            ) : (
              <div>
                <p style={{ fontSize: 12, color: C.textSec, margin: "0 0 8px", lineHeight: 1.5 }}>Clear all listings, orders and notifications created in this demo?</p>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => setConfirmReset(false)} style={{ flex: 1, padding: "7px", borderRadius: 8, border: `1px solid ${C.border}`, background: "none", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", color: C.text }}>Cancel</button>
                  <button onClick={() => { setOpen(false); setConfirmReset(false); onReset(); }} style={{ flex: 1, padding: "7px", borderRadius: 8, border: "none", background: C.orange, color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Reset</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};


const useIsDesktop = () => {
  const q = "(min-width: 1024px)";
  const [is, setIs] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setIs(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return is;
};

// ─── Top navigation (desktop) ─────────────────────────────────────────────
const TopNav = ({ active, setPage, inboxBadge = 7 }) => {
  const links = [{ id: "home", label: "Home" }, { id: "search", label: "Search" }, { id: "collection", label: "Collection" }];
  return (
    <div style={{ height: 64, flexShrink: 0, background: C.surface, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", padding: "0 40px", gap: 40, position: "relative", zIndex: 100 }}>
      <button onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0, fontFamily: "inherit" }}>
        <span style={{ position: "relative", width: 26, height: 30 }}>
          <span style={{ position: "absolute", left: 0, top: 2, width: 18, height: 26, borderRadius: 4, background: "#D9CCE8", transform: "rotate(-10deg)" }} />
          <span style={{ position: "absolute", left: 7, top: 0, width: 18, height: 26, borderRadius: 4, background: C.text }} />
        </span>
        <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.4, color: C.text }}>Fan Goods Market</span>
      </button>
      <nav style={{ display: "flex", gap: 6 }}>
        {links.map(l => {
          const on = active === l.id;
          return (
            <button key={l.id} onClick={() => setPage(l.id)}
              style={{ padding: "8px 14px", borderRadius: 99, border: "none", background: on ? C.surfaceAlt : "transparent", color: on ? C.text : C.textSec, fontSize: 14, fontWeight: on ? 700 : 500, cursor: "pointer", fontFamily: "inherit" }}>
              {l.label}
            </button>
          );
        })}
      </nav>
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
        <button onClick={() => setPage("inbox")} aria-label="Inbox"
          style={{ position: "relative", width: 40, height: 40, borderRadius: "50%", border: `1px solid ${active === "inbox" ? C.text : C.border}`, background: C.surface, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <InboxIcon active={active === "inbox"} badge={null} />
          {inboxBadge ? <span style={{ position: "absolute", top: -3, right: -3, minWidth: 18, height: 18, borderRadius: 9, background: "#E84040", color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px" }}>{inboxBadge}</span> : null}
        </button>
        <button onClick={() => setPage("profile")} aria-label="Profile"
          style={{ width: 40, height: 40, borderRadius: "50%", border: `2px solid ${active === "profile" ? C.text : "transparent"}`, background: "#E8E1F0", color: C.text, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
          {ini(CUR)}
        </button>
      </div>
    </div>
  );
};

// ─── Home hero (brand visual) ─────────────────────────────────────────────
const HERO_CARDS = [
  { tint: "#D9CCE8", rot: -14, x: 0, y: 18 },
  { tint: "#F2D3C2", rot: 6, x: 1, y: 0 },
  { tint: "#CFE1D4", rot: 18, x: 2, y: 26 },
];

const HomeHero = ({ desktop, username, activeCount }) => {
  const hb = useDemo().homeBg;
  const preset = HERO_PRESETS[hb.preset] || HERO_PRESETS.blush;
  const dark = !hb.photo && preset.dark;
  const heroBg = hb.photo ? `linear-gradient(90deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.55) 45%, rgba(255,255,255,0) 75%), center / cover no-repeat url(${hb.photo})` : preset.bg;
  const cw = desktop ? 92 : 50, ch = Math.round(cw * 1.4), step = desktop ? 70 : 36;
  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: desktop ? 28 : 20, background: heroBg, padding: desktop ? "48px 48px" : "22px 20px", minHeight: desktop ? 220 : 128, display: "flex", alignItems: "center" }}>
      {/* soft dots pattern */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: hb.photo ? "none" : `radial-gradient(${dark ? "rgba(255,255,255,0.08)" : "rgba(26,25,23,0.06)"} 1.2px, transparent 1.2px)`, backgroundSize: desktop ? "18px 18px" : "14px 14px", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: desktop ? "55%" : "62%" }}>
        <p style={{ fontSize: desktop ? 13 : 11, color: dark ? "rgba(255,255,255,0.7)" : C.textSec, margin: "0 0 4px", letterSpacing: 0.8, fontWeight: 600 }}>GOOD MORNING</p>
        <h1 style={{ fontSize: desktop ? 40 : 24, fontWeight: 800, margin: "0 0 8px", letterSpacing: desktop ? -1 : -0.5, color: dark ? "#fff" : C.text, lineHeight: 1.1, wordBreak: "break-word" }}>{username}</h1>
        <p style={{ fontSize: desktop ? 15 : 12, color: dark ? "rgba(255,255,255,0.7)" : C.textSec, margin: 0, lineHeight: 1.5 }}>{activeCount ? `${activeCount} card${activeCount !== 1 ? "s" : ""} on your watchlist ${activeCount !== 1 ? "have" : "has"} new activity.` : "Find a card you love and set your intent to start."}</p>
      </div>
      {/* tilted photocards */}
      <div style={{ position: "absolute", right: desktop ? 56 : 14, top: "50%", transform: "translateY(-50%)", width: step * 2 + cw, height: ch + 30 }}>
        {HERO_CARDS.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: c.x * step, top: c.y * (desktop ? 1 : 0.55), width: cw, height: ch, borderRadius: desktop ? 12 : 7, background: "#fff", padding: desktop ? 7 : 4, boxShadow: "0 10px 24px rgba(26,25,23,0.12)", transform: `rotate(${c.rot}deg)` }}>
            <div style={{ width: "100%", height: "100%", borderRadius: desktop ? 8 : 5, background: c.tint }} />
          </div>
        ))}
      </div>
    </div>
  );
};

const HOME_WATCH = [
  { name: "Wonbin · RIIZE 1st · ver. A", group: "RIIZE", change: "+$120", up: true, note: "Price up 17% this week" },
  { name: "Karina · Armageddon · ver. B", group: "aespa", change: "+28 interested", up: true, note: "91 buyers interested" },
  { name: "Haerin · OMG · ver. C", group: "NewJeans", change: "-$50", up: false, note: "Price dropped, 2 new listings" },
];

const TrendingCard = ({ item, onClick, big }) => (
  <div onClick={onClick} style={{ background: C.surface, borderRadius: 16, overflow: "hidden", cursor: "pointer", border: `1px solid ${C.borderLight}` }}>
    <div style={{ background: C.surfaceAlt, position: "relative", height: big ? 180 : 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {item.trend === "trending" && <div style={{ position: "absolute", top: 10, right: 10, background: "rgba(255,255,255,0.9)", borderRadius: 20, padding: "2px 8px" }}>
        <span style={{ fontSize: big ? 11 : 9, color: C.green, fontWeight: 700 }}>↑ trending</span>
      </div>}
      <div style={{ width: big ? 96 : 55, height: big ? 134 : 77, background: imgBg(item), borderRadius: big ? 8 : 6, border: `1px solid ${C.border}` }} />
    </div>
    <div style={{ padding: big ? "12px 14px 16px" : "8px 10px 12px" }}>
      <p style={{ fontSize: big ? 12 : 10, color: C.textSec, margin: "0 0 2px" }}>{item.group}</p>
      <p style={{ fontSize: big ? 14 : 12, fontWeight: 700, margin: "0 0 6px", lineHeight: 1.3, color: C.text }}>{item.name}</p>
      <p style={{ fontSize: big ? 17 : 14, fontWeight: 700, margin: "0 0 4px" }}>avg. ${item.avgPrice.toLocaleString()}</p>
      <p style={{ fontSize: big ? 12 : 11, margin: 0 }}>
        <span style={{ color: C.green }}>● {item.ready} ready</span>
        {" · "}
        <span style={{ color: C.orange }}>● {item.interested} interested</span>
      </p>
    </div>
  </div>
);

const WatchRow = ({ w, onClick }) => (
  <div onClick={onClick} style={{ background: C.surface, borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
    <div style={{ width: 40, height: 40, background: C.surfaceAlt, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <div style={{ width: 24, height: 34, background: imgBg(w), borderRadius: 4, border: `1px solid ${C.border}` }} />
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <p style={{ fontSize: 13, fontWeight: 600, margin: 0, color: C.text }}>{w.name}</p>
      <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>{w.note}</p>
    </div>
    <span style={{ fontSize: 12, fontWeight: 700, color: w.up ? C.green : C.orange, flexShrink: 0 }}>{w.change}</span>
  </div>
);

const HomeDesktop = ({ setPage, setSelectedItem, username }) => {
  const homeWatch = useDemo().homeWatch;
  const open = (it) => { setSelectedItem(it); setPage("item"); };
  const label = { fontSize: 12, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 12px" };
  return (
    <div style={{ background: C.bg, minHeight: "100%", padding: "32px 40px 72px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", gap: 40 }}>
        <HomeHero desktop username={username} activeCount={homeWatch.length} />
        <div style={{ display: "grid", gridTemplateColumns: "320px minmax(0, 1fr)", gap: 40, alignItems: "start" }}>
          <div>
            <p style={label}>YOUR WATCHLIST</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {homeWatch.map((w, i) => <WatchRow key={i} w={w} onClick={() => open(w.item || ITEMS.find(it => it.group === w.group) || ITEMS[0])} />)}
          {homeWatch.length === 0 && <p style={{ fontSize: 13, color: C.textSec, margin: 0, lineHeight: 1.6 }}>No cards yet. Open any card and set your intent to follow it here.</p>}
            </div>
          </div>
          <div>
            <p style={label}>TRENDING NOW</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
              {ITEMS.filter(i => i.trend === "trending").map(item => <TrendingCard key={item.id} big item={item} onClick={() => open(item)} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HomePage = ({ setPage, setSelectedItem, desktop, username = nm(CUR) }) => {
  const homeWatch = useDemo().homeWatch;
  if (desktop) return <HomeDesktop setPage={setPage} setSelectedItem={setSelectedItem} username={username} />;
  const open = (it) => { setSelectedItem(it); setPage("item"); };
  const label = { fontSize: 12, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 10px" };
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ padding: "52px 16px 16px" }}>
        <div style={{ marginBottom: 24 }}>
          <HomeHero username={username} activeCount={homeWatch.length} />
        </div>

        <p style={label}>YOUR WATCHLIST</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
          {homeWatch.map((w, i) => <WatchRow key={i} w={w} onClick={() => open(w.item || ITEMS.find(it => it.group === w.group) || ITEMS[0])} />)}
          {homeWatch.length === 0 && <p style={{ fontSize: 13, color: C.textSec, margin: 0, lineHeight: 1.6 }}>No cards yet. Open any card and set your intent to follow it here.</p>}
        </div>

        <p style={{ ...label, margin: "0 0 12px" }}>TRENDING NOW</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {ITEMS.filter(i => i.trend === "trending").map(item => <TrendingCard key={item.id} item={item} onClick={() => open(item)} />)}
        </div>
      </div>
    </div>
  );
};

// ─── Page: WATCHLIST ──────────────────────────────────────────────────────
const WATCHLIST_ITEMS = [
  { id: 1, group: "RIIZE", member: "Wonbin", name: "RIIZE 1st ver. A", avgPrice: 800, supply: 0, intent: "ready", trend: "trending", ready: 12, interested: 47 },
  { id: 2, group: "aespa", member: "Karina", name: "Armageddon ver. B", avgPrice: 1200, supply: 7, intent: "considering", trend: "trending", ready: 28, interested: 91 },
  { id: 3, group: "NewJeans", member: "Haerin", name: "OMG ver. C", avgPrice: 650, supply: 2, intent: "watching", trend: "normal", ready: 5, interested: 22 },
  { id: 4, group: "IVE", member: "Wonyoung", name: "I've IVE ver. A", avgPrice: 980, supply: 1, intent: "ready", trend: "trending", ready: 19, interested: 63 },
  { id: 5, group: "RIIZE", member: "Sungchan", name: "RIIZE 1st ver. B", avgPrice: 620, supply: 5, intent: "watching", trend: "normal", ready: 8, interested: 30 },
  { id: 6, group: "aespa", member: "Winter", name: "Girls ver. A", avgPrice: 850, supply: 4, intent: "considering", trend: "normal", ready: 14, interested: 52 },
];

const INTENT_CONFIG = {
  watching:    { label: "Watching",     color: C.textSec,  bg: C.surfaceAlt,  dot: "#C8C6C2" },
  considering: { label: "Considering",  color: C.orange,   bg: C.orangeLight, dot: C.orange },
  ready:       { label: "Ready to Buy", color: C.green,    bg: C.greenLight,  dot: C.green },
};

const watchItemToItem = (w) => {
  const found = ITEMS.find(i => i.id === w.id);
  if (found) return found;
  const base = ITEMS.find(i => i.group === w.group) || ITEMS[0];
  const album = w.name.replace(/ ver\. .*$/, "");
  const version = (w.name.match(/ver\. .*$/) || [""])[0];
  return { ...base, id: w.id, name: `${w.member} · ${album} · ${version}`, group: w.group, member: w.member, album, version,
    avgPrice: w.avgPrice, trend: w.trend, inMarket: w.supply, ready: w.ready, interested: w.interested,
    bidHistory: base.bidHistory.map(v => Math.round((v * w.avgPrice) / base.avgPrice)),
    readyBuyers: base.readyBuyers.map((b, i) => ({ ...b, offer: w.avgPrice + 60 - i * 40 })) };
};

const WatchlistPage = ({ setPage, setSelectedItem, setWatchIntent, goBack }) => {
  const WL = useDemo().watchItems;
  const [filter, setFilter] = useState("all");
  const [notifyOn, setNotifyOn] = useState({});

  const filters = [
    { id: "all",         label: "All" },
    { id: "watching",    label: "Watching" },
    { id: "considering", label: "Considering" },
    { id: "ready",       label: "Ready to Buy" },
  ];

  const filtered = filter === "all" ? WL : WL.filter(i => i.intent === filter);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ padding: "52px 16px 12px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <button onClick={goBack} style={{ background: C.surfaceAlt, border: "none", borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0, letterSpacing: -0.3 }}>My Watchlist</h2>
          <span style={{ marginLeft: "auto", fontSize: 12, color: C.textSec }}>{WL.length} items</span>
        </div>
        <div style={{ display: "flex", gap: 14, marginBottom: 12 }}>
          {Object.entries(INTENT_CONFIG).map(([k, v]) => (
            <span key={k} style={{ fontSize: 11, color: C.textSec, display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: v.dot, display: "inline-block" }} />
              {v.label}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)}
              style={{ padding: "6px 12px", borderRadius: 99, border: "none", fontFamily: "inherit", fontSize: 12, cursor: "pointer", background: filter === f.id ? C.text : "transparent", color: filter === f.id ? "#fff" : C.text, fontWeight: filter === f.id ? 600 : 400, whiteSpace: "nowrap" }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map(item => {
          const cfg = INTENT_CONFIG[item.intent];
          const isWatching = item.intent === "watching";
          const bellOn = notifyOn[item.id] || false;
          return (
            <div key={item.id} onClick={() => { setSelectedItem(watchItemToItem(item)); setWatchIntent(item.intent); setPage("item-watch"); }}
              style={{ background: C.surface, borderRadius: 14, padding: "14px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", border: `1px solid ${C.border}` }}>
              <div style={{ width: 48, height: 48, background: C.surfaceAlt, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <div style={{ width: 28, height: 40, background: imgBg(item), borderRadius: 5, border: `1px solid ${C.border}` }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                  <p style={{ fontSize: 13, fontWeight: 700, margin: 0, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.member} · {item.name}</p>
                  {item.trend === "trending" && <span style={{ fontSize: 9, color: C.green, fontWeight: 700, flexShrink: 0 }}>↑</span>}
                </div>
                <p style={{ fontSize: 11, color: C.textSec, margin: "0 0 6px" }}>{item.group} · avg. ${item.avgPrice.toLocaleString()}</p>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: C.green, fontWeight: 500 }}>● {item.ready} ready</span>
                  <span style={{ fontSize: 11, color: C.orange, fontWeight: 500 }}>● {item.interested} interested</span>
                  <span style={{ fontSize: 11, color: C.textSec }}>{item.supply} listing{item.supply !== 1 ? "s" : ""}</span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
                <span style={{ padding: "3px 9px", borderRadius: 99, background: cfg.bg, color: cfg.color, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>
                  {cfg.label}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {/* Bell button — only for Watching */}
                  {isWatching && (
                    <button onClick={e => { e.stopPropagation(); setNotifyOn(n => ({ ...n, [item.id]: !bellOn })); }}
                      title={bellOn ? "Notifications on" : "Notify me when listed"}
                      style={{ background: bellOn ? C.surfaceAlt : "none", border: `1px solid ${bellOn ? C.border : "transparent"}`, borderRadius: 20, width: 26, height: 26, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>
                      <svg width="13" height="13" viewBox="0 0 20 20" fill="none">
                        <path d="M10 2a6 6 0 0 0-6 6v3l-1.5 2h15L16 11V8a6 6 0 0 0-6-6z" stroke={bellOn ? C.text : C.textTert} strokeWidth="1.5" fill={bellOn ? C.text : "none"} strokeLinejoin="round"/>
                        <path d="M8.5 16a1.5 1.5 0 0 0 3 0" stroke={bellOn ? C.text : C.textTert} strokeWidth="1.5"/>
                      </svg>
                    </button>
                  )}
                  <button onClick={e => { e.stopPropagation(); setSelectedItem(watchItemToItem(item)); setPage("set-intent"); }}
                    style={{ fontSize: 11, color: C.textTert, background: "none", border: "none", cursor: "pointer", padding: 0, fontFamily: "inherit" }}>
                    Change ›
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "48px 0", color: C.textTert }}>
            <p style={{ fontSize: 32, margin: "0 0 10px" }}>🔍</p>
            <p style={{ fontSize: 14 }}>No items in this filter</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Page: SELL — CHOOSE A BUYER ─────────────────────────────────────────
const SellBuyersPage = ({ item, goBack, navigate, onChoose, fromListing }) => {
  if (!item) return null;
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ padding: "52px 16px 14px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={goBack} style={{ background: C.surfaceAlt, border: "none", borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Ready to Buy</h2>
            <p style={{ fontSize: 12, color: C.textSec, margin: "2px 0 0" }}>{item.name} · {item.ready} buyers waiting</p>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 16px" }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 4px" }}>
          These buyers have confirmed they're ready to purchase at their listed price.
        </p>
        <p style={{ fontSize: 11, color: C.textTert, margin: "0 0 16px" }}>Select a buyer to proceed with the sale.</p>

        <div style={{ background: C.surface, borderRadius: 14, overflow: "hidden", border: `1px solid ${C.border}` }}>
          {item.readyBuyers.map((b, i, arr) => (
            <div key={b.user} style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 16px", borderBottom: i < arr.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: ["#E8EAF6","#E8F4EE","#FDF0E6"][i%3], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: [C.blue,C.green,C.orange][i%3], flexShrink: 0 }}>
                {b.initials}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{b.user}</p>
                <p style={{ fontSize: 12, color: C.textSec, margin: "2px 0 0" }}>{b.trades} trades · joined {b.joined}</p>
                <p style={{ fontSize: 11, color: C.textSec, margin: "3px 0 0" }}>{b.location}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: C.text }}>${b.offer.toLocaleString()}</span>
                <button onClick={() => onChoose(b)} style={{ padding: "7px 16px", background: C.text, border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>
                  Choose
                </button>
              </div>
            </div>
          ))}
        </div>

        {!fromListing && <>
        <button onClick={() => navigate("new-listing")}
          style={{ width: "100%", marginTop: 16, padding: "14px", background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, fontSize: 14, fontWeight: 700, color: C.text, cursor: "pointer", fontFamily: "inherit" }}>
          List without choosing a buyer
        </button>
        <p style={{ fontSize: 11, color: C.textTert, margin: "8px 0 0", textAlign: "center" }}>Your card goes on the market and interested buyers get notified.</p>
        </>}
      </div>
    </div>
  );
};

// ─── Page: BUY LISTINGS ───────────────────────────────────────────────────
const BuyListingsPage = ({ item, goBack, navigate, setSelectedListing, openChat }) => {
  const live = useDemo().liveFor(item);

  const MOCK_LISTINGS = item ? [
    { id: "L1", seller: "kim_merch",    initials: "KM", color: "#E8EAF6", textColor: C.blue,   trades: 32, rating: 4.9, condition: "A", price: item.avgPrice,       note: "Ships within 2 days" },
    { id: "L2", seller: "soyeon_fan",   initials: "SY", color: "#E8F4EE", textColor: C.green,  trades: 18, rating: 4.7, condition: "S", price: item.avgPrice + 120, note: "Mint condition, original sleeve" },
    { id: "L3", seller: "pjcollects",   initials: "PJ", color: "#FDF0E6", textColor: C.orange, trades: 5,  rating: 4.5, condition: "B", price: item.avgPrice - 50,  note: "Light storage marks on back" },
  ].slice(0, item.inMarket).concat(live) : [];
  const hasListings = MOCK_LISTINGS.length > 0;

  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ padding: "52px 16px 14px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={goBack} style={{ background: C.surfaceAlt, border: "none", borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, letterSpacing: -0.3 }}>Listings</h2>
            {item && <p style={{ fontSize: 12, color: C.textSec, margin: "2px 0 0" }}>{item.name}</p>}
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 16px" }}>
        {hasListings ? (
          <>
            <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 12px" }}>{MOCK_LISTINGS.length} LISTING{MOCK_LISTINGS.length !== 1 ? "S" : ""} AVAILABLE</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {MOCK_LISTINGS.map(l => (
                <div key={l.id} style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden" }}>
                  {/* Seller row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px 10px" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: l.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: l.textColor, flexShrink: 0 }}>
                      {l.initials}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{l.seller}</p>
                      <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>★ {l.rating} · {l.trades} trades</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontSize: 18, fontWeight: 800, margin: 0, color: C.text }}>${l.price.toLocaleString()}</p>
                      <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>Condition {l.condition}</p>
                    </div>
                  </div>
                  {/* Note */}
                  <div style={{ padding: "0 16px 10px" }}>
                    <p style={{ fontSize: 12, color: C.textSec, margin: 0, fontStyle: "italic" }}>{l.note ? `"${l.note}"` : "No note"}</p>
                  </div>
                  {/* Actions */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderTop: `1px solid ${C.borderLight}` }}>
                    <button onClick={() => (openChat ? openChat(chatTarget(l), listingCard(item, l)) : navigate("inbox"))}
                      style={{ padding: "12px", background: "none", border: "none", borderRight: `1px solid ${C.borderLight}`, cursor: "pointer", fontSize: 13, fontWeight: 600, color: C.text, fontFamily: "inherit" }}>
                      💬 Message
                    </button>
                    <button onClick={() => { setSelectedListing(l); navigate("buy-now"); }} style={{ padding: "12px", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 700, color: C.green, fontFamily: "inherit" }}>
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, padding: 16, background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, textAlign: "center" }}>
              <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 12px", lineHeight: 1.6 }}>Not ready to buy yet? Set your intent and follow this card on your watchlist.</p>
              <button onClick={() => navigate("set-intent")}
                style={{ width: "100%", padding: "12px", background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, fontSize: 14, fontWeight: 700, color: C.text, cursor: "pointer", fontFamily: "inherit" }}>
                Set my intent
              </button>
            </div>
          </>
        ) : (
          /* No listings state */
          <div style={{ textAlign: "center", padding: "52px 20px 32px" }}>
            <div style={{ width: 72, height: 100, background: C.surfaceAlt, borderRadius: 10, border: `1px solid ${C.border}`, margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 42, height: 60, background: imgBg(item), borderRadius: 6, border: `1px solid ${C.border}` }} />
            </div>
            <p style={{ fontSize: 17, fontWeight: 700, margin: "0 0 8px", color: C.text }}>No listings yet</p>
            <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 28px", lineHeight: 1.6 }}>Nobody is selling this item right now. Set your intent and we'll notify you when a seller appears.</p>
            <button onClick={() => navigate("set-intent")}
              style={{ width: "100%", padding: "14px", background: C.text, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>
              Set my intent
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Page: BUY NOW (one seller's listing) ─────────────────────────────────
const CONDITION_INFO = {
  S: { label: "Mint", desc: "Brand new, never handled. Kept in sleeve since unboxing." },
  A: { label: "Near mint", desc: "Handled with care. No visible marks at first glance." },
  B: { label: "Good", desc: "Light marks or wear, such as storage marks on the back." },
};

const BackHeader = ({ title, sub, goBack }) => (
  <div style={{ padding: "52px 16px 14px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {goBack && <button onClick={goBack} style={{ background: C.surfaceAlt, border: "none", borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>}
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, letterSpacing: -0.3 }}>{title}</h2>
        {sub && <p style={{ fontSize: 12, color: C.textSec, margin: "2px 0 0" }}>{sub}</p>}
      </div>
    </div>
  </div>
);

const BuyNowPage = ({ item, listing, goBack, navigate, openChat }) => {
  if (!item || !listing) return null;
  const cond = CONDITION_INFO[listing.condition];
  const mine = (listing.sellerId || listing.seller) === CUR;
  const st = listing.status || "active";
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 170 }}>
      <BackHeader title={mine ? "Your listing" : "Buy Now"} sub={item.name} goBack={goBack} />
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Photos: front & back */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {["Front", "Back"].map(side => (
            <div key={side} style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 12, textAlign: "center" }}>
              <div style={{ aspectRatio: "55 / 85", background: listing[side.toLowerCase()] ? `center / cover no-repeat url(${listing[side.toLowerCase()]})` : side === "Front" ? "#E0DED8" : "#EAE8E3", borderRadius: 8, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: C.textTert, fontSize: 12 }}>
                {!listing[side.toLowerCase()] && "Seller photo"}
              </div>
              <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "8px 0 0" }}>{side.toUpperCase()}</p>
            </div>
          ))}
        </div>

        {/* Price */}
        <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 4px" }}>PRICE</p>
          <p style={{ fontSize: 26, fontWeight: 800, margin: 0, color: C.text }}>${listing.price.toLocaleString()}</p>
          <p style={{ fontSize: 12, color: C.textSec, margin: "4px 0 0" }}>Market average ${item.avgPrice.toLocaleString()}</p>
        </div>

        {/* Condition */}
        <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 10px" }}>CONDITION</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: C.text, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, flexShrink: 0 }}>{listing.condition}</div>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{cond.label}</p>
              <p style={{ fontSize: 12, color: C.textSec, margin: "3px 0 0", lineHeight: 1.5 }}>{cond.desc}</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 14, paddingTop: 12, borderTop: `1px solid ${C.borderLight}` }}>
            {Object.entries(CONDITION_INFO).map(([k, v]) => (
              <div key={k} style={{ flex: 1, textAlign: "center", padding: "6px 4px", borderRadius: 8, background: k === listing.condition ? C.surfaceAlt : "transparent", border: `1px solid ${k === listing.condition ? C.border : "transparent"}` }}>
                <p style={{ fontSize: 13, fontWeight: 800, margin: 0, color: k === listing.condition ? C.text : C.textTert }}>{k}</p>
                <p style={{ fontSize: 10, margin: "2px 0 0", color: k === listing.condition ? C.textSec : C.textTert }}>{v.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Seller */}
        <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 10px" }}>SELLER</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: listing.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: listing.textColor, flexShrink: 0 }}>{listing.initials}</div>
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{listing.seller}</p>
              <p style={{ fontSize: 12, color: C.textSec, margin: "2px 0 0" }}>★ {listing.rating} · {listing.trades} trades</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom button */}
      <div style={{ position: "absolute", bottom: NAV_H, left: 0, right: 0, padding: "12px 16px", background: C.bg, borderTop: `1px solid ${C.border}` }}>
        {mine ? (
          <div style={{ padding: "14px", borderRadius: 12, background: C.surfaceAlt, textAlign: "center", fontSize: 14, fontWeight: 600, color: C.textSec }}>
            {st === "active" ? "This is your listing. Buyers see this page." : st === "pending" ? "Bought by a buyer. Confirm the sale in My Listings." : "Sold"}
          </div>
        ) : st !== "active" ? (
          <div style={{ padding: "14px", borderRadius: 12, background: C.surfaceAlt, textAlign: "center", fontSize: 14, fontWeight: 600, color: C.textSec }}>
            {st === "pending" ? "Sale pending" : "Sold"}
          </div>
        ) : (
        <div style={{ display: "flex", gap: 10 }}>
        {openChat && <button onClick={() => openChat(chatTarget(listing), listingCard(item, listing))}
          style={{ flexShrink: 0, padding: "14px 18px", background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 12, fontSize: 15, fontWeight: 700, color: C.text, cursor: "pointer", fontFamily: "inherit" }}>
          💬 Message
        </button>}
        <button onClick={() => navigate("checkout")}
          style={{ flex: 1, padding: "14px", background: C.green, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>
          Buy for ${listing.price.toLocaleString()}
        </button>
        </div>
        )}
      </div>
    </div>
  );
};

// ─── Page: CHECKOUT (shipping + payment) ──────────────────────────────────
const SHIPPING_OPTIONS = [
  { id: "711", label: "7-ELEVEN pickup", sub: "2–3 days", fee: 60 },
  { id: "family", label: "FamilyMart pickup", sub: "2–3 days", fee: 60 },
  { id: "home", label: "Home delivery", sub: "1–2 days", fee: 100 },
];
const PAYMENT_OPTIONS = [
  { id: "card", label: "Credit card" },
  { id: "linepay", label: "LINE Pay" },
  { id: "transfer", label: "Bank transfer" },
];

const OptionRow = ({ selected, onClick, label, sub, right, last }) => (
  <div onClick={onClick} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", cursor: "pointer", borderBottom: last ? "none" : `1px solid ${C.borderLight}` }}>
    <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${selected ? C.green : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      {selected && <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.green }} />}
    </div>
    <div style={{ flex: 1 }}>
      <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{label}</p>
      {sub && <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>{sub}</p>}
    </div>
    {right && <span style={{ fontSize: 13, color: C.textSec }}>{right}</span>}
  </div>
);

const CheckoutPage = ({ item, listing, goBack, navigate, setOrder }) => {
  const [ship, setShip] = useState(null);
  const [pay, setPay] = useState(null);
  if (!item || !listing) return null;
  const shipOpt = SHIPPING_OPTIONS.find(s => s.id === ship);
  const total = listing.price + (shipOpt ? shipOpt.fee : 0);
  const ready = ship && pay;
  const box = { background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden" };
  const label = { fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 8px" };
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 190 }}>
      <BackHeader title="Checkout" sub={`${item.name} · from ${listing.seller}`} goBack={goBack} />
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <p style={label}>SHIPPING</p>
          <div style={box}>
            {SHIPPING_OPTIONS.map((s, i) => (
              <OptionRow key={s.id} selected={ship === s.id} onClick={() => setShip(s.id)} label={s.label} sub={s.sub} right={`$${s.fee}`} last={i === SHIPPING_OPTIONS.length - 1} />
            ))}
          </div>
        </div>
        <div>
          <p style={label}>PAYMENT</p>
          <div style={box}>
            {PAYMENT_OPTIONS.map((p, i) => (
              <OptionRow key={p.id} selected={pay === p.id} onClick={() => setPay(p.id)} label={p.label} last={i === PAYMENT_OPTIONS.length - 1} />
            ))}
          </div>
        </div>
        <div style={{ ...box, padding: 16 }}>
          {[["Item", `$${listing.price.toLocaleString()}`], ["Shipping", shipOpt ? `$${shipOpt.fee}` : "—"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: C.textSec, marginBottom: 8 }}><span>{k}</span><span>{v}</span></div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800, paddingTop: 10, borderTop: `1px solid ${C.borderLight}` }}><span>Total</span><span>${total.toLocaleString()}</span></div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: NAV_H, left: 0, right: 0, padding: "12px 16px", background: C.bg, borderTop: `1px solid ${C.border}` }}>
        <button disabled={!ready}
          onClick={() => { setOrder({ ship: shipOpt.label, pay: PAYMENT_OPTIONS.find(p => p.id === pay).label, total }); navigate("purchase-done"); }}
          style={{ width: "100%", padding: "14px", background: ready ? C.green : C.border, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: ready ? "#fff" : C.textTert, cursor: ready ? "pointer" : "default", fontFamily: "inherit" }}>
          {ready ? `Place order · $${total.toLocaleString()}` : "Choose shipping and payment"}
        </button>
      </div>
    </div>
  );
};

// ─── Page: PURCHASE COMPLETE ──────────────────────────────────────────────
const PurchaseDonePage = ({ item, listing, order, goHome }) => {
  if (!item || !listing || !order) return null;
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ padding: "96px 24px 0", textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.greenLight, color: C.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, margin: "0 auto 18px" }}>✓</div>
        <p style={{ fontSize: 20, fontWeight: 800, margin: "0 0 6px" }}>Purchase complete</p>
        <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 28px", lineHeight: 1.6 }}>{listing.seller} has been notified and will ship your card soon.</p>
        <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16, textAlign: "left", marginBottom: 24 }}>
          {[["Item", item.name], ["Condition", listing.condition], ["Seller", listing.seller], ["Shipping", order.ship], ["Payment", order.pay], ["Total", `$${order.total.toLocaleString()}`]].map(([k, v], i, arr) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, padding: "8px 0", borderBottom: i < arr.length - 1 ? `1px solid ${C.borderLight}` : "none", fontWeight: k === "Total" ? 800 : 400 }}>
              <span style={{ color: C.textSec }}>{k}</span><span style={{ textAlign: "right" }}>{v}</span>
            </div>
          ))}
        </div>
        <button onClick={goHome}
          style={{ width: "100%", padding: "14px", background: C.text, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

// ─── Page: NEW LISTING (step by step) ─────────────────────────────────────
const LIST_STEPS = ["Find your card", "Photos", "Condition", "Price", "Note", "Shipping"];

const PhotoSlot = ({ side, photo, onPick }) => {
  const ref = useRef(null);
  return (
    <div onClick={() => ref.current && ref.current.click()} style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 12, textAlign: "center", cursor: "pointer" }}>
      <input ref={ref} type="file" accept="image/*" style={{ display: "none" }}
        onChange={e => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => shrinkImage(ev.target.result).then(onPick); r.readAsDataURL(f); }} />
      <div style={{ aspectRatio: "55 / 85", borderRadius: 8, border: photo ? `1px solid ${C.border}` : `1.5px dashed ${C.border}`, background: photo ? `center / cover no-repeat url(${photo})` : C.surfaceAlt, display: "flex", alignItems: "center", justifyContent: "center", color: C.textTert, fontSize: 12 }}>
        {!photo && "+ Upload"}
      </div>
      <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "8px 0 0" }}>{side.toUpperCase()}{photo ? " ✓" : ""}</p>
    </div>
  );
};

const NewListingPage = ({ item, goBack, onPublish }) => {
  const [step, setStep] = useState(0);
  const [query, setQuery] = useState(item ? item.name : "");
  const [card, setCard] = useState(item || null);
  const [front, setFront] = useState(null);
  const [back, setBack] = useState(null);
  const [cond, setCond] = useState(null);
  const [price, setPrice] = useState("");
  const [note, setNote] = useState("");
  const [ships, setShips] = useState([]);

  const q = query.trim().toLowerCase();
  const results = q ? ITEMS.filter(i => [i.name, i.group, i.member, i.album].some(f => f.toLowerCase().includes(q)) || q.split(/[\s·]+/).filter(Boolean).every(w => [i.name, i.group, i.member].join(" ").toLowerCase().includes(w))) : [];

  const canNext = [!!card, !!(front && back), !!cond, Number(price) > 0, true, ships.length > 0][step];
  const isLast = step === LIST_STEPS.length - 1;
  const label = { fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 8px" };
  const box = { background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden" };
  const back_ = () => (step === 0 ? goBack() : setStep(step - 1));
  const next = () => {
    if (!canNext) return;
    if (isLast) onPublish({ card, cond, price: Number(price), note, ships, front, back });
    else setStep(step + 1);
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 170 }}>
      <BackHeader title="New listing" sub={`Step ${step + 1} of ${LIST_STEPS.length} · ${LIST_STEPS[step]}`} goBack={back_} />
      {/* Progress */}
      <div style={{ display: "flex", gap: 4, padding: "12px 16px 0" }}>
        {LIST_STEPS.map((s, i) => <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? C.green : C.border }} />)}
      </div>

      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 16 }}>
        {step === 0 && (
          <>
            <div>
              <p style={label}>SEARCH BY GROUP, MEMBER OR CARD NAME</p>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="e.g. RIIZE Wonbin"
                style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: `1px solid ${C.border}`, background: C.surface, fontSize: 14, fontFamily: "inherit", outline: "none" }} />
            </div>
            {q && (
              <div style={box}>
                {results.length === 0 && <p style={{ fontSize: 13, color: C.textSec, padding: 16, margin: 0 }}>No matching card. Try a group or member name.</p>}
                {results.map((r, i) => {
                  const sel = card && card.id === r.id;
                  return (
                    <div key={r.id} onClick={() => setCard(r)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", cursor: "pointer", background: sel ? C.greenLight : "transparent", borderBottom: i < results.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
                      <div style={{ width: 34, height: 48, borderRadius: 5, background: imgBg(r), border: `1px solid ${C.border}`, flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{r.member} · {r.album}</p>
                        <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>{r.group} › {r.member} › {r.album} › {r.version}</p>
                      </div>
                      {sel && <span style={{ fontSize: 16, color: C.green, fontWeight: 800 }}>✓</span>}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <p style={{ fontSize: 13, color: C.textSec, margin: 0 }}>Upload photos of your own card, front and back.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <PhotoSlot side="Front" photo={front} onPick={setFront} />
              <PhotoSlot side="Back" photo={back} onPick={setBack} />
            </div>
          </>
        )}

        {step === 2 && (
          <div style={box}>
            {Object.entries(CONDITION_INFO).map(([k, v], i, arr) => (
              <div key={k} onClick={() => setCond(k)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", cursor: "pointer", background: cond === k ? C.greenLight : "transparent", borderBottom: i < arr.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: cond === k ? C.text : C.surfaceAlt, color: cond === k ? "#fff" : C.text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, flexShrink: 0 }}>{k}</div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{v.label}</p>
                  <p style={{ fontSize: 12, color: C.textSec, margin: "2px 0 0", lineHeight: 1.5 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {step === 3 && (
          <div style={{ ...box, padding: 16 }}>
            <p style={label}>YOUR PRICE</p>
            <div style={{ display: "flex", alignItems: "center", gap: 6, borderBottom: `2px solid ${C.text}`, paddingBottom: 6 }}>
              <span style={{ fontSize: 26, fontWeight: 800 }}>$</span>
              <input value={price} onChange={e => setPrice(e.target.value.replace(/[^0-9]/g, ""))} inputMode="numeric" placeholder="0"
                style={{ flex: 1, minWidth: 0, border: "none", outline: "none", fontSize: 26, fontWeight: 800, fontFamily: "inherit", background: "transparent" }} />
            </div>
            <p style={{ fontSize: 12, color: C.textSec, margin: "10px 0 0" }}>Market average <b style={{ color: C.text }}>${card.avgPrice.toLocaleString()}</b></p>
          </div>
        )}

        {step === 4 && (
          <div>
            <p style={label}>NOTE FOR BUYERS (OPTIONAL)</p>
            <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="e.g. Ships within 2 days, kept in sleeve"
              style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: `1px solid ${C.border}`, background: C.surface, fontSize: 14, fontFamily: "inherit", resize: "none", outline: "none" }} />
          </div>
        )}

        {step === 5 && (
          <div>
            <p style={label}>SHIPPING YOU ACCEPT</p>
            <div style={box}>
              {SHIPPING_OPTIONS.map((s, i) => {
                const on = ships.includes(s.id);
                return (
                  <div key={s.id} onClick={() => setShips(on ? ships.filter(x => x !== s.id) : [...ships, s.id])}
                    style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", cursor: "pointer", borderBottom: i < SHIPPING_OPTIONS.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
                    <div style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${on ? C.green : C.border}`, background: on ? C.green : "transparent", color: "#fff", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{on ? "✓" : ""}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{s.label}</p>
                      <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>{s.sub}</p>
                    </div>
                    <span style={{ fontSize: 13, color: C.textSec }}>${s.fee}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div style={{ position: "absolute", bottom: NAV_H, left: 0, right: 0, padding: "12px 16px", background: C.bg, borderTop: `1px solid ${C.border}` }}>
        <button disabled={!canNext} onClick={next}
          style={{ width: "100%", padding: "14px", background: canNext ? (isLast ? C.green : C.text) : C.border, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: canNext ? "#fff" : C.textTert, cursor: canNext ? "pointer" : "default", fontFamily: "inherit" }}>
          {isLast ? "Publish listing" : step === 4 && !note.trim() ? "Skip" : "Next"}
        </button>
      </div>
    </div>
  );
};

// ─── Page: LISTED (confirmation) ──────────────────────────────────────────
const ListedPage = ({ listing, goMyListings }) => {
  if (!listing) return null;
  const { card } = listing;
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ padding: "96px 24px 0", textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.greenLight, color: C.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, margin: "0 auto 18px" }}>✓</div>
        <p style={{ fontSize: 20, fontWeight: 800, margin: "0 0 6px" }}>Your card is listed</p>
        <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 24px" }}>{card.name} · Condition {listing.cond} · ${listing.price.toLocaleString()}</p>
        <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16, textAlign: "left", marginBottom: 24 }}>
          <p style={{ fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>We notified {(card.ready + card.interested).toLocaleString()} buyers</p>
          {[["Ready to Buy", card.ready, C.green], ["Considering", card.interested, C.orange]].map(([k, v, col]) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, padding: "6px 0" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: col }} />
              <span style={{ flex: 1, color: C.textSec }}>{k}</span>
              <span style={{ fontWeight: 700 }}>{v}</span>
            </div>
          ))}
        </div>
        <button onClick={goMyListings}
          style={{ width: "100%", padding: "14px", background: C.text, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>
          View My Listings
        </button>
      </div>
    </div>
  );
};

// ─── Page: CONFIRM BUYER (seller chose a ready buyer) ─────────────────────
const ConfirmBuyerPage = ({ item, buyer, goBack, onConfirm }) => {
  if (!item || !buyer) return null;
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 170 }}>
      <BackHeader title="Confirm sale" sub={item.name} goBack={goBack} />
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 10px" }}>BUYER</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#E8EAF6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: C.blue, flexShrink: 0 }}>{buyer.initials}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{buyer.user}</p>
              <p style={{ fontSize: 12, color: C.textSec, margin: "2px 0 0" }}>{buyer.trades} trades · joined {buyer.joined} · {buyer.location}</p>
            </div>
          </div>
        </div>
        <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 4px" }}>THEIR OFFER</p>
          <p style={{ fontSize: 26, fontWeight: 800, margin: 0 }}>${buyer.offer.toLocaleString()}</p>
          <p style={{ fontSize: 12, color: C.textSec, margin: "4px 0 0" }}>Market average ${item.avgPrice.toLocaleString()}</p>
        </div>
        <p style={{ fontSize: 12, color: C.textSec, margin: 0, lineHeight: 1.6 }}>Once you confirm, {buyer.user} will be notified to complete payment.</p>
      </div>
      <div style={{ position: "absolute", bottom: NAV_H, left: 0, right: 0, padding: "12px 16px", background: C.bg, borderTop: `1px solid ${C.border}` }}>
        <button onClick={onConfirm}
          style={{ width: "100%", padding: "14px", background: C.green, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>
          Sell to {buyer.user} for ${buyer.offer.toLocaleString()}
        </button>
      </div>
    </div>
  );
};

// ─── Page: SALE CONFIRMED ─────────────────────────────────────────────────
const SaleDonePage = ({ item, buyer, goMyListings }) => {
  if (!item || !buyer) return null;
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ padding: "96px 24px 0", textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.greenLight, color: C.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, margin: "0 auto 18px" }}>✓</div>
        <p style={{ fontSize: 20, fontWeight: 800, margin: "0 0 6px" }}>Sold to {buyer.user}</p>
        <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 24px", lineHeight: 1.6 }}>{item.name} · ${buyer.offer.toLocaleString()}<br />{buyer.user} has been notified to complete payment.</p>
        <button onClick={goMyListings}
          style={{ width: "100%", padding: "14px", background: C.text, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>
          View My Listings
        </button>
      </div>
    </div>
  );
};

// ─── Page: PURCHASE HISTORY ───────────────────────────────────────────────
const PurchaseHistoryPage = ({ purchases, goBack }) => (
  <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
    <BackHeader title="Purchase History" sub={`${purchases.length} purchases`} goBack={goBack} />
    <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
      {purchases.map(p => (
        <div key={p.id} style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ width: 52, height: 52, background: C.surfaceAlt, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <div style={{ width: 30, height: 42, background: imgBg(p), borderRadius: 5, border: `1px solid ${C.border}` }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 13, fontWeight: 700, margin: 0, lineHeight: 1.3 }}>{p.name}</p>
            <p style={{ fontSize: 12, color: C.textSec, margin: "3px 0 0" }}>from {p.seller} · Condition {p.condition}</p>
            <p style={{ fontSize: 11, color: C.textTert, margin: "3px 0 0" }}>{p.date} · {p.ship}</p>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <p style={{ fontSize: 16, fontWeight: 800, margin: 0 }}>${p.total.toLocaleString()}</p>
            <p style={{ fontSize: 11, fontWeight: 600, margin: "3px 0 0", color: p.status === "Delivered" ? C.green : C.orange }}>{p.status}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── Page: ACTIVITY (notifications list) ──────────────────────────────────
const ACTIVITY_DATA = {
  trades: { title: "Trades", items: [
    { text: "aespa_rare chose your Karina · Armageddon · ver. B. Confirm the sale in My Listings.", time: "10m ago", unread: true },
    { text: "Your order of Haerin · OMG · ver. C has shipped.", time: "2h ago", unread: true },
    { text: "Wonyoung · I've IVE · ver. A sold to ive_wonyoung for $990.", time: "3 days ago", unread: false },
  ] },
  watchlist: { title: "Watchlist", items: [
    { text: "New listing: Karina · Armageddon · ver. B at $1,150.", time: "5m ago", unread: true },
    { text: "Wonbin · RIIZE 1st · ver. A is up $120 since you added it.", time: "1h ago", unread: true },
    { text: "New listing: Winter · Girls · ver. A at $820.", time: "4h ago", unread: true },
    { text: "Wonyoung · I've IVE · ver. A now has 19 ready buyers.", time: "Yesterday", unread: true },
    { text: "New listing: Haerin · OMG · ver. C at $640.", time: "Yesterday", unread: true },
  ] },
  system: { title: "System", items: [
    { text: "Welcome to Fan Goods Market. Set your intent on cards you want, and we'll tell you when they're listed.", time: "1 week ago", unread: false },
    { text: "Tip: add front and back photos to sell faster.", time: "1 week ago", unread: false },
  ] },
};

const ActivityPage = ({ type, goBack }) => {
  const dx = useDemo();
  const [items] = useState(() => dx.activity(type));
  useEffect(() => { dx.markSeen(type); }, []);
  const data = ACTIVITY_DATA[type] ? { title: ACTIVITY_DATA[type].title, items } : null;
  if (!data) return null;
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <BackHeader title={data.title} sub={`${data.items.length} notifications`} goBack={goBack} />
      <div style={{ padding: 16 }}>
        <div style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden" }}>
          {data.items.map((n, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "14px 16px", borderBottom: i < data.items.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: n.unread ? C.blue : "transparent", marginTop: 6, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, margin: 0, lineHeight: 1.5, color: C.text, fontWeight: n.unread ? 600 : 400 }}>{n.text}</p>
                <p style={{ fontSize: 11, color: C.textTert, margin: "4px 0 0" }}>{n.time}</p>
              </div>
            </div>
          ))}
          {data.items.length === 0 && <p style={{ fontSize: 13, color: C.textSec, padding: 16, margin: 0 }}>No notifications yet.</p>}
        </div>
      </div>
    </div>
  );
};

// ─── Page: CHAT (one conversation) ────────────────────────────────────────
const CHAT_HISTORY = {
  kim_merch: [
    { me: false, text: "Hi! Is the Wonbin ver. A still available?" },
    { me: true, text: "Yes it is. $800, condition A." },
    { me: false, text: "Ok sounds good, I'll transfer now" },
  ],
  soyeon_fan: [
    { me: true, text: "Hi, I listed Karina ver. B today." },
    { me: false, text: "Is the condition really A? Can you send a photo of the back?" },
  ],
  pjcollects: [
    { me: true, text: "Do you have Haerin ver. C?" },
    { me: false, text: "Sure, let me check my collection first" },
  ],
  yerin_cards: [
    { me: true, text: "Card arrived safely, thank you!" },
    { me: false, text: "Thanks for the trade!" },
  ],
  mj_riize_fan: [
    { me: false, text: "Love your RIIZE collection." },
    { me: false, text: "Do you have the ver. C as well?" },
  ],
};

const listingCard = (item, l) => ({ itemId: item.id, listingId: l.id, name: item.name, price: l.price, condition: l.condition, front: l.front,
  sellerName: l.seller, sellerId: l.sellerId || l.seller, listing: l });
const chatTarget = (l) => (l.live ? l.sellerId : l.seller);

const ChatCard = ({ card, me, onOpen }) => (
  <div onClick={onOpen} style={{ alignSelf: me ? "flex-end" : "flex-start", width: 260, maxWidth: "80%", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 10, display: "flex", gap: 10, alignItems: "center", cursor: onOpen ? "pointer" : "default" }}>
    <div style={{ width: 44, height: 62, borderRadius: 6, flexShrink: 0, border: `1px solid ${C.border}`, background: card.front ? `center / cover no-repeat url(${card.front})` : imgBg(card) }} />
    <div style={{ minWidth: 0 }}>
      {card.sellerName && <p style={{ fontSize: 10, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 3px" }}>LISTING BY {card.sellerName.toUpperCase()}</p>}
      <p style={{ fontSize: 13, fontWeight: 700, margin: 0, color: C.text, lineHeight: 1.3 }}>{card.name}</p>
      <p style={{ fontSize: 12, color: C.textSec, margin: "3px 0 0" }}>${card.price.toLocaleString()} · Condition {card.condition}</p>
      {onOpen && <p style={{ fontSize: 11, color: C.green, fontWeight: 600, margin: "3px 0 0" }}>View listing ›</p>}
    </div>
  </div>
);

const ChatPage = ({ user, goBack, card, onCardSent, onOpenCard }) => {
  const dx = useDemo();
  const live = !!USERS[user];
  const [localMsgs, setLocalMsgs] = useState(CHAT_HISTORY[user] || []);
  const [text, setText] = useState("");
  const msgs = live ? dx.chatMsgs.map(m => ({ me: m.from === CUR, text: m.text, card: m.card })) : localMsgs;
  const pending = card || null;
  useEffect(() => { if (live) dx.markChatRead(); }, [live, dx.chatMsgs.length]);
  const send = () => {
    const t = text.trim();
    if (!t) return;
    if (live) dx.sendChat(t, pending); else setLocalMsgs(m => [...m, { me: true, text: t, ...(pending ? { card: pending } : {}) }]);
    if (pending && onCardSent) onCardSent();
    setText("");
  };
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: pending ? 280 : 170 }}>
      <BackHeader title={live ? nm(user) : user} sub={live ? "Messages are shared between the two demo users" : undefined} goBack={goBack} />
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        {msgs.length === 0 && <p style={{ fontSize: 13, color: C.textSec, textAlign: "center", margin: "24px 0" }}>Say hi to {nm(user)} about the card.</p>}
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {m.card && <ChatCard card={m.card} me={m.me} onOpen={onOpenCard ? () => onOpenCard(m.card) : null} />}
          <div style={{ alignSelf: m.me ? "flex-end" : "flex-start", maxWidth: "75%", padding: "10px 14px", borderRadius: 16, background: m.me ? C.text : C.surface, color: m.me ? "#fff" : C.text, border: m.me ? "none" : `1px solid ${C.border}`, fontSize: 14, lineHeight: 1.45 }}>
            {m.text}
          </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: NAV_H, left: 0, right: 0, padding: "10px 16px", background: C.surface, borderTop: `1px solid ${C.border}`, display: "flex", flexWrap: "wrap", gap: 8 }}>
        {pending && (
          <div style={{ width: "100%" }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 6px" }}>YOU'RE MESSAGING ABOUT THIS LISTING</p>
            <div style={{ display: "flex" }}><ChatCard card={pending} me={false} onOpen={null} /></div>
          </div>
        )}
        <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Message..."
          style={{ flex: 1, minWidth: 0, padding: "10px 14px", borderRadius: 20, border: `1px solid ${C.border}`, background: C.bg, fontSize: 14, fontFamily: "inherit", outline: "none" }} />
        <button onClick={send} style={{ padding: "0 16px", borderRadius: 20, border: "none", background: text.trim() ? C.text : C.border, color: text.trim() ? "#fff" : C.textTert, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Send</button>
      </div>
    </div>
  );
};

// ─── Page: SET INTENT ─────────────────────────────────────────────────────
const SetIntentPage = ({ item, goBack }) => {
  const [selected, setSelected] = useState(null);
  const [offerPrice, setOfferPrice] = useState("");
  const [saved, setSaved] = useState(false);
  const dx = useDemo();

  const levels = [
    {
      id: "watching",
      label: "Watching",
      dot: "#C8C6C2",
      desc: "I'm casually keeping an eye on this item.",
      notify: "You can choose to turn on notifications separately.",
      notifyAuto: false,
    },
    {
      id: "considering",
      label: "Considering",
      dot: C.orange,
      desc: "I'm interested and would likely buy at the right price.",
      notify: "You'll automatically be notified when someone lists this.",
      notifyAuto: true,
    },
    {
      id: "ready",
      label: "Ready to Buy",
      dot: C.green,
      desc: "I'm ready to purchase. Enter your offer price.",
      notify: "You'll automatically be notified when someone lists this.",
      notifyAuto: true,
    },
  ];

  const current = levels.find(l => l.id === selected);

  if (saved) return (
    <div style={{ background: C.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", padding: 40 }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>✓</div>
        <p style={{ fontSize: 18, fontWeight: 700, margin: "0 0 8px" }}>Intent saved!</p>
        <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 28px", lineHeight: 1.6 }}>
          {current?.notifyAuto ? "We'll notify you as soon as someone lists this item." : "You can turn on notifications from your Watchlist."}
        </p>
        <button onClick={goBack} style={{ padding: "12px 28px", background: C.text, border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>Done</button>
      </div>
    </div>
  );

  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 170 }}>
      <div style={{ padding: "52px 16px 14px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={goBack} style={{ background: C.surfaceAlt, border: "none", borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Set my intent</h2>
            {item && <p style={{ fontSize: 12, color: C.textSec, margin: "2px 0 0" }}>{item.name}</p>}
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 16px" }}>
        <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 20px", lineHeight: 1.6 }}>
          Let sellers know how interested you are. This helps match you faster when someone lists this item.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
          {levels.map(l => (
            <button key={l.id} onClick={() => setSelected(l.id)}
              style={{ background: C.surface, border: `2px solid ${selected === l.id ? C.text : C.border}`, borderRadius: 14, padding: "16px", textAlign: "left", cursor: "pointer", fontFamily: "inherit", transition: "border-color 0.15s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: l.dot, display: "inline-block", flexShrink: 0 }} />
                <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{l.label}</span>
                {selected === l.id && <span style={{ marginLeft: "auto", fontSize: 14, color: C.text }}>✓</span>}
              </div>
              <p style={{ fontSize: 12, color: C.textSec, margin: 0, lineHeight: 1.5, paddingLeft: 20 }}>{l.desc}</p>
            </button>
          ))}
        </div>

        {/* Offer price input — only for Ready */}
        {selected === "ready" && (
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textSec, display: "block", marginBottom: 8, letterSpacing: 0.5 }}>YOUR OFFER PRICE (USD)</label>
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.surface, border: `1.5px solid ${C.border}`, borderRadius: 10, padding: "11px 14px" }}>
              <span style={{ fontSize: 15, color: C.textSec }}>$</span>
              <input value={offerPrice} onChange={e => setOfferPrice(e.target.value)} type="number"
                placeholder={item ? `avg. $${item.avgPrice.toLocaleString()}` : "0"}
                style={{ flex: 1, border: "none", background: "none", fontSize: 15, outline: "none", fontFamily: "inherit", color: C.text }} />
            </div>
          </div>
        )}

        {/* Notification info */}
        {current && (
          <div style={{ background: current.notifyAuto ? C.greenLight : C.surfaceAlt, borderRadius: 10, padding: "12px 14px", marginBottom: 8 }}>
            <p style={{ fontSize: 12, color: current.notifyAuto ? C.green : C.textSec, margin: 0, lineHeight: 1.5 }}>
              {current.notifyAuto ? "🔔 " : "🔕 "}{current.notify}
            </p>
          </div>
        )}
      </div>

      <div style={{ position: "fixed", bottom: NAV_H, left: "50%", transform: "translateX(-50%)", width: FRAME_W, background: C.surface, borderTop: `1px solid ${C.border}`, padding: "12px 16px 12px", zIndex: 50 }}>
        <button onClick={() => { if (!selected) return; dx.saveIntent(item, selected, offerPrice); setSaved(true); }}
          style={{ width: "100%", padding: "14px", background: selected ? C.text : C.border, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: selected ? "#fff" : C.textTert, cursor: selected ? "pointer" : "default", fontFamily: "inherit", transition: "background 0.15s" }}>
          Confirm intent
        </button>
      </div>
    </div>
  );
};
const ProfilePage = ({ setPage, listings: MY_LISTINGS_DATA }) => {
  const dx = useDemo();
  const isYJ = CUR === "yujin";
  const soldN = MY_LISTINGS_DATA.filter(l => l.status === "sold").length;
  return (
  <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
    <div style={{ padding: "56px 16px 24px" }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 20px", letterSpacing: -0.4 }}>Profile</h2>
      <div style={{ background: C.surface, borderRadius: 16, padding: "20px 16px", marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 20 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: C.purpleLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: C.purple }}>{ini(CUR)}</div>
          <div>
            <p style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{nm(CUR)}</p>
            <p style={{ fontSize: 12, color: C.textSec, margin: "4px 0 0" }}>{isYJ ? "⭐ 4.9 · 24 trades · Verified ✓" : `New member · ${soldN} trade${soldN !== 1 ? "s" : ""}`}</p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {[{ l: "Items", v: isYJ ? 24 : 0 }, { l: "Sold", v: isYJ ? 12 + soldN - 1 : soldN }, { l: "Folders", v: isYJ ? dx.folders.length : dx.folders.filter(f => f.custom).length }].map(s => (
            <div key={s.l} style={{ background: C.surfaceAlt, borderRadius: 10, padding: "12px", textAlign: "center" }}>
              <p style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{s.v}</p>
              <p style={{ fontSize: 11, color: C.textSec, margin: "3px 0 0" }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>
      {[
        { icon: "🤍", label: "My Watchlist", sub: `${dx.watchItems.length} items · ${dx.watchItems.filter(i=>i.intent==="ready").length} ready to buy`, action: () => setPage("watchlist") },
        { icon: "📦", label: "My Listings", sub: `${MY_LISTINGS_DATA.filter(l => l.status === "active").length} active`, action: () => setPage("my-listings") },
        { icon: "📋", label: "Purchase History", sub: null, action: () => setPage("purchase-history") },
        { icon: "💰", label: "Sales History", sub: `${soldN} sold · $${MY_LISTINGS_DATA.filter(l => l.status === "sold").reduce((t, l) => t + l.price, 0).toLocaleString()} total`, action: () => setPage("sales-history") },
        { icon: "⚙", label: "Settings", sub: "Name, home background, demo", action: () => setPage("settings") },
      ].map((item, i, arr) => (
        <button key={item.label} onClick={item.action}
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: C.surface, border: "none", borderBottom: `1px solid ${C.borderLight}`, cursor: "pointer", textAlign: "left", fontFamily: "inherit", borderRadius: i === 0 ? "12px 12px 0 0" : i === arr.length-1 ? "0 0 12px 12px" : 0 }}>
          <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>{item.icon}</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 14, fontWeight: 500, color: C.text, margin: 0 }}>{item.label}</p>
            {item.sub && <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>{item.sub}</p>}
          </div>
          <span style={{ fontSize: 18, color: C.textTert }}>›</span>
        </button>
      ))}
    </div>
  </div>
  );
};

// ─── Page: SEE ALL COLLECTION ─────────────────────────────────────────────
const ALL_ITEMS = COLLECTION_FOLDERS.flatMap(f => f.items);

// Shared bg logic helper — same pattern as FolderPage
const useCollBg = ({ collBgPreset, collBgPhoto, collPhotoZoom, collPhotoY, collPhotoOpacity }) => {
  const presets = {
    pink:  { bg: "linear-gradient(180deg, #F9E4EE 0%, #FAEEF5 100%)", patternColor: "#E8B4CB" },
    blue:  { bg: "linear-gradient(180deg, #E4EEF9 0%, #EEF2FA 100%)", patternColor: "#B4C8E8" },
    green: { bg: "linear-gradient(180deg, #E4F9EE 0%, #EEF9F2 100%)", patternColor: "#B4E8C8" },
    dark:  { bg: "linear-gradient(180deg, #2A2826 0%, #1A1816 100%)", patternColor: "#555" },
  };
  const bgPreset = collBgPreset || "pink";
  const bgPhoto = collBgPhoto;
  const isDark = bgPreset === "dark" && !bgPhoto;
  const pageBgStyle = bgPhoto
    ? { backgroundImage: `url(${bgPhoto})`, backgroundSize: `${collPhotoZoom||100}%`, backgroundPosition: `center ${collPhotoY||50}%`, backgroundRepeat: "no-repeat", backgroundColor: C.bg }
    : { background: presets[bgPreset].bg };
  const photoOverlayOpacity = bgPhoto ? (1 - (collPhotoOpacity||100) / 100) : 0;
  const patternColor = presets[bgPreset].patternColor;
  const cardBg = isDark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.82)";
  const cardBorder = isDark ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.6)";
  const textOnBg = isDark ? "#fff" : C.text;
  const textSecOnBg = isDark ? "rgba(255,255,255,0.65)" : C.textSec;
  return { pageBgStyle, photoOverlayOpacity, patternColor, cardBg, cardBorder, textOnBg, textSecOnBg, bgPhoto, isDark };
};

const CollBgHearts = ({ patternColor, bgPhoto, isDark }) => {
  if (bgPhoto || isDark) return null;
  return (
    <div style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)", width: FRAME_W, height: "100vh", zIndex: 0, display: "flex", flexWrap: "wrap", padding: "50px 8px 90px", gap: 0, opacity: 0.35, overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 80 }).map((_, i) => (
        <span key={i} style={{ fontSize: 15, color: patternColor, width: "10%", textAlign: "center", lineHeight: "28px" }}>♥</span>
      ))}
    </div>
  );
};

const SeeAllPage = ({ goBack, setSelectedItem, navigate, collBgPreset, collBgPhoto, collPhotoZoom, collPhotoY, collPhotoOpacity }) => {
  const [filter, setFilter] = useState("All");
  const [showValue, setShowValue] = useState(false);
  const filters = ["All", "Private", "Considering", "Ready to sell"];
  const { pageBgStyle, photoOverlayOpacity, patternColor, cardBg, cardBorder, textOnBg, textSecOnBg, bgPhoto, isDark } = useCollBg({ collBgPreset, collBgPhoto, collPhotoZoom, collPhotoY, collPhotoOpacity });

  const filtered = filter === "All" ? ALL_ITEMS : ALL_ITEMS.filter(i => {
    if (filter === "Private") return i.status === "private";
    if (filter === "Considering") return i.status === "considering";
    if (filter === "Ready to sell") return i.status === "ready";
    return true;
  });

  // Value follows the current filter
  const displayValue = filtered.reduce((s, i) => s + i.avgPrice, 0);
  const filterLabel = filter === "All" ? `All ${ALL_ITEMS.length} items` : `${filtered.length} ${filter.toLowerCase()} items`;

  return (
    <div style={{ ...pageBgStyle, minHeight: "100vh", paddingBottom: 90, position: "relative" }}>
      {bgPhoto && <div style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)", width: FRAME_W, height: "100vh", background: C.bg, opacity: photoOverlayOpacity, zIndex: 0, pointerEvents: "none" }} />}
      <CollBgHearts patternColor={patternColor} bgPhoto={bgPhoto} isDark={isDark} />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ padding: `${DESK ? "28px" : "52px"} ${PADX()} 12px`, background: isDark ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.7)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${cardBorder}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <button onClick={goBack} style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", color: textOnBg }}>‹</button>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: textOnBg }}>All Items</h2>
            <span style={{ marginLeft: "auto", fontSize: 12, color: textSecOnBg }}>{ALL_ITEMS.length} items</span>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {filters.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ padding: "6px 12px", borderRadius: 99, border: "none", fontFamily: "inherit", fontSize: 12, cursor: "pointer", background: filter === f ? (isDark ? "#fff" : C.text) : "transparent", color: filter === f ? (isDark ? C.text : "#fff") : textOnBg, fontWeight: filter === f ? 600 : 400 }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: 14, padding: `10px ${PADX()} 6px` }}>
          <span style={{ fontSize: 12, color: textSecOnBg, display: "flex", alignItems: "center", gap: 4 }}><StatusDot status="private" size={8} /> Private</span>
          <span style={{ fontSize: 12, color: textSecOnBg, display: "flex", alignItems: "center", gap: 4 }}><StatusDot status="considering" size={8} /> Considering</span>
          <span style={{ fontSize: 12, color: textSecOnBg, display: "flex", alignItems: "center", gap: 4 }}><StatusDot status="ready" size={8} /> Ready to sell</span>
        </div>

        {/* Grid */}
        <div style={{ padding: `8px ${PADX()} 16px`, display: "grid", gridTemplateColumns: DESK ? "repeat(auto-fill, minmax(150px, 1fr))" : "1fr 1fr 1fr", gap: 10 }}>
          {filtered.map(item => (
            <div key={item.id} style={{ background: cardBg, border: `1px solid ${cardBorder}`, backdropFilter: "blur(8px)", borderRadius: 12, overflow: "hidden", position: "relative", cursor: "pointer" }}
              onClick={() => { const found = ITEMS.find(i => i.member === item.member); if (found) { setSelectedItem(found); navigate("item"); } }}>
              <div style={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}>
                <StatusDot status={item.status} size={10} />
              </div>
              <div style={{ background: "rgba(0,0,0,0.05)", aspectRatio: "3/4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: "60%", height: "75%", background: imgBg(item), borderRadius: 6, border: `1px solid ${C.border}` }} />
              </div>
              <div style={{ padding: "8px 8px 10px" }}>
                <p style={{ fontSize: 10, color: textSecOnBg, margin: "0 0 2px" }}>{item.group} · {item.member}</p>
                <p style={{ fontSize: 12, fontWeight: 700, margin: "0 0 3px", color: textOnBg, lineHeight: 1.25 }}>{item.name}</p>
                <p style={{ fontSize: 12, color: textSecOnBg, margin: 0 }}>avg. ${item.avgPrice}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Total Value Banner — follows current filter */}
        <div style={{ margin: `0 ${PADX()} 16px` }}>
          <button onClick={() => setShowValue(v => !v)}
            style={{ width: "100%", background: cardBg, border: `1px solid ${cardBorder}`, backdropFilter: "blur(8px)", borderRadius: showValue ? "14px 14px 0 0" : 14, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontFamily: "inherit" }}>
            <div style={{ textAlign: "left" }}>
              <p style={{ fontSize: 12, color: textSecOnBg, margin: "0 0 3px", fontWeight: 500 }}>{filterLabel}</p>
              <p style={{ fontSize: 22, fontWeight: 800, margin: 0, color: textOnBg }}>${displayValue.toLocaleString()}</p>
            </div>
            <span style={{ color: textSecOnBg, fontSize: 16 }}>{showValue ? "↑" : "›"}</span>
          </button>
          {showValue && (
            <div style={{ background: cardBg, border: `1px solid ${cardBorder}`, backdropFilter: "blur(8px)", borderTop: "none", borderRadius: "0 0 14px 14px", padding: "16px 18px" }}>
              {filter === "All" ? (
                <>
                  {/* Breakdown by status when viewing All */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
                    {[
                      { label: "Private",      status: "private",     color: C.textTert },
                      { label: "Considering",  status: "considering", color: C.orange },
                      { label: "Ready to sell",status: "ready",       color: C.green },
                    ].map(s => {
                      const items = ALL_ITEMS.filter(i => i.status === s.status);
                      const val = items.reduce((sum, i) => sum + i.avgPrice, 0);
                      return (
                        <div key={s.status} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid rgba(0,0,0,0.06)` }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <StatusDot status={s.status} size={8} />
                            <span style={{ fontSize: 13, color: textOnBg }}>{s.label}</span>
                            <span style={{ fontSize: 11, color: textSecOnBg }}>{items.length} items</span>
                          </div>
                          <span style={{ fontSize: 14, fontWeight: 700, color: s.color }}>${val.toLocaleString()}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ background: isDark ? "rgba(255,255,255,0.15)" : C.text, borderRadius: 12, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", margin: "0 0 2px" }}>TOTAL MARKET VALUE</p>
                      <p style={{ fontSize: 24, fontWeight: 800, color: "#fff", margin: 0, letterSpacing: -0.5 }}>${displayValue.toLocaleString()}</p>
                    </div>
                    <p style={{ fontSize: 10, color: "rgba(255,255,255,0.55)", margin: 0, textAlign: "right", maxWidth: 90, lineHeight: 1.4 }}>Based on avg. prices · updated daily</p>
                  </div>
                </>
              ) : (
                /* Single filter view — just show count + avg */
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {[
                    { l: "Items", v: filtered.length },
                    { l: "Avg. price", v: filtered.length > 0 ? `$${Math.round(displayValue / filtered.length)}` : "—" },
                  ].map(s => (
                    <div key={s.l} style={{ background: "rgba(0,0,0,0.05)", borderRadius: 10, padding: "12px" }}>
                      <p style={{ fontSize: 11, color: textSecOnBg, margin: "0 0 4px" }}>{s.l}</p>
                      <p style={{ fontSize: 18, fontWeight: 700, margin: 0, color: textOnBg }}>{s.v}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Page: MY LISTINGS ────────────────────────────────────────────────────
const MY_LISTINGS_DATA = [
  { id: "ML1", name: "Wonbin · RIIZE 1st · ver. A", group: "RIIZE", price: 800, status: "active", watching: 73, interested: 47, ready: 12, listedDays: 3 },
  { id: "ML2", name: "Karina · Armageddon · ver. B", group: "aespa", price: 1200, status: "pending", watching: 120, interested: 91, ready: 28, listedDays: 1 },
  { id: "ML3", name: "Haerin · OMG · ver. C", group: "NewJeans", price: 650, status: "active", watching: 48, interested: 22, ready: 5, listedDays: 7 },
  { id: "ML4", name: "Wonyoung · I've IVE · ver. A", group: "IVE", price: 980, status: "sold", buyerName: "ive_wonyoung", watching: 95, interested: 63, ready: 19, listedDays: 14 },
  { id: "ML5", name: "Sungchan · RIIZE 1st · ver. B", group: "RIIZE", price: 620, status: "active", watching: 30, interested: 14, ready: 4, listedDays: 5 },
];

const PURCHASES_DATA = [
  { id: "P1", name: "Haerin · OMG · ver. C", seller: "pjcollects", condition: "A", date: "Nov 20", ship: "7-ELEVEN pickup", total: 700, status: "Shipped" },
  { id: "P2", name: "Winter · Girls · ver. A", seller: "aespa_rare", condition: "S", date: "Nov 2", ship: "Home delivery", total: 950, status: "Delivered" },
  { id: "P3", name: "Wonbin · RIIZE 1st · ver. C", seller: "mj_riize_fan", condition: "B", date: "Oct 18", ship: "FamilyMart pickup", total: 790, status: "Delivered" },
];

const FALLBACK_BUYERS = [
  { initials: "SC", user: "starcard99", trades: 14, joined: 2023, location: "Taoyuan" },
  { initials: "NJ", user: "nj_collector", trades: 12, joined: 2023, location: "Tainan" },
];

const STATUS_STYLE = {
  active:  { label: "Active",  color: C.green,   bg: "#E6F4EC" },
  pending: { label: "Pending", color: C.orange,  bg: "#FDF0E6" },
  sold:    { label: "Sold",    color: C.textSec, bg: C.surfaceAlt },
};

const MyListingsPage = ({ goBack, listings: MY_LISTINGS_DATA, setListings, onViewBuyers, onNew }) => {
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState(null);
  const [editPrice, setEditPrice] = useState("");
  const [editNote, setEditNote] = useState("");
  const updateListing = (id, patch) => setListings(ls => ls.map(l => l.id === id ? { ...l, ...patch } : l));
  const filters = [{ id: "all", label: "All" }, { id: "active", label: "Active" }, { id: "pending", label: "Pending" }, { id: "sold", label: "Sold" }];
  const filtered = filter === "all" ? MY_LISTINGS_DATA : MY_LISTINGS_DATA.filter(i => i.status === filter);
  const totalActive = MY_LISTINGS_DATA.filter(i => i.status === "active").reduce((s, i) => s + i.price, 0);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ padding: "52px 16px 12px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <button onClick={goBack} style={{ background: C.surfaceAlt, border: "none", borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>My Listings</h2>
          <button onClick={onNew} style={{ marginLeft: "auto", padding: "7px 14px", background: C.text, border: "none", borderRadius: 20, fontSize: 12, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>+ New</button>
        </div>

        {/* Summary row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
          {[
            { l: "Active", v: MY_LISTINGS_DATA.filter(i=>i.status==="active").length, color: C.green },
            { l: "Pending", v: MY_LISTINGS_DATA.filter(i=>i.status==="pending").length, color: C.orange },
            { l: "Sold", v: MY_LISTINGS_DATA.filter(i=>i.status==="sold").length, color: C.textSec },
          ].map(s => (
            <div key={s.l} style={{ background: C.surfaceAlt, borderRadius: 10, padding: "10px", textAlign: "center" }}>
              <p style={{ fontSize: 20, fontWeight: 700, margin: 0, color: s.color }}>{s.v}</p>
              <p style={{ fontSize: 11, color: C.textSec, margin: "2px 0 0" }}>{s.l}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)}
              style={{ padding: "6px 12px", borderRadius: 99, border: "none", fontFamily: "inherit", fontSize: 12, cursor: "pointer", background: filter === f.id ? C.text : "transparent", color: filter === f.id ? "#fff" : C.text, fontWeight: filter === f.id ? 600 : 400 }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map(listing => {
          const s = STATUS_STYLE[listing.status];
          return (
            <div key={listing.id} style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden" }}>
              <div style={{ display: "flex", gap: 12, padding: "14px 14px 10px" }}>
                <div style={{ width: 52, height: 52, background: C.surfaceAlt, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <div style={{ width: 30, height: 42, background: listing.front ? `center / cover no-repeat url(${listing.front})` : imgBg(listing), borderRadius: 5, border: `1px solid ${C.border}` }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 3 }}>
                    <p style={{ fontSize: 13, fontWeight: 700, margin: 0, color: C.text, lineHeight: 1.3, flex: 1, paddingRight: 8 }}>{listing.name}</p>
                    <span style={{ padding: "3px 9px", borderRadius: 99, background: s.bg, color: s.color, fontSize: 11, fontWeight: 600, flexShrink: 0 }}>{s.label}</span>
                  </div>
                  <p style={{ fontSize: 12, color: C.textSec, margin: "0 0 8px" }}>{listing.group} · {listing.listedDays === 0 ? "Listed today" : `Listed ${listing.listedDays}d ago`}</p>
                  <div style={{ display: "flex", gap: 10 }}>
                    <span style={{ fontSize: 11, color: C.textSec }}>👁 {listing.watching}</span>
                    <span style={{ fontSize: 11, color: C.orange }}>● {listing.interested} interested</span>
                    <span style={{ fontSize: 11, color: C.green }}>● {listing.ready} ready</span>
                  </div>
                  {listing.buyer && <p style={{ fontSize: 12, fontWeight: 600, color: listing.status === "pending" ? C.orange : C.textSec, margin: "6px 0 0" }}>{listing.status === "pending" ? `${nm(listing.buyer)} bought this. Confirm the sale.` : `Sold to ${nm(listing.buyer)}`}</p>}
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderTop: `1px solid ${C.borderLight}` }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: C.text }}>${listing.price.toLocaleString()}</span>
                {listing.status !== "sold" && (
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => { setEditing(listing.id); setEditPrice(String(listing.price)); setEditNote(listing.note || ""); }} style={{ padding: "6px 14px", background: C.surfaceAlt, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12, fontWeight: 600, color: C.text, cursor: "pointer", fontFamily: "inherit" }}>Edit</button>
                    <button onClick={() => listing.status === "pending" ? updateListing(listing.id, { status: "sold" }) : onViewBuyers(listing)} style={{ padding: "6px 14px", background: listing.status === "pending" ? C.orange : C.surface, border: `1px solid ${listing.status === "pending" ? C.orange : C.border}`, borderRadius: 8, fontSize: 12, fontWeight: 600, color: listing.status === "pending" ? "#fff" : C.text, cursor: "pointer", fontFamily: "inherit" }}>
                      {listing.status === "pending" ? "Confirm sale" : "View buyers"}
                    </button>
                  </div>
                )}
                {listing.status === "sold" && <span style={{ fontSize: 12, color: C.textTert }}>Completed</span>}
              </div>
              {editing === listing.id && (
                <div style={{ padding: "12px 14px 14px", borderTop: `1px solid ${C.borderLight}`, background: C.surfaceAlt, display: "flex", flexDirection: "column", gap: 10 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8 }}>PRICE
                    <input value={editPrice} onChange={e => setEditPrice(e.target.value.replace(/[^0-9]/g, ""))} inputMode="numeric"
                      style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 6, padding: "10px 12px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.surface, fontSize: 14, fontFamily: "inherit", outline: "none" }} />
                  </label>
                  <label style={{ fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8 }}>NOTE FOR BUYERS
                    <textarea value={editNote} onChange={e => setEditNote(e.target.value)} rows={2}
                      style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 6, padding: "10px 12px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.surface, fontSize: 14, fontFamily: "inherit", resize: "none", outline: "none" }} />
                  </label>
                  <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                    <button onClick={() => setEditing(null)} style={{ padding: "8px 16px", background: "none", border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 13, fontWeight: 600, color: C.text, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
                    <button disabled={!(Number(editPrice) > 0)} onClick={() => { updateListing(listing.id, { price: Number(editPrice), note: editNote }); setEditing(null); }} style={{ padding: "8px 16px", background: Number(editPrice) > 0 ? C.text : C.border, border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>Save</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── Page: SETTINGS ───────────────────────────────────────────────────────
const SettingsPage = ({ goBack, onReset }) => {
  const dx = useDemo();
  const [name, setName] = useState(nm(CUR));
  const [savedName, setSavedName] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef(null);
  const clean = name.trim();
  const canSave = clean.length > 0 && clean.length <= 20 && clean !== nm(CUR);
  const label = { fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 8px" };
  const box = { background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16 };
  const hb = dx.homeBg;
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <BackHeader title="Settings" sub={`Signed in as ${nm(CUR)}`} goBack={goBack} />
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <p style={label}>USERNAME</p>
          <div style={{ ...box, display: "flex", gap: 10, alignItems: "center" }}>
            <input value={name} maxLength={20} onChange={e => { setName(e.target.value); setSavedName(false); }}
              style={{ flex: 1, minWidth: 0, padding: "10px 12px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.bg, fontSize: 14, fontFamily: "inherit", outline: "none" }} />
            <button disabled={!canSave} onClick={() => { dx.setProfile({ name: clean }); setSavedName(true); }}
              style={{ padding: "10px 18px", borderRadius: 10, border: "none", background: canSave ? C.text : C.border, color: canSave ? "#fff" : C.textTert, fontSize: 13, fontWeight: 700, cursor: canSave ? "pointer" : "default", fontFamily: "inherit" }}>Save</button>
          </div>
          <p style={{ fontSize: 12, color: savedName ? C.green : C.textTert, margin: "6px 2px 0" }}>{savedName ? "Saved. Your new name shows everywhere." : "Up to 20 characters."}</p>
        </div>

        <div>
          <p style={label}>HOME BACKGROUND</p>
          <div style={box}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {Object.entries(HERO_PRESETS).map(([k, v]) => {
                const on = !hb.photo && hb.preset === k;
                return (
                  <button key={k} onClick={() => dx.setProfile({ homeBg: { preset: k, photo: null } })} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontFamily: "inherit", textAlign: "center" }}>
                    <span style={{ display: "block", width: 56, height: 40, borderRadius: 10, background: v.bg, border: `3px solid ${on ? C.text : "transparent"}`, boxShadow: `inset 0 0 0 1px ${C.border}` }} />
                    <span style={{ fontSize: 11, color: on ? C.text : C.textSec, fontWeight: on ? 700 : 500 }}>{v.label}</span>
                  </button>
                );
              })}
              <button onClick={() => fileRef.current && fileRef.current.click()} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontFamily: "inherit", textAlign: "center" }}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 56, height: 40, borderRadius: 10, background: hb.photo ? `center / cover no-repeat url(${hb.photo})` : C.surfaceAlt, border: hb.photo ? `3px solid ${C.text}` : `1.5px dashed ${C.border}`, boxSizing: "border-box", fontSize: 16 }}>{hb.photo ? "" : "📷"}</span>
                <span style={{ fontSize: 11, color: hb.photo ? C.text : C.textSec, fontWeight: hb.photo ? 700 : 500 }}>My photo</span>
              </button>
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }}
                onChange={e => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => shrinkImage(ev.target.result, 1200).then(photo => dx.setProfile({ homeBg: { preset: hb.preset, photo } })); r.readAsDataURL(f); e.target.value = ""; }} />
            </div>
            <div style={{ marginTop: 16 }}>
              <HomeHero desktop={false} username={nm(CUR)} activeCount={dx.homeWatch.length} />
            </div>
            {hb.photo && <button onClick={() => dx.setProfile({ homeBg: { preset: hb.preset, photo: null } })} style={{ marginTop: 10, background: "none", border: "none", padding: 0, fontSize: 12, fontWeight: 600, color: C.textSec, cursor: "pointer", fontFamily: "inherit" }}>Remove photo</button>}
          </div>
        </div>

        <div>
          <p style={label}>DEMO</p>
          <div style={box}>
            <p style={{ fontSize: 13, color: C.textSec, margin: "0 0 12px", lineHeight: 1.6 }}>Clear all listings, orders, notifications, folders and settings created in this demo, for both users.</p>
            {!confirmReset ? (
              <button onClick={() => setConfirmReset(true)} style={{ padding: "10px 18px", borderRadius: 10, border: `1px solid ${C.orange}`, background: C.surface, color: C.orange, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Reset demo</button>
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setConfirmReset(false)} style={{ padding: "10px 18px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.surface, color: C.text, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
                <button onClick={onReset} style={{ padding: "10px 18px", borderRadius: 10, border: "none", background: C.orange, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Yes, reset</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Page: NEW FOLDER ─────────────────────────────────────────────────────
const NewFolderPage = ({ goBack }) => {
  const dx = useDemo();
  const [name, setName] = useState("");
  const [picked, setPicked] = useState([]);
  const ok = name.trim().length > 0 && picked.length > 0;
  const label = { fontSize: 11, fontWeight: 700, color: C.textSec, letterSpacing: 0.8, margin: "0 0 8px" };
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 170 }}>
      <BackHeader title="New folder" sub="Name it, then pick cards from your collection" goBack={goBack} />
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <p style={label}>FOLDER NAME</p>
          <input value={name} maxLength={24} onChange={e => setName(e.target.value)} placeholder="e.g. Wonbin favourites"
            style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: `1px solid ${C.border}`, background: C.surface, fontSize: 14, fontFamily: "inherit", outline: "none" }} />
        </div>
        <div>
          <p style={label}>CARDS · {picked.length} SELECTED</p>
          <div style={{ display: "grid", gridTemplateColumns: DESK ? "repeat(auto-fill, minmax(130px, 1fr))" : "1fr 1fr 1fr", gap: 10 }}>
            {ALL_ITEMS.map(it => {
              const on = picked.includes(it.id);
              return (
                <div key={it.id} onClick={() => setPicked(on ? picked.filter(x => x !== it.id) : [...picked, it.id])}
                  style={{ background: C.surface, borderRadius: 12, border: `2px solid ${on ? C.green : C.border}`, overflow: "hidden", cursor: "pointer", position: "relative" }}>
                  <div style={{ position: "absolute", top: 6, right: 6, width: 20, height: 20, borderRadius: "50%", background: on ? C.green : "rgba(255,255,255,0.9)", border: `1.5px solid ${on ? C.green : C.border}`, color: "#fff", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>{on ? "✓" : ""}</div>
                  <div style={{ background: C.surfaceAlt, aspectRatio: "3/4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: "60%", height: "75%", background: imgBg(it), borderRadius: 6, border: `1px solid ${C.border}` }} />
                  </div>
                  <div style={{ padding: "6px 8px 8px" }}>
                    <p style={{ fontSize: 10, color: C.textSec, margin: 0 }}>{it.group} · {it.member}</p>
                    <p style={{ fontSize: 12, fontWeight: 700, margin: "2px 0 0", lineHeight: 1.25 }}>{it.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: NAV_H, left: 0, right: 0, padding: "12px 16px", background: C.bg, borderTop: `1px solid ${C.border}` }}>
        <button disabled={!ok} onClick={() => { dx.addFolder(name.trim(), picked); goBack(); }}
          style={{ width: "100%", padding: "14px", background: ok ? C.text : C.border, border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, color: ok ? "#fff" : C.textTert, cursor: ok ? "pointer" : "default", fontFamily: "inherit" }}>
          {ok ? `Create folder · ${picked.length} card${picked.length !== 1 ? "s" : ""}` : "Add a name and pick at least one card"}
        </button>
      </div>
    </div>
  );
};

// ─── Page: SALES HISTORY (everything this seller has sold) ────────────────
const SalesHistoryPage = ({ listings, goBack }) => {
  const sold = listings.filter(l => l.status === "sold").sort((a, b) => (b.soldAt || 0) - (a.soldAt || 0));
  const total = sold.reduce((t, l) => t + l.price, 0);
  return (
    <div style={{ background: C.bg, minHeight: "100vh", paddingBottom: 90 }}>
      <BackHeader title="Sales History" sub={`${sold.length} sold`} goBack={goBack} />
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ background: C.text, color: "#fff", borderRadius: 16, padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.8, margin: "0 0 6px", color: "rgba(255,255,255,0.65)" }}>TOTAL SOLD</p>
            <p style={{ fontSize: 30, fontWeight: 800, margin: 0 }}>${total.toLocaleString()}</p>
          </div>
          <p style={{ fontSize: 13, margin: 0, color: "rgba(255,255,255,0.75)" }}>{sold.length} card{sold.length !== 1 ? "s" : ""}</p>
        </div>
        {sold.length === 0 && <p style={{ fontSize: 13, color: C.textSec, textAlign: "center", margin: "32px 0" }}>Nothing sold yet.</p>}
        {sold.map(l => {
          const buyer = (l.buyer && nm(l.buyer)) || l.buyerName;
          return (
            <div key={l.id} style={{ background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 52, height: 52, background: C.surfaceAlt, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <div style={{ width: 30, height: 42, background: l.front ? `center / cover no-repeat url(${l.front})` : imgBg(l), borderRadius: 5, border: `1px solid ${C.border}` }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 700, margin: 0, lineHeight: 1.3 }}>{l.name}</p>
                <p style={{ fontSize: 12, color: C.textSec, margin: "3px 0 0" }}>{buyer ? `Sold to ${buyer}` : "Sold"}{l.condition ? ` · Condition ${l.condition}` : ""}</p>
                {l.soldAt && <p style={{ fontSize: 11, color: C.textTert, margin: "3px 0 0" }}>{new Date(l.soldAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>}
              </div>
              <p style={{ fontSize: 16, fontWeight: 800, margin: 0, flexShrink: 0 }}>${l.price.toLocaleString()}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function App() {
  const isDesktop = useIsDesktop();
  NAV_H = isDesktop ? 0 : 72;
  DESK = isDesktop;
  const [page, setPage] = useState("home");
  const [history, setHistory] = useState(["home"]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedListing, setSelectedListing] = useState(null);
  const [order, setOrder] = useState(null);
  const [demo, setDemo] = useState(loadDemo);
  useEffect(() => { try { window.localStorage.setItem(DEMO_KEY, JSON.stringify(demo)); } catch (e) { /* storage full or blocked */ } }, [demo]);
  const user = demo.user;
  CUR = user;
  const profiles = demo.profiles || {};
  NAMES = Object.fromEntries(Object.keys(USERS).map(u => [u, (profiles[u] && profiles[u].name) || u]));
  CARD_IMG = {};
  [...demo.listings].filter(l => l.front).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).forEach(l => { const k = ckey(l); if (!CARD_IMG[k]) CARD_IMG[k] = l.front; });
  const other = otherOf(user);
  const [newListing, setNewListing] = useState(null);
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [viewListingId, setViewListingId] = useState(null);
  const [saleListingId, setSaleListingId] = useState(null);
  const [activityType, setActivityType] = useState(null);
  const [chatUser, setChatUser] = useState(null);
  const [chatCard, setChatCard] = useState(null);
  const [watchIntent, setWatchIntent] = useState(null);

  // ── derived demo data for the current user ──
  const liveActive = (itemId) => demo.listings.filter(l => l.itemId === itemId && l.status === "active" && l.createdAt && l.seller !== user);
  const myListings = demo.listings.filter(l => l.seller === user).map(l => (l.createdAt ? { ...l, listedDays: Math.floor((Date.now() - l.createdAt) / 86400000) } : l));
  const purchases = [...demo.orders.filter(o => o.buyer === user).map(o => ({ ...o, seller: nm(o.seller) })), ...(user === "yujin" ? PURCHASES_DATA : [])];
  const watchItems = (() => {
    const live = demo.intents[user] || {};
    const base = user === "yujin" ? WATCHLIST_ITEMS.map(w => (live[w.id] ? { ...w, intent: live[w.id].level } : w)) : [];
    const extra = Object.values(live).filter(x => !base.some(b => b.id === x.row.id)).map(x => ({ ...x.row, intent: x.level }));
    return [...extra, ...base].map(w => ({ ...w, supply: w.supply + liveActive(w.id).length }));
  })();
  const homeWatch = watchItems.map(w => {
    const it = watchItemToItem(w);
    const pc = priceChange(it);
    const sign = pc.diff > 0 ? "+" : pc.diff < 0 ? "-" : "";
    return { name: it.name, group: w.group, item: it, abs: Math.abs(pc.pct),
      change: pc.diff ? `${sign}$${Math.abs(pc.diff).toLocaleString()}` : "No change", up: pc.diff >= 0,
      note: pc.diff ? `${sign}${Math.abs(pc.pct)}% vs 7 days ago · avg. $${it.avgPrice.toLocaleString()}` : `Same as 7 days ago · avg. $${it.avgPrice.toLocaleString()}` };
  }).sort((x, y) => y.abs - x.abs).slice(0, 5);
  const myFolders = ((demo.folders || {})[user] || []).map(f => ({ id: f.id, name: f.name, custom: true, items: ALL_ITEMS.filter(i => f.itemIds.includes(i.id)) }));
  const folders = [...COLLECTION_FOLDERS, ...myFolders];
  const homeBg = (profiles[user] && profiles[user].homeBg) || { preset: "blush", photo: null };
  const setProfile = (patch) => setDemo(d => ({ ...d, profiles: { ...(d.profiles || {}), [d.user]: { ...((d.profiles || {})[d.user] || {}), ...patch } } }));
  const staticCount = { trades: 2, watchlist: 5, system: 0 };
  const seen = (demo.seen && demo.seen[user]) || {};
  const liveUnread = (type) => (demo.notes[user] || []).filter(n => n.type === type && n.unread).length;
  const badge = (type) => (liveUnread(type) + (user === "yujin" && !seen[type] ? staticCount[type] : 0)) || null;
  const chatMsgs = (demo.chats || {})[chatKey(user, other)] || [];
  const chatReadAt = (demo.chatRead || {})[user] || 0;
  const chatUnread = chatMsgs.filter(m => m.from === other && m.ts > chatReadAt).length;
  const inboxBadge = ["trades", "watchlist", "system"].reduce((n, t) => n + (badge(t) || 0), 0) + chatUnread;
  const dx = {
    user, watchItems, homeWatch, badge, folders, homeBg, setProfile,
    other, chatMsgs, chatUnread,
    sendChat: (text, card) => setDemo(d => { const k = chatKey(d.user, otherOf(d.user)); return { ...d, chats: { ...(d.chats || {}), [k]: [...((d.chats || {})[k] || []), { from: d.user, text, ts: Date.now(), ...(card ? { card } : {}) }] } }; }),
    markChatRead: () => setDemo(d => ({ ...d, chatRead: { ...(d.chatRead || {}), [d.user]: Date.now() } })),
    addFolder: (name, itemIds) => setDemo(d => ({ ...d, folders: { ...(d.folders || {}), [d.user]: [...((d.folders || {})[d.user] || []), { id: `F-${Date.now()}`, name, itemIds }] } })),
    activity: (type) => {
      const live = (demo.notes[user] || []).filter(n => n.type === type).map(n => ({ text: n.text, time: relTime(n.ts), unread: n.unread }));
      const st = user === "yujin" ? (ACTIVITY_DATA[type] ? ACTIVITY_DATA[type].items : []).map(n => ({ ...n, unread: n.unread && !seen[type] }))
        : type === "system" ? ACTIVITY_DATA.system.items.slice(0, 1) : [];
      return [...live, ...st];
    },
    markSeen: (type) => setDemo(d => ({ ...d,
      notes: { ...d.notes, [d.user]: (d.notes[d.user] || []).map(n => (n.type === type ? { ...n, unread: false } : n)) },
      seen: { ...(d.seen || {}), [d.user]: { ...((d.seen || {})[d.user] || {}), [type]: true } } })),
    saveIntent: (item, level, offer) => setDemo(d => ({ ...d, intents: { ...d.intents, [d.user]: { ...(d.intents[d.user] || {}),
      [item.id]: { level, offer: Number(offer) || null, row: rowFromItem(item, level) } } } })),
    liveFor: (item) => (item ? liveActive(item.id).map(toBuyListing) : []),
  };
  // ──
  // item as others see it: static listings plus live ones
  const withLive = (it) => (it ? { ...it, inMarket: (it.inMarket || 0) + liveActive(it.id).length } : it);
  // add the other demo user as a ready buyer when their intent is Ready to Buy
  const withLiveBuyer = (it) => {
    if (!it || intentLevel(demo, other, it.id) !== "ready") return it;
    const live = demo.intents[other] && demo.intents[other][it.id];
    const offer = (live && live.offer) || it.avgPrice;
    return { ...it, ready: (it.ready || 0) + 1, readyBuyers: [{ initials: ini(other), user: nm(other), uid: other, trades: 0, joined: 2026, location: "Taipei", offer, live: true }, ...(it.readyBuyers || [])] };
  };

  const setMyListings = (fn) => setDemo(d => {
    const cur = d.listings.filter(l => l.seller === d.user);
    const next = fn(cur);
    let nd = { ...d, listings: d.listings.map(l => { const n = next.find(x => x.id === l.id); return n ? { ...l, price: n.price, note: n.note, status: n.status, ...(n.status === "sold" && l.status !== "sold" ? { soldAt: Date.now() } : {}) } : l; }) };
    next.forEach(n => {
      const o = cur.find(x => x.id === n.id);
      if (o && o.status === "pending" && n.status === "sold" && o.buyer && USERS[o.buyer]) {
        nd = { ...nd, orders: nd.orders.map(or => (or.listingId === o.id ? { ...or, status: "Confirmed" } : or)) };
        nd = notify(nd, o.buyer, "trades", `${nm(d.user)} confirmed the sale of ${o.name}. It will ship soon.`);
      }
    });
    return nd;
  });

  function toBuyListing(l) {
    return { id: l.id, seller: nm(l.seller), sellerId: l.seller, initials: ini(l.seller), color: USERS[l.seller].bg, textColor: USERS[l.seller].fg,
      trades: 0, rating: "New", condition: l.condition, price: l.price, note: l.note, front: l.front, back: l.back, live: true, status: l.status };
  }
  const itemForListing = (l) => {
    const found = ITEMS.find(i => (l.itemId && i.id === l.itemId) || i.name === l.name);
    if (found) return found;
    return { name: l.name, group: l.group, avgPrice: l.price, ready: l.ready, interested: l.interested, watching: l.watching,
      readyBuyers: FALLBACK_BUYERS.map((b, i) => ({ ...b, offer: l.price - i * 20 })) };
  };
  const chooseBuyer = (b, listingId) => { setSelectedBuyer(b); setSaleListingId(listingId); navigate("confirm-buyer"); };
  const confirmSale = () => {
    const b = selectedBuyer;
    const it = selectedItem;
    const lid = saleListingId;
    setDemo(d => {
      let nd = d;
      const L = lid ? d.listings.find(l => l.id === lid) : null;
      const name = L ? L.name : it.name;
      if (lid) nd = { ...nd, listings: nd.listings.map(l => (l.id === lid ? { ...l, status: "sold", price: b.offer, buyer: b.live ? b.uid : l.buyer, buyerName: b.user, soldAt: Date.now() } : l)) };
      else nd = { ...nd, listings: [{ id: `L-${Date.now()}`, itemId: it.id, name: it.name, group: it.group, seller: d.user, price: b.offer, status: "sold", buyer: b.live ? b.uid : null, buyerName: b.user, soldAt: Date.now(), watching: it.watching || 0, interested: it.interested || 0, ready: it.ready || 0, createdAt: Date.now() }, ...nd.listings] };
      if (b.live) {
        nd = { ...nd, orders: [{ id: `O-${Date.now()}`, listingId: lid, name, seller: d.user, buyer: b.uid, condition: (L && L.condition) || "A", date: todayStr(), ship: "To be arranged", total: b.offer, status: "Confirmed" }, ...nd.orders] };
        nd = notify(nd, b.uid, "trades", `${nm(d.user)} accepted your Ready to Buy offer: ${name} for $${b.offer.toLocaleString()}.`);
      }
      return nd;
    });
    setHistory(h => [...h.filter(p => !["confirm-buyer", "sell-buyers", "view-buyers", "item"].includes(p)), "sale-done"]);
    setPage("sale-done");
  };
  const placeOrder = (o) => {
    setOrder(o);
    const l = selectedListing;
    const it = selectedItem;
    setDemo(d => {
      let nd = { ...d, orders: [{ id: `O-${Date.now()}`, listingId: l.live ? l.id : null, name: it.name, seller: l.sellerId || l.seller, buyer: d.user, condition: l.condition, date: todayStr(), ship: o.ship, total: o.total, status: "Paid" }, ...d.orders] };
      if (l.live) {
        nd = { ...nd, listings: nd.listings.map(x => (x.id === l.id ? { ...x, status: "pending", buyer: d.user } : x)) };
        nd = notify(nd, l.sellerId, "trades", `${nm(d.user)} bought your ${it.name} for $${l.price.toLocaleString()}. Confirm the sale in My Listings.`);
      }
      nd = notify(nd, d.user, "trades", `Purchase successful: you bought ${it.name} from ${l.seller} for $${o.total.toLocaleString()}. ${l.live ? "Waiting for the seller to confirm." : "The seller will ship it soon."}`);
      return nd;
    });
  };
  const publishListing = (l) => {
    setNewListing(l);
    setDemo(d => {
      const c = l.card;
      const ts = Date.now();
      let nd = { ...d, listings: [{ id: `L-${ts}`, itemId: c.id, name: c.name, group: c.group, seller: d.user, price: l.price, condition: l.cond, note: l.note, ships: l.ships, front: l.front, back: l.back, status: "active", watching: c.watching || 0, interested: c.interested || 0, ready: c.ready || 0, createdAt: ts }, ...d.listings] };
      const o = otherOf(d.user);
      const lv = intentLevel(d, o, c.id);
      if (lv === "considering" || lv === "ready") nd = notify(nd, o, "watchlist", `New listing: ${c.name} at $${l.price.toLocaleString()} from ${nm(d.user)}.`);
      return nd;
    });
    setHistory(h => [...h.filter(p => p !== "new-listing" && p !== "new-listing-blank" && p !== "sell-buyers" && p !== "item"), "listed"]);
    setPage("listed");
  };
  // open the listing attached to a message (or the card page if it is no longer for sale)
  const openChatCard = (c) => {
    const it = ITEMS.find(i => i.id === c.itemId);
    if (!it) return;
    setSelectedItem(it);
    const l = c.listing;
    if (!l) { navigate("item"); return; }
    const stored = l.live ? demo.listings.find(x => x.id === l.id) : null;
    setSelectedListing(stored ? toBuyListing(stored) : l);
    navigate("buy-now");
  };
  useEffect(() => {
    const m = (window.location.hash || "").match(/^#\/listing\/(.+)$/);
    const stored = m && demo.listings.find(x => x.id === decodeURIComponent(m[1]) && x.itemId);
    const it = stored && ITEMS.find(i => i.id === stored.itemId);
    if (it) { setSelectedItem(it); setSelectedListing(toBuyListing(stored)); setHistory(["home", "buy-now"]); setPage("buy-now"); }
  }, []);
  useEffect(() => {
    try {
      const want = page === "buy-now" && selectedListing ? `#/listing/${selectedListing.id}` : "";
      if (window.location.hash !== want) window.history.replaceState(null, "", want || window.location.pathname + window.location.search);
    } catch (e) { /* history unavailable */ }
  }, [page, selectedListing]);
  const resetNav = () => { setHistory(["home"]); setPage("home"); setSelectedItem(null); setSelectedListing(null); setSelectedBuyer(null); };
  const switchUser = (u) => { setDemo(d => ({ ...d, user: u })); resetNav(); };
  const resetDemo = () => { setDemo(freshDemo()); resetNav(); };

  // Collection bg state lifted here so it persists across folder navigation
  const [collBgPreset, setCollBgPreset] = useState("pink");
  const [collBgPhoto, setCollBgPhoto] = useState(null);
  const [collPhotoZoom, setCollPhotoZoom] = useState(100);
  const [collPhotoY, setCollPhotoY] = useState(50);
  const [collPhotoOpacity, setCollPhotoOpacity] = useState(100);

  const navigate = (p) => {
    setHistory(h => [...h, p]);
    setPage(p);
  };

  const goBack = () => {
    if (history.length > 1) {
      const prev = history[history.length - 2];
      setHistory(h => h.slice(0, -1));
      setPage(prev);
    }
  };

  const setSelectedItemAndNav = (item) => { setSelectedItem(item); navigate("item"); };

  const navTabs = ["home", "search", "collection", "inbox", "profile"];

  const renderPage = () => {
    const collBgProps = { collBgPreset, setCollBgPreset, collBgPhoto, setCollBgPhoto, collPhotoZoom, setCollPhotoZoom, collPhotoY, setCollPhotoY, collPhotoOpacity, setCollPhotoOpacity };
    switch (page) {
      case "home": return <HomePage setPage={navigate} setSelectedItem={setSelectedItemAndNav} desktop={isDesktop} />;
      case "search": return <SearchPage setPage={navigate} setSelectedItem={setSelectedItemAndNav} />;
      case "item": return <ItemPage item={withLive(selectedItem)} goBack={goBack} navigate={navigate} desktop={isDesktop} />;
      case "item-watch": return <ItemPage item={withLive(selectedItem)} goBack={goBack} navigate={navigate} watchIntent={watchIntent} desktop={isDesktop} />;
      case "collection": return <CollectionPage setPage={navigate} setSelectedFolder={setSelectedFolder} {...collBgProps} />;
      case "folder": return <FolderPage folder={selectedFolder} goBack={goBack} collBgPreset={collBgPreset} collBgPhoto={collBgPhoto} collPhotoZoom={collPhotoZoom} collPhotoY={collPhotoY} collPhotoOpacity={collPhotoOpacity} />;
      case "see-all": return <SeeAllPage goBack={goBack} setSelectedItem={setSelectedItem} navigate={navigate} collBgPreset={collBgPreset} collBgPhoto={collBgPhoto} collPhotoZoom={collPhotoZoom} collPhotoY={collPhotoY} collPhotoOpacity={collPhotoOpacity} />;
      case "sell-buyers": return <SellBuyersPage item={withLiveBuyer(selectedItem)} goBack={goBack} navigate={navigate} onChoose={b => chooseBuyer(b, null)} />;
      case "buy-listings": return <BuyListingsPage item={selectedItem} goBack={goBack} navigate={navigate} setSelectedListing={setSelectedListing} openChat={(u, card) => { setChatUser(u); setChatCard(card || null); navigate("chat"); }} />;
      case "view-buyers": return <SellBuyersPage item={withLiveBuyer(selectedItem)} goBack={goBack} navigate={navigate} fromListing onChoose={b => chooseBuyer(b, viewListingId)} />;
      case "confirm-buyer": return <ConfirmBuyerPage item={selectedItem} buyer={selectedBuyer} goBack={goBack} onConfirm={confirmSale} />;
      case "sale-done": return <SaleDonePage item={selectedItem} buyer={selectedBuyer} goMyListings={() => { setHistory(["profile", "my-listings"]); setPage("my-listings"); }} />;
      case "purchase-history": return <PurchaseHistoryPage purchases={purchases} goBack={goBack} />;
      case "sales-history": return <SalesHistoryPage listings={myListings} goBack={goBack} />;
      case "activity": return <ActivityPage key={activityType} type={activityType} goBack={goBack} />;
      case "chat": return <ChatPage key={chatUser} user={chatUser} goBack={goBack} card={chatCard} onCardSent={() => setChatCard(null)} onOpenCard={openChatCard} />;
      case "new-listing-blank": return <NewListingPage item={null} goBack={goBack} onPublish={publishListing} />;
      case "new-listing": return <NewListingPage item={selectedItem} goBack={goBack} onPublish={publishListing} />;
      case "listed": return <ListedPage listing={newListing} goMyListings={() => { setHistory(["profile", "my-listings"]); setPage("my-listings"); }} />;
      case "buy-now": return <BuyNowPage item={selectedItem} listing={selectedListing} goBack={goBack} navigate={navigate} openChat={(u, card) => { setChatUser(u); setChatCard(card || null); navigate("chat"); }} />;
      case "checkout": return <CheckoutPage item={selectedItem} listing={selectedListing} goBack={goBack} navigate={navigate} setOrder={placeOrder} />;
      case "purchase-done": return <PurchaseDonePage item={selectedItem} listing={selectedListing} order={order} goHome={() => { setHistory(["home"]); setPage("home"); }} />;
      case "settings": return <SettingsPage goBack={goBack} onReset={resetDemo} />;
      case "new-folder": return <NewFolderPage goBack={goBack} />;
      case "set-intent": return <SetIntentPage item={selectedItem} goBack={goBack} />;
      case "watchlist": return <WatchlistPage setPage={navigate} setSelectedItem={setSelectedItem} setWatchIntent={setWatchIntent} goBack={goBack} />;
      case "my-listings": return <MyListingsPage goBack={goBack} listings={myListings} setListings={setMyListings} onNew={() => navigate("new-listing-blank")} onViewBuyers={l => { setSelectedItem(itemForListing(l)); setViewListingId(l.id); navigate("view-buyers"); }} />;
      case "inbox": return <InboxPage setPage={navigate} openActivity={t => { setActivityType(t); navigate("activity"); }} openChat={u => { setChatUser(u); setChatCard(null); navigate("chat"); }} />;
      case "profile": return <ProfilePage setPage={navigate} listings={myListings} />;
      default: return <HomePage setPage={navigate} setSelectedItem={setSelectedItemAndNav} />;
    }
  };

  const lastTab = [...history].reverse().find(p => navTabs.includes(p)) || "home";
  const activeTab = navTabs.includes(page) ? page : lastTab;

  const FULL_PAGES = ["home", "item", "item-watch", "search", "collection", "folder", "see-all"];
  const INBOX_PAGES = ["inbox", "activity", "chat"];
  const PROFILE_PAGES = ["profile", "watchlist", "my-listings", "purchase-history", "sales-history", "settings"];
  FRAME_W = !isDesktop ? "min(390px, 100vw)" : FULL_PAGES.includes(page) ? "100vw" : "min(760px, 100vw)";

  const pane = (content, extra = {}) => (
    <div style={{ position: "relative", overflow: "hidden", height: "100%", ...extra }}>
      <div key={page} style={{ height: "100%", overflowY: "auto", overflowX: "hidden" }}>{content}</div>
    </div>
  );
  const emptyPane = (text) => (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: C.textTert, fontSize: 14 }}>{text}</div>
  );

  const renderDesktop = () => {
    if (FULL_PAGES.includes(page)) return pane(renderPage());
    if (INBOX_PAGES.includes(page)) {
      return (
        <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0, 1fr)", height: "100%" }}>
          {pane(<InboxPage setPage={navigate} openActivity={t => { setActivityType(t); navigate("activity"); }} openChat={u => { setChatUser(u); setChatCard(null); navigate("chat"); }} />, { borderRight: `1px solid ${C.border}`, background: C.bg })}
          {page === "inbox" ? emptyPane("Select a conversation or an activity card") : pane(renderPage(), { background: C.bg })}
        </div>
      );
    }
    if (PROFILE_PAGES.includes(page)) {
      const right = page === "profile"
        ? <WatchlistPage setPage={navigate} setSelectedItem={setSelectedItem} setWatchIntent={setWatchIntent} goBack={goBack} />
        : renderPage();
      return (
        <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0, 1fr)", height: "100%" }}>
          {pane(<ProfilePage setPage={navigate} listings={myListings} />, { borderRight: `1px solid ${C.border}`, background: C.bg })}
          {pane(right, { background: C.bg })}
        </div>
      );
    }
    // flows and lists: centered window
    return (
      <div style={{ height: "100%", background: "#E9E6E0", padding: "0 24px" }}>
        {pane(renderPage(), { maxWidth: 760, margin: "0 auto", background: C.bg, borderLeft: `1px solid ${C.border}`, borderRight: `1px solid ${C.border}` })}
      </div>
    );
  };

  const switcher = <DemoSwitcher user={user} onSwitch={switchUser} onReset={resetDemo} />;

  if (isDesktop) return (
    <DemoCtx.Provider value={dx}>
    <div style={{ fontFamily: "-apple-system, 'Helvetica Neue', sans-serif", background: C.bg, height: "100vh", display: "flex", flexDirection: "column" }}>
      <TopNav active={activeTab} setPage={navigate} inboxBadge={inboxBadge} />
      <div style={{ flex: 1, minHeight: 0, position: "relative" }}>
        {renderDesktop()}
      </div>
      {switcher}
    </div>
    </DemoCtx.Provider>
  );

  return (
    <DemoCtx.Provider value={dx}>
    <div style={{ fontFamily: "-apple-system, 'Helvetica Neue', sans-serif", background: "#D8D5CE", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "min(390px, 100vw)", height: "100vh", background: C.bg, position: "relative", overflow: "hidden", boxShadow: "0 8px 60px rgba(0,0,0,0.22)" }}>
        <div style={{ height: "100vh", overflowY: "auto", overflowX: "hidden" }}>
          {renderPage()}
        </div>
        <TabBar active={activeTab} setPage={navigate} inboxBadge={inboxBadge} />
      </div>
      {switcher}
    </div>
    </DemoCtx.Provider>
  );
}
