import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ScholarshipCard from '../components/ScholarshipCard';
import scholarshipsData from '../data/scholarships.json';

// =============================================
// Dashboard Page (Member 2 Contribution)
// Features: Search, Filter (category/state/amount),
//           Sort, Favourites, Responsive Card Grid
// =============================================

// All available states from data
const ALL_STATES = [...new Set(scholarshipsData.map(s => s.state))].sort();
const ALL_CATEGORIES = [...new Set(scholarshipsData.map(s => s.category))].sort();

function Dashboard() {
  const [searchParams] = useSearchParams();

  // --- State Variables ---
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [filterCategory, setFilterCategory] = useState(searchParams.get('category') || '');
  const [filterState, setFilterState] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [sortOption, setSortOption] = useState('default');
  const [favourites, setFavourites] = useState([]);
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load favourites from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('scholarPathFavourites');
    if (stored) setFavourites(JSON.parse(stored));

    // Simulate loading
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  // Toggle favourite for a scholarship by id
  const toggleFavourite = useCallback((id) => {
    setFavourites((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((fId) => fId !== id)
        : [...prev, id];
      // Save to localStorage
      localStorage.setItem('scholarPathFavourites', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // ---- Filter + Search + Sort Logic ----
  const getFilteredScholarships = () => {
    let result = [...scholarshipsData];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.state.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (filterCategory) {
      result = result.filter((s) => s.category === filterCategory);
    }

    // State filter
    if (filterState) {
      result = result.filter((s) => s.state === filterState);
    }

    // Min amount filter
    if (minAmount) {
      result = result.filter((s) => s.amount >= Number(minAmount));
    }

    // Max amount filter
    if (maxAmount) {
      result = result.filter((s) => s.amount <= Number(maxAmount));
    }

    // Favourites only
    if (showFavouritesOnly) {
      result = result.filter((s) => favourites.includes(s.id));
    }

    // Sorting
    if (sortOption === 'amount-low') {
      result.sort((a, b) => a.amount - b.amount);
    } else if (sortOption === 'amount-high') {
      result.sort((a, b) => b.amount - a.amount);
    } else if (sortOption === 'deadline') {
      result.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    }

    return result;
  };

  const filteredScholarships = getFilteredScholarships();

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('');
    setFilterCategory('');
    setFilterState('');
    setMinAmount('');
    setMaxAmount('');
    setSortOption('default');
    setShowFavouritesOnly(false);
  };

  const hasActiveFilters = searchQuery || filterCategory || filterState || minAmount || maxAmount || showFavouritesOnly;

  if (loading) {
    return (
      <div style={styles.loadingWrapper}>
        <div className="loading-spinner" />
        <p style={styles.loadingText}>Loading scholarships...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>

      {/* ===== PAGE HEADER ===== */}
      <div style={styles.pageHeader}>
        <div style={styles.pageHeaderInner}>
          <h1 style={styles.pageTitle}>
            📋 Scholarship Dashboard
          </h1>
          <p style={styles.pageSubtitle}>
            Browse, filter, and save scholarships that match your profile.
          </p>
        </div>
      </div>

      <div style={styles.layout}>

        {/* ===== SIDEBAR — FILTERS ===== */}
        <aside style={styles.sidebar}>
          <div style={styles.filterCard}>
            <div style={styles.filterHeader}>
              <h2 style={styles.filterTitle}>🔧 Filters</h2>
              {hasActiveFilters && (
                <button
                  id="reset-filters-btn"
                  onClick={resetFilters}
                  style={styles.resetBtn}
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Search Input */}
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel} htmlFor="search-input">🔍 Search</label>
              <input
                id="search-input"
                type="text"
                placeholder="Name, state, category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={styles.input}
              />
            </div>

            {/* Category Filter */}
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel} htmlFor="category-filter">🏷️ Category</label>
              <select
                id="category-filter"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                style={styles.select}
              >
                <option value="">All Categories</option>
                {ALL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* State Filter */}
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel} htmlFor="state-filter">📍 State</label>
              <select
                id="state-filter"
                value={filterState}
                onChange={(e) => setFilterState(e.target.value)}
                style={styles.select}
              >
                <option value="">All States</option>
                {ALL_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Amount Range */}
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>💰 Amount Range (₹)</label>
              <div style={styles.amountRow}>
                <input
                  id="min-amount"
                  type="number"
                  placeholder="Min"
                  value={minAmount}
                  onChange={(e) => setMinAmount(e.target.value)}
                  style={{ ...styles.input, flex: 1 }}
                  min="0"
                />
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>–</span>
                <input
                  id="max-amount"
                  type="number"
                  placeholder="Max"
                  value={maxAmount}
                  onChange={(e) => setMaxAmount(e.target.value)}
                  style={{ ...styles.input, flex: 1 }}
                  min="0"
                />
              </div>
            </div>

            {/* Sort */}
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel} htmlFor="sort-select">↕️ Sort By</label>
              <select
                id="sort-select"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                style={styles.select}
              >
                <option value="default">Default</option>
                <option value="amount-high">Amount: High to Low</option>
                <option value="amount-low">Amount: Low to High</option>
                <option value="deadline">Deadline: Nearest First</option>
              </select>
            </div>

            {/* Favourites Toggle */}
            <button
              id="favourites-toggle-btn"
              onClick={() => setShowFavouritesOnly(!showFavouritesOnly)}
              style={styles.favToggle(showFavouritesOnly)}
            >
              {showFavouritesOnly ? '★ Showing Favourites' : '☆ Show Favourites Only'}
            </button>
          </div>

          {/* Filter Info */}
          <div style={styles.filterInfo}>
            <p style={styles.filterInfoText}>
              <strong>{filteredScholarships.length}</strong> scholarship{filteredScholarships.length !== 1 ? 's' : ''} found
            </p>
            <p style={styles.filterInfoSub}>
              {favourites.length} saved favourite{favourites.length !== 1 ? 's' : ''}
            </p>
          </div>
        </aside>

        {/* ===== MAIN CONTENT — CARDS ===== */}
        <main style={styles.main}>

          {/* Active filter chips */}
          {hasActiveFilters && (
            <div style={styles.activeFilters}>
              {searchQuery && <span style={styles.filterChip}>🔍 "{searchQuery}"</span>}
              {filterCategory && <span style={styles.filterChip}>🏷️ {filterCategory}</span>}
              {filterState && <span style={styles.filterChip}>📍 {filterState}</span>}
              {minAmount && <span style={styles.filterChip}>💰 Min ₹{Number(minAmount).toLocaleString('en-IN')}</span>}
              {maxAmount && <span style={styles.filterChip}>💰 Max ₹{Number(maxAmount).toLocaleString('en-IN')}</span>}
              {showFavouritesOnly && <span style={{ ...styles.filterChip, background: '#fef3c7', color: '#b45309', border: '1px solid #fde68a' }}>⭐ Favourites</span>}
            </div>
          )}

          {/* Cards Grid or Empty State */}
          {filteredScholarships.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>🔍</div>
              <h3 style={styles.emptyTitle}>No Scholarships Found</h3>
              <p style={styles.emptyText}>
                Try adjusting your filters or search query. There are {scholarshipsData.length} scholarships available.
              </p>
              <button onClick={resetFilters} style={styles.emptyBtn} id="empty-reset-btn">
                Clear All Filters
              </button>
            </div>
          ) : (
            <div style={styles.cardsGrid}>
              {filteredScholarships.map((scholarship, index) => (
                <div
                  key={scholarship.id}
                  style={{ animation: `fadeInUp 0.4s ease ${index * 0.05}s both` }}
                >
                  <ScholarshipCard
                    scholarship={scholarship}
                    isFavourite={favourites.includes(scholarship.id)}
                    onToggleFavourite={toggleFavourite}
                  />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// ===== STYLES =====
const styles = {
  page: {
    minHeight: '100vh',
    background: '#f0f4ff',
  },
  loadingWrapper: {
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
  pageHeader: {
    background: 'linear-gradient(135deg, #1e1b4b, #4338ca)',
    padding: '40px 60px',
  },
  pageHeaderInner: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  pageTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '2rem',
    fontWeight: 800,
    color: '#ffffff',
    marginBottom: '8px',
  },
  pageSubtitle: {
    fontSize: '15px',
    color: '#c7d2fe',
    fontWeight: 400,
  },
  layout: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '32px 20px',
    display: 'flex',
    gap: '28px',
    alignItems: 'flex-start',
  },

  // Sidebar
  sidebar: {
    width: '280px',
    flexShrink: 0,
    position: 'sticky',
    top: '88px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  filterCard: {
    background: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    border: '1px solid #e8ecf4',
    boxShadow: '0 2px 12px rgba(79,70,229,0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  filterHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filterTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '16px',
    fontWeight: 700,
    color: '#1e1b4b',
  },
  resetBtn: {
    background: '#fee2e2',
    color: '#dc2626',
    border: 'none',
    borderRadius: '6px',
    padding: '4px 10px',
    fontSize: '12px',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  filterLabel: {
    fontSize: '13px',
    fontWeight: 600,
    color: '#64748b',
  },
  input: {
    padding: '10px 12px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#1e1b4b',
    outline: 'none',
    transition: 'border-color 0.2s',
    background: '#f8faff',
    fontFamily: "'Inter', sans-serif",
  },
  select: {
    padding: '10px 12px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#1e1b4b',
    outline: 'none',
    background: '#f8faff',
    cursor: 'pointer',
    fontFamily: "'Inter', sans-serif",
  },
  amountRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  favToggle: (active) => ({
    width: '100%',
    padding: '10px',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: 700,
    cursor: 'pointer',
    border: `2px solid ${active ? '#f59e0b' : '#e2e8f0'}`,
    background: active ? '#fef3c7' : '#f8faff',
    color: active ? '#b45309' : '#64748b',
    transition: 'all 0.2s ease',
    fontFamily: "'Inter', sans-serif",
  }),
  filterInfo: {
    background: '#ffffff',
    borderRadius: '12px',
    padding: '16px',
    border: '1px solid #e8ecf4',
    textAlign: 'center',
  },
  filterInfoText: {
    fontSize: '16px',
    fontWeight: 700,
    color: '#1e1b4b',
  },
  filterInfoSub: {
    fontSize: '13px',
    color: '#64748b',
    marginTop: '4px',
  },

  // Main content
  main: {
    flex: 1,
    minWidth: 0,
  },
  activeFilters: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '20px',
  },
  filterChip: {
    display: 'inline-block',
    background: '#ede9fe',
    color: '#5b21b6',
    border: '1px solid #c4b5fd',
    borderRadius: '999px',
    padding: '4px 12px',
    fontSize: '12px',
    fontWeight: 600,
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
  },
  emptyState: {
    textAlign: 'center',
    padding: '80px 20px',
    background: '#ffffff',
    borderRadius: '20px',
    border: '1px solid #e8ecf4',
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '16px',
  },
  emptyTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '20px',
    fontWeight: 700,
    color: '#1e1b4b',
    marginBottom: '10px',
  },
  emptyText: {
    color: '#64748b',
    fontSize: '15px',
    lineHeight: 1.6,
    maxWidth: '360px',
    margin: '0 auto 24px',
  },
  emptyBtn: {
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    padding: '12px 28px',
    fontWeight: 700,
    fontSize: '15px',
    cursor: 'pointer',
    fontFamily: "'Inter', sans-serif",
    boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
  },
};

export default Dashboard;
