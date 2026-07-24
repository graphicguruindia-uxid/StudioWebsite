import { NavLink, useLocation } from "react-router-dom";

const navItems = [
  { path: "/", label: "Home", icon: "✦" },
  { path: "/services", label: "Services", icon: "⊹" },
  { path: "/booking", label: "Book", icon: "♢" },
  { path: "/loyalty", label: "Loyalty", icon: "♡" },
  { path: "/more", label: "More", icon: "○" },
];

export default function Layout({ children }) {
  const location = useLocation();
  const showNav = !location.pathname.startsWith("/booking/");

  return (
    <div className="layout">
      {showNav && (
        <header className="top-nav">
          <span className="top-nav-brand">Studio</span>
          <div className="top-nav-links">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </header>
      )}
      <main className="layout-main">{children}</main>
      {showNav && (
        <nav className="bottom-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}
