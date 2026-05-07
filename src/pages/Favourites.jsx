import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ScholarshipCard from '../components/ScholarshipCard';
import scholarshipsData from '../data/scholarships.json';

// =============================================
// Favourites Page (Member 3 Contribution)
// Shows saved favourite scholarships from localStorage
// =============================================

function Favourites() {
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load favourites from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('scholarPathFavourites');
    if (stored) setFavourites(JSON.parse(stored));
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  // Remove a favourite
  const toggleFavourite = (id) => {
    setFavourites((prev) => {
      const updated = prev.filter((fId) => fId !== id);
      localStorage.setItem('scholarPathFavourites', JSON.stringify(updated));
      return updated;
    });
  };

  // Clear all favourites
  const clearAllFavourites = () => {
    if (window.confirm('Are you sure you want to remove all favourites?')) {
      setFavourites([]);
      localStorage.setItem('scholarPathFavourites', JSON.stringify([]));
    }
  };

  // Get scholarship objects for saved IDs
  const favouriteScholarships = scholarshipsData.filter((s) => favourites.includes(s.id));

  if (loading) {
    return (
      <div style={styles.loadingWrapper}>
        <div className="loading-spinner" />
        <p style={{ color: '#64748b', fontSize: '16px', fontWeight: 500 }}>Loading favourites...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>

      {/* Page Header */}
      <div style={styles.pageHeader}>
        <div style={styles.pageHeaderInner}>
          <div>
            <h1 style={styles.pageTitle}>⭐ My Favourites</h1>
            <p style={styles.pageSubtitle}>
              Scholarships you've saved for easy access
            </p>
          </div>
          {favouriteScholarships.length > 0 && (
            <button
              id="clear-all-favourites-btn"
              onClick={clearAllFavourites}
              style={styles.clearBtn}
            >
              🗑️ Clear All
            </button>
          )}
        </div>
      </div>

      <div style={styles.content}>

        {/* Count badge */}
        {favouriteScholarships.length > 0 && (
          <div style={styles.countBadge}>
            <span>⭐</span>
            <span><strong>{favouriteScholarships.length}</strong> scholarship{favouriteScholarships.length !== 1 ? 's' : ''} saved</span>
          </div>
        )}

        {/* Empty State */}
        {favouriteScholarships.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>⭐</div>
            <h2 style={styles.emptyTitle}>No Favourites Yet</h2>
            <p style={styles.emptyText}>
              You haven't saved any scholarships yet. Browse the dashboard and click the ☆ star button on any scholarship to save it here.
            </p>
            <Link to="/dashboard" style={styles.browseBtn} id="browse-scholarships-btn">
              Browse Scholarships →
            </Link>
          </div>
        ) : (
          <>
            {/* Favourites Cards Grid */}
            <div style={styles.cardsGrid}>
              {favouriteScholarships.map((scholarship, index) => (
                <div
                  key={scholarship.id}
                  style={{ animation: `fadeInUp 0.4s ease ${index * 0.06}s both` }}
                >
                  <ScholarshipCard
                    scholarship={scholarship}
                    isFavourite={true}
                    onToggleFavourite={toggleFavourite}
                  />
                </div>
              ))}
            </div>

            {/* Tips section */}
            <div style={styles.tipsSection}>
              <h3 style={styles.tipsTitle}>💡 Next Steps</h3>
              <div style={styles.tipsGrid}>
                <div style={styles.tipCard}>
                  <span style={{ fontSize: '24px' }}>📅</span>
                  <div>
                    <strong>Check Deadlines</strong>
                    <p>Review each scholarship's deadline carefully to prioritize your applications.</p>
                  </div>
                </div>
                <div style={styles.tipCard}>
                  <span style={{ fontSize: '24px' }}>📄</span>
                  <div>
                    <strong>Prepare Documents</strong>
                    <p>Scan and keep all required documents ready before the deadline.</p>
                  </div>
                </div>
                <div style={styles.tipCard}>
                  <span style={{ fontSize: '24px' }}>🔗</span>
                  <div>
                    <strong>Apply via Official Portal</strong>
                    <p>Always apply through the official government or institution portal.</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Back to Dashboard */}
        <div style={styles.backRow}>
          <Link to="/dashboard" style={styles.dashboardLink} id="back-to-dashboard-link">
            ← Back to Dashboard
          </Link>
        </div>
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
  pageHeader: {
    background: 'linear-gradient(135deg, #1e1b4b, #4338ca)',
    padding: '40px 60px',
  },
  pageHeaderInner: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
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
  },
  clearBtn: {
    background: '#fee2e2',
    color: '#dc2626',
    border: 'none',
    borderRadius: '10px',
    padding: '10px 20px',
    fontWeight: 700,
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: "'Inter', sans-serif",
  },
  content: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '32px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  countBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: '#fef3c7',
    border: '1.5px solid #fde68a',
    borderRadius: '999px',
    padding: '6px 16px',
    fontSize: '14px',
    color: '#b45309',
    width: 'fit-content',
    fontWeight: 600,
  },
  emptyState: {
    textAlign: 'center',
    padding: '80px 20px',
    background: '#ffffff',
    borderRadius: '20px',
    border: '1px solid #e8ecf4',
    boxShadow: '0 2px 12px rgba(79,70,229,0.06)',
  },
  emptyIcon: {
    fontSize: '80px',
    marginBottom: '16px',
    filter: 'grayscale(1)',
    opacity: 0.5,
  },
  emptyTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '22px',
    fontWeight: 700,
    color: '#1e1b4b',
    marginBottom: '12px',
  },
  emptyText: {
    color: '#64748b',
    fontSize: '15px',
    lineHeight: 1.7,
    maxWidth: '420px',
    margin: '0 auto 28px',
  },
  browseBtn: {
    display: 'inline-block',
    padding: '14px 36px',
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#fff',
    borderRadius: '12px',
    fontWeight: 700,
    fontSize: '15px',
    textDecoration: 'none',
    boxShadow: '0 4px 16px rgba(79,70,229,0.3)',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
  },
  tipsSection: {
    background: '#ffffff',
    borderRadius: '16px',
    padding: '28px',
    border: '1px solid #e8ecf4',
    boxShadow: '0 2px 12px rgba(79,70,229,0.05)',
  },
  tipsTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '18px',
    fontWeight: 700,
    color: '#1e1b4b',
    marginBottom: '20px',
  },
  tipsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '16px',
  },
  tipCard: {
    display: 'flex',
    gap: '12px',
    background: '#f8faff',
    borderRadius: '12px',
    padding: '16px',
    border: '1.5px solid #e2e8f0',
    fontSize: '14px',
    color: '#475569',
    lineHeight: 1.5,
  },
  backRow: {
    display: 'flex',
    justifyContent: 'center',
  },
  dashboardLink: {
    display: 'inline-block',
    padding: '12px 28px',
    background: '#ffffff',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    color: '#4f46e5',
    fontWeight: 700,
    fontSize: '15px',
    textDecoration: 'none',
    transition: 'all 0.2s',
  },
};

export default Favourites;
