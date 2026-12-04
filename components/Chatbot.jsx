'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import Icon from './Icon';
import { site } from '@/lib/site';
import ZahaBuddy from './ZahaBuddy';

const GREETING = "Hi! 👋 I'm Zaha from BrandZaha. What are you looking to build — a website, an online store, branding, or something else?";
const CHIPS = ['A new website', 'An online store', 'Branding & logo', 'Social media & ads'];

// Pre-filled WhatsApp message to the BrandZaha team with the visitor's brief.
const whatsappLink = (lead) => {
  const lines = [
    'Hi BrandZaha! I just chatted with Zaha on your website.',
    `Name: ${lead.name}`,
    `WhatsApp: ${lead.whatsapp}`,
    `Need: ${lead.requirement}`,
    lead.business && `Business: ${lead.business}`,
    lead.references && `References: ${lead.references}`,
    lead.budget && `Budget: ${lead.budget}`,
    lead.timeline && `Timeline: ${lead.timeline}`,
  ].filter(Boolean);
  return `https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'bot', text: GREETING }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [lead, setLead] = useState(null);
  const [voice, setVoice] = useState('idle'); // idle | connecting | listening | speaking
  const bodyRef = useRef(null);
  const callRef = useRef(null);
  // Zaha buddy peeks over the chat button 5 s after landing: 'off' | 'talk' (with bubble) | 'idle' (buddy only)
  const [peek, setPeek] = useState('off');

  useEffect(() => {
    let off = false;
    try { off = sessionStorage.getItem('bz-peek') === 'closed'; } catch {}
    if (off) return undefined;
    // Unlock audio on the visitor's first tap/click/key, so the jump can make a sound (browsers block it before that).
    const unlock = () => { try { audioCtx()?.resume(); } catch {} };
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true });
    const t1 = setTimeout(() => { setPeek('talk'); boing(); }, 5000);
    const t2 = setTimeout(() => setPeek((p) => (p === 'talk' ? 'idle' : p)), 17000);
    return () => {
      clearTimeout(t1); clearTimeout(t2);
      window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock);
    };
  }, []);
  const closePeek = () => {
    setPeek('off');
    try { sessionStorage.setItem('bz-peek', 'closed'); } catch {}
  };
  const openFromPeek = () => { setPeek('idle'); setOpen(true); };

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, busy, open]);

  // Hang up if the chat closes or the page goes away mid-call.
  useEffect(() => {
    if (!open) callRef.current?.endSession();
  }, [open]);
  useEffect(() => () => { callRef.current?.endSession(); }, []);

  async function startVoice() {
    if (voice !== 'idle' || !site.voiceAgentId) return;
    setVoice('connecting');
    const live = { current: false };
    const callbacks = {
      onConnect: () => { live.current = true; },
      onModeChange: ({ mode }) => setVoice(mode),
      onMessage: ({ message, role }) => {
        if (message?.trim()) setMessages((m) => [...m, { role: role === 'user' ? 'user' : 'bot', text: message }]);
      },
      // Only a call that actually connected resets the UI; a failed first attempt is retried below.
      onDisconnect: () => { if (live.current) { live.current = false; callRef.current = null; setVoice('idle'); } },
      onError: (msg) => console.error('[voice]', msg),
    };
    try {
      const { Conversation } = await import('@elevenlabs/client'); // loaded only when someone starts a call
      const start = (connectionType) => Conversation.startSession({ agentId: site.voiceAgentId, connectionType, ...callbacks });
      try {
        callRef.current = await start('webrtc'); // best audio quality
      } catch (err) {
        if (err?.name === 'NotAllowedError') throw err; // microphone blocked: retrying won't help
        console.warn('[voice] WebRTC unavailable on this network, retrying over WebSocket:', err?.message);
        callRef.current = await start('websocket'); // works on networks that block WebRTC
      }
      setVoice((v) => (v === 'connecting' ? 'listening' : v));
    } catch (err) {
      console.error('[voice] could not start', err);
      callRef.current = null;
      setVoice('idle');
      const micBlocked = err?.name === 'NotAllowedError' || err?.name === 'NotFoundError';
      setMessages((m) => [...m, {
        role: 'bot',
        text: micBlocked
          ? 'I need microphone access for a voice call. Please allow it in your browser and tap "Talk to Zaha" again — or just keep typing here.'
          : "I couldn't connect the voice call right now. Please try again in a moment — or just keep typing here.",
      }]);
    }
  }

  const endVoice = () => callRef.current?.endSession();
  const onCall = voice !== 'idle';

  async function send(text) {
    const msg = (text ?? input).trim();
    if (!msg || busy) return;
    setInput('');
    const history = [...messages, { role: 'user', text: msg }];
    setMessages(history);
    setBusy(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, history: history.filter((m) => !m.lead).slice(-16), leadSaved: !!lead }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: 'bot', text: data.reply || "Sorry, I didn't catch that — try rephrasing?" },
        ...(data.lead ? [{ role: 'bot', lead: data.lead }] : []),
      ]);
      if (data.lead) setLead(data.lead);
    } catch {
      setMessages((m) => [...m, { role: 'bot', text: 'I hit a snag connecting. You can reach the team at Brandzaha@gmail.com or +91-6376509220.' }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!open && peek !== 'off' && (
        <div className={`zpeek zpeek--${peek}`}>
          {peek === 'talk' && (
            <div className="zpeek__cloud" role="status">
              <span className="zpeek__puff zpeek__puff--1" aria-hidden="true" />
              <span className="zpeek__puff zpeek__puff--2" aria-hidden="true" />
              <span className="zpeek__puff zpeek__puff--3" aria-hidden="true" />
              <button type="button" className="zpeek__say" onClick={openFromPeek}>Hii, I think you need my help? <span aria-hidden="true">👋</span></button>
              <button type="button" className="zpeek__x" onClick={closePeek} aria-label="Hide Zaha">×</button>
              <span className="zpeek__trail zpeek__trail--1" aria-hidden="true" />
              <span className="zpeek__trail zpeek__trail--2" aria-hidden="true" />
            </div>
          )}
          <button type="button" className="zpeek__buddy" onClick={peek === 'talk' ? openFromPeek : () => setPeek('talk')} aria-label="Chat with Zaha AI">
            <ZahaBuddy />
          </button>
        </div>
      )}
      {!open && (
        <motion.button
          className="chat-fab" onClick={() => setOpen(true)} aria-label="Open AI assistant"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        >
          <span className="chat-fab__pulse" aria-hidden="true" />
          <span className="chat-fab__dot" aria-hidden="true" />
          Ask Zaha AI
        </motion.button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-panel" role="dialog" aria-label="Zaha AI assistant"
            data-lenis-prevent /* let the wheel and touch scroll the messages, not the page */
            initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chat-head">
              <span className="chat-head__avatar"><Icon name="spark" size={22} /></span>
              <div>
                <div className="chat-head__name">Zaha AI</div>
                <div className="chat-head__status">Online · replies instantly</div>
              </div>
              <button className="chat-head__close" onClick={() => setOpen(false)} aria-label="Close chat"><Icon name="close" size={22} /></button>
            </div>

            <div className="chat-body" ref={bodyRef}>
              {messages.map((m, i) => (m.lead ? (
                <a key={i} className="chat-wa" href={whatsappLink(m.lead)} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> Send my brief on WhatsApp
                </a>
              ) : (
                <div key={i} className={`chat-msg chat-msg--${m.role}`}>{m.text}</div>
              )))}
              {busy && <div className="chat-typing" aria-label="Zaha is typing"><i /><i /><i /></div>}
            </div>

            {messages.length <= 2 && !onCall && (
              <div className="chat-chips">
                {CHIPS.map((c) => <button key={c} className="chat-chip" onClick={() => send(c)}>{c}</button>)}
              </div>
            )}

            <div className="chat-voice">
              {!onCall ? (
                <button type="button" className="chat-voice__start" onClick={startVoice}>
                  <Icon name="mic" size={15} /> Talk to Zaha <span>· voice call</span>
                </button>
              ) : (
                <div className="chat-voice__live" role="status">
                  <span className={`chat-voice__dot ${voice === 'speaking' ? 'is-speaking' : ''}`} aria-hidden="true" />
                  {voice === 'connecting' ? 'Connecting…' : voice === 'speaking' ? 'Zaha is speaking…' : 'Listening… go ahead'}
                  <button type="button" className="chat-voice__end" onClick={endVoice} disabled={voice === 'connecting'}>End call</button>
                </div>
              )}
            </div>

            <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(); }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={onCall ? 'On a voice call…' : 'Ask anything…'} disabled={onCall} aria-label="Message" />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send"><Icon name="send" size={18} /></button>
            </form>
            <p className="chat-legal">Zaha is an AI; chats and calls are processed by our AI providers. <Link href="/privacy-policy">Privacy</Link></p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Tiny synthesized "boing" for Zaha's jump + a soft pop when it lands. No audio file needed.
// Plays only if the browser allows sound (the visitor has tapped/clicked/typed on the page).
let sharedCtx = null;
function audioCtx() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!sharedCtx) sharedCtx = new AC();
  return sharedCtx;
}
function tone(ctx, at, type, from, peak, to, dur, vol) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, at);
  o.frequency.exponentialRampToValueAtTime(peak, at + dur * 0.35);
  o.frequency.exponentialRampToValueAtTime(to, at + dur);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(ctx.destination);
  o.start(at);
  o.stop(at + dur + 0.02);
}
function boing() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = audioCtx();
    if (!ctx) return;
    const play = () => {
      if (ctx.state !== 'running') return;
      const t = ctx.currentTime + 0.02;
      tone(ctx, t, 'sine', 170, 640, 300, 0.42, 0.16); // up-and-over jump
      tone(ctx, t + 0.66, 'triangle', 900, 520, 240, 0.12, 0.12); // landing pop
    };
    if (ctx.state === 'running') play();
    else ctx.resume().then(play).catch(() => {});
  } catch {}
}
