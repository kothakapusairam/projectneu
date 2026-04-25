import React, { useState } from 'react';
import { ExternalLink, ShoppingBag, Filter } from 'lucide-react';

const products = [
  { name: 'Tricyclazole 75% WP', category: 'fungicide', price: '₹280-350', unit: '100g', platform: 'BigHaat', url: 'https://www.bighaat.com', rating: 4.5, forDisease: 'Rice Blast', organic: false },
  { name: 'Mancozeb 75% WP', category: 'fungicide', price: '₹180-220', unit: '250g', platform: 'BigHaat', url: 'https://www.bighaat.com', rating: 4.3, forDisease: 'Blight', organic: false },
  { name: 'Neem Oil Premium', category: 'organic', price: '₹180-220', unit: '1L', platform: 'AgroStar', url: 'https://www.agrostar.in', rating: 4.6, forDisease: 'Multiple', organic: true },
  { name: 'Copper Oxychloride', category: 'bactericide', price: '₹200-250', unit: '500g', platform: 'BigHaat', url: 'https://www.bighaat.com', rating: 4.2, forDisease: 'Bacterial Blight', organic: false },
  { name: 'Urea Fertilizer', category: 'fertilizer', price: '₹266', unit: '50kg', platform: 'Iffco eBazar', url: 'https://www.iffcobazar.in', rating: 4.7, forDisease: 'N Deficiency', organic: false },
  { name: 'DAP Fertilizer', category: 'fertilizer', price: '₹1350', unit: '50kg', platform: 'BigHaat', url: 'https://www.bighaat.com', rating: 4.5, forDisease: 'Nutrient Deficiency', organic: false },
  { name: 'Imidacloprid 17.8%', category: 'insecticide', price: '₹350-450', unit: '100ml', platform: 'BigHaat', url: 'https://www.bighaat.com', rating: 4.4, forDisease: 'Viral (Whitefly)', organic: false },
  { name: 'Trichoderma viride', category: 'bioagent', price: '₹200-300', unit: '1kg', platform: 'AgroStar', url: 'https://www.agrostar.in', rating: 4.3, forDisease: 'Fungal diseases', organic: true },
  { name: 'Sulfur 80% WP', category: 'fungicide', price: '₹120-150', unit: '1kg', platform: 'Krishiseva', url: 'https://www.krishiseva.com', rating: 4.1, forDisease: 'Powdery Mildew', organic: false },
  { name: 'Yellow Sticky Traps', category: 'tool', price: '₹150-200', unit: '25 pcs', platform: 'AgroStar', url: 'https://www.agrostar.in', rating: 4.5, forDisease: 'Insect vectors', organic: true },
  { name: 'Potassium Silicate', category: 'fertilizer', price: '₹500-600', unit: '1kg', platform: 'Krishiseva', url: 'https://www.krishiseva.com', rating: 4.2, forDisease: 'Powdery Mildew', organic: false },
  { name: 'Organic Compost', category: 'organic', price: '₹400-500', unit: '50kg', platform: 'AgroStar', url: 'https://www.agrostar.in', rating: 4.8, forDisease: 'Soil health', organic: true }
];

const categoryIcons = {
  fungicide: '🧪', bactericide: '🦠', insecticide: '🐛', organic: '🌿',
  fertilizer: '🌾', bioagent: '🔬', tool: '🔧'
};

const Marketplace = () => {
  const [filter, setFilter] = useState('all');
  const [organicOnly, setOrganicOnly] = useState(false);
  const [search, setSearch] = useState('');

  const categories = ['all', 'fungicide', 'bactericide', 'insecticide', 'fertilizer', 'organic', 'bioagent', 'tool'];

  const filtered = products.filter(p => {
    const matchCat = filter === 'all' || p.category === filter;
    const matchOrganic = !organicOnly || p.organic;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.forDisease.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchOrganic && matchSearch;
  });

  const platforms = [
    { name: 'BigHaat', url: 'https://www.bighaat.com', desc: 'India\'s largest agri marketplace', products: '50,000+' },
    { name: 'AgroStar', url: 'https://www.agrostar.in', desc: 'Farmer-first platform', products: '30,000+' },
    { name: 'Iffco eBazar', url: 'https://www.iffcobazar.in', desc: 'Fertilizers & seeds', products: '10,000+' },
    { name: 'Krishiseva', url: 'https://www.krishiseva.com', desc: 'Organic & chemical inputs', products: '15,000+' }
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>🛒 Agricultural Marketplace</h1>
        <p style={{ color: 'var(--gray-500)', fontSize: 14 }}>Find and compare prices for pesticides, fertilizers, and tools from trusted Indian platforms</p>
      </div>

      {/* Platform Cards */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {platforms.map((p, i) => (
          <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
            <div className="card" style={{ textAlign: 'center', cursor: 'pointer' }}>
              <div style={{ width: 48, height: 48, background: 'var(--green-100)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 24 }}>🏪</div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 4 }}>{p.name}</h3>
              <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 6 }}>{p.desc}</p>
              <p style={{ fontSize: 12, color: 'var(--green-600)', fontWeight: 600 }}>{p.products} products</p>
            </div>
          </a>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <input className="input" placeholder="Search products or diseases..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              style={{ padding: '8px 14px', borderRadius: 8, border: '2px solid', borderColor: filter === c ? 'var(--green-500)' : 'var(--gray-200)', background: filter === c ? 'var(--green-50)' : 'white', color: filter === c ? 'var(--green-700)' : 'var(--gray-600)', fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
              {c === 'all' ? 'All' : `${categoryIcons[c]} ${c}`}
            </button>
          ))}
        </div>
        <button onClick={() => setOrganicOnly(!organicOnly)}
          style={{ padding: '10px 16px', borderRadius: 10, border: '2px solid', borderColor: organicOnly ? 'var(--green-500)' : 'var(--gray-200)', background: organicOnly ? 'var(--green-50)' : 'white', color: organicOnly ? 'var(--green-700)' : 'var(--gray-600)', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          🌿 Organic Only
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid-3">
        {filtered.map((p, i) => (
          <div key={i} className="market-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <span style={{ fontSize: 28 }}>{categoryIcons[p.category]}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
                {p.organic && <span style={{ background: 'var(--green-100)', color: 'var(--green-700)', padding: '2px 8px', borderRadius: 8, fontSize: 10, fontWeight: 700 }}>🌿 ORGANIC</span>}
                <span style={{ background: 'var(--gray-100)', color: 'var(--gray-600)', padding: '2px 8px', borderRadius: 8, fontSize: 10, fontWeight: 600 }}>{p.category}</span>
              </div>
            </div>
            <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4, color: 'var(--gray-800)' }}>{p.name}</h4>
            <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 4 }}>For: {p.forDisease}</p>
            <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 8 }}>📦 {p.platform} • {p.unit}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--green-700)' }}>{p.price}</span>
              <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>/{p.unit}</span>
              <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--earth-500)', fontWeight: 600 }}>⭐ {p.rating}</span>
            </div>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '10px', fontSize: 13 }}>
              Buy on {p.platform} <ExternalLink size={13} />
            </a>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--gray-400)' }}>
          <ShoppingBag size={48} style={{ marginBottom: 16, opacity: 0.4 }} />
          <p>No products found matching your filters.</p>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
