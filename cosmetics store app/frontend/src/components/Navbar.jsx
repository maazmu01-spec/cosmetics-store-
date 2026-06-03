import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, UserCircle, MessageCircle, X, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { getCartCount, setIsCartOpen } = useCart();
  const { user } = useAuth();
  const count = getCartCount();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const categories = [
    "Face Care", "Eyes Care", "Lips Care", "Hair Care", "Nails Care", 
    "Makeup Tools", "New Arrivals", "All Products"
  ];

  return (
    <nav style={{
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: '#ffffff',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
    }}>
      {/* Top Tier: Socials, Logo, Icons */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        padding: '16px 48px',
        backgroundColor: '#ffffff',
        position: 'relative'
      }}>
        
        {/* Search Overlay */}
        {isSearchOpen && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            padding: '0 48px',
            zIndex: 100,
          }}>
            <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
              <Search size={22} style={{ color: '#8c6070', marginRight: '16px' }} />
              <input 
                type="text" 
                placeholder="Search for products, categories..."
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  fontSize: '18px',
                  fontFamily: "'Inter', sans-serif",
                  color: '#3a1c2c',
                }}
              />
              <button 
                type="button"
                onClick={() => setIsSearchOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#3a1c2c' }}
              >
                <X size={24} />
              </button>
            </form>
          </div>
        )}

        {/* Left: Empty for flex balance */}
        <div style={{ flex: 1 }}></div>

        {/* Center: Logo */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '32px',
              fontWeight: '400',
              color: '#000000',
              letterSpacing: '1px',
            }}>
              GLOW UP
            </span>
          </Link>
        </div>

        {/* Right: Search, User, Cart */}
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flex: 1, justifyContent: 'flex-end' }}>
          <button 
            onClick={() => setIsSearchOpen(true)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#000000' }}
          >
            <Search size={22} strokeWidth={1.5} />
          </button>
          
          {user && user.isAdmin && (
            <Link to="/admin" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#000000', display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none', marginRight: '10px' }}>
              <Shield size={20} strokeWidth={1.5} />
              <span style={{ fontSize: '14px', fontWeight: '500' }}>Admin</span>
            </Link>
          )}
          
          <Link to={user ? "/profile" : "/login"} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#000000', display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
            <UserCircle size={22} strokeWidth={1.5} />
            {user && <span style={{ fontSize: '14px', fontWeight: '500' }}>{user.name.split(' ')[0]}</span>}
          </Link>

          <button 
            onClick={() => setIsCartOpen(true)}
            style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#000000',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <ShoppingBag size={22} strokeWidth={1.5} />
            {count > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-8px',
                backgroundColor: '#a86a58', // Match bottom nav color
                color: 'white',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '11px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Bottom Tier: Category Links */}
      <div style={{ 
        backgroundColor: '#a86a58', // Warm brown color from image
        display: 'flex',
        justifyContent: 'center',
        padding: '12px 0'
      }}>
        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map((cat, idx) => (
            <Link 
              key={idx} 
              to={cat === "All Products" ? "/shop" : `/shop?category=${encodeURIComponent(cat)}`}
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: '500',
                letterSpacing: '0.5px',
                transition: 'opacity 0.2s',
                textTransform: 'uppercase'
              }}
              onMouseEnter={e => e.target.style.opacity = '0.8'}
              onMouseLeave={e => e.target.style.opacity = '1'}
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
