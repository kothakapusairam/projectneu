import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Search, Filter, BookOpen } from 'lucide-react';

const typeColors = {
  fungal: { bg: 'var(--earth-100)', color: 'var(--earth-600)', emoji: '🍄' },
  bacterial: { bg: '#fce7f3', color: '#be185d', emoji: '🦠' },
  viral: { bg: '#ede9fe', color: '#7c3aed', emoji: '🔬' },
  nutrient_deficiency: { bg: 'var(--green-100)', color: 'var(--green-700)', emoji: '🌱' }
};

const DiseaseLibrary = () => {
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (typeFilter) params.set('type', typeFilter);
    api.get(`/diseases?${params}`).then(r => setDiseases(r.data)).finally(() => setLoading(false));
  }, [search, typeFilter]);

  const types = ['', 'fungal', 'bacterial', 'viral', 'nutrient_deficiency'];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>📚 Disease Library</h1>
        <p style={{ color: 'var(--gray-500)', fontSize: 14 }}>Browse our comprehensive database of plant diseases</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
          <input className="input" style={{ paddingLeft: 44 }} placeholder="Search diseases, crops..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {types.map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              style={{ padding: '10px 16px', borderRadius: 10, border: '2px solid', borderColor: typeFilter === t ? 'var(--green-500)' : 'var(--gray-200)', background: typeFilter === t ? 'var(--green-50)' : 'white', color: typeFilter === t ? 'var(--green-700)' : 'var(--gray-600)', fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
              {t === '' ? 'All' : typeColors[t]?.emoji + ' ' + t.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid-3">
          {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton" style={{ height: 200 }} />)}
        </div>
      ) : (
        <div className="grid-3">
          {diseases.map(d => {
            const style = typeColors[d.type] || typeColors.fungal;
            return (
              <div key={d.id} className="card" style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <span style={{ fontSize: 32 }}>{style.emoji}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
                    <span style={{ background: style.bg, color: style.color, padding: '3px 10px', borderRadius: 10, fontSize: 11, fontWeight: 600 }}>{d.type.replace('_', ' ')}</span>
                    <span className={`badge badge-${d.severity}`}>{d.severity}</span>
                  </div>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4, color: 'var(--gray-800)' }}>{d.name}</h3>
                <p style={{ fontSize: 12, color: 'var(--gray-400)', fontStyle: 'italic', marginBottom: 8 }}>{d.scientificName}</p>
                <p style={{ fontSize: 13, color: 'var(--gray-600)', lineHeight: 1.6, marginBottom: 12, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{d.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 14 }}>
                  {d.affectedCrops?.slice(0, 3).map(c => (
                    <span key={c} style={{ background: 'var(--gray-100)', color: 'var(--gray-600)', padding: '2px 8px', borderRadius: 8, fontSize: 11 }}>🌾 {c}</span>
                  ))}
                </div>
                <Link to={`/diagnose`} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', fontSize: 13 }}>
                  <BookOpen size={14} /> Diagnose This
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {!loading && diseases.length === 0 && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--gray-400)' }}>
          <BookOpen size={48} style={{ marginBottom: 16, opacity: 0.4 }} />
          <p>No diseases found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default DiseaseLibrary;
