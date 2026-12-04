import { getReviewsDoc } from '@/lib/content';
import { defaultFeedback } from '@/lib/clientFeedback';
import Reveal from './Reveal';
import SplitText from './SplitText';

// "Straight from clients" — real client feedback (typed in /admin → Reviews → Client feedback)
// laid out as scattered WhatsApp-style chats. Hidden until at least one is added.
const SOURCE = { call: 'Said on a call', whatsapp: 'On WhatsApp', email: 'By email', google: 'Google review', meeting: 'In a meeting' };
const SOURCE_ICON = { call: '📞', whatsapp: '💬', email: '✉️', google: '⭐', meeting: '🤝' };
const ROT = [-6, 4, -2.5, 5.5, -4, 2.5, -5, 3.5];
const DROP = [24, 84, 0, 56, 14, 72, 34, 6];
const AV = ['#25d366', '#53bdeb', '#ff8f6b', '#a78bfa', '#ffbc38', '#ff6fa0'];

// **phrase** → red marker underline
function rich(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <mark key={i} className="cw-mark">{part}</mark> : part));
}

export default function ChatWall() {
  const saved = (getReviewsDoc().data?.feedback || []).filter((f) => f?.name && f?.text);
  const items = saved.length ? saved : defaultFeedback;
  if (!items.length) return null;
  return (
    <section className="section cw" id="client-words" aria-labelledby="cw-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="eyebrow"><Reveal as="span">Straight from clients</Reveal></div>
            <h2 className="h2 sec-head__title" id="cw-title"><SplitText text="What clients say about working with us." /></h2>
          </div>
        </div>
      </div>
      <Reveal>
        <ul className="cw__wall" data-count={items.length}>
          {items.map((f, i) => (
            <li key={i} className="cw-chat" style={{ '--r': `${ROT[i % ROT.length]}deg`, '--y': `${DROP[i % DROP.length]}px`, '--av': AV[i % AV.length] }} tabIndex={0}>
              <div className="cw-chat__bar">
                <span className="cw-chat__av" aria-hidden="true">{f.name.trim()[0]?.toUpperCase()}</span>
                <span className="cw-chat__who"><b>{f.name}</b>{f.business && <small>{f.business}</small>}</span>
                <span className="cw-chat__src" title={SOURCE[f.source]} aria-hidden="true">{SOURCE_ICON[f.source] || '💬'}</span>
              </div>
              <div className="cw-chat__body">
                <blockquote className="cw-msg cw-msg--in">
                  <p>{rich(f.text)}</p>
                  <span className="cw-msg__meta">{SOURCE_ICON[f.source] ? `${SOURCE_ICON[f.source]} ` : ''}{SOURCE[f.source] || 'Client feedback'}{f.when ? ` · ${f.when}` : ''}</span>
                </blockquote>
                {f.reply && (
                  <p className="cw-msg cw-msg--out">
                    {f.reply}
                    <span className="cw-msg__meta">BrandZaha <span className="cw-ticks" aria-hidden="true">✓✓</span></span>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="cw__note">Real words from our clients, as they wrote them. <span className="cw__hint-d">Hover to read.</span><span className="cw__hint-m">Swipe to read.</span></p>
    </section>
  );
}
