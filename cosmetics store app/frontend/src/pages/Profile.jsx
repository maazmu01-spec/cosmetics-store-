import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Package, User, LogOut, Loader2 } from 'lucide-react';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await fetch(`/api/orders/myorders/${user._id}`);
        const data = await res.json();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '48px 24px',
      minHeight: '80vh',
    }}>
      <h1 style={{
        fontSize: '36px',
        fontFamily: "'Playfair Display', serif",
        fontWeight: '900',
        color: '#3a1c2c',
        marginBottom: '40px',
      }}>
        My Account
      </h1>

      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
        {/* Profile Info Card */}
        <div style={{
          flex: '1 1 300px',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          padding: '32px',
          boxShadow: '0 10px 30px rgba(58, 28, 44, 0.04)',
          alignSelf: 'flex-start',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: '#fdf0f3',
              color: '#c9405e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
            }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#3a1c2c' }}>{user.name}</h2>
              <p style={{ margin: 0, color: '#8c6070', fontSize: '15px' }}>{user.email}</p>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              backgroundColor: '#fffcfc',
              border: '1px solid #fdf0f3',
              borderRadius: '12px',
              color: '#c9405e',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fdf0f3'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fffcfc'}
          >
            <LogOut size={18} />
            Log Out
          </button>
        </div>

        {/* Orders List */}
        <div style={{
          flex: '2 1 500px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{
              fontSize: '24px',
              fontFamily: "'Playfair Display', serif",
              fontWeight: '700',
              color: '#3a1c2c',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <Package size={24} color="#c9405e" />
              Order History
            </h2>
            {!loading && orders.length > 0 && (
              <button 
                onClick={() => navigate('/shop')}
                style={{
                  backgroundColor: '#fffcfc',
                  color: '#c9405e',
                  border: '1px solid #c9405e',
                  padding: '8px 20px',
                  borderRadius: '999px',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#c9405e';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#fffcfc';
                  e.currentTarget.style.color = '#c9405e';
                }}
              >
                Shop More
              </button>
            )}
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '48px 0' }}>
              <Loader2 className="animate-spin" size={32} color="#c9405e" />
            </div>
          ) : orders.length === 0 ? (
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '48px 32px',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(58, 28, 44, 0.04)',
            }}>
              <Package size={48} color="#f0d9e1" style={{ margin: '0 auto 16px' }} />
              <p style={{ color: '#8c6070', fontSize: '16px', marginBottom: '24px' }}>
                You haven't placed any orders yet.
              </p>
              <button 
                onClick={() => navigate('/shop')}
                style={{
                  backgroundColor: '#e8537a',
                  color: 'white',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '999px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {orders.map(order => (
                <div key={order._id} style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '24px',
                  boxShadow: '0 10px 30px rgba(58, 28, 44, 0.04)',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #fdf0f3', paddingBottom: '16px', marginBottom: '16px' }}>
                    <div>
                      <p style={{ margin: 0, fontSize: '13px', color: '#8c6070', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Order ID</p>
                      <p style={{ margin: '4px 0 0 0', fontWeight: '600', color: '#3a1c2c', fontFamily: 'monospace' }}>#{order._id.substring(order._id.length - 8)}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ margin: 0, fontSize: '13px', color: '#8c6070', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date</p>
                      <p style={{ margin: '4px 0 0 0', fontWeight: '600', color: '#3a1c2c' }}>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {order.orderItems.map((item, index) => (
                      <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ width: '60px', height: '60px', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#fdf0f3' }}>
                          <img src={item.image || item.imageUrl} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ margin: 0, fontWeight: '600', color: '#3a1c2c' }}>{item.name}</p>
                          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#8c6070' }}>Qty: {item.qty || item.quantity}</p>
                        </div>
                        <div style={{ fontWeight: '700', color: '#3a1c2c' }}>
                          ${((item.price) * (item.qty || item.quantity)).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #fdf0f3', paddingTop: '16px', marginTop: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontWeight: '600', color: '#8c6070' }}>Total Amount:</span>
                      <span style={{ fontSize: '20px', fontWeight: '700', color: '#c9405e' }}>${order.totalPrice.toFixed(2)}</span>
                    </div>
                    <div style={{
                        padding: '6px 12px',
                        borderRadius: '999px',
                        fontSize: '12px',
                        fontWeight: '600',
                        backgroundColor: order.status === 'Delivered' ? '#dcfce7' : '#fef9c3',
                        color: order.status === 'Delivered' ? '#166534' : '#854d0e'
                    }}>
                      {order.status || 'Pending'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
