import { useMemo, useState } from 'react';
import { PRACTICE_SIGNALS, SECTIONS, SIGNALS, partnersOf } from '../data/signals.js';
import Learn from './Learn.jsx';

const src = (n) => `/signals/t-${String(n).padStart(3, '0')}.png`;
const sectionOf = (n) => SECTIONS.find((s) => n >= s.range[0] && n <= s.range[1]);

/**
 * אורות וסימנים — the official RASPAN booklet, browsable: every numbered image
 * with its official meaning, filterable by the booklet's own sections. Exam
 * questions reference these by "תמונה N", so the numbers stay front and centre.
 */
export default function Signals({ onPractice }) {
  const [section, setSection] = useState(SECTIONS[0].id);
  const [query, setQuery] = useState('');

  const active = SECTIONS.find((s) => s.id === section);
  const items = useMemo(() => {
    const q = query.trim();
    return SIGNALS.filter((s) => {
      const inSection = s.n >= active.range[0] && s.n <= active.range[1];
      if (!q) return inSection;
      // A numeric search finds the exact figure anywhere; text searches within
      // the current section.
      if (/^\d+$/.test(q)) return s.n === Number(q);
      return inSection && s.he.includes(q);
    });
  }, [active, query]);

  return (
    <>
      <p className="meta">
        חוברת העזר הרשמית של רספ״ן למבחני משיט — כל תמונה עם פירושה הרשמי. השאלות בבחינה מפנות
        למספרי התמונות שכאן.
      </p>

      <button type="button" className="btn start-round" onClick={onPractice}>
        תרגול תמונות ◀
      </button>

      <div className="chips">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`chip ${section === s.id ? 'on' : ''}`}
            onClick={() => setSection(s.id)}
          >
            {s.he} ({s.range[1] - s.range[0] + 1})
          </button>
        ))}
      </div>

      <input
        type="search"
        className="signal-search"
        placeholder="חיפוש לפי טקסט, או מספר תמונה"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {active.note && !query && <p className="notice info">{active.note}</p>}

      {items.length === 0 && <p className="meta">אין תוצאות.</p>}

      <div className="signal-grid">
        {items.map((s) => (
          <figure key={s.n} className="card signal">
            <img
              src={src(s.n)}
              alt={`תמונה ${s.n}`}
              loading="lazy"
            />
            <figcaption>
              <span className="pill">תמונה {s.n}</span>
              <p>{s.he}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

/*
 * תרגול תמונות — every plate as a flip card: the image, then its official
 * meaning. A light's back also shows its day sign, and a day sign's back its
 * lights (DAY_FOR_LIGHT). Runs on the שינון engine, stored under 'signals'.
 */
const DECK = {
  slug: 'signals',
  terms: PRACTICE_SIGNALS.map((s) => ({
    id: `t${s.n}`, // immutable: Leitner state keys off it
    kind: 'fact', // one direction only — image to meaning
    he: `תמונה ${s.n}`,
    definition: s.he,
    topic: { he: sectionOf(s.n).he },
    n: s.n,
  })),
};
const byId = new Map(DECK.terms.map((t) => [`${t.id}:term`, t]));

const FACES = {
  front: (card) => {
    const { n } = byId.get(card.id);
    const note = sectionOf(n).note;
    return (
      <span className="signal-face">
        <img src={src(n)} alt={`תמונה ${n}`} />
        {note && <small className="meta">{note}</small>}
      </span>
    );
  },
  back: (card) => {
    const { n, definition } = byId.get(card.id);
    const partners = partnersOf(n);
    return (
      <span className="signal-face">
        <span className="pill">תמונה {n}</span>
        <span>{definition}</span>
        {partners.length > 0 && (
          <>
            <small className="meta">{n <= 74 ? 'ביום:' : 'בלילה:'}</small>
            <span className="signal-pairs">
              {partners.map((p) => (
                <figure key={p}>
                  <img src={src(p)} alt={`תמונה ${p}`} loading="lazy" />
                  <figcaption>{p}</figcaption>
                </figure>
              ))}
            </span>
          </>
        )}
      </span>
    );
  },
};

export function SignalsPractice() {
  return <Learn subject={DECK} faces={FACES} />;
}
