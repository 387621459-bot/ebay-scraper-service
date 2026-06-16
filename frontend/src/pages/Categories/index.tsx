import { useState, useEffect, useMemo } from "react";
import Header from "../../components/Header";

type Part = { t: string; p: number; c: string; s: string; cat: string; u: string };

export default function CategoriesPage() {
  const [data, setData] = useState<{ parts: Part[]; categories: string[] } | null>(null);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    fetch("/parts-data.json")
      .then((r) => r.json())
      .then(setData);
  }, []);

  const categoryStats = useMemo(() => {
    if (!data) return [];
    return data.categories.map((cat) => {
      const items = data.parts.filter((p) => p.cat === cat);
      const prices = items.map((p) => p.p).filter((p) => p > 0);
      const avg = prices.length ? prices.reduce((a, b) => a + b, 0) / prices.length : 0;
      const min = prices.length ? Math.min(...prices) : 0;
      const max = prices.length ? Math.max(...prices) : 0;
      const newCount = items.filter((p) => p.c?.toLowerCase().includes("new")).length;
      const usedCount = items.filter((p) => p.c?.toLowerCase().includes("used") || p.c?.toLowerCase().includes("pre-owned")).length;
      return { name: cat, count: items.length, avg, min, max, newCount, usedCount, label: cat.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) };
    }).sort((a, b) => b.count - a.count);
  }, [data]);

  const selectedParts = useMemo(() => {
    if (!data || !selected) return [];
    return data.parts.filter((p) => p.cat === selected).slice(0, 50);
  }, [data, selected]);

  const maxCount = Math.max(...categoryStats.map((s) => s.count), 1);

  return (
    <div className="page">
      <Header />
      <main>
        <section className="categories-hero">
          <h2>Market Categories</h2>
          <p>Browse by category — see price ranges, availability, and distribution</p>
        </section>

        <section className="categories-grid">
          {categoryStats.map((stat) => (
            <div
              key={stat.name}
              className={`category-card ${selected === stat.name ? "selected" : ""}`}
              onClick={() => setSelected(stat.name === selected ? "" : stat.name)}
            >
              <div className="cat-header">
                <h3>{stat.label}</h3>
                <span className="cat-count">{stat.count} items</span>
              </div>
              <div className="cat-bar-wrapper">
                <div className="cat-bar" style={{ width: `${(stat.count / maxCount) * 100}%` }} />
              </div>
              <div className="cat-prices">
                <span>${stat.min.toFixed(2)}</span>
                <span>Avg ${stat.avg.toFixed(2)}</span>
                <span>${stat.max.toFixed(2)}</span>
              </div>
              <div className="cat-conditions">
                <span className="tag-new">New: {stat.newCount}</span>
                <span className="tag-used">Used: {stat.usedCount}</span>
              </div>
            </div>
          ))}
        </section>

        {selectedParts.length > 0 && (
          <section className="selected-detail">
            <h3>Listings: {selected.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}</h3>
            <div className="parts-grid">
              {selectedParts.map((part, i) => (
                <div key={i} className="part-card">
                  <div className="part-title">{part.t}</div>
                  <div className="part-meta">
                    <span className="part-price">${part.p.toFixed(2)}</span>
                    <span className="part-condition">{part.c || "N/A"}</span>
                  </div>
                  {part.u && (
                    <a href={part.u} target="_blank" rel="noopener noreferrer" className="part-link">
                      View on eBay →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
