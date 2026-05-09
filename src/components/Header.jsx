import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

// =============================================
// Header Component (Member 1 Contribution)
// Includes: Logo, Navigation, Search Bar
// =============================================

function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Handle search submission — navigate to Dashboard with query
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/dashboard?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  // Check if a nav link is active
  const isActive = (path) => location.pathname === path;

  const navLinkStyle = (path) => ({
    padding: '8px 16px',
    borderRadius: '12px',
    fontWeight: 600,
    fontSize: '14px',
    transition: 'all 0.2s ease',
    color: isActive(path) ? '#112d4e' : '#475569',
    background: isActive(path) ? 'rgba(79, 109, 255, 0.1)' : 'transparent',
    border: isActive(path) ? '1px solid rgba(79, 109, 255, 0.18)' : '1px solid transparent',
  });

  return (
    <header style={styles.header}>
      <div style={styles.inner}>

        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🎓</span>
          <span style={styles.logoText}>Scholar<span style={styles.logoAccent}>Path</span></span>
        </Link>

        {/* Desktop Navigation */}
        <nav style={styles.nav}>
          <Link to="/" style={navLinkStyle('/')}>Home</Link>
          <Link to="/dashboard" style={navLinkStyle('/dashboard')}>Dashboard</Link>
          <Link to="/favourites" style={navLinkStyle('/favourites')}>⭐ Favourites</Link>
        </nav>

        {/* Search Bar */}
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            id="header-search"
            placeholder="Search scholarships..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchBtn} aria-label="Search">
            🔍
          </button>
        </form>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-btn"
          style={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          <Link to="/" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>🏠 Home</Link>
          <Link to="/dashboard" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>🖥️ Dashboard</Link>
          <Link to="/favourites" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>❤️ Favourites</Link>
          <form onSubmit={(e) => { handleSearch(e); setMenuOpen(false); }} style={{ padding: '8px 16px' }}>
            <input
              type="text"
              placeholder="Search scholarships..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ ...styles.searchInput, width: '100%', background: 'rgba(255,255,255,0.15)' }}
            />
          </form>
        </div>
      )}
    </header>
  );
}

// Inline styles for Header
const styles = {
  header: {
    background: 'rgba(255,255,255,0.96)',
    borderBottom: '1px solid rgba(226, 232, 240, 0.95)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backdropFilter: 'blur(10px)',
  },
  inner: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    height: '68px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    flexShrink: 0,
  },
  logoIcon: {
    fontSize: '28px',
    filter: 'none',
  },
  logoText: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '22px',
    fontWeight: 800,
    color: '#112d4e',
    letterSpacing: '-0.5px',
  },
  logoAccent: {
    color: '#ffb703',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexShrink: 0,
  },
  searchForm: {
    display: 'flex',
    alignItems: 'center',
    background: '#f8faff',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    overflow: 'hidden',
    flex: 1,
    maxWidth: '360px',
  },
  searchInput: {
    background: 'transparent',
    border: 'none',
    outline: 'none',
    padding: '10px 14px',
    color: '#112d4e',
    fontSize: '14px',
    width: '100%',
    fontFamily: "'Inter', sans-serif",
  },
  searchBtn: {
    background: 'transparent',
    border: 'none',
    padding: '10px 14px',
    cursor: 'pointer',
    fontSize: '16px',
    color: '#4f6dff',
    transition: 'transform 0.2s',
  },
  hamburger: {
    display: 'none',
    background: '#f8faff',
    border: '1px solid #e2e8f0',
    color: '#112d4e',
    fontSize: '20px',
    padding: '8px 12px',
    borderRadius: '10px',
    cursor: 'pointer',
  },
  mobileMenu: {
    background: '#ffffff',
    borderTop: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    padding: '8px 0 12px',
  },
  mobileLink: {
    color: '#475569',
    textDecoration: 'none',
    padding: '12px 20px',
    fontWeight: 600,
    fontSize: '15px',
    transition: 'background 0.2s',
    display: 'block',
  },
};

// Responsive hamburger — show on mobile, hide nav
const responsiveStyle = document.createElement('style');
responsiveStyle.textContent = `
  @media (max-width: 768px) {
    .header-nav { display: none !important; }
    #mobile-menu-btn { display: block !important; }
    .header-search-form { display: none !important; }
  }
`;
document.head.appendChild(responsiveStyle);

export default Header;
