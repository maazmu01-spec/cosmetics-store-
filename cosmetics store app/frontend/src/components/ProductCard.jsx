import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      overflow: 'hidden',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      boxShadow: '0 4px 20px rgba(155, 79, 106, 0.05)',
      position: 'relative',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(232, 83, 122, 0.15)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(155, 79, 106, 0.05)';
      }}
    >
      <Link to={`/product/${product._id}`} style={{ display: 'block', textDecoration: 'none' }}>
        <div style={{
          position: 'relative',
          aspectRatio: '3/2',
          overflow: 'hidden',
          backgroundColor: '#fdf0f3',
        }}>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.6s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(4px)',
            padding: '4px 12px',
            borderRadius: '999px',
            fontSize: '11px',
            fontWeight: '700',
            color: '#c9405e',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
          }}>
            {product.category}
          </div>
        </div>
      </Link>
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Link to={`/product/${product._id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#3a1c2c',
            marginBottom: '8px',
            fontFamily: "'Playfair Display', serif",
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.color = '#c9405e'}
            onMouseLeave={e => e.currentTarget.style.color = '#3a1c2c'}
          >
            {product.name}
          </h3>
        </Link>
        <p style={{
          fontSize: '14px',
          color: '#8c6070',
          lineHeight: '1.5',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {product.description}
        </p>
        <div style={{
          display: 'flex',
          gap: '6px',
          flexWrap: 'wrap',
          marginTop: '12px'
        }}>
          {product.skinTypes && product.skinTypes.map(type => (
            <span key={type} style={{
              fontSize: '10px',
              padding: '4px 8px',
              backgroundColor: '#fdf0f3',
              color: '#c9405e',
              border: '1px solid #f9d8e1',
              borderRadius: '999px',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              {type}
            </span>
          ))}
        </div>
        <div style={{
          marginTop: 'auto',
          paddingTop: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <span style={{
            fontSize: '20px',
            fontWeight: '700',
            color: '#3a1c2c',
          }}>
            ${product.price.toFixed(2)}
          </span>
          <button 
            onClick={() => addToCart(product)}
            style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            backgroundColor: '#fdf0f3',
            color: '#c9405e',
            border: 'none',
            padding: '10px 16px',
            borderRadius: '999px',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = '#e8537a';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = '#fdf0f3';
              e.currentTarget.style.color = '#c9405e';
            }}
          >
            <ShoppingBag size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
