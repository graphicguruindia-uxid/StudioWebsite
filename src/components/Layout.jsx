import { NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Home', icon: '\u2726' },
  { path: '/services', label: 'Services', icon: '\u22b9' },
  { path: '/booking', label: 'Book', icon: '\u2662' },
  { path: '/loyalty', label: 'Loyalty', icon: '\u2661' },
  { path: '/more', label: 'More', icon: '\u25cb' },
];

export default function Layout({ children }) {
  const location = useLocation();
  const showNav = !location.pathname.startsWith('/booking/');

  return (
    <div className="layout">
      <main className="layout-main">{children}</main>
      {showNav && (
        <nav className="bottom-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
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