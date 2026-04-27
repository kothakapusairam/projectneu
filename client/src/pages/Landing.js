import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Upload, Shield, TrendingUp, ShoppingBag, Users, ArrowRight, CheckCircle, Star } from 'lucide-react';

const features = [
  { icon: '🔬', title: 'AI Disease Detection', desc: 'Upload a photo and get instant AI-powered disease diagnosis with 90%+ accuracy' },
  { icon: '💊', title: 'Treatment Plans', desc: 'Get detailed chemical and organic treatment recommendations tailored to your crop' },
  { icon: '🌦️', title: 'Climate Analysis', desc: 'Real-time weather data and disease risk assessment for your region' },
  { icon: '🛒', title: 'Marketplace', desc: 'Find and compare prices for pesticides, fertilizers from trusted Indian platforms' },
  { icon: '📊', title: 'Crop Reports', desc: 'Save and track all your diagnoses with detailed history and progress reports' },
  { icon: '🤖', title: 'AI Chatbot', desc: '24/7 farming assistant to answer your questions about plant health' }
];

const stats = [
  { value: '50,000+', label: 'Farmers Helped' },
  { value: '200+', label: 'Diseases Detected' },
  { value: '95%', label: 'Accuracy Rate' },
  { value: '15+', label: 'Indian Languages' }
];

const testimonials = [
  { name: 'Ramesh Kumar', location: 'Punjab', crop: 'Wheat', text: 'GREEN DOCTOR saved my entire wheat crop from blast disease. The treatment plan was very clear and effective!', rating: 5 },
  { name: 'Priya Devi', location: 'Maharashtra', crop: 'Tomato', text: 'I detected leaf curl virus early thanks to this app. The marketplace helped me find affordable pesticides.', rating: 5 },
  { name: 'Suresh Patel', location: 'Gujarat', crop: 'Cotton', text: 'The AI diagnosis is very accurate. Even my village farmers who are not tech-savvy can use it easily.', rating: 5 }
];

const Landing = () => (
  <div>
    {/* Hero */}
    <section className="hero">
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 800, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.15)', padding: '8px 20px', borderRadius: 20, marginBottom: 24, fontSize: 14 }}>
          <span>🌿</span> AI-Powered Plant Disease Detection
        </div>
        <h1 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
          Protect Your Crops with<br />
          <span style={{ color: '#86efac' }}>GREEN DOCTOR</span>
        </h1>
        <p style={{ fontSize: 18, opacity: 0.85, marginBottom: 36, maxWidth: 600, margin: '0 auto 36px' }}>
          Upload a photo of your plant and get instant AI diagnosis, treatment plans, and marketplace recommendations — helping Indian farmers grow healthier crops.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/register" className="btn" style={{ background: 'white', color: 'var(--green-700)', fontSize: 16, padding: '14px 32px', fontWeight: 700 }}>
            <Upload size={20} /> Start Free Diagnosis
          </Link>
          <Link to="/diseases" className="btn" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)', fontSize: 16, padding: '14px 32px' }}>
            Disease Library <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section style={{ background: 'white', padding: '40px 40px', borderBottom: '1px solid var(--gray-100)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--green-600)', fontFamily: 'Poppins' }}>{s.value}</p>
            <p style={{ color: 'var(--gray-500)', fontSize: 14 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Features */}
    <section style={{ padding: '80px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, color: 'var(--gray-900)', marginBottom: 12 }}>Everything a Farmer Needs</h2>
        <p style={{ color: 'var(--gray-500)', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>From disease detection to treatment and marketplace — all in one platform</p>
      </div>
      <div className="grid-3">
        {features.map((f, i) => (
          <div key={i} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>{f.icon}</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: 'var(--gray-800)' }}>{f.title}</h3>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, lineHeight: 1.6 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* How it works */}
    <section style={{ background: 'var(--green-50)', padding: '80px 40px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 48 }}>How It Works</h2>
        <div className="grid-3">
          {[
            { step: '01', icon: '📸', title: 'Upload Photo', desc: 'Take a clear photo of the affected plant leaf or crop' },
            { step: '02', icon: '🧠', title: 'AI Analysis', desc: 'Our AI model analyzes the image and identifies diseases' },
            { step: '03', icon: '💡', title: 'Get Solutions', desc: 'Receive detailed treatment plans and buy recommended products' }
          ].map((s, i) => (
            <div key={i} style={{ position: 'relative' }}>
              <div style={{ width: 60, height: 60, background: 'var(--green-600)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'white', fontWeight: 800, fontSize: 18 }}>{s.step}</div>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
              <p style={{ color: 'var(--gray-600)', fontSize: 14 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section style={{ padding: '80px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <h2 style={{ fontSize: 36, fontWeight: 800, textAlign: 'center', marginBottom: 48 }}>Trusted by Farmers Across India</h2>
      <div className="grid-3">
        {testimonials.map((t, i) => (
          <div key={i} className="card">
            <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
              {[...Array(t.rating)].map((_, j) => <Star key={j} size={16} fill="var(--earth-500)" color="var(--earth-500)" />)}
            </div>
            <p style={{ color: 'var(--gray-600)', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>"{t.text}"</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 40, background: 'var(--green-600)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>{t.name[0]}</div>
              <div>
                <p style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</p>
                <p style={{ color: 'var(--gray-400)', fontSize: 12 }}>{t.location} • {t.crop} Farmer</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section style={{ background: 'linear-gradient(135deg, var(--green-800), var(--green-600))', padding: '80px 40px', textAlign: 'center', color: 'white' }}>
      <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>Start Protecting Your Crops Today</h2>
      <p style={{ fontSize: 16, opacity: 0.85, marginBottom: 32 }}>Free to use. No technical knowledge required. Available in regional languages.</p>
      <Link to="/register" className="btn" style={{ background: 'white', color: 'var(--green-700)', fontSize: 16, padding: '14px 40px', fontWeight: 700 }}>
        Create Free Account <ArrowRight size={18} />
      </Link>
    </section>

    {/* Footer */}
    <footer style={{ background: 'var(--gray-900)', color: 'var(--gray-400)', padding: '40px', textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
        <Leaf size={20} color="var(--green-500)" />
        <span style={{ color: 'white', fontWeight: 700, fontSize: 18 }}>GREEN DOCTOR</span>
      </div>
      <p style={{ fontSize: 14 }}>© 2024 GREEN DOCTOR. Empowering Indian Farmers with AI Technology.</p>
    </footer>
  </div>
);

export default Landing;
