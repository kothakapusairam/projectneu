import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { AlertTriangle, CheckCircle, Leaf, ShoppingBag, Thermometer, ExternalLink, Download, Share2 } from 'lucide-react';

const typeColors = {
  fungal: { bg: 'var(--earth-100)', color: 'var(--earth-600)', label: '🍄 Fungal' },
  bacterial: { bg: '#fce7f3', color: '#be185d', label: '🦠 Bacterial' },
  viral: { bg: '#ede9fe', color: '#7c3aed', label: '🔬 Viral' },
  nutrient_deficiency: { bg: 'var(--green-100)', color: 'var(--green-700)', label: '🌱 Nutrient Deficiency' }
};

const Result = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    api.get(`/diagnosis/${id}`).then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 120 }} />)}
    </div>
  );

  if (!data) return <div className="card" style={{ textAlign: 'center', padding: 60 }}><p>Diagnosis not found.</p><Link to="/diagnose" className="btn btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>New Diagnosis</Link></div>;

  const disease = data.result;
  const typeStyle = typeColors[disease.type] || typeColors.fungal;
  const severityColor = { high: 'var(--red-500)', medium: 'var(--orange-500)', low: 'var(--green-600)' };

  const tabs = ['overview', 'treatment', 'climate', 'marketplace'];

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ background: 'white', borderRadius: 20, padding: 28, marginBottom: 24, border: '1px solid var(--gray-100)', boxShadow: 'var(--shadow)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
              <span style={{ background: typeStyle.bg, color: typeStyle.color, padding: '4px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{typeStyle.label}</span>
              <span style={{ background: data.severity === 'high' ? '#fee2e2' : data.severity === 'medium' ? '#fef3c7' : 'var(--green-100)', color: severityColor[data.severity], padding: '4px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>
                {data.severity === 'high' ? '🔴' : data.severity === 'medium' ? '🟡' : '🟢'} {data.severity?.toUpperCase()} Severity
              </span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: 'var(--gray-900)', marginBottom: 4 }}>{disease.name}</h1>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, fontStyle: 'italic' }}>{disease.scientificName}</p>
          </div>

          {/* Confidence */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ '--pct': `${data.confidence * 3.6}deg`, width: 90, height: 90, borderRadius: '50%', background: `conic-gradient(var(--green-500) ${data.confidence * 3.6}deg, var(--gray-200) 0)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', width: 68, height: 68, background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--green-700)' }}>{data.confidence}%</span>
              </div>
            </div>
            <p style={{ fontSize: 12, color: 'var(--gray-500)', marginTop: 6, fontWeight: 600 }}>AI Confidence</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ padding: '8px 16px', background: 'var(--gray-50)', borderRadius: 10, fontSize: 13 }}>
            🌾 Crop: <strong>{data.cropType}</strong>
          </div>
          <div style={{ padding: '8px 16px', background: 'var(--gray-50)', borderRadius: 10, fontSize: 13 }}>
            📅 {new Date(data.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
          <div style={{ padding: '8px 16px', background: 'var(--gray-50)', borderRadius: 10, fontSize: 13 }}>
            🌿 Affects: {disease.affectedCrops?.join(', ')}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {tabs.map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t === 'overview' ? '📋 Overview' : t === 'treatment' ? '💊 Treatment' : t === 'climate' ? '🌦️ Climate' : '🛒 Marketplace'}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="animate-fade-in">
          <div className="grid-2" style={{ marginBottom: 20 }}>
            <div className="card">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: 'var(--gray-800)' }}>📖 Description</h3>
              <p style={{ color: 'var(--gray-600)', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>{disease.description}</p>
              <p style={{ color: 'var(--gray-500)', fontSize: 13, lineHeight: 1.7, fontStyle: 'italic', borderTop: '1px solid var(--gray-100)', paddingTop: 12 }}>{disease.scientificDescription}</p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>🔍 Symptoms</h3>
              {disease.symptoms?.map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 8, alignItems: 'flex-start' }}>
                  <div style={{ width: 6, height: 6, background: 'var(--red-400)', borderRadius: '50%', marginTop: 6, flexShrink: 0 }} />
                  <span style={{ fontSize: 14, color: 'var(--gray-600)' }}>{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: 20 }}>
            <div className="card">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>⚡ Causes</h3>
              {disease.causes?.map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 8, alignItems: 'flex-start' }}>
                  <AlertTriangle size={14} color="var(--orange-500)" style={{ marginTop: 2, flexShrink: 0 }} />
                  <span style={{ fontSize: 14, color: 'var(--gray-600)' }}>{c}</span>
                </div>
              ))}
            </div>

            <div className="card">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>🔄 How It Spreads</h3>
              <p style={{ fontSize: 14, color: 'var(--gray-600)', lineHeight: 1.7 }}>{disease.spread}</p>
            </div>
          </div>

          {/* Stage Timeline */}
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>📈 Disease Progression Stages</h3>
            <div className="timeline">
              {disease.stages?.map((s, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot" />
                  <div style={{ background: 'var(--gray-50)', borderRadius: 12, padding: '14px 16px' }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 4 }}>
                      <span style={{ background: 'var(--green-600)', color: 'white', width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{s.stage}</span>
                      <strong style={{ fontSize: 14, color: 'var(--gray-800)' }}>{s.name}</strong>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--gray-600)', marginLeft: 34 }}>{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Treatment Tab */}
      {activeTab === 'treatment' && (
        <div className="animate-fade-in">
          <div className="grid-2" style={{ marginBottom: 20 }}>
            <div className="card">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, color: 'var(--red-600)' }}>⚗️ Chemical Treatments</h3>
              {disease.treatments?.chemical?.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, padding: '10px 14px', background: '#fff5f5', borderRadius: 10, borderLeft: '3px solid var(--red-400)' }}>
                  <span style={{ fontSize: 14, color: 'var(--gray-700)' }}>{t}</span>
                </div>
              ))}
            </div>

            <div className="card">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, color: 'var(--green-700)' }}>🌿 Organic Treatments</h3>
              {disease.treatments?.organic?.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, padding: '10px 14px', background: 'var(--green-50)', borderRadius: 10, borderLeft: '3px solid var(--green-400)' }}>
                  <span style={{ fontSize: 14, color: 'var(--gray-700)' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: 20 }}>
            <div className="card">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, color: 'var(--earth-600)' }}>🌾 Fertilizers & Nutrients</h3>
              {disease.treatments?.fertilizers?.map((f, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, padding: '10px 14px', background: 'var(--earth-100)', borderRadius: 10, borderLeft: '3px solid var(--earth-500)' }}>
                  <span style={{ fontSize: 14, color: 'var(--gray-700)' }}>{f}</span>
                </div>
              ))}
            </div>

            <div className="card">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, color: 'var(--blue-600)' }}>🛡️ Preventive Measures</h3>
              {disease.treatments?.preventive?.map((p, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, borderLeft: '3px solid var(--blue-500)' }}>
                  <CheckCircle size={14} color="var(--blue-500)" style={{ marginTop: 2, flexShrink: 0 }} />
                  <span style={{ fontSize: 14, color: 'var(--gray-700)' }}>{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>📋 Step-by-Step Treatment Plan</h3>
            {disease.treatments?.treatmentPlan?.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 28, height: 28, background: 'var(--green-600)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                <div style={{ flex: 1, padding: '8px 14px', background: 'var(--gray-50)', borderRadius: 10, fontSize: 14, color: 'var(--gray-700)' }}>{step}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Climate Tab */}
      {activeTab === 'climate' && (
        <div className="animate-fade-in">
          <div className="grid-3">
            <div className="card" style={{ borderTop: '4px solid var(--red-400)' }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, color: 'var(--red-600)' }}>⚠️ Favorable Conditions</h3>
              <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 12 }}>Conditions that promote disease spread</p>
              {disease.climate?.favorable?.map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, padding: '8px 12px', background: '#fff5f5', borderRadius: 8 }}>
                  <span style={{ fontSize: 13, color: 'var(--gray-700)' }}>🌡️ {c}</span>
                </div>
              ))}
            </div>

            <div className="card" style={{ borderTop: '4px solid var(--green-400)' }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, color: 'var(--green-700)' }}>✅ Unfavorable Conditions</h3>
              <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 12 }}>Conditions that suppress disease</p>
              {disease.climate?.unfavorable?.map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, padding: '8px 12px', background: 'var(--green-50)', borderRadius: 8 }}>
                  <span style={{ fontSize: 13, color: 'var(--gray-700)' }}>🌿 {c}</span>
                </div>
              ))}
            </div>

            <div className="card" style={{ borderTop: '4px solid var(--blue-500)' }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, color: 'var(--blue-600)' }}>🌱 Recovery Conditions</h3>
              <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 12 }}>Ideal conditions for crop recovery</p>
              {disease.climate?.recovery?.map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, padding: '8px 12px', background: '#eff6ff', borderRadius: 8 }}>
                  <span style={{ fontSize: 13, color: 'var(--gray-700)' }}>💧 {c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Marketplace Tab */}
      {activeTab === 'marketplace' && (
        <div className="animate-fade-in">
          <div style={{ marginBottom: 20, padding: '14px 20px', background: 'var(--green-50)', borderRadius: 12, border: '1px solid var(--green-200)' }}>
            <p style={{ fontSize: 14, color: 'var(--green-800)' }}>🛒 Recommended products from trusted Indian agricultural platforms. Prices are approximate and may vary.</p>
          </div>
          <div className="grid-3">
            {disease.marketplace?.map((item, i) => (
              <div key={i} className="market-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <span style={{ fontSize: 22 }}>{item.type === 'pesticide' ? '🧪' : item.type === 'organic' ? '🌿' : item.type === 'fertilizer' ? '🌾' : '🔧'}</span>
                  <span style={{ background: 'var(--green-100)', color: 'var(--green-700)', padding: '3px 10px', borderRadius: 10, fontSize: 11, fontWeight: 600 }}>{item.type}</span>
                </div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6, color: 'var(--gray-800)' }}>{item.name}</h4>
                <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 8 }}>📦 {item.platform}</p>
                <p style={{ fontSize: 16, fontWeight: 800, color: 'var(--green-700)', marginBottom: 12 }}>{item.price}</p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '10px', fontSize: 13 }}>
                  Buy Now <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>🏪 More Agricultural Marketplaces</h3>
            <div className="grid-4">
              {[
                { name: 'BigHaat', url: 'https://www.bighaat.com', desc: 'Wide range of agri inputs' },
                { name: 'AgroStar', url: 'https://www.agrostar.in', desc: 'Farmer-focused platform' },
                { name: 'Iffco eBazar', url: 'https://www.iffcobazar.in', desc: 'Fertilizers & seeds' },
                { name: 'Krishiseva', url: 'https://www.krishiseva.com', desc: 'Organic & chemical inputs' }
              ].map((m, i) => (
                <a key={i} href={m.url} target="_blank" rel="noopener noreferrer" className="market-card" style={{ textDecoration: 'none', display: 'block' }}>
                  <p style={{ fontWeight: 700, color: 'var(--gray-800)', marginBottom: 4 }}>{m.name}</p>
                  <p style={{ fontSize: 12, color: 'var(--gray-500)' }}>{m.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
        <Link to="/diagnose" className="btn btn-primary"><Leaf size={16} /> New Diagnosis</Link>
        <Link to="/history" className="btn btn-secondary"><CheckCircle size={16} /> View All Reports</Link>
      </div>
    </div>
  );
};

export default Result;
