import { Link } from "react-router-dom";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="page">
      <Header />

      <main>
        <section className="hero">
          <h2>eBay Car Parts Market Analyzer</h2>
          <p>
            Search real eBay listings, compare prices across categories, and
            find market insights — all from actual sold & active listings.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <strong>2,850+</strong>
              <span>Listings</span>
            </div>
            <div className="stat">
              <strong>27</strong>
              <span>Categories</span>
            </div>
            <div className="stat">
              <strong>eBay</strong>
              <span>Data Source</span>
            </div>
          </div>
          <Link to="/search" className="btn-primary">
            Start Searching →
          </Link>
        </section>

        <section className="features">
          <div className="feature">
            <h3>🔍 Price Search</h3>
            <p>Search by part name or category to see current market prices</p>
          </div>
          <div className="feature">
            <h3>📊 Price Distribution</h3>
            <p>Visual price ranges with min, max, and average per category</p>
          </div>
          <div className="feature">
            <h3>🏷️ Condition Filter</h3>
            <p>Compare New vs Used pricing to find the best value</p>
          </div>
          <div className="feature">
            <h3>🚀 Deployed on IPFS</h3>
            <p>Built with PinMe + Cloudflare — fast, immutable, always online</p>
          </div>
        </section>
      </main>
    </div>
  );
}
