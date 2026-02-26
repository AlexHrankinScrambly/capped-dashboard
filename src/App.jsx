import { useState, useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, Cell } from "recharts";

const DATES = ["Feb 19", "Feb 20", "Feb 21", "Feb 22", "Feb 23", "Feb 24", "Feb 25"];

const CAMPAIGNS = [
  { name: "Bingo Blitz", advertiser: "Playtika", pids: ["3090","3139","1980"], rev: [3750, 3942, 3560, 3103, 3379, 3112, 3302.5] },
  { name: "MPL: Real Money Card Games", advertiser: "MYAPPFREE", pids: ["1377","1312"], rev: [2044.6, 2051.1, 1780.6, 1837.9, 1660, 1905.2, 1546.2] },
  { name: "TikTok", advertiser: "MYAPPFREE", pids: ["3310"], rev: [1351.3, 1741.1, 1306.3, 1561.2, 1351.3, 1336, 1186.1] },
  { name: "Connect Master - Match Puzzle", advertiser: "Rooftop Games", pids: ["3306","3305"], rev: [1300, 1310, 1325, 1315, 1260, 1310, 1090] },
  { name: "Solitaire Deluxe® 2", advertiser: "Murka Games", pids: ["1318","3413","3412","1360"], rev: [1009.5, 1061.5, 1099.5, 1002.5, 1027.5, 1051.5, 1040] },
  { name: "Slotomania™ Slots Casino", advertiser: "Playtika", pids: ["3232"], rev: [1164, 997.5, 1011.5, 990.5, 980, 1008, 1004.5] },
  { name: "Goods Master 3D: Matching Games", advertiser: "Higgs Studio", pids: ["2996","3406"], rev: [1010, 985, 1010, 996, 977, 951, 913] },
  { name: "Solitaire Grand Harvest", advertiser: "Playtika", pids: ["3194","2830"], rev: [1122, 903, 852, 906, 1071, 1095, 834] },
  { name: "Scatter Slots", advertiser: "Murka Games", pids: ["3114","3402","3203","1394","1395","3528"], rev: [850, 749.5, 797.5, 741, 610.3, 704.3, 802.1] },
  { name: "Slots Era - Jackpot Slots", advertiser: "Murka Games", pids: ["1397","3499","1396"], rev: [798, 645.5, 759.5, 741.5, 690, 752.5, 679.5] },
  { name: "Jackpot World™ - Slots Casino", advertiser: "MYAPPFREE", pids: ["1435","3068","3036"], rev: [623.3, 657.3, 616.1, 639.9, 771.4, 764.9, 777.5] },
  { name: "Eastern Wealth Spins", advertiser: "Tyrads Olena", pids: ["3214"], rev: [677.6, 638.4, 604.8, 593.6, 638.4, 627.2, 632.8] },
  { name: "Pirate Spin Clash: Slots Casino", advertiser: "Tyrads Olena", pids: ["3368"], rev: [564, 564, 576, 588, 576, 528, 612] },
  { name: "Idle Soap ASMR", advertiser: "MYAPPFREE", pids: ["2598"], rev: [575.3, 551, 592.9, 554.9, 547.3, 558.2, 571.9] },
  { name: "Fish of Fortune™", advertiser: "MYAPPFREE", pids: ["2885","2884"], rev: [529.6, 517.6, 499.2, 505.4, 483.5, 493.9, 403.5] },
  { name: "Puzzles & Chaos: Frozen Castle", advertiser: "Tyrads Olena", pids: ["2693","3458","1570"], rev: [466, 601.4, 498.8, 526.8, 398.2, 509.2, 412.2] },
  { name: "MU: Dark Epoch", advertiser: "Tyrads Olena", pids: ["3299","1677","2726"], rev: [393.4, 438.4, 570.1, 565.7, 470.2, 487.2, 325.7] },
  { name: "Crazy Fox", advertiser: "Tyrads Olena", pids: ["3401","3323"], rev: [400, 494.9, 428, 439.2, 433.6, 432.6, 429] },
  { name: "Tile Master - Classic Match", advertiser: "Higgs Studio", pids: ["2890"], rev: [256.5, 373.5, 382.5, 333, 229.5, 229.5, 301.5] },
  { name: "UNO", advertiser: "Tyrads Olena", pids: ["1712"], rev: [247.5, 256.5, 279, 243, 229.5, 261, 252] },
  { name: "Cash Frenzy™ - Slots Casino", advertiser: "MYAPPFREE", pids: ["3158"], rev: [226.2, 221.1, 221.1, 237.5, 215.4, 221, 220.7] },
  { name: "Sudoku Master", advertiser: "MYAPPFREE", pids: ["2736","3195","3196"], rev: [228, 200, 310.8, 179.2, 159, 161.6, 197.8] },
  { name: "Mergedom: Home Design & Merge", advertiser: "Tyrads Olena", pids: ["2596","2831"], rev: [220.1, 238.4, 201.7, 192.4, 210.9, 206.2, 197.1] },
  { name: "Cash Frenzy™ - Casino Slots", advertiser: "MYAPPFREE", pids: ["1611"], rev: [191.2, 221.2, 241.5, 191.1, 195.8, 196, 175.9] },
  { name: "Idle Breaker - Last Survival", advertiser: "MYAPPFREE", pids: ["3298"], rev: [158.7, 137.6, 148.4, 141.2, 148.1, 148, 169.5] },
  { name: "Jackpotland: Casino Slots", advertiser: "Tyrads Olena", pids: ["2957"], rev: [116, 128, 144, 108, 124, 120, 128] },
  { name: "Texas Holdem - Scatter Poker", advertiser: "Murka Games", pids: ["1539"], rev: [145, 145, 90, 95, 155, 155, 65] },
  { name: "Hole Pool: All People", advertiser: "Tyrads Olena", pids: ["3450"], rev: [122.5, 129.5, 87.5, 98, 122.5, 115.5, 105] },
  { name: "Merge Paradise: Match Puzzle", advertiser: "MYAPPFREE", pids: ["3430"], rev: [113.6, 95.8, 101.8, 107.4, 98.2, 91.9, 94.9] },
  { name: "Miner Fighters", advertiser: "Tyrads Olena", pids: ["3448"], rev: [87.5, 105, 98, 91, 87.5, 87.5, 87.5] },
];

