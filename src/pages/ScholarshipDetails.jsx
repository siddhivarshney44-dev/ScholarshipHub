import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import scholarshipsData from '../data/scholarships.json';

// =============================================
// Scholarship Details Page (Member 3 Contribution)
// Shows: Full details, Eligibility, Documents,
//        Apply button, Favourite toggle
// =============================================

function ScholarshipDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavourite, setIsFavourite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showApplyMsg, setShowApplyMsg] = useState(false);

  // Find the scholarship from data
  const scholarship = scholarshipsData.find((s) => s.id === parseInt(id));

  // Load favourite status from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('scholarPathFavourites');
    if (stored) {
      const favIds = JSON.parse(stored);
      setIsFavourite(favIds.includes(parseInt(id)));
    }
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [id]);

  // Toggle favourite
  const toggleFavourite = () => {
    const stored = localStorage.getItem('scholarPathFavourites');
    let favIds = stored ? JSON.parse(stored) : [];
    const numId = parseInt(id);
    if (favIds.includes(numId)) {
      favIds = favIds.filter((fId) => fId !== numId);
    } else {
      favIds = [...favIds, numId];
    }
    localStorage.setItem('scholarPathFavourites', JSON.stringify(favIds));
    setIsFavourite(!isFavourite);
  };

  // Simulate "Apply Now" action
  const handleApply = () => {
    setShowApplyMsg(true);
    setTimeout(() => setShowApplyMsg(false), 3000);
  };

  if (loading) {
    return (
      <div style={styles.loadingWrapper}>
        <div className="loading-spinner" />
        <p style={{ color: '#64748b', fontSize: '16px', fontWeight: 500 }}>Loading details...</p>
      </div>
    );
  }

  if (!scholarship) {
    return (
      <div style={styles.notFound}>
        <div style={{ fontSize: '72px', marginBottom: '16px' }}>😔</div>
        <h2 style={{ fontFamily: "'Poppins', sans-serif", fontSize: '24px', color: '#1e1b4b', marginBottom: '12px' }}>
          Scholarship Not Found
        </h2>
        <p style={{ color: '#64748b', marginBottom: '24px' }}>
          The scholarship you're looking for doesn't exist.
        </p>
        <Link to="/dashboard" style={styles.backBtn}>← Back to Dashboard</Link>
      </div>
    );
  }

  // --- Deadline Calculation ---
  const today = new Date();
  const deadlineDate = new Date(scholarship.deadline);
  const daysLeft = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));
  const isEndingSoon = daysLeft <= 30 && daysLeft > 0;
  const isExpired = daysLeft <= 0;

  const formattedDeadline = deadlineDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Category colors
  const categoryColors = {
    SC: { bg: '#fce7f3', color: '#be185d' },
    ST: { bg: '#fef3c7', color: '#b45309' },
    OBC: { bg: '#d1fae5', color: '#065f46' },
    General: { bg: '#ede9fe', color: '#5b21b6' },
    Girls: { bg: '#fce7f3', color: '#9d174d' },
    Minority: { bg: '#e0f2fe', color: '#0369a1' },
  };
  const catStyle = categoryColors[scholarship.category] || { bg: '#e2e8f0', color: '#475569' };

  return (
    <div style={styles.page}>

      {/* Breadcrumb Navigation */}
      <div style={styles.breadcrumb}>
        <div style={styles.breadcrumbInner}>
          <button onClick={() => navigate(-1)} style={styles.backLink}>← Back</button>
          <span style={styles.breadcrumbSep}>›</span>
          <Link to="/dashboard" style={styles.breadcrumbLink}>Dashboard</Link>
          <span style={styles.breadcrumbSep}>›</span>
          <span style={styles.breadcrumbCurrent}>{scholarship.name}</span>
        </div>
      </div>

      <div style={styles.layout}>

        {/* ===== MAIN DETAIL CARD ===== */}
        <div style={styles.mainCard} className="animate-fade-up">

          {/* Card Top Header */}
          <div style={styles.cardTop}>
            <div style={styles.cardTopLeft}>
              <span style={styles.catBadge(catStyle)}>{scholarship.category}</span>
              {isEndingSoon && (
                <span style={styles.endingSoonBadge}>🔥 Ending Soon — {daysLeft} days left</span>
              )}
              {isExpired && (
                <span style={styles.expiredBadge}>⚠️ Deadline Expired</span>
              )}
            </div>
            <button
              id={`detail-fav-btn-${scholarship.id}`}
              onClick={toggleFavourite}
              style={styles.favBtn(isFavourite)}
              aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            >
              {isFavourite ? '★ Saved' : '☆ Save'}
            </button>
          </div>

          {/* Scholarship Name */}
          <h1 style={styles.name}>{scholarship.name}</h1>

          {/* Description */}
          {scholarship.description && (
            <p style={styles.description}>{scholarship.description}</p>
          )}

          {/* Quick Info Grid */}
          <div style={styles.infoGrid}>
            <div style={styles.infoBox}>
              <span style={styles.infoIcon}>💰</span>
              <div>
                <div style={styles.infoLabel}>Scholarship Amount</div>
                <div style={styles.infoValue}>₹{scholarship.amount.toLocaleString('en-IN')}<span style={{ fontSize: '14px', color: '#059669' }}>/year</span></div>
              </div>
            </div>
            <div style={styles.infoBox}>
              <span style={styles.infoIcon}>📍</span>
              <div>
                <div style={styles.infoLabel}>State</div>
                <div style={styles.infoValue}>{scholarship.state}</div>
              </div>
            </div>
            <div style={styles.infoBox}>
              <span style={styles.infoIcon}>📅</span>
              <div>
                <div style={styles.infoLabel}>Application Deadline</div>
                <div style={{ ...styles.infoValue, color: isEndingSoon || isExpired ? '#dc2626' : '#1e1b4b', fontSize: '15px' }}>
                  {isExpired ? '⚠️ Expired' : formattedDeadline}
                </div>
              </div>
            </div>
            <div style={styles.infoBox}>
              <span style={styles.infoIcon}>🏷️</span>
              <div>
                <div style={styles.infoLabel}>Category</div>
                <div style={styles.infoValue}>{scholarship.category}</div>
              </div>
            </div>
          </div>

          {/* Eligibility Section */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>✅ Eligibility Criteria</h2>
            <div style={styles.eligibilityBox}>
              <p style={styles.eligibilityText}>{scholarship.eligibility}</p>
            </div>
          </div>

          {/* Documents Required */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>📄 Documents Required</h2>
            <div style={styles.documentsGrid}>
              {scholarship.documents.map((doc, index) => (
                <div key={index} style={styles.documentItem}>
                  <span style={styles.docIcon}>📎</span>
                  <span style={styles.docName}>{doc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deadline Visual */}
          {!isExpired && (
            <div style={styles.deadlineVisual(isEndingSoon)}>
              <div style={styles.deadlineLeft}>
                <span style={{ fontSize: '28px' }}>⏰</span>
                <div>
                  <div style={styles.deadlineTitle}>Application Deadline</div>
                  <div style={styles.deadlineDate(isEndingSoon)}>{formattedDeadline}</div>
                </div>
              </div>
              <div style={styles.daysLeftBox(isEndingSoon)}>
                <div style={styles.daysLeftNum}>{daysLeft}</div>
                <div style={styles.daysLeftLabel}>days left</div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={styles.actions}>
            <a
              href={scholarship.officialLink}
              target="_blank"
              rel="noreferrer"
              id={`apply-official-${scholarship.id}`}
              style={styles.applyBtn}
              onClick={handleApply}
            >
              🚀 Apply Now — Official Portal
            </a>
            <button
              onClick={toggleFavourite}
              style={styles.saveBtnLarge(isFavourite)}
              id={`save-btn-${scholarship.id}`}
            >
              {isFavourite ? '★ Saved to Favourites' : '☆ Save to Favourites'}
            </button>
          </div>

          {/* Apply Success Message */}
          {showApplyMsg && (
            <div style={styles.applyMsg}>
              ✅ You're being redirected to the official scholarship portal. Good luck!
            </div>
          )}
        </div>

        {/* ===== SIDEBAR ===== */}
        <aside style={styles.sidebar}>

          {/* Official Link Card */}
          <div style={styles.sideCard}>
            <h3 style={styles.sideCardTitle}>🔗 Official Portal</h3>
            <p style={styles.sideCardText}>
              Always apply through the official government portal to ensure your application is valid.
            </p>
            <a
              href={scholarship.officialLink}
              target="_blank"
              rel="noreferrer"
              style={styles.officialLinkBtn}
              id="official-portal-link"
            >
              Visit Official Website ↗
            </a>
          </div>

          {/* Tips Card */}
          <div style={styles.sideCard}>
            <h3 style={styles.sideCardTitle}>💡 Application Tips</h3>
            <ul style={styles.tipsList}>
              <li style={styles.tipItem}>📋 Keep all documents scanned and ready</li>
              <li style={styles.tipItem}>📧 Use an active email for communication</li>
              <li style={styles.tipItem}>🔑 Note your application ID after submitting</li>
              <li style={styles.tipItem}>⏰ Apply well before the deadline</li>
              <li style={styles.tipItem}>✅ Double-check all entries before submitting</li>
            </ul>
          </div>

          {/* Share/Navigate */}
          <div style={styles.sideCard}>
            <h3 style={styles.sideCardTitle}>🔄 Navigate</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link to="/dashboard" style={styles.navLink} id="back-to-dashboard">
                ← Back to Dashboard
              </Link>
              <Link to="/favourites" style={styles.navLink} id="go-to-favourites">
                ⭐ View My Favourites
              </Link>
              <Link to="/" style={styles.navLink} id="go-to-home">
                🏠 Go to Home
              </Link>
            </div>
          </div>

        </aside>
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
  notFound: {
    minHeight: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px',
    textAlign: 'center',
  },
  breadcrumb: {
    background: 'linear-gradient(135deg, #1e1b4b, #4338ca)',
    padding: '16px 60px',
  },
  breadcrumbInner: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  backLink: {
    background: 'rgba(255,255,255,0.15)',
    border: '1px solid rgba(255,255,255,0.2)',
    color: '#c7d2fe',
    padding: '4px 12px',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: "'Inter', sans-serif",
  },
  breadcrumbSep: { color: '#6366f1', fontWeight: 700 },
  breadcrumbLink: { color: '#a5b4fc', fontSize: '13px', fontWeight: 600, textDecoration: 'none' },
  breadcrumbCurrent: { color: '#e0e7ff', fontSize: '13px', fontWeight: 600, maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  layout: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '32px 20px',
    display: 'flex',
    gap: '28px',
    alignItems: 'flex-start',
  },
  mainCard: {
    flex: 1,
    background: '#ffffff',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid #e8ecf4',
    boxShadow: '0 4px 24px rgba(79,70,229,0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  cardTopLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  catBadge: (cat) => ({
    background: cat.bg,
    color: cat.color,
    padding: '4px 14px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  }),
  endingSoonBadge: {
    background: '#fee2e2',
    color: '#dc2626',
    padding: '4px 12px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 700,
  },
  expiredBadge: {
    background: '#f1f5f9',
    color: '#64748b',
    padding: '4px 12px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 700,
  },
  favBtn: (isFav) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: isFav ? '#fef3c7' : '#f8faff',
    border: isFav ? '1.5px solid #fbbf24' : '1.5px solid #e2e8f0',
    borderRadius: '10px',
    color: isFav ? '#b45309' : '#64748b',
    padding: '8px 16px',
    fontSize: '14px',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: "'Inter', sans-serif",
  }),
  name: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '1.75rem',
    fontWeight: 800,
    color: '#1e1b4b',
    lineHeight: 1.3,
  },
  description: {
    fontSize: '15px',
    color: '#64748b',
    lineHeight: 1.7,
    background: '#f8faff',
    padding: '16px 20px',
    borderRadius: '12px',
    borderLeft: '4px solid #6366f1',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '16px',
  },
  infoBox: {
    background: '#f8faff',
    border: '1.5px solid #e8ecf4',
    borderRadius: '14px',
    padding: '16px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  infoIcon: {
    fontSize: '28px',
    flexShrink: 0,
  },
  infoLabel: {
    fontSize: '12px',
    color: '#94a3b8',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '4px',
  },
  infoValue: {
    fontSize: '17px',
    fontWeight: 800,
    color: '#065f46',
    fontFamily: "'Poppins', sans-serif",
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  sectionTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '17px',
    fontWeight: 700,
    color: '#1e1b4b',
  },
  eligibilityBox: {
    background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
    border: '1.5px solid #bbf7d0',
    borderRadius: '14px',
    padding: '20px',
  },
  eligibilityText: {
    fontSize: '15px',
    color: '#064e3b',
    lineHeight: 1.7,
    fontWeight: 500,
  },
  documentsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '10px',
  },
  documentItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: '#f8faff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '10px',
    padding: '10px 14px',
  },
  docIcon: { fontSize: '16px' },
  docName: { fontSize: '14px', fontWeight: 600, color: '#475569' },
  deadlineVisual: (isEndingSoon) => ({
    background: isEndingSoon
      ? 'linear-gradient(135deg, #fee2e2, #fecaca)'
      : 'linear-gradient(135deg, #ede9fe, #ddd6fe)',
    border: `1.5px solid ${isEndingSoon ? '#fca5a5' : '#c4b5fd'}`,
    borderRadius: '16px',
    padding: '20px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
  }),
  deadlineLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  deadlineTitle: {
    fontSize: '12px',
    color: '#64748b',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '4px',
  },
  deadlineDate: (isEndingSoon) => ({
    fontSize: '16px',
    fontWeight: 700,
    color: isEndingSoon ? '#dc2626' : '#1e1b4b',
  }),
  daysLeftBox: (isEndingSoon) => ({
    background: isEndingSoon ? '#dc2626' : '#4f46e5',
    borderRadius: '12px',
    padding: '12px 20px',
    textAlign: 'center',
    flexShrink: 0,
  }),
  daysLeftNum: {
    color: '#fff',
    fontFamily: "'Poppins', sans-serif",
    fontSize: '28px',
    fontWeight: 800,
    lineHeight: 1,
  },
  daysLeftLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: '11px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  actions: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  applyBtn: {
    flex: 1,
    minWidth: '200px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '16px 32px',
    background: 'linear-gradient(135deg, #059669, #10b981)',
    color: '#ffffff',
    borderRadius: '12px',
    fontWeight: 800,
    fontSize: '16px',
    textDecoration: 'none',
    boxShadow: '0 4px 16px rgba(16, 185, 129, 0.35)',
    transition: 'all 0.25s ease',
    fontFamily: "'Inter', sans-serif",
    textAlign: 'center',
  },
  saveBtnLarge: (isFav) => ({
    flex: '0 0 auto',
    padding: '16px 24px',
    borderRadius: '12px',
    border: `2px solid ${isFav ? '#fbbf24' : '#e2e8f0'}`,
    background: isFav ? '#fef3c7' : '#ffffff',
    color: isFav ? '#b45309' : '#64748b',
    fontSize: '15px',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: "'Inter', sans-serif",
  }),
  applyMsg: {
    background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
    border: '1.5px solid #6ee7b7',
    borderRadius: '12px',
    padding: '14px 20px',
    fontSize: '14px',
    fontWeight: 600,
    color: '#064e3b',
    animation: 'fadeIn 0.3s ease',
  },
  backBtn: {
    display: 'inline-block',
    padding: '12px 28px',
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#fff',
    borderRadius: '10px',
    fontWeight: 700,
    textDecoration: 'none',
  },

  // Sidebar
  sidebar: {
    width: '280px',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    position: 'sticky',
    top: '88px',
  },
  sideCard: {
    background: '#ffffff',
    borderRadius: '16px',
    padding: '20px',
    border: '1px solid #e8ecf4',
    boxShadow: '0 2px 12px rgba(79,70,229,0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  sideCardTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '15px',
    fontWeight: 700,
    color: '#1e1b4b',
    paddingBottom: '8px',
    borderBottom: '1.5px solid #f1f5f9',
  },
  sideCardText: {
    fontSize: '13px',
    color: '#64748b',
    lineHeight: 1.6,
  },
  officialLinkBtn: {
    display: 'block',
    textAlign: 'center',
    padding: '10px',
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#fff',
    borderRadius: '10px',
    fontWeight: 700,
    fontSize: '13px',
    textDecoration: 'none',
  },
  tipsList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  tipItem: {
    fontSize: '13px',
    color: '#475569',
    lineHeight: 1.5,
  },
  navLink: {
    display: 'block',
    padding: '10px 14px',
    background: '#f8faff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '13px',
    fontWeight: 600,
    color: '#4f46e5',
    textDecoration: 'none',
    transition: 'all 0.2s',
  },
};

export default ScholarshipDetails;
