import React, { useState, useRef, useEffect } from 'react';
import { aiAPI } from '../services/api';
import './AiChatbot.css';

export default function AiChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: '👨‍🍳 Hi! I\'m Chef AI. Ask me anything about cooking!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    const msg = input.trim();
    if (!msg || loading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setLoading(true);
    try {
      const res = await aiAPI.chat(msg);
      setMessages(prev => [...prev, { role: 'bot', text: res.data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, I had trouble connecting. Please try again!' }]);
    }
    setLoading(false);
  };

  return (
    <>
      <button className="ai-fab" onClick={() => setOpen(o => !o)} title="Chef AI">
        {open ? '✕' : '👨‍🍳'}
      </button>
      {open && (
        <div className="ai-window">
          <div className="ai-header">
            <span>👨‍🍳 Chef AI</span>
            <button onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="ai-messages">
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.role}`}>{m.text}</div>
            ))}
            {loading && <div className="ai-msg bot ai-typing"><span/><span/><span/></div>}
            <div ref={endRef}/>
          </div>
          <div className="ai-input-row">
            <input
              className="ai-input"
              placeholder="Ask about cooking..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
            />
            <button className="ai-send" onClick={send} disabled={loading}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}
