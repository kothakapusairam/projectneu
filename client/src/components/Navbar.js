import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Leaf, Home, Upload, History, BookOpen, ShoppingBag,
  Users, BarChart2, LogOut, Menu, X, Bell, User, Settings
} from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <Leaf size={28} color="#16a34a" />
        GREEN <span>DOCTOR</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {!user ? (
          <>
            <Link to="/login" className="btn btn-secondary" style={{ padding: '8px 16px' }}>Login</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px' }}>Get Started</Link>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: 'var(--green-50)', borderRadius: 10 }}>
              <div style={{ width: 32, height: 32, background: 'var(--green-600)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14 }}>
                {user.name[0].toUpperCase()}
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--green-800)' }}>{user.name}</span>
            </div>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '8px 12px' }}>
              <LogOut size={16} /> Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'sidebar-item active' : 'sidebar-item';

  if (!user) return null;

  return (
    <aside className="sidebar">
      <div style={{ marginBottom: 8, padding: '0 4px' }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Main</p>
        <Link to="/dashboard" className={isActive('/dashboard')}><Home size={18} /> Dashboard</Link>
        <Link to="/diagnose" className={isActive('/diagnose')}><Upload size={18} /> Diagnose Plant</Link>
        <Link to="/history" className={isActive('/history')}><History size={18} /> My Reports</Link>
        <Link to="/diseases" className={isActive('/diseases')}><BookOpen size={18} /> Disease Library</Link>
        <Link to="/marketplace" className={isActive('/marketplace')}><ShoppingBag size={18} /> Marketplace</Link>
      </div>

      {user.role === 'admin' && (
        <div style={{ marginTop: 20, padding: '0 4px' }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Admin</p>
          <Link to="/admin" className={isActive('/admin')}><BarChart2 size={18} /> Analytics</Link>
          <Link to="/admin/users" className={isActive('/admin/users')}><Users size={18} /> Users</Link>
          <Link to="/admin/diagnoses" className={isActive('/admin/diagnoses')}><Settings size={18} /> All Diagnoses</Link>
        </div>
      )}

      <div style={{ marginTop: 'auto', padding: '20px 4px 0' }}>
        <div style={{ background: 'linear-gradient(135deg, var(--green-600), var(--green-500))', borderRadius: 12, padding: 16, color: 'white' }}>
          <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>🌿 Pro Tip</p>
          <p style={{ fontSize: 12, opacity: 0.9 }}>Upload clear, well-lit photos for best disease detection accuracy.</p>
        </div>
      </div>
    </aside>
  );
};

export default Navbar;
