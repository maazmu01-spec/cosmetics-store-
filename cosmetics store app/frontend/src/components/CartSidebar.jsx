import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CartSidebar() {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    getCartTotal,
    clearCart
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    try {
      if (!user) {
        setIsCartOpen(false);
        navigate('/login');
        return;
      }

      const orderData = {
        userId: user._id,
        orderItems: cartItems.map(item => ({
          name: item.name,
          qty: item.quantity,
          image: item.imageUrl,
          price: item.price,
          product: item._id
        })),
        totalPrice: getCartTotal(),
      };
      
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      
      if (response.ok) {
        clearCart();
        setIsCartOpen(false);
        navigate('/profile');
      } else {
        const data = await response.json();
        alert("Checkout failed: " + (data.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error during checkout:", error);
      alert("Something went wrong during checkout.");
    }
  };

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(58, 28, 44, 0.4)',
            backdropFilter: 'blur(4px)',
            zIndex: 999,
            transition: 'opacity 0.3s'
          }}
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        height: '100vh',
        width: '100%',
        maxWidth: '400px',
        backgroundColor: '#fff8f5',
        boxShadow: '-4px 0 24px rgba(155, 79, 106, 0.1)',
        zIndex: 1000,
        transform: isCartOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid #f7c5d0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <h2 style={{
            fontSize: '24px',
            fontFamily: "'Playfair Display', serif",
            fontWeight: '700',
            color: '#3a1c2c',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <ShoppingBag size={24} />
            Your Bag
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: '#8c6070',
              padding: '8px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fde8ee'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}>
          {cartItems.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: '#8c6070',
              textAlign: 'center',
            }}>
              <ShoppingBag size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
              <p style={{ fontSize: '18px', fontWeight: '500' }}>Your bag is empty</p>
              <p style={{ fontSize: '14px', marginTop: '8px' }}>Looks like you haven't added any items yet.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                style={{
                  marginTop: '24px',
                  backgroundColor: '#fde8ee',
                  color: '#c9405e',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '999px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item._id} style={{ display: 'flex', gap: '16px' }}>
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  style={{
                    width: '80px',
                    height: '80px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    backgroundColor: '#fdf0f3',
                  }} 
                />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h4 style={{ fontWeight: '600', color: '#3a1c2c', fontSize: '15px' }}>{item.name}</h4>
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      style={{ background: 'none', border: 'none', color: '#8c6070', cursor: 'pointer', padding: '4px' }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <p style={{ color: '#8c6070', fontSize: '13px', marginTop: '4px' }}>${item.price.toFixed(2)}</p>
                  
                  <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      border: '1px solid #f7c5d0', 
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}>
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        style={{ background: '#fdf0f3', border: 'none', padding: '6px', cursor: 'pointer', color: '#c9405e' }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ width: '32px', textAlign: 'center', fontSize: '14px', fontWeight: '500' }}>
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        style={{ background: '#fdf0f3', border: 'none', padding: '6px', cursor: 'pointer', color: '#c9405e' }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '24px',
            borderTop: '1px solid #f7c5d0',
            backgroundColor: 'white',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontSize: '18px', fontWeight: '700', color: '#3a1c2c' }}>
              <span>Subtotal</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            
            <button 
              onClick={handleCheckout}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                backgroundColor: '#e8537a',
                color: 'white',
                border: 'none',
                padding: '16px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#c9405e'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#e8537a'}
            >
              Buy Now
              <ArrowRight size={20} />
            </button>
            <p style={{ textAlign: 'center', fontSize: '12px', color: '#8c6070', marginTop: '12px' }}>
              Shipping & taxes calculated at checkout.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
