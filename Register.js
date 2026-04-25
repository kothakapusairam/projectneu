import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Leaf } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English' }, { code: 'hi', name: 'हिंदी (Hindi)' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)' }, { code: 'mr', name: 'मराठी (Marathi)' },
  { code: 'te', name: 'తెలుగు (Telugu)' }, { code: 'ta', name: 'தமிழ் (Tamil)' },
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' }, { code: 'gu', name: 'ગુજરાતી (Gujarati)' }
];

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', language: 'en', location: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form);
      toast.success('Welcome to GREEN DOCTOR! 🌿');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const f = (field) => ({ value: form[field], onChange: e => setForm({ ...form, [field]: e.target.value }) });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--green-50) 0%, white 100%)', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <Leaf size={32} color="var(--green-600)" />
            <span style={{ fontSize: 28, fontWeight: 800, color: 'var(--green-700)', fontFamily: 'Poppins' }}>GREEN DOCTOR</span>
          </div>
          <p style={{ color: 'var(--gray-500)', fontSize: 15 }}>Create your free farmer account</p>
        </div>

        <div className="card" style={{ padding: 32 }}>
          <form onSubmit={handleSubmit}>
            <div className="grid-2" style={{ marginBottom: 20 }}>
              <div>
                <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6 }}>Full Name</label>
                <input className="input" placeholder="Ramesh Kumar" {...f('name')} required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6 }}>Location</label>
                <input className="input" placeholder="Punjab, India" {...f('location')} />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6 }}>Email Address</label>
              <input className="input" type="email" placeholder="farmer@example.com" {...f('email')} required />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6 }}>Password</label>
              <input className="input" type="password" placeholder="Min. 6 characters" {...f('password')} required />
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6 }}>Preferred Language</label>
              <select className="input" {...f('language')}>
                {languages.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
              </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15 }} disabled={loading}>
              {loading ? '🌿 Creating account...' : 'Create Free Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--gray-100)' }}>
            <p style={{ fontSize: 14, color: 'var(--gray-500)' }}>
              Already have an account? <Link to="/login" style={{ color: 'var(--green-600)', fontWeight: 600 }}>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
