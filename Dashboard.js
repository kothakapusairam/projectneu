import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import WeatherWidget from '../components/WeatherWidget';
import api from '../utils/api';
import { Upload, History, TrendingUp, Leaf, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const cropCalendar = [
  { month: 'Jan-Feb', crops: ['Wheat', 'Mustard', 'Peas'], tip: 'Watch for rust diseases in wheat' },
  { month: 'Mar-Apr', crops: ['Sugarcane', 'Maize', 'Vegetables'], tip: 'Aphid and mite season begins' },
  { month: 'May-Jun', crops: ['Kharif prep', 'Cotton', 'Groundnut'], tip: 'Pre-monsoon fungal risk high' },
  { month: 'Jul-Aug', crops: ['Rice', 'Soybean', 'Maize'], tip: 'Peak blast and blight season' },
  { month: 'Sep-Oct', crops: ['Rice harvest', 'Rabi sowing'], tip: 'Post-harvest disease management' },
  { month: 'Nov-Dec', crops: ['Wheat', 'Potato', 'Vegetables'], tip: 'Powdery mildew risk in cool weather' }
];

const Dashboard = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/diagnosis/history').then(r => setHistory(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const severityIcon = { high: <AlertTriangle size={16} color="var(--red-500)" />, medium: <Clock size={16} color="var(--orange-500)" />, low: <CheckCircle size={16} color="var(--green-600)" /> };

  return (
    <div className="animate-fade-in">
      {/* Welcome */}
      <div style={{ background: 'linear-gradient(135deg, var(--green-700), var(--green-600))', borderRadius: 20, padding: '28px 32px', marginBottom: 28, color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>Welcome back, {user?.name}! 🌿</h1>
          <p style={{ opacity: 0.85, fontSize: 15 }}>Your crops are waiting for a health check. Upload a photo to get started.</p>
        </div>
        <Link to="/diagnose" className="btn" style={{ background: 'white', color: 'var(--green-700)', fontWeight: 700, padding: '12px 24px' }}>
          <Upload size={18} /> Diagnose Now
        </Link>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Diagnoses', value: history.length, icon: '🔬', color: 'var(--green-600)' },
          { label: 'High Severity', value: history.filter(h => h.severity === 'high').length, icon: '⚠️', color: 'var(--red-500)' },
          { label: 'Resolved', value: history.filter(h => h.severity === 'low').length, icon: '✅', color: 'var(--green-600)' },
          { label: 'This Month', value: history.filter(h => new Date(h.createdAt).getMonth() === new Date().getMonth()).length, icon: '📅', color: 'var(--blue-500)' }
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 6 }}>{s.label}</p>
                <p style={{ fontSize: 32, fontWeight: 800, color: s.color }}>{s.value}</p>
              </div>
              <span style={{ fontSize: 28 }}>{s.icon}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 28 }}>
        {/* Recent Diagnoses */}
        <div className="card">
          <div className="section-header">
            <div className="section-icon"><History size={20} /></div>
            <h2>Recent Diagnoses</h2>
          </div>
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 60 }} />)}
            </div>
          ) : history.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--gray-400)' }}>
              <Leaf size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
              <p>No diagnoses yet. Upload your first plant photo!</p>
              <Link to="/diagnose" className="btn btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>Start Diagnosis</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {history.slice(0, 5).map(h => (
                <Link key={h._id} to={`/result/${h._id}`} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'var(--gray-50)', borderRadius: 10, transition: 'background 0.2s' }}>
                  <div style={{ width: 40, height: 40, background: 'var(--green-100)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🌿</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--gray-800)' }}>{h.diseaseName}</p>
                    <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>{h.cropType} • {new Date(h.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {severityIcon[h.severity]}
                    <span className={`badge badge-${h.severity}`}>{h.severity}</span>
                  </div>
                </Link>
              ))}
              {history.length > 5 && <Link to="/history" style={{ textAlign: 'center', color: 'var(--green-600)', fontSize: 14, fontWeight: 600, padding: 8 }}>View all {history.length} reports →</Link>}
            </div>
          )}
        </div>

        {/* Weather */}
        <div>
          <div className="section-header">
            <div className="section-icon">🌦️</div>
            <h2>Weather & Disease Risk</h2>
          </div>
          <WeatherWidget />
        </div>
      </div>

      {/* Crop Calendar */}
      <div className="card">
        <div className="section-header">
          <div className="section-icon">📅</div>
          <h2>Crop Calendar & Disease Alerts</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
          {cropCalendar.map((c, i) => (
            <div key={i} style={{ background: 'var(--green-50)', borderRadius: 12, padding: 14, border: '1px solid var(--green-100)' }}>
              <p style={{ fontWeight: 700, color: 'var(--green-700)', fontSize: 13, marginBottom: 6 }}>📅 {c.month}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
                {c.crops.map(crop => <span key={crop} style={{ background: 'var(--green-200)', color: 'var(--green-800)', padding: '2px 8px', borderRadius: 10, fontSize: 11, fontWeight: 600 }}>{crop}</span>)}
              </div>
              <p style={{ fontSize: 11, color: 'var(--gray-600)' }}>⚠️ {c.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
