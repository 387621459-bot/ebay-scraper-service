import Header from "../../components/Header";

export default function About() {
  return (
    <div className="page">
      <Header />
      <main>
        <section className="about-section">
          <h2>About This Project</h2>
          <p>
            The <strong>eBay Car Parts Market Analyzer</strong> is a real-time
            market intelligence tool that aggregates eBay listings across 27
            product categories — from automotive parts to electronics.
          </p>

          <h3 style={{ marginTop: 24, fontSize: 18 }}>How It Works</h3>
          <ul>
            <li>Data scraped from actual eBay listings across 27 categories</li>
            <li>2,850+ individual products with pricing, condition, and seller info</li>
            <li>Built with PinMe for instant IPFS deployment</li>
            <li>Backend powered by Cloudflare Workers + D1 database</li>
          </ul>

          <h3 style={{ marginTop: 24, fontSize: 18 }}>Tech Stack</h3>
          <ul>
            <li>Frontend: React + TypeScript + Vite</li>
            <li>Hosting: IPFS via PinMe</li>
            <li>Backend: Cloudflare Workers (edge computing)</li>
            <li>Database: D1 (Cloudflare SQLite)</li>
          </ul>

          <p style={{ marginTop: 24 }}>
            Want to deploy your own project instantly? Check out{" "}
            <a href="https://pinme.eth.limo/" target="_blank" rel="noopener noreferrer">PinMe</a>.
          </p>
        </section>
      </main>
    </div>
  );
}
