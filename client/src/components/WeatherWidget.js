import React, { useState, useEffect } from 'react';
import { Cloud, Thermometer, Droplets, Wind, AlertTriangle } from 'lucide-react';
import api from '../utils/api';

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    api.get('/weather').then(r => setWeather(r.data)).catch(() => {});
  }, []);

  if (!weather) return <div className="skeleton" style={{ height: 120, borderRadius: 16 }} />;

  const riskColor = { Low: 'var(--green-600)', Medium: 'var(--orange-500)', High: 'var(--red-500)' };

  return (
    <div className="card" style={{ background: 'linear-gradient(135deg, #0f4c2a, #166534)', color: 'white', border: 'none' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>📍 {weather.location}</p>
          <p style={{ fontSize: 28, fontWeight: 800 }}>{weather.temperature}°C</p>
          <p style={{ fontSize: 14, opacity: 0.8 }}>{weather.condition}</p>
        </div>
        <Cloud size={40} style={{ opacity: 0.6 }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px 12px' }}>
          <Droplets size={16} style={{ marginBottom: 4, opacity: 0.8 }} />
          <p style={{ fontSize: 16, fontWeight: 700 }}>{weather.humidity}%</p>
          <p style={{ fontSize: 11, opacity: 0.7 }}>Humidity</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px 12px' }}>
          <Wind size={16} style={{ marginBottom: 4, opacity: 0.8 }} />
          <p style={{ fontSize: 16, fontWeight: 700 }}>{weather.windSpeed} km/h</p>
          <p style={{ fontSize: 11, opacity: 0.7 }}>Wind</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px 12px' }}>
          <AlertTriangle size={16} style={{ marginBottom: 4, opacity: 0.8 }} />
          <p style={{ fontSize: 16, fontWeight: 700, color: riskColor[weather.diseaseRisk] }}>{weather.diseaseRisk}</p>
          <p style={{ fontSize: 11, opacity: 0.7 }}>Disease Risk</p>
        </div>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px 14px', fontSize: 12 }}>
        <strong>Advisory:</strong> {weather.diseaseRisk === 'High' ? '⚠️ High disease risk! Monitor crops closely and apply preventive sprays.' : weather.diseaseRisk === 'Medium' ? '⚡ Moderate risk. Check plants regularly for early symptoms.' : '✅ Low disease risk. Good conditions for crop growth.'}
      </div>
    </div>
  );
};

export default WeatherWidget;
