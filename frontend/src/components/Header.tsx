import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { path: "/", label: "Home" },
  { path: "/search", label: "Search" },
  { path: "/categories", label: "Categories" },
  { path: "/about", label: "About" },
];

export default function Header() {
  const location = useLocation();

  return (
    <header className="page-header">
      <h1>eBay Parts Analyzer</h1>
      <nav>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={location.pathname === item.path ? "active" : ""}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
