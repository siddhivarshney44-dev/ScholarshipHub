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
    borderRadius: '8px',
    fontWeight: 600,
    fontSize: '14px',
    transition: 'all 0.2s ease',
    color: isActive(path) ? '#ffffff' : '#c7d2fe',
    background: isActive(path) ? 'rgba(255,255,255,0.2)' : 'transparent',
    border: isActive(path) ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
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
          <Link to="/dashboard" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>📋 Dashboard</Link>
          <Link to="/favourites" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>⭐ Favourites</Link>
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
    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)',
    boxShadow: '0 4px 20px rgba(30, 27, 75, 0.4)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backdropFilter: 'blur(12px)',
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
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
  },
  logoText: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '22px',
    fontWeight: 800,
    color: '#ffffff',
    letterSpacing: '-0.5px',
  },
  logoAccent: {
    color: '#a5b4fc',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    flexShrink: 0,
  },
  searchForm: {
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(255,255,255,0.12)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '10px',
    overflow: 'hidden',
    flex: 1,
    maxWidth: '320px',
    backdropFilter: 'blur(8px)',
  },
  searchInput: {
    background: 'transparent',
    border: 'none',
    outline: 'none',
    padding: '10px 14px',
    color: '#ffffff',
    fontSize: '14px',
    width: '100%',
    '::placeholder': { color: 'rgba(255,255,255,0.5)' },
  },
  searchBtn: {
    background: 'transparent',
    border: 'none',
    padding: '10px 14px',
    cursor: 'pointer',
    fontSize: '16px',
    color: '#a5b4fc',
    transition: 'transform 0.2s',
  },
  hamburger: {
    display: 'none',
    background: 'rgba(255,255,255,0.15)',
    border: '1px solid rgba(255,255,255,0.2)',
    color: '#ffffff',
    fontSize: '20px',
    padding: '8px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    '@media (max-width: 768px)': { display: 'block' },
  },
  mobileMenu: {
    background: 'rgba(30, 27, 75, 0.98)',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    display: 'flex',
    flexDirection: 'column',
    padding: '8px 0 12px',
  },
  mobileLink: {
    color: '#c7d2fe',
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
