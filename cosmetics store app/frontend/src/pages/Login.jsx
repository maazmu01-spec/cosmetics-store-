import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, User } from 'lucide-react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLogin) {
      const res = await login(email, password);
      if (res.success) {
        if (res.user?.isAdmin) {
          navigate('/admin');
        } else {
          navigate('/profile');
        }
      } else {
        alert(res.message);
      }
    } else {
      const res = await register(name, email, password);
      if (res.success) {
        if (res.user?.isAdmin) {
          navigate('/admin');
        } else {
          navigate('/profile');
        }
      } else {
        alert(res.message);
      }
    }
  };

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      backgroundColor: '#fff8f5'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '450px',
        backgroundColor: '#ffffff',
        borderRadius: '24px',
        boxShadow: '0 20px 40px rgba(58, 28, 44, 0.05)',
        padding: '48px',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{
            fontSize: '32px',
            fontFamily: "'Playfair Display', serif",
            fontWeight: '900',
            color: '#3a1c2c',
            marginBottom: '12px'
          }}>
            {isLogin ? 'Welcome Back' : 'Join Glow Up'}
          </h1>
          <p style={{ color: '#8c6070', fontSize: '15px' }}>
            {isLogin 
              ? 'Enter your details to access your account' 
              : 'Create an account to start your beauty journey'}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {!isLogin && (
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a86a58' }} />
              <input 
                type="text" 
                placeholder="Full Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '14px 16px 14px 48px',
                  borderRadius: '12px',
                  border: '1px solid #fdf0f3',
                  backgroundColor: '#fffcfc',
                  outline: 'none',
                  fontSize: '15px',
                }}
              />
            </div>
          )}

          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a86a58' }} />
            <input 
              type="email" 
              placeholder="Email Address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 16px 14px 48px',
                borderRadius: '12px',
                border: '1px solid #fdf0f3',
                backgroundColor: '#fffcfc',
                outline: 'none',
                fontSize: '15px',
              }}
            />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a86a58' }} />
            <input 
              type="password" 
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 16px 14px 48px',
                borderRadius: '12px',
                border: '1px solid #fdf0f3',
                backgroundColor: '#fffcfc',
                outline: 'none',
                fontSize: '15px',
              }}
            />
          </div>

          {isLogin && (
            <div style={{ textAlign: 'right' }}>
              <a href="#" style={{ color: '#c9405e', fontSize: '13px', fontWeight: '600', textDecoration: 'none' }}>
                Forgot Password?
              </a>
            </div>
          )}

          <button type="submit" style={{
            marginTop: '12px',
            backgroundColor: '#e8537a',
            color: 'white',
            border: 'none',
            padding: '16px',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.3s',
            boxShadow: '0 8px 20px rgba(232, 83, 122, 0.2)',
          }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#c9405e'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#e8537a'}
          >
            {isLogin ? 'Sign In' : 'Create Account'}
            <ArrowRight size={18} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '32px', fontSize: '14px', color: '#8c6070' }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            style={{
              background: 'none',
              border: 'none',
              color: '#c9405e',
              fontWeight: '700',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>
      </div>
    </div>
  );
}
