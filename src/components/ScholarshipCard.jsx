import { Link } from 'react-router-dom';

// =============================================
// ScholarshipCard Component (Member 2 Contribution)
// Shows: Name, State, Category, Amount, Deadline,
//        Favourite button, View Details button
// Special: Red deadline if < 30 days, "Ending Soon" badge
// =============================================

function ScholarshipCard({ scholarship, isFavourite, onToggleFavourite }) {
  const { id, name, category, state, amount, deadline } = scholarship;

  // ---- Deadline Logic ----
  const today = new Date();
  const deadlineDate = new Date(deadline);
  const diffMs = deadlineDate - today;
  const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  const isEndingSoon = daysLeft <= 30 && daysLeft > 0;
  const isExpired = daysLeft <= 0;

  // Format deadline nicely
  const formattedDeadline = deadlineDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  // Category badge colors
  const categoryColors = {
    SC: { bg: '#fce7f3', color: '#be185d' },
    ST: { bg: '#fef3c7', color: '#b45309' },
    OBC: { bg: '#d1fae5', color: '#065f46' },
    General: { bg: '#ede9fe', color: '#5b21b6' },
    Girls: { bg: '#fce7f3', color: '#9d174d' },
    Minority: { bg: '#e0f2fe', color: '#0369a1' },
  };
  const catStyle = categoryColors[category] || { bg: '#e2e8f0', color: '#475569' };

  return (
    <div style={styles.card} className="card-hover">

      {/* Card Header — Name + Favourite button */}
      <div style={styles.cardHeader}>
        <div style={styles.categoryBadge(catStyle)}>{category}</div>
        <button
          id={`fav-btn-${id}`}
          onClick={() => onToggleFavourite(id)}
          style={styles.favBtn(isFavourite)}
          title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          aria-label={isFavourite ? 'Remove favourite' : 'Add favourite'}
        >
          {isFavourite ? '★' : '☆'}
        </button>
      </div>

      {/* Scholarship Name */}
      <h3 style={styles.name}>{name}</h3>

      {/* State */}
      <div style={styles.metaRow}>
        <span style={styles.metaIcon}>📍</span>
        <span style={styles.metaText}>{state}</span>
      </div>

      {/* Amount */}
      <div style={styles.amountRow}>
        <span style={styles.amountIcon}>💰</span>
        <span style={styles.amount}>
          ₹{amount.toLocaleString('en-IN')}
          <span style={styles.amountLabel}> / year</span>
        </span>
      </div>

      {/* Deadline */}
      <div style={styles.deadlineRow}>
        <span style={styles.metaIcon}>📅</span>
        <span style={isEndingSoon || isExpired ? styles.deadlineRed : styles.deadlineNormal}>
          {isExpired ? '⚠️ Expired' : `Deadline: ${formattedDeadline}`}
        </span>
        {/* Ending Soon Badge */}
        {isEndingSoon && (
          <span style={styles.endingSoonBadge}>
            🔥 Ending Soon
          </span>
        )}
        {daysLeft > 0 && daysLeft <= 30 && (
          <span style={styles.daysLeftText}>{daysLeft}d left</span>
        )}
      </div>

      {/* Card Footer — View Details */}
      <div style={styles.cardFooter}>
        <Link
          to={`/scholarship/${id}`}
          id={`view-details-${id}`}
          style={styles.viewBtn}
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#ffffff',
    borderRadius: '16px',
    padding: '20px',
    border: '1px solid #e8ecf4',
    boxShadow: '0 2px 12px rgba(79, 70, 229, 0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'default',
    position: 'relative',
    overflow: 'hidden',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: (catStyle) => ({
    display: 'inline-block',
    padding: '3px 12px',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    background: catStyle.bg,
    color: catStyle.color,
  }),
  favBtn: (isFav) => ({
    background: isFav ? '#fef3c7' : '#f8faff',
    border: isFav ? '1.5px solid #fbbf24' : '1.5px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '18px',
    color: isFav ? '#f59e0b' : '#94a3b8',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    flexShrink: 0,
  }),
  name: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '15px',
    fontWeight: 700,
    color: '#1e1b4b',
    lineHeight: 1.4,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  metaIcon: {
    fontSize: '14px',
    flexShrink: 0,
  },
  metaText: {
    fontSize: '13px',
    color: '#64748b',
    fontWeight: 500,
  },
  amountRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
    padding: '8px 12px',
    borderRadius: '10px',
    border: '1px solid #bbf7d0',
  },
  amountIcon: {
    fontSize: '16px',
  },
  amount: {
    fontSize: '18px',
    fontWeight: 800,
    color: '#065f46',
    fontFamily: "'Poppins', sans-serif",
  },
  amountLabel: {
    fontSize: '12px',
    fontWeight: 500,
    color: '#059669',
  },
  deadlineRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flexWrap: 'wrap',
  },
  deadlineNormal: {
    fontSize: '13px',
    color: '#64748b',
    fontWeight: 500,
  },
  deadlineRed: {
    fontSize: '13px',
    color: '#dc2626',
    fontWeight: 700,
  },
  endingSoonBadge: {
    background: '#fee2e2',
    color: '#dc2626',
    fontSize: '10px',
    fontWeight: 700,
    padding: '2px 8px',
    borderRadius: '999px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    animation: 'pulse 2s infinite',
  },
  daysLeftText: {
    fontSize: '11px',
    color: '#dc2626',
    fontWeight: 700,
    background: '#fee2e2',
    padding: '1px 6px',
    borderRadius: '999px',
  },
  cardFooter: {
    marginTop: '4px',
    paddingTop: '12px',
    borderTop: '1px solid #f1f5f9',
  },
  viewBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    padding: '10px',
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#ffffff',
    borderRadius: '10px',
    fontWeight: 700,
    fontSize: '14px',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.25)',
  },
};

export default ScholarshipCard;
