import { useState, useEffect, useMemo } from "react";
import Header from "../../components/Header";

type Part = { t: string; p: number; c: string; s: string; cat: string; u: string };

export default function SearchPage() {
  const [data, setData] = useState<{ parts: Part[]; categories: string[] } | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");

  useEffect(() => {
    fetch("/parts-data.json")
      .then((r) => r.json())
      .then(setData);
  }, []);

  const results = useMemo(() => {
    if (!data) return [];
    let items = data.parts;
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter((p) => p.t.toLowerCase().includes(q));
    }
    if (category) items = items.filter((p) => p.cat === category);
    if (condition) items = items.filter((p) => p.c === condition);
    return items.slice(0, 100);
  }, [data, query, category, condition]);

  const stats = useMemo(() => {
    if (!results.length) return null;
    const prices = results.map((p) => p.p).filter((p) => p > 0);
    if (!prices.length) return null;
    const avg = prices.reduce((a, b) => a + b, 0) / prices.length;
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return { min, max, avg, count: prices.length, total: results.length };
  }, [results]);

  const conditions = useMemo(() => {
    if (!data) return [];
    const set = new Set(data.parts.map((p) => p.c).filter(Boolean));
    return Array.from(set).sort();
  }, [data]);

  return (
    <div className="page">
      <Header />
      <main>
        <section className="search-hero">
          <h2>Search Parts</h2>
          <div className="search-controls">
            <input
              type="text"
              placeholder="Search by part name... (e.g. alternator, brake pads)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search-input"
            />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All Categories</option>
              {data?.categories.map((c) => (
                <option key={c} value={c}>
                  {c.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                </option>
              ))}
            </select>
            <select value={condition} onChange={(e) => setCondition(e.target.value)}>
              <option value="">All Conditions</option>
              {conditions.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </section>

        {stats && (
          <section className="stats-bar">
            <div className="stat-card">
              <span className="stat-label">Results</span>
              <strong>{stats.total}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Avg Price</span>
              <strong>${stats.avg.toFixed(2)}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Min</span>
              <strong>${stats.min.toFixed(2)}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Max</span>
              <strong>${stats.max.toFixed(2)}</strong>
            </div>
          </section>
        )}

        <section className="results-section">
          {!data ? (
            <p className="loading">Loading parts data...</p>
          ) : results.length === 0 ? (
            <p className="empty">No results found. Try a different search.</p>
          ) : (
            <div className="parts-grid">
              {results.map((part, i) => (
                <div key={i} className="part-card">
                  <div className="part-title">{part.t}</div>
                  <div className="part-meta">
                    <span className="part-price">${part.p.toFixed(2)}</span>
                    <span className="part-condition">{part.c || "N/A"}</span>
                    <span className="part-category">{part.cat.replace(/_/g, " ")}</span>
                  </div>
                  {part.u && (
                    <a href={part.u} target="_blank" rel="noopener noreferrer" className="part-link">
                      View on eBay →
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
