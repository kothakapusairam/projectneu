import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Eye, Activity } from 'lucide-react';

const AdminDiagnoses = () => {
  const [diagnoses, setDiagnoses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/diagnoses').then(r => setDiagnoses(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>🔬 All Diagnoses</h1>
        <p style={{ color: 'var(--gray-500)', fontSize: 14 }}>{diagnoses.length} total diagnoses across all users</p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 70 }} />)}
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Disease</th>
                <th>User</th>
                <th>Crop</th>
                <th>Severity</th>
                <th>Confidence</th>
                <th>Date</th>
                <th>View</th>
              </tr>
            </thead>
            <tbody>
              {diagnoses.map(d => (
                <tr key={d._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 20 }}>🌿</span>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{d.diseaseName}</span>
                    </div>
                  </td>
                  <td style={{ fontSize: 14, color: 'var(--gray-600)' }}>{d.userId?.name || 'Unknown'}</td>
                  <td style={{ fontSize: 14, color: 'var(--gray-600)' }}>{d.cropType}</td>
                  <td><span className={`badge badge-${d.severity}`}>{d.severity}</span></td>
                  <td style={{ fontSize: 14, fontWeight: 600, color: 'var(--green-700)' }}>{d.confidence}%</td>
                  <td style={{ fontSize: 13, color: 'var(--gray-500)' }}>{new Date(d.createdAt).toLocaleDateString('en-IN')}</td>
                  <td>
                    <Link to={`/result/${d._id}`} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: 12 }}>
                      <Eye size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {diagnoses.length === 0 && (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>
              <Activity size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
              <p>No diagnoses yet</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDiagnoses;
