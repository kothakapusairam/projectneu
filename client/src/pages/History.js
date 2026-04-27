import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Trash2, Eye, Leaf, Search } from 'lucide-react';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/diagnosis/history').then(r => setHistory(r.data)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this diagnosis?')) return;
    await api.delete(`/diagnosis/${id}`);
    setHistory(prev => prev.filter(h => h._id !== id));
    toast.success('Deleted');
  };

  const filtered = history.filter(h =>
    h.diseaseName?.toLowerCase().includes(search.toLowerCase()) ||
    h.cropType?.toLowerCase().includes(search.toLowerCase())
  );

  const severityBadge = (s) => <span className={`badge badge-${s}`}>{s}</span>;

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>📋 My Diagnosis Reports</h1>
          <p style={{ color: 'var(--gray-500)', fontSize: 14 }}>{history.length} total diagnoses</p>
        </div>
        <Link to="/diagnose" className="btn btn-primary"><Leaf size={16} /> New Diagnosis</Link>
      </div>

      <div style={{ position: 'relative', marginBottom: 20 }}>
        <Search size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
        <input className="input" style={{ paddingLeft: 44 }} placeholder="Search by disease or crop..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 80 }} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 60 }}>
          <Leaf size={48} color="var(--gray-300)" style={{ marginBottom: 16 }} />
          <h3 style={{ color: 'var(--gray-500)', marginBottom: 8 }}>{search ? 'No results found' : 'No diagnoses yet'}</h3>
          <p style={{ color: 'var(--gray-400)', fontSize: 14, marginBottom: 20 }}>Upload a plant photo to get your first diagnosis</p>
          <Link to="/diagnose" className="btn btn-primary" style={{ display: 'inline-flex' }}>Start Diagnosis</Link>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Disease</th>
                <th>Crop</th>
                <th>Type</th>
                <th>Severity</th>
                <th>Confidence</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(h => (
                <tr key={h._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, background: 'var(--green-100)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🌿</div>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{h.diseaseName}</span>
                    </div>
                  </td>
                  <td style={{ fontSize: 14, color: 'var(--gray-600)' }}>{h.cropType}</td>
                  <td><span className={`badge badge-${h.result?.type || 'fungal'}`}>{h.result?.type || 'fungal'}</span></td>
                  <td>{severityBadge(h.severity)}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 60 }}>
                        <div className="progress-fill" style={{ width: `${h.confidence}%` }} />
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-700)' }}>{h.confidence}%</span>
                    </div>
                  </td>
                  <td style={{ fontSize: 13, color: 'var(--gray-500)' }}>{new Date(h.createdAt).toLocaleDateString('en-IN')}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Link to={`/result/${h._id}`} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: 12 }}><Eye size={14} /></Link>
                      <button onClick={() => handleDelete(h._id)} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: 12 }}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default History;
