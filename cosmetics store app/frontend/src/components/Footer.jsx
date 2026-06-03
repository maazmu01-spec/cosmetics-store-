import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#ffffff',
      borderTop: '1px solid #fdf0f3',
      padding: '64px 48px 24px',
      color: '#3a1c2c',
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '48px',
        marginBottom: '64px'
      }}>
        
        {/* Brand Section */}
        <div>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '28px',
              fontWeight: '900',
              color: '#3a1c2c',
              letterSpacing: '1px',
              display: 'block',
              marginBottom: '16px'
            }}>
              GLOW UP
            </span>
          </Link>
          <p style={{ color: '#8c6070', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px' }}>
            Elevate your beauty routine with our curated collection of premium cosmetics. Cruelty-free, radiant, and designed for every skin type.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            {/* Custom SVGs for Socials to avoid lucide icon issues */}
            <a href="#" style={{ color: '#8c6070', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" style={{ color: '#8c6070', transition: 'color 0.2s', fontWeight: 'bold', fontSize: '18px', textDecoration: 'none', display: 'flex', alignItems: 'center' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>
              𝕏
            </a>
            <a href="#" style={{ color: '#8c6070', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" style={{ color: '#8c6070', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px', fontFamily: "'Playfair Display', serif" }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><Link to="/shop" style={{ color: '#8c6070', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>Shop All</Link></li>
            <li><Link to="/shop?category=Face%20Care" style={{ color: '#8c6070', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>Face Care</Link></li>
            <li><Link to="/shop?category=Eyes%20Care" style={{ color: '#8c6070', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>Eyes Care</Link></li>
            <li><Link to="/shop?category=Lips%20Care" style={{ color: '#8c6070', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>Lips Care</Link></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px', fontFamily: "'Playfair Display', serif" }}>Customer Care</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><a href="#" style={{ color: '#8c6070', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>Contact Us</a></li>
            <li><a href="#" style={{ color: '#8c6070', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>Shipping & Returns</a></li>
            <li><a href="#" style={{ color: '#8c6070', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>FAQ</a></li>
            <li><a href="#" style={{ color: '#8c6070', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#c9405e'} onMouseLeave={e => e.currentTarget.style.color = '#8c6070'}>Track Order</a></li>
          </ul>
        </div>



      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        borderTop: '1px solid #fdf0f3',
        paddingTop: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        color: '#a86a58',
        fontSize: '14px'
      }}>
        <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} Glow Up Cosmetics. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="#" style={{ color: '#a86a58', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ color: '#a86a58', textDecoration: 'none' }}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
