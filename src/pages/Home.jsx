import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import scholarships from '../data/scholarships.json';

// =============================================
// Home Page (Member 1 Contribution)
// Includes: Hero, Stats, Featured Scholarships,
//           Categories Section
// =============================================

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Handle hero search
  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/dashboard?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/dashboard');
    }
  };

  // --- Statistics ---
  const totalAmount = scholarships.reduce((sum, s) => sum + s.amount, 0);
  const states = [...new Set(scholarships.map(s => s.state))].length;
  const categories = [...new Set(scholarships.map(s => s.category))].length;

  const stats = [
    { icon: '🎓', label: 'Total Scholarships', value: scholarships.length + '+' },
    { icon: '💰', label: 'Total Amount Available', value: '₹' + (totalAmount / 100000).toFixed(1) + 'L+' },
    { icon: '🗺️', label: 'States Covered', value: states + '+' },
    { icon: '🏷️', label: 'Categories', value: categories },
  ];

  // --- Featured Scholarships (first 6) ---
  const featured = scholarships.slice(0, 6);

  // --- Categories ---
  const categoryList = [
    { name: 'SC', icon: '📚', desc: 'Scholarships for Scheduled Caste students', color: '#fce7f3', border: '#f9a8d4', text: '#9d174d' },
    { name: 'ST', icon: '🌿', desc: 'Scholarships for Scheduled Tribe students', color: '#fef9c3', border: '#fde68a', text: '#78350f' },
    { name: 'OBC', icon: '📖', desc: 'Scholarships for Other Backward Classes', color: '#d1fae5', border: '#6ee7b7', text: '#064e3b' },
    { name: 'General', icon: '🌟', desc: 'Merit-based & general category scholarships', color: '#ede9fe', border: '#a78bfa', text: '#4c1d95' },
    { name: 'Girls', icon: '👩‍🎓', desc: 'Exclusive scholarships for girl students', color: '#fce7f3', border: '#f9a8d4', text: '#831843' },
    { name: 'Minority', icon: '🤝', desc: 'Scholarships for minority communities', color: '#e0f2fe', border: '#7dd3fc', text: '#0c4a6e' },
  ];

  if (loading) {
    return (
      <div style={styles.loadingScreen}>
        <div className="loading-spinner" />
        <p style={styles.loadingText}>Loading ScholarPath...</p>
      </div>
    );
  }

  return (
    <main style={styles.main}>

      {/* ===== HERO SECTION ===== */}
      <section style={styles.hero}>
        {/* Background decoration */}
        <div style={styles.heroBg} aria-hidden="true">
          <div style={styles.heroBubble1} />
          <div style={styles.heroBubble2} />
          <div style={styles.heroBubble3} />
        </div>

        <div style={styles.heroContent} className="animate-fade-up">
          <div style={styles.heroBadge}>🇮🇳 India's #1 Scholarship Portal</div>
          <h1 style={styles.heroTitle}>
            Find the Perfect<br />
            <span style={styles.heroHighlight}>Scholarship</span> for You
          </h1>
          <p style={styles.heroSubtitle}>
            Discover 22+ government & state scholarships. Search, filter, and apply — all in one place.
            Your education deserves the best support! 🚀
          </p>

          {/* Hero Search Bar */}
          <form onSubmit={handleHeroSearch} style={styles.heroSearch}>
            <span style={styles.heroSearchIcon}>🔍</span>
            <input
              id="hero-search-input"
              type="text"
              placeholder="Search by name, state, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.heroSearchInput}
            />
            <button type="submit" id="hero-search-btn" style={styles.heroSearchBtn}>
              Search Scholarships
            </button>
          </form>

          {/* Quick category chips */}
          <div style={styles.quickChips}>
            <span style={styles.chipsLabel}>Popular:</span>
            {['NSP', 'Girls', 'OBC', 'Merit', 'SC/ST'].map((chip) => (
              <button
                key={chip}
                onClick={() => navigate(`/dashboard?search=${chip}`)}
                style={styles.chip}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Illustration */}
        <div style={styles.heroIllustration} aria-hidden="true">
          <div style={styles.illustrationCard}>
            <div style={styles.illCardIcon}>🎓</div>
            <div style={styles.illCardTitle}>22+ Scholarships</div>
            <div style={styles.illCardSub}>Updated 2025-26</div>
          </div>
          <div style={{ ...styles.illustrationCard, ...styles.illCard2 }}>
            <div style={styles.illCardIcon}>⭐</div>
            <div style={styles.illCardTitle}>Save Favourites</div>
          </div>
          <div style={{ ...styles.illustrationCard, ...styles.illCard3 }}>
            <div style={styles.illCardIcon}>🔔</div>
            <div style={styles.illCardTitle}>Deadline Alerts</div>
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section style={styles.statsSection}>
        <div style={styles.statsGrid}>
          {stats.map((stat, i) => (
            <div key={i} style={styles.statCard} className="card-hover">
              <div style={styles.statIcon}>{stat.icon}</div>
              <div style={styles.statValue}>{stat.value}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CATEGORIES SECTION ===== */}
      <section style={styles.section}>
        <div style={styles.sectionInner}>
          <h2 className="section-title" style={styles.centeredTitle}>Browse by Category</h2>
          <p className="section-subtitle" style={styles.centeredSubtitle}>
            Find scholarships tailored to your background and needs
          </p>
          <div style={styles.categoryGrid}>
            {categoryList.map((cat) => (
              <Link
                key={cat.name}
                to={`/dashboard?category=${cat.name}`}
                style={styles.categoryCard(cat)}
                className="card-hover"
                id={`category-${cat.name.toLowerCase()}`}
              >
                <div style={styles.catIcon}>{cat.icon}</div>
                <div style={styles.catName}>{cat.name}</div>
                <div style={styles.catDesc}>{cat.desc}</div>
                <div style={styles.catCount}>
                  {scholarships.filter(s => s.category === cat.name).length} scholarships →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED SCHOLARSHIPS ===== */}
      <section style={{ ...styles.section, background: '#f8faff' }}>
        <div style={styles.sectionInner}>
          <div style={styles.sectionHeader}>
            <div>
              <h2 className="section-title">Featured Scholarships</h2>
              <p className="section-subtitle" style={{ marginBottom: 0 }}>
                Top picks for this academic year 2025-26
              </p>
            </div>
            <Link to="/dashboard" style={styles.viewAllBtn} id="view-all-scholarships">
              View All →
            </Link>
          </div>

          <div style={styles.cardsGrid}>
            {featured.map((scholarship) => {
              const today = new Date();
              const deadline = new Date(scholarship.deadline);
              const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
              const isEndingSoon = daysLeft <= 30 && daysLeft > 0;

              return (
                <div key={scholarship.id} style={styles.featuredCard} className="card-hover">
                  {isEndingSoon && (
                    <div style={styles.endingSoonBanner}>🔥 Ending Soon</div>
                  )}
                  <div style={styles.featuredCat}>{scholarship.category}</div>
                  <h3 style={styles.featuredName}>{scholarship.name}</h3>
                  <div style={styles.featuredMeta}>
                    <span>📍 {scholarship.state}</span>
                    <span>💰 ₹{scholarship.amount.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ fontSize: '13px', color: isEndingSoon ? '#dc2626' : '#64748b', fontWeight: isEndingSoon ? 700 : 400 }}>
                    📅 {deadline.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                  <Link
                    to={`/scholarship/${scholarship.id}`}
                    style={styles.featuredBtn}
                  >
                    View Details →
                  </Link>
                </div>
              );
            })}
          </div>

          <div style={styles.viewAllCenter}>
            <Link to="/dashboard" style={styles.viewAllBig} id="browse-all-btn">
              Browse All Scholarships 🎓
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY SCHOLARPATH ===== */}
      <section style={styles.section}>
        <div style={styles.sectionInner}>
          <h2 className="section-title" style={styles.centeredTitle}>Why Choose ScholarPath?</h2>
          <div style={styles.whyGrid}>
            {[
              { icon: '🔍', title: 'Easy Search', desc: 'Find scholarships by name, state, or category in seconds.' },
              { icon: '🏷️', title: 'Smart Filters', desc: 'Filter by amount, category, state to find what matches you.' },
              { icon: '⭐', title: 'Save Favourites', desc: 'Bookmark scholarships and access them anytime offline.' },
              { icon: '⏰', title: 'Deadline Alerts', desc: 'Never miss a deadline with our visual deadline tracking.' },
            ].map((item, i) => (
              <div key={i} style={styles.whyCard}>
                <div style={styles.whyIcon}>{item.icon}</div>
                <h3 style={styles.whyTitle}>{item.title}</h3>
                <p style={styles.whyDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}

// ===== STYLES =====
const styles = {
  main: {
    minHeight: '80vh',
  },
  loadingScreen: {
    minHeight: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
  },
  loadingText: {
    color: '#64748b',
    fontSize: '16px',
    fontWeight: 500,
  },

  // Hero
  hero: {
    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4338ca 70%, #4f46e5 100%)',
    minHeight: '560px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '60px 60px 80px',
    position: 'relative',
    overflow: 'hidden',
    gap: '40px',
  },
  heroBg: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
  },
  heroBubble1: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'rgba(165, 180, 252, 0.1)',
    top: '-100px',
    right: '200px',
  },
  heroBubble2: {
    position: 'absolute',
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    background: 'rgba(99, 102, 241, 0.2)',
    bottom: '-50px',
    left: '200px',
  },
  heroBubble3: {
    position: 'absolute',
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    background: 'rgba(245, 158, 11, 0.15)',
    top: '40px',
    left: '40%',
  },
  heroContent: {
    flex: 1,
    maxWidth: '600px',
    position: 'relative',
    zIndex: 1,
  },
  heroBadge: {
    display: 'inline-block',
    background: 'rgba(165, 180, 252, 0.2)',
    border: '1px solid rgba(165, 180, 252, 0.3)',
    borderRadius: '999px',
    padding: '6px 16px',
    fontSize: '13px',
    fontWeight: 600,
    color: '#a5b4fc',
    marginBottom: '20px',
    letterSpacing: '0.3px',
  },
  heroTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '3rem',
    fontWeight: 800,
    color: '#ffffff',
    lineHeight: 1.15,
    marginBottom: '20px',
    letterSpacing: '-0.5px',
  },
  heroHighlight: {
    background: 'linear-gradient(135deg, #a5b4fc, #f59e0b)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroSubtitle: {
    fontSize: '16px',
    color: '#c7d2fe',
    lineHeight: 1.7,
    marginBottom: '32px',
    maxWidth: '480px',
  },
  heroSearch: {
    display: 'flex',
    alignItems: 'center',
    background: '#ffffff',
    borderRadius: '14px',
    overflow: 'hidden',
    boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
    maxWidth: '540px',
    border: '2px solid rgba(165, 180, 252, 0.3)',
  },
  heroSearchIcon: {
    padding: '0 16px',
    fontSize: '18px',
  },
  heroSearchInput: {
    flex: 1,
    border: 'none',
    outline: 'none',
    padding: '16px 0',
    fontSize: '15px',
    color: '#1e1b4b',
    background: 'transparent',
    fontFamily: "'Inter', sans-serif",
  },
  heroSearchBtn: {
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#ffffff',
    border: 'none',
    padding: '16px 24px',
    fontWeight: 700,
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: "'Inter', sans-serif",
    whiteSpace: 'nowrap',
  },
  quickChips: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '20px',
    flexWrap: 'wrap',
  },
  chipsLabel: {
    fontSize: '13px',
    color: '#a5b4fc',
    fontWeight: 600,
  },
  chip: {
    background: 'rgba(255,255,255,0.12)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '999px',
    padding: '4px 14px',
    color: '#e0e7ff',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: "'Inter', sans-serif",
  },
  heroIllustration: {
    position: 'relative',
    width: '260px',
    height: '200px',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationCard: {
    background: 'rgba(255,255,255,0.12)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '16px',
    padding: '16px 20px',
    position: 'absolute',
    textAlign: 'center',
    minWidth: '130px',
  },
  illCard2: {
    top: '0px',
    right: '-20px',
    transform: 'rotate(5deg)',
  },
  illCard3: {
    bottom: '-20px',
    left: '0px',
    transform: 'rotate(-4deg)',
  },
  illCardIcon: {
    fontSize: '28px',
    marginBottom: '6px',
  },
  illCardTitle: {
    color: '#fff',
    fontWeight: 700,
    fontSize: '13px',
    fontFamily: "'Poppins', sans-serif",
  },
  illCardSub: {
    color: '#c7d2fe',
    fontSize: '11px',
  },

  // Stats
  statsSection: {
    background: 'linear-gradient(135deg, #312e81, #4338ca)',
    padding: '32px 60px',
  },
  statsGrid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
  },
  statCard: {
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '16px',
    padding: '24px',
    textAlign: 'center',
    transition: 'all 0.25s ease',
  },
  statIcon: {
    fontSize: '32px',
    marginBottom: '8px',
  },
  statValue: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '2rem',
    fontWeight: 800,
    color: '#ffffff',
    lineHeight: 1,
  },
  statLabel: {
    fontSize: '13px',
    color: '#c7d2fe',
    fontWeight: 500,
    marginTop: '6px',
  },

  // Generic section
  section: {
    padding: '72px 60px',
  },
  sectionInner: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  centeredTitle: {
    textAlign: 'center',
  },
  centeredSubtitle: {
    textAlign: 'center',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '32px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  viewAllBtn: {
    color: '#4f46e5',
    fontWeight: 700,
    fontSize: '15px',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },

  // Categories
  categoryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '16px',
  },
  categoryCard: (cat) => ({
    background: cat.color,
    border: `1.5px solid ${cat.border}`,
    borderRadius: '16px',
    padding: '24px 16px',
    textAlign: 'center',
    textDecoration: 'none',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.25s ease',
    cursor: 'pointer',
  }),
  catIcon: {
    fontSize: '36px',
  },
  catName: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '16px',
    fontWeight: 700,
    color: '#1e1b4b',
  },
  catDesc: {
    fontSize: '12px',
    color: '#64748b',
    lineHeight: 1.4,
  },
  catCount: {
    fontSize: '12px',
    fontWeight: 700,
    color: '#4f46e5',
    marginTop: '4px',
  },

  // Featured cards
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
    marginBottom: '32px',
  },
  featuredCard: {
    background: '#ffffff',
    borderRadius: '16px',
    padding: '20px',
    border: '1px solid #e8ecf4',
    boxShadow: '0 2px 12px rgba(79,70,229,0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    position: 'relative',
    overflow: 'hidden',
    transition: 'all 0.25s ease',
  },
  endingSoonBanner: {
    position: 'absolute',
    top: '0',
    right: '0',
    background: '#dc2626',
    color: '#fff',
    fontSize: '10px',
    fontWeight: 700,
    padding: '3px 10px',
    borderBottomLeftRadius: '8px',
    letterSpacing: '0.3px',
  },
  featuredCat: {
    display: 'inline-block',
    background: '#ede9fe',
    color: '#5b21b6',
    fontSize: '11px',
    fontWeight: 700,
    padding: '3px 10px',
    borderRadius: '999px',
    width: 'fit-content',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
  },
  featuredName: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '14px',
    fontWeight: 700,
    color: '#1e1b4b',
    lineHeight: 1.4,
  },
  featuredMeta: {
    display: 'flex',
    gap: '16px',
    fontSize: '13px',
    color: '#64748b',
    fontWeight: 500,
  },
  featuredBtn: {
    display: 'block',
    textAlign: 'center',
    marginTop: '8px',
    padding: '10px',
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#fff',
    borderRadius: '10px',
    fontWeight: 700,
    fontSize: '13px',
    textDecoration: 'none',
    transition: 'all 0.2s',
  },
  viewAllCenter: {
    textAlign: 'center',
  },
  viewAllBig: {
    display: 'inline-block',
    padding: '14px 40px',
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#fff',
    borderRadius: '12px',
    fontWeight: 700,
    fontSize: '16px',
    textDecoration: 'none',
    boxShadow: '0 4px 16px rgba(79,70,229,0.3)',
    transition: 'all 0.25s ease',
  },

  // Why Section
  whyGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '24px',
    marginTop: '40px',
  },
  whyCard: {
    background: '#ffffff',
    border: '1.5px solid #e8ecf4',
    borderRadius: '16px',
    padding: '28px 20px',
    textAlign: 'center',
    boxShadow: '0 2px 12px rgba(79,70,229,0.05)',
  },
  whyIcon: {
    fontSize: '40px',
    marginBottom: '12px',
  },
  whyTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '16px',
    fontWeight: 700,
    color: '#1e1b4b',
    marginBottom: '8px',
  },
  whyDesc: {
    fontSize: '14px',
    color: '#64748b',
    lineHeight: 1.6,
  },
};

export default Home;
