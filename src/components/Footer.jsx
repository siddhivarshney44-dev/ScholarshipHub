import { Link } from 'react-router-dom';

// =============================================
// Footer Component (Member 1 Contribution)
// Includes: About, Quick Links, Contact, Copyright
// =============================================

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      {/* Top wave decoration */}
      <div style={styles.wave}>
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ width: '100%', height: '60px', display: 'block' }}>
          <path d="M0,60 C200,0 400,40 600,20 C800,0 1000,40 1200,20 L1200,60 Z" fill="#f0f4ff" />
        </svg>
      </div>

      <div style={styles.content}>
        <div style={styles.grid}>

          {/* About Section */}
          <div style={styles.col}>
            <div style={styles.brand}>
              <span style={{ fontSize: '28px' }}>🎓</span>
              <span style={styles.brandName}>Scholar<span style={{ color: '#a5b4fc' }}>Path</span></span>
            </div>
            <p style={styles.about}>
              Helping Indian students discover and access scholarships from government, state, and private organizations. Your educational journey starts here.
            </p>
            <div style={styles.socials}>
              <a href="#" style={styles.socialBtn} aria-label="Twitter">𝕏</a>
              <a href="#" style={styles.socialBtn} aria-label="Facebook">𝗙</a>
              <a href="#" style={styles.socialBtn} aria-label="Instagram">📷</a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={styles.col}>
            <h3 style={styles.colTitle}>Quick Links</h3>
            <ul style={styles.linkList}>
              <li><Link to="/" style={styles.footerLink}>🏠 Home</Link></li>
              <li><Link to="/dashboard" style={styles.footerLink}>📋 Browse Scholarships</Link></li>
              <li><Link to="/favourites" style={styles.footerLink}>⭐ My Favourites</Link></li>
              <li><a href="https://scholarships.gov.in" target="_blank" rel="noreferrer" style={styles.footerLink}>🔗 NSP Portal</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div style={styles.col}>
            <h3 style={styles.colTitle}>Categories</h3>
            <ul style={styles.linkList}>
              <li><Link to="/dashboard?category=SC" style={styles.footerLink}>SC Scholarships</Link></li>
              <li><Link to="/dashboard?category=ST" style={styles.footerLink}>ST Scholarships</Link></li>
              <li><Link to="/dashboard?category=OBC" style={styles.footerLink}>OBC Scholarships</Link></li>
              <li><Link to="/dashboard?category=Girls" style={styles.footerLink}>Girls Scholarships</Link></li>
              <li><Link to="/dashboard?category=Minority" style={styles.footerLink}>Minority Scholarships</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div style={styles.col}>
            <h3 style={styles.colTitle}>Contact & Help</h3>
            <ul style={styles.linkList}>
              <li style={styles.contactItem}>
                <span>📧</span>
                <span>support@scholarpath.in</span>
              </li>
              <li style={styles.contactItem}>
                <span>📞</span>
                <span>1800-XXX-XXXX (Toll Free)</span>
              </li>
              <li style={styles.contactItem}>
                <span>🕐</span>
                <span>Mon–Sat, 9 AM – 6 PM</span>
              </li>
              <li style={styles.contactItem}>
                <span>📍</span>
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div style={styles.divider} />

        {/* Copyright */}
        <div style={styles.bottom}>
          <p style={styles.copyright}>
            © {currentYear} ScholarPath. Made with ❤️ for Indian Students.
          </p>
          <p style={styles.disclaimer}>
            This is an educational project. Always verify scholarships at official portals.
          </p>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
    color: '#c7d2fe',
    marginTop: 'auto',
  },
  wave: {
    marginBottom: '-2px',
  },
  content: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '48px 20px 32px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '40px',
  },
  col: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  brandName: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '22px',
    fontWeight: 800,
    color: '#ffffff',
  },
  about: {
    fontSize: '14px',
    lineHeight: 1.7,
    color: '#94a3b8',
    maxWidth: '260px',
  },
  socials: {
    display: 'flex',
    gap: '10px',
    marginTop: '8px',
  },
  socialBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    background: 'rgba(255,255,255,0.1)',
    border: '1px solid rgba(255,255,255,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    color: '#c7d2fe',
    textDecoration: 'none',
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  colTitle: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: '15px',
    fontWeight: 700,
    color: '#ffffff',
    marginBottom: '4px',
    paddingBottom: '8px',
    borderBottom: '2px solid rgba(165, 180, 252, 0.3)',
  },
  linkList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  footerLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.2s',
    display: 'block',
    padding: '2px 0',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
    fontSize: '14px',
    color: '#94a3b8',
  },
  divider: {
    height: '1px',
    background: 'rgba(255,255,255,0.1)',
    margin: '32px 0 24px',
  },
  bottom: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
  },
  copyright: {
    fontSize: '14px',
    color: '#94a3b8',
  },
  disclaimer: {
    fontSize: '12px',
    color: '#64748b',
    fontStyle: 'italic',
  },
};

export default Footer;
