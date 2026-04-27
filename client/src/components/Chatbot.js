import React, { useState } from 'react';
import { MessageCircle, X, Send, Leaf } from 'lucide-react';

const responses = {
  default: "I'm GREEN DOCTOR's assistant! Ask me about plant diseases, treatments, or how to use the platform.",
  hello: "Hello! 👋 I'm here to help you with plant disease diagnosis and treatment. What crop are you growing?",
  disease: "To diagnose a disease, go to 'Diagnose Plant' and upload a clear photo of the affected leaf or plant part.",
  treatment: "Treatments vary by disease type. After diagnosis, you'll get chemical, organic, and preventive treatment options.",
  upload: "For best results: use good lighting, capture the affected area clearly, and include both healthy and diseased parts.",
  fungal: "Fungal diseases like blast and blight thrive in humid conditions. Use fungicides and improve air circulation.",
  bacterial: "Bacterial diseases spread through water and wounds. Use copper-based bactericides and avoid overhead irrigation.",
  fertilizer: "Nutrient deficiencies show as yellowing or stunted growth. Soil testing helps identify the right fertilizer.",
  weather: "Check the weather widget on your dashboard for disease risk based on current conditions.",
  help: "I can help with: disease identification, treatment plans, fertilizer advice, and marketplace recommendations!"
};

const getResponse = (msg) => {
  const m = msg.toLowerCase();
  if (m.includes('hello') || m.includes('hi')) return responses.hello;
  if (m.includes('disease') || m.includes('diagnos')) return responses.disease;
  if (m.includes('treatment') || m.includes('cure') || m.includes('medicine')) return responses.treatment;
  if (m.includes('upload') || m.includes('photo') || m.includes('image')) return responses.upload;
  if (m.includes('fungal') || m.includes('fungus')) return responses.fungal;
  if (m.includes('bacteria')) return responses.bacterial;
  if (m.includes('fertilizer') || m.includes('nutrient')) return responses.fertilizer;
  if (m.includes('weather') || m.includes('climate')) return responses.weather;
  if (m.includes('help')) return responses.help;
  return responses.default;
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Hi! I'm your GREEN DOCTOR assistant 🌿 How can I help you today?" }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { type: 'user', text: input };
    const botMsg = { type: 'bot', text: getResponse(input) };
    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <>
      {open && (
        <div className="chatbot-window animate-fade-in">
          <div style={{ background: 'linear-gradient(135deg, var(--green-700), var(--green-600))', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Leaf size={18} color="white" />
              </div>
              <div>
                <p style={{ color: 'white', fontWeight: 700, fontSize: 14 }}>GREEN DOCTOR Bot</p>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>● Online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.type}`}>{msg.text}</div>
            ))}
          </div>

          <div style={{ padding: '12px 16px', borderTop: '1px solid var(--gray-200)', display: 'flex', gap: 8 }}>
            <input
              className="input"
              style={{ padding: '10px 14px', fontSize: 13 }}
              placeholder="Ask about plant diseases..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
            />
            <button onClick={send} className="btn btn-primary" style={{ padding: '10px 14px', flexShrink: 0 }}>
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      <div className="chatbot-bubble animate-pulse-green" onClick={() => setOpen(!open)}>
        {open ? <X size={24} color="white" /> : <MessageCircle size={24} color="white" />}
      </div>
    </>
  );
};

export default Chatbot;
