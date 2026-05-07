import { useState, useEffect } from 'react';

// =============================================
// ScrollToTop Component (Additional Feature)
// Floating button that appears on scroll
// =============================================

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  // Show button when user scrolls down 300px
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      id="scroll-to-top-btn"
      onClick={scrollToTop}
      style={styles.btn}
      title="Scroll to top"
      aria-label="Scroll to top"
    >
      ↑
    </button>
  );
}

const styles = {
  btn: {
    position: 'fixed',
    bottom: '32px',
    right: '24px',
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#ffffff',
    border: 'none',
    fontSize: '22px',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(79, 70, 229, 0.45)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
    transition: 'all 0.25s ease',
    animation: 'fadeInUp 0.3s ease',
  },
};

export default ScrollToTop;
