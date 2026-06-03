import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#fff8f5' }}>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        padding: '80px 32px',
        overflow: 'hidden',
        minHeight: '80vh',
      }}>
        {/* Decorative background elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '15%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(247,197,208,0.4) 0%, rgba(255,248,245,0) 70%)',
          borderRadius: '50%',
          zIndex: 0,
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '5%',
          left: '10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(244,137,159,0.2) 0%, rgba(255,248,245,0) 70%)',
          borderRadius: '50%',
          zIndex: 0,
        }}></div>

        <div style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '999px',
            backgroundColor: '#fde8ee',
            border: '1px solid #f7c5d0',
            color: '#c9405e',
            marginBottom: '32px',
            fontWeight: '600',
            fontSize: '14px',
            letterSpacing: '0.5px',
          }}>
            <Sparkles size={16} />
            The Spring Collection
          </div>
          <h1 style={{
            fontSize: 'clamp(48px, 8vw, 84px)',
            fontWeight: '900',
            fontFamily: "'Playfair Display', serif",
            lineHeight: '1.1',
            letterSpacing: '-2px',
            color: '#3a1c2c',
            marginBottom: '24px',
          }}>
            REVEAL YOUR <br />
            <span style={{
              background: 'linear-gradient(135deg, #e8537a, #9b4f6a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontStyle: 'italic',
            }}>INNER RADIANCE</span>
          </h1>
          <p style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            color: '#8c6070',
            maxWidth: '600px',
            marginBottom: '40px',
            lineHeight: '1.6',
            fontWeight: '400',
          }}>
            Elevate your beauty routine with our premium, cruelty-free collection. 
            Highly pigmented formulas designed for every skin type and tone.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link to="/shop" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#e8537a',
              color: 'white',
              padding: '16px 32px',
              borderRadius: '999px',
              fontWeight: '600',
              textDecoration: 'none',
              transition: 'all 0.3s',
              boxShadow: '0 10px 25px rgba(232, 83, 122, 0.3)',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.backgroundColor = '#c9405e';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = '#e8537a';
              }}
            >
              Shop the Collection
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