function calcStats(arr) {
  const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const variance = ((max - min) / avg * 100);
  return { avg: Math.round(avg), min: Math.round(min), max: Math.round(max), variance: variance.toFixed(1), total: Math.round(arr.reduce((a, b) => a + b, 0)) };
}

const ADV_COLORS = {
  "Playtika": { bg: "#E8453C", text: "#FFB4B0" },
  "MYAPPFREE": { bg: "#4A90D9", text: "#A8D0F7" },
  "Rooftop Games": { bg: "#2ECC71", text: "#A8F0C8" },
  "Murka Games": { bg: "#F5A623", text: "#FFD990" },
  "Tyrads Olena": { bg: "#7B68EE", text: "#C4BAFF" },
  "Higgs Studio": { bg: "#00BCD4", text: "#80DEEA" },
  "NBT": { bg: "#E67E73", text: "#F5BAB4" },
};

const SPARK_COLORS = [
  "#E8453C", "#4A90D9", "#2ECC71", "#F5A623", "#7B68EE",
  "#00BCD4", "#E67E73", "#FF6B9D", "#95E06C", "#FFD93D"
];

function Sparkline({ data, color, width = 90, height = 28 }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export default function CappedCampaignsDashboard() {
  const [selected, setSelected] = useState(null);
  const [sortBy, setSortBy] = useState("revenue");
  const [filterAdv, setFilterAdv] = useState("All");

  const enriched = useMemo(() => {
    return CAMPAIGNS.map((c, i) => ({
      ...c,
      rank: i + 1,
      ...calcStats(c.rev),
    }));
  }, []);

  const filtered = useMemo(() => {
    let list = [...enriched];
    if (filterAdv !== "All") list = list.filter(c => c.advertiser === filterAdv);
    if (sortBy === "revenue") list.sort((a, b) => b.avg - a.avg);
    else if (sortBy === "variance") list.sort((a, b) => parseFloat(a.variance) - parseFloat(b.variance));
    else if (sortBy === "advertiser") list.sort((a, b) => a.advertiser.localeCompare(b.advertiser));
    return list;
  }, [enriched, sortBy, filterAdv]);

  const advertisers = useMemo(() => {
    const map = {};
    enriched.forEach(c => {
      if (!map[c.advertiser]) map[c.advertiser] = { count: 0, totalRev: 0 };
      map[c.advertiser].count++;
      map[c.advertiser].totalRev += c.avg;
    });
    return map;
  }, [enriched]);

  const totalDailyCapped = enriched.reduce((s, c) => s + c.avg, 0);
  const stronglyCapped = enriched.filter(c => parseFloat(c.variance) < 15).length;

  const selectedData = useMemo(() => {
    if (selected === null) return null;
    const c = enriched.find((_, i) => i === selected);
    if (!c) return null;
    return DATES.map((d, i) => ({ date: d, revenue: Math.round(c.rev[i]) }));
  }, [selected, enriched]);

  return (
    <div style={{
      fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
      background: "#0A0D10",
      color: "#E2E0DD",
      minHeight: "100vh",
      padding: "28px 20px",
    }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#E8453C", boxShadow: "0 0 10px #E8453C88",
            animation: "pulse 2s infinite",
          }} />
          <span style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "#E8453C", fontWeight: 600 }}>
            Campaign Cap Analysis
          </span>
        </div>
        <h1 style={{
          fontSize: 24, fontWeight: 700, margin: 0,
          fontFamily: "'Space Grotesk', sans-serif",
          background: "linear-gradient(135deg, #E2E0DD 0%, #7A7570 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>Top 30 Capped Campaigns by Revenue</h1>
        <p style={{ color: "#5A5550", fontSize: 12, margin: "4px 0 0" }}>
          Feb 19–25, 2026 · Campaigns with flat daily revenue patterns
        </p>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 24 }}>
        {[
          { label: "Campaigns Tracked", value: "30", sub: "across 6 advertisers" },
          { label: "Strongly Capped", value: stronglyCapped.toString(), sub: "< 15% variance" },
          { label: "Total Daily Rev (Capped)", value: `$${totalDailyCapped.toLocaleString()}`, sub: "combined avg/day" },
          { label: "Weekly Capped Rev", value: `$${(totalDailyCapped * 7).toLocaleString()}`, sub: "estimated 7-day" },
          { label: "Top Campaign", value: `$${enriched[0]?.avg.toLocaleString()}`, sub: enriched[0]?.name?.substring(0, 18) },
        ].map((k, i) => (
          <div key={i} style={{
            background: "#11141A", border: "1px solid #1C2028", borderRadius: 8, padding: "14px 16px",
          }}>
            <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: 2, color: "#4A4540", marginBottom: 6 }}>{k.label}</div>
            <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{k.value}</div>
            <div style={{ fontSize: 10, color: "#3A3530", marginTop: 2 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Advertiser summary row */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        <button
          onClick={() => setFilterAdv("All")}
          style={{
            background: filterAdv === "All" ? "#1E2430" : "#11141A",
            border: `1px solid ${filterAdv === "All" ? "#3A4050" : "#1C2028"}`,
            borderRadius: 6, padding: "8px 14px", cursor: "pointer", color: "#E2E0DD",
            fontSize: 11, fontFamily: "inherit",
          }}
        >All ({enriched.length})</button>
        {Object.entries(advertisers).map(([adv, data]) => (
          <button
            key={adv}
            onClick={() => setFilterAdv(filterAdv === adv ? "All" : adv)}
            style={{
              background: filterAdv === adv ? `${ADV_COLORS[adv]?.bg}18` : "#11141A",
              border: `1px solid ${filterAdv === adv ? ADV_COLORS[adv]?.bg + "44" : "#1C2028"}`,
              borderRadius: 6, padding: "8px 14px", cursor: "pointer",
              color: filterAdv === adv ? ADV_COLORS[adv]?.text : "#8A8580",
              fontSize: 11, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: 2, background: ADV_COLORS[adv]?.bg, display: "inline-block" }} />
            {adv} ({data.count}) · ${data.totalRev.toLocaleString()}/day
          </button>
        ))}
      </div>

      {/* Sort controls */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14, alignItems: "center" }}>
        <span style={{ fontSize: 10, color: "#4A4540", textTransform: "uppercase", letterSpacing: 1.5 }}>Sort by:</span>
        {[
          { key: "revenue", label: "Revenue" },
          { key: "variance", label: "Lowest Variance" },
          { key: "advertiser", label: "Advertiser" },
        ].map(s => (
          <button
            key={s.key}
            onClick={() => setSortBy(s.key)}
            style={{
              background: sortBy === s.key ? "#1E2430" : "transparent",
              border: `1px solid ${sortBy === s.key ? "#3A4050" : "#1C2028"}`,
              borderRadius: 4, padding: "4px 10px", cursor: "pointer",
              color: sortBy === s.key ? "#E2E0DD" : "#5A5550",
              fontSize: 10, fontFamily: "inherit",
            }}
          >{s.label}</button>
        ))}
      </div>

      {/* Main table */}
      <div style={{
        background: "#11141A", border: "1px solid #1C2028", borderRadius: 10,
        overflow: "hidden", marginBottom: 20,
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #1C2028" }}>
              {["#", "Campaign", "Product IDs", "Advertiser", "Avg Rev/Day", "Min", "Max", "Variance", "7-Day Trend", "Status"].map(h => (
                <th key={h} style={{
                  textAlign: "left", padding: "10px 10px", fontSize: 9,
                  textTransform: "uppercase", letterSpacing: 1.5, color: "#4A4540", fontWeight: 500,
                  background: "#0D1015",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => {
              const v = parseFloat(c.variance);
              const status = v < 10 ? "HARD CAP" : v < 15 ? "CAPPED" : v < 25 ? "LIKELY CAPPED" : v < 35 ? "SOFT CAP" : "VARIABLE";
              const statusColor = v < 10 ? "#E8453C" : v < 15 ? "#FF6B4A" : v < 25 ? "#F5A623" : v < 35 ? "#E6D44D" : "#2ECC71";
              const advColor = ADV_COLORS[c.advertiser] || { bg: "#888", text: "#ccc" };
              const isSelected = selected === CAMPAIGNS.indexOf(CAMPAIGNS.find(x => x.name === c.name));

              return (
                <tr
                  key={c.name}
                  onClick={() => setSelected(isSelected ? null : CAMPAIGNS.indexOf(CAMPAIGNS.find(x => x.name === c.name)))}
                  style={{
                    borderBottom: "1px solid #141820",
                    cursor: "pointer",
                    background: isSelected ? "#161A22" : "transparent",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "#131720"; }}
                  onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
                >
                  <td style={{ padding: "10px", color: "#3A3530", fontWeight: 600, width: 30 }}>
                    {i + 1}
                  </td>
                  <td style={{ padding: "10px", fontWeight: 500, maxWidth: 220 }}>
                    <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</div>
                  </td>
                  <td style={{ padding: "10px" }}>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {c.pids.map(pid => (
                        <span key={pid} style={{
                          background: "#1A1E24",
                          color: "#7A7570",
                          padding: "1px 6px",
                          borderRadius: 3,
                          fontSize: 9,
                          fontWeight: 500,
                          border: "1px solid #252A32",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}>{pid}</span>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: "10px" }}>
                    <span style={{
                      background: `${advColor.bg}15`,
                      color: advColor.text,
                      padding: "2px 8px",
                      borderRadius: 4,
                      fontSize: 10,
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                    }}>{c.advertiser}</span>
                  </td>
                  <td style={{ padding: "10px", fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13 }}>
                    ${c.avg.toLocaleString()}
                  </td>
                  <td style={{ padding: "10px", color: "#4A4540" }}>${c.min.toLocaleString()}</td>
                  <td style={{ padding: "10px", color: "#4A4540" }}>${c.max.toLocaleString()}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{
                      background: `${statusColor}12`,
                      color: statusColor,
                      padding: "2px 8px",
                      borderRadius: 4,
                      fontSize: 10,
                      fontWeight: 600,
                    }}>{c.variance}%</span>
                  </td>
                  <td style={{ padding: "8px 10px" }}>
                    <Sparkline data={c.rev} color={advColor.bg} />
                  </td>
                  <td style={{ padding: "10px" }}>
                    <span style={{
                      background: `${statusColor}14`,
                      color: statusColor,
                      padding: "3px 8px",
                      borderRadius: 4,
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: 0.8,
                      whiteSpace: "nowrap",
                    }}>{status}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected campaign detail */}
      {selected !== null && selectedData && (
        <div style={{
          background: "#11141A",
          border: `1px solid ${ADV_COLORS[enriched[selected]?.advertiser]?.bg || "#333"}33`,
          borderRadius: 10, padding: "20px", marginBottom: 20,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0, fontFamily: "'Space Grotesk', sans-serif" }}>
                {enriched[selected]?.name}
              </h3>
              <span style={{ fontSize: 11, color: "#5A5550" }}>
                {enriched[selected]?.advertiser} · Product IDs: {enriched[selected]?.pids?.join(", ")} · Avg ${enriched[selected]?.avg}/day · {enriched[selected]?.variance}% variance
              </span>
            </div>
            <span
              onClick={() => setSelected(null)}
              style={{ fontSize: 10, color: "#5A5550", cursor: "pointer", padding: "4px 10px", borderRadius: 4, border: "1px solid #2A2E34" }}
            >✕</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={selectedData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1C2028" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#4A4540" }} axisLine={{ stroke: "#1C2028" }} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#4A4540" }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} domain={['dataMin - 50', 'dataMax + 50']} />
              <Tooltip
                contentStyle={{ background: "#1A1E24", border: "1px solid #2A2E34", borderRadius: 6, fontSize: 11 }}
                formatter={(v) => [`$${v}`, "Revenue"]}
              />
              <Line
                type="monotone" dataKey="revenue"
                stroke={ADV_COLORS[enriched[selected]?.advertiser]?.bg || "#888"}
                strokeWidth={2.5}
                dot={{ r: 4, fill: ADV_COLORS[enriched[selected]?.advertiser]?.bg || "#888" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Revenue distribution bar */}
      <div style={{
        background: "#11141A", border: "1px solid #1C2028", borderRadius: 10,
        padding: "20px", marginBottom: 20,
      }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 4px", fontFamily: "'Space Grotesk', sans-serif" }}>
          Capped Revenue by Advertiser Share
        </h3>
        <p style={{ fontSize: 10, color: "#4A4540", margin: "0 0 14px" }}>
          How much of the ${totalDailyCapped.toLocaleString()}/day capped revenue each advertiser accounts for
        </p>
        <div style={{ display: "flex", height: 32, borderRadius: 6, overflow: "hidden", marginBottom: 10 }}>
          {Object.entries(advertisers).sort((a, b) => b[1].totalRev - a[1].totalRev).map(([adv, data]) => {
            const pct = (data.totalRev / totalDailyCapped * 100);
            return (
              <div
                key={adv}
                style={{
                  width: `${pct}%`,
                  background: ADV_COLORS[adv]?.bg || "#888",
                  opacity: 0.75,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 9, fontWeight: 600, color: "#fff",
                  transition: "opacity 0.2s",
                  cursor: "pointer",
                }}
                title={`${adv}: $${data.totalRev}/day (${pct.toFixed(1)}%)`}
                onClick={() => setFilterAdv(filterAdv === adv ? "All" : adv)}
                onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                onMouseLeave={e => e.currentTarget.style.opacity = "0.75"}
              >
                {pct > 6 ? `${adv.substring(0, 12)} ${pct.toFixed(0)}%` : ""}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {Object.entries(advertisers).sort((a, b) => b[1].totalRev - a[1].totalRev).map(([adv, data]) => (
            <div key={adv} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: ADV_COLORS[adv]?.bg }} />
              <span style={{ fontSize: 10, color: "#6A6560" }}>{adv}: ${data.totalRev.toLocaleString()}/day</span>
            </div>
          ))}
        </div>
      </div>

      {/* Cap confidence distribution */}
      <div style={{
        background: "#11141A", border: "1px solid #1C2028", borderRadius: 10, padding: "20px",
      }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 14px", fontFamily: "'Space Grotesk', sans-serif" }}>
          Cap Confidence Distribution
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
          {[
            { label: "HARD CAP", range: "< 10%", color: "#E8453C", count: enriched.filter(c => parseFloat(c.variance) < 10).length, rev: enriched.filter(c => parseFloat(c.variance) < 10).reduce((s, c) => s + c.avg, 0) },
            { label: "CAPPED", range: "10–15%", color: "#FF6B4A", count: enriched.filter(c => parseFloat(c.variance) >= 10 && parseFloat(c.variance) < 15).length, rev: enriched.filter(c => parseFloat(c.variance) >= 10 && parseFloat(c.variance) < 15).reduce((s, c) => s + c.avg, 0) },
            { label: "LIKELY CAPPED", range: "15–25%", color: "#F5A623", count: enriched.filter(c => parseFloat(c.variance) >= 15 && parseFloat(c.variance) < 25).length, rev: enriched.filter(c => parseFloat(c.variance) >= 15 && parseFloat(c.variance) < 25).reduce((s, c) => s + c.avg, 0) },
            { label: "SOFT CAP", range: "25–35%", color: "#E6D44D", count: enriched.filter(c => parseFloat(c.variance) >= 25 && parseFloat(c.variance) < 35).length, rev: enriched.filter(c => parseFloat(c.variance) >= 25 && parseFloat(c.variance) < 35).reduce((s, c) => s + c.avg, 0) },
            { label: "VARIABLE", range: "35%+", color: "#2ECC71", count: enriched.filter(c => parseFloat(c.variance) >= 35).length, rev: enriched.filter(c => parseFloat(c.variance) >= 35).reduce((s, c) => s + c.avg, 0) },
          ].map(b => (
            <div key={b.label} style={{
              background: `${b.color}08`, border: `1px solid ${b.color}22`,
              borderRadius: 8, padding: "14px",
            }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1, color: b.color, marginBottom: 8 }}>{b.label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{b.count}</div>
              <div style={{ fontSize: 10, color: "#4A4540", marginTop: 2 }}>{b.range}</div>
              <div style={{ fontSize: 11, color: "#6A6560", marginTop: 6 }}>${b.rev.toLocaleString()}/day</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
    </div>
  );
}