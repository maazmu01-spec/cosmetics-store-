import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Package, CheckCircle, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !user.isAdmin) {
      navigate('/login');
      return;
    }

    fetchOrders();
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      setLoading(false);
    }
  };

  const deliverOrder = async (orderId) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/deliver`, {
        method: 'PUT',
      });
      if (res.ok) {
        // Update local state instead of refetching all
        setOrders(orders.map(order => 
          order._id === orderId ? { ...order, status: 'Delivered' } : order
        ));
      } else {
        alert('Failed to update order status');
      }
    } catch (error) {
      console.error('Error delivering order:', error);
    }
  };

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', padding: '100px' }}>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '8px', color: '#3a1c2c', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Package size={32} color="#e8537a" />
        Admin Dashboard
      </h1>
      <p style={{ color: '#8c6070', marginBottom: '32px' }}>Manage all customer orders here.</p>

      {orders.length === 0 ? (
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <p style={{ fontSize: '18px', color: '#8c6070' }}>No orders found.</p>
        </div>
      ) : (
        <div style={{ backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ backgroundColor: '#fde8ee', color: '#3a1c2c', textAlign: 'left' }}>
                <tr>
                  <th style={{ padding: '16px' }}>Order ID</th>
                  <th style={{ padding: '16px' }}>User</th>
                  <th style={{ padding: '16px' }}>Date</th>
                  <th style={{ padding: '16px' }}>Total</th>
                  <th style={{ padding: '16px' }}>Status</th>
                  <th style={{ padding: '16px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} style={{ borderBottom: '1px solid #fdf0f3' }}>
                    <td style={{ padding: '16px', fontSize: '14px', color: '#8c6070' }}>
                      {order._id.substring(0, 8)}...
                    </td>
                    <td style={{ padding: '16px' }}>
                      {order.user ? order.user.name : 'Unknown User'}<br/>
                      <span style={{ fontSize: '12px', color: '#8c6070' }}>{order.user ? order.user.email : ''}</span>
                    </td>
                    <td style={{ padding: '16px', color: '#3a1c2c' }}>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '16px', fontWeight: '600' }}>
                      ${order.totalPrice.toFixed(2)}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: '999px',
                        fontSize: '12px',
                        fontWeight: '600',
                        backgroundColor: order.status === 'Delivered' ? '#dcfce7' : '#fef9c3',
                        color: order.status === 'Delivered' ? '#166534' : '#854d0e'
                      }}>
                        {order.status === 'Delivered' ? <CheckCircle size={14} /> : <Clock size={14} />}
                        {order.status || 'Pending'}
                      </span>
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      {(!order.status || order.status === 'Pending') && (
                        <button
                          onClick={() => deliverOrder(order._id)}
                          style={{
                            backgroundColor: '#e8537a',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: '500',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#c9405e'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#e8537a'}
                        >
                          Approve & Deliver
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
