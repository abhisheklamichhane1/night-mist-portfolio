import React, { useEffect, useRef, useState } from 'react';

const API_URL = import.meta.env.VITE_ABBS_AI_ENDPOINT || '';
const starters = [
  'Give me a quick introduction to Abhishek.',
  'Show me the most interesting projects.',
  'I’m a recruiter. Why should I connect?',
  'Explain Abhishek’s technical skills.'
];

export default function AbbsAI() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('explore');
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Hey there! I’m Abbs AI — your guide to Abhishek’s work, skills and creative projects. What would you like to explore?' }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [listening, setListening] = useState(false);
  const endRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, busy, open]);

  useEffect(() => () => {
    recognitionRef.current?.stop?.();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  async function sendMessage(text = input) {
    const message = text.trim();
    if (!message || busy) return;
    const next = [...messages, { role: 'user', content: message }];
    setMessages(next);
    setInput('');
    setError('');
    setBusy(true);
    try {
      if (!API_URL) throw new Error('The AI service is not connected yet. Please check back soon.');
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site: 'portfolio', mode, messages: next.slice(-12).map(({ role, content }) => ({ role, content })) })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'The assistant is having trouble right now. Please try again.');
      if (!data.reply) throw new Error('The assistant returned an empty reply. Please try again.');
      setMessages(current => [...current, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setError(err.message || 'Unable to reach Abbs AI.');
    } finally {
      setBusy(false);
    }
  }

  function startVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { setError('Voice input is not supported in this browser. You can still type your question.'); return; }
    if (listening) { recognitionRef.current?.stop(); setListening(false); return; }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-AU';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = event => { const transcript = event.results?.[0]?.[0]?.transcript || ''; setInput(transcript); setListening(false); };
    recognition.onerror = () => { setListening(false); setError('Voice input stopped. Please try again or type your question.'); };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
    setError('');
  }

  function speakLastReply() {
    if (!('speechSynthesis' in window)) { setError('Spoken replies are not supported in this browser.'); return; }
    const last = [...messages].reverse().find(item => item.role === 'assistant');
    if (!last) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(last.content);
    utterance.lang = 'en-AU';
    window.speechSynthesis.speak(utterance);
  }

  return <div className="abbs-ai-root">
    {open && <section className="abbs-ai-panel" role="dialog" aria-modal="false" aria-label="Abbs AI assistant">
      <header className="abbs-ai-head">
        <div className="abbs-ai-identity"><span className="abbs-ai-avatar">A<span>✦</span></span><div><strong>ABBS AI</strong><small><i/> YOUR PORTFOLIO GUIDE</small></div></div>
        <button className="abbs-ai-close" onClick={() => setOpen(false)} aria-label="Close assistant">×</button>
      </header>
      <div className="abbs-ai-mode" role="group" aria-label="Assistant mode">
        <button className={mode === 'explore' ? 'active' : ''} onClick={() => setMode('explore')}>Explore</button>
        <button className={mode === 'recruiter' ? 'active' : ''} onClick={() => setMode('recruiter')}>Recruiter mode</button>
      </div>
      <div className="abbs-ai-messages" aria-live="polite">
        <div className="abbs-ai-note">A LITTLE INTELLIGENCE, A LOT OF CURIOSITY.</div>
        {messages.map((item, index) => <div className={'abbs-ai-message ' + item.role} key={index}><span>{item.role === 'assistant' ? 'A✦' : 'YOU'}</span><p>{item.content}</p></div>)}
        {busy && <div className="abbs-ai-message assistant"><span>A✦</span><p className="abbs-ai-typing"><i/><i/><i/></p></div>}
        <div ref={endRef}/>
      </div>
      {messages.length === 1 && <div className="abbs-ai-starters">{starters.map(prompt => <button key={prompt} onClick={() => sendMessage(prompt)}>{prompt}<span>↗</span></button>)}</div>}
      {error && <p className="abbs-ai-error" role="status">{error}</p>}
      <form className="abbs-ai-compose" onSubmit={event => { event.preventDefault(); sendMessage(); }}>
        <button type="button" className={'abbs-ai-tool ' + (listening ? 'listening' : '')} onClick={startVoice} aria-label="Use voice input" title="Speak your question">⌁</button>
        <input value={input} onChange={event => setInput(event.target.value)} placeholder="Ask me about Abhishek…" aria-label="Message Abbs AI" maxLength={1200}/>
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send message">↑</button>
      </form>
      <footer className="abbs-ai-foot"><span>AI CAN MAKE MISTAKES · VERIFY IMPORTANT DETAILS</span><button onClick={speakLastReply} title="Read latest reply aloud" aria-label="Read latest reply aloud">◖))</button></footer>
    </section>}
    <button className={'abbs-ai-launcher ' + (open ? 'is-open' : '')} onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label={open ? 'Close Abbs AI' : 'Open Abbs AI'}>
      <span className="abbs-ai-launch-orb"><i/><i/><i/></span><span>{open ? 'CLOSE' : 'ASK ABBS AI'}</span><b>{open ? '×' : '✦'}</b>
    </button>
  </div>;
}
