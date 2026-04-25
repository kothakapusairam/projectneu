import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, Activity, TrendingUp, Database } from 'lucide-react';

const COLORS = ['#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0', '#d97706'];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then(r => setStats(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="grid-4">
      {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 120 }} />)}
    </div>
  );

  const pieData = stats?.diseaseCounts?.map(d => ({ name: d._id, value: d.count })) || [];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>📊 Admin Dashboard</h1>
        <p style={{ color: 'var(--gray-500)', fontSize: 14 }}>Platform analytics and management</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Users', value: stats?.totalUsers || 0, icon: <Users size={24} />, color: 'var(--blue-500)', bg: '#eff6ff' },
          { label: 'Total Diagnoses', value: stats?.totalDiagnoses || 0, icon: <Activity size={24} />, color: 'var(--green-600)', bg: 'var(--green-50)' },
          { label: 'Diseases in DB', value: 6, icon: <Database size={24} />, color: 'var(--earth-600)', bg: 'var(--earth-100)' },
          { label: 'Accuracy Rate', value: '94%', icon: <TrendingUp size={24} />, color: '#7c3aed', bg: '#ede9fe' }
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 6 }}>{s.label}</p>
                <p style={{ fontSize: 32, fontWeight: 800, color: s.color }}>{s.value}</p>
              </div>
              <div style={{ width: 48, height: 48, background: s.bg, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
                {s.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 28 }}>
        {/* Disease Distribution */}
        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>🔬 Top Detected Diseases</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name?.split(' ')[0]} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-400)' }}>
              <p>No diagnosis data yet</p>
            </div>
          )}
        </div>

        {/* Recent Diagnoses */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>🕐 Recent Diagnoses</h3>
            <Link to="/admin/diagnoses" style={{ fontSize: 13, color: 'var(--green-600)', fontWeight: 600 }}>View all →</Link>
          </div>
          {stats?.recentDiagnoses?.length === 0 ? (
            <p style={{ color: 'var(--gray-400)', textAlign: 'center', padding: 20 }}>No diagnoses yet</p>
          ) : (
            stats?.recentDiagnoses?.map((d, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
                <div style={{ width: 36, height: 36, background: 'var(--green-100)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>🌿</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: 13 }}>{d.diseaseName}</p>
                  <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>{d.userId?.name || 'Unknown'} • {new Date(d.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`badge badge-${d.severity}`}>{d.severity}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid-3">
        {[
          { title: 'Manage Users', desc: 'View and manage all registered farmers', link: '/admin/users', icon: '👥', color: 'var(--blue-500)' },
          { title: 'All Diagnoses', desc: 'Browse all plant diagnoses submitted', link: '/admin/diagnoses', icon: '🔬', color: 'var(--green-600)' },
          { title: 'Disease Database', desc: 'View and manage disease records', link: '/diseases', icon: '📚', color: 'var(--earth-600)' }
        ].map((item, i) => (
          <Link key={i} to={item.link} style={{ textDecoration: 'none' }}>
            <div className="card" style={{ borderLeft: `4px solid ${item.color}` }}>
              <span style={{ fontSize: 32, marginBottom: 12, display: 'block' }}>{item.icon}</span>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6, color: 'var(--gray-800)' }}>{item.title}</h3>
              <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
