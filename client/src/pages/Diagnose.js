import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { Upload, Camera, Leaf, CheckCircle, X, Image } from 'lucide-react';

const crops = ['Rice', 'Wheat', 'Tomato', 'Potato', 'Cotton', 'Maize', 'Sugarcane', 'Soybean', 'Groundnut', 'Chili', 'Onion', 'Other'];

const tips = [
  '📸 Use natural daylight for best results',
  '🔍 Focus on the affected area clearly',
  '🌿 Include both healthy and diseased parts',
  '📐 Keep the camera steady and close',
  '🚫 Avoid blurry or dark images'
];

const Diagnose = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [cropType, setCropType] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  const onDrop = useCallback(accepted => {
    const f = accepted[0];
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) return toast.error('File too large. Max 10MB');
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] }, maxFiles: 1
  });

  const handleAnalyze = async () => {
    if (!file) return toast.error('Please upload a plant image first');
    setLoading(true);
    setProgress(0);

    // Simulate progress
    const interval = setInterval(() => setProgress(p => Math.min(p + 12, 85)), 300);

    try {
      const formData = new FormData();
      formData.append('image', file);
      if (cropType) formData.append('cropType', cropType);
      const { data } = await api.post('/diagnosis/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      clearInterval(interval);
      setProgress(100);
      toast.success('Analysis complete! 🌿');
      setTimeout(() => navigate(`/result/${data.diagnosisId}`), 500);
    } catch (err) {
      clearInterval(interval);
      toast.error(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => { setFile(null); setPreview(null); setProgress(0); };

  return (
    <div className="animate-fade-in" style={{ maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: 'var(--gray-900)', marginBottom: 6 }}>🔬 Diagnose Your Plant</h1>
        <p style={{ color: 'var(--gray-500)', fontSize: 15 }}>Upload a clear photo of the affected plant for AI-powered disease detection</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div>
          {/* Upload Zone */}
          {!preview ? (
            <div {...getRootProps()} className={`upload-zone ${isDragActive ? 'active' : ''}`} style={{ marginBottom: 20 }}>
              <input {...getInputProps()} />
              <div className="animate-float">
                <Image size={64} color="var(--green-400)" style={{ marginBottom: 16 }} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--green-700)', marginBottom: 8 }}>
                {isDragActive ? 'Drop your image here!' : 'Upload Plant Photo'}
              </h3>
              <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 16 }}>Drag & drop or click to browse</p>
              <p style={{ color: 'var(--gray-400)', fontSize: 12 }}>Supports JPG, PNG, WebP • Max 10MB</p>
            </div>
          ) : (
            <div style={{ position: 'relative', marginBottom: 20 }}>
              <img src={preview} alt="Plant" style={{ width: '100%', borderRadius: 16, maxHeight: 320, objectFit: 'cover', border: '3px solid var(--green-300)' }} />
              <button onClick={clearImage} style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}>
                <X size={18} />
              </button>
              <div style={{ position: 'absolute', bottom: 12, left: 12, background: 'rgba(22,163,74,0.9)', color: 'white', padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>
                <CheckCircle size={14} style={{ display: 'inline', marginRight: 6 }} />
                {file?.name}
              </div>
            </div>
          )}

          {/* Crop Type */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 8 }}>Crop Type (Optional)</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {crops.map(c => (
                <button key={c} onClick={() => setCropType(cropType === c ? '' : c)}
                  style={{ padding: '6px 14px', borderRadius: 20, border: '2px solid', borderColor: cropType === c ? 'var(--green-500)' : 'var(--gray-200)', background: cropType === c ? 'var(--green-50)' : 'white', color: cropType === c ? 'var(--green-700)' : 'var(--gray-600)', fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Progress */}
          {loading && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: 'var(--gray-600)', fontWeight: 600 }}>🧠 AI Analyzing...</span>
                <span style={{ fontSize: 13, color: 'var(--green-600)', fontWeight: 700 }}>{progress}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
              <p style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 6 }}>
                {progress < 30 ? 'Loading image...' : progress < 60 ? 'Extracting features...' : progress < 85 ? 'Matching disease patterns...' : 'Generating report...'}
              </p>
            </div>
          )}

          <button onClick={handleAnalyze} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 16 }} disabled={loading || !file}>
            {loading ? '🔬 Analyzing...' : <><Leaf size={20} /> Analyze Plant Disease</>}
          </button>
        </div>

        {/* Tips */}
        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: 'var(--gray-800)' }}>📋 Photo Tips for Best Results</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {tips.map((tip, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'var(--green-50)', borderRadius: 10 }}>
                  <span style={{ fontSize: 14 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ background: 'linear-gradient(135deg, var(--green-700), var(--green-600))', border: 'none', color: 'white' }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>🎯 What You'll Get</h3>
            {['Disease name & type', 'Severity assessment', 'Treatment plan', 'Marketplace links', 'Climate conditions'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <CheckCircle size={16} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: 14 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Diagnose;
