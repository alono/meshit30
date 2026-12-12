import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { DAY_FOR_LIGHT, PRACTICE_SIGNALS, partnersOf, signalOfFigure } from '../src/data/signals.js';

test('images practice: 74 lights + 16 day signs + 20 flags + 12 real sound signals', () => {
  assert.equal(PRACTICE_SIGNALS.length, 122);
  assert.ok(PRACTICE_SIGNALS.every((s) => s.n <= 126 && !s.he.startsWith('מסיח')));
});

test('every pairing joins a light to a day sign or flag in the deck, both ways', () => {
  const inDeck = new Set(PRACTICE_SIGNALS.map((s) => s.n));
  for (const [light, days] of Object.entries(DAY_FOR_LIGHT)) {
    const n = Number(light);
    assert.ok(n >= 1 && n <= 74, `light ${n}`);
    for (const d of days) {
      assert.ok(d >= 75 && d <= 110 && inDeck.has(d), `${n} → ${d}`);
      assert.ok(partnersOf(d).includes(n), `${d} does not lead back to ${n}`);
    }
  }
  assert.deepEqual(partnersOf(82), []); // motor-sailing cone: no night partner
  assert.deepEqual(partnersOf(1), []); // sailing vessel: no day sign
  assert.deepEqual(partnersOf(95), [13]); // Q345, one way only
  assert.ok(!partnersOf(13).includes(95));
});

test('every plate a question cites resolves to that plate\'s meaning', () => {
  const { questions } = JSON.parse(readFileSync(new URL('../subjects/seamanship/questions.json', import.meta.url), 'utf8'));
  const cited = questions.flatMap((q) => q.figures ?? []).filter((f) => f.src.startsWith('/signals/'));
  assert.ok(cited.length > 100);
  for (const { src } of cited) {
    const n = Number(src.match(/\d+/)[0]);
    if (n === 127) assert.equal(signalOfFigure(src), undefined); // position wheel: no remark
    else assert.equal(signalOfFigure(src)?.n, n, src);
  }
  assert.equal(signalOfFigure('/qimg/yam-cyclone.jpg'), undefined);
  assert.equal(signalOfFigure('/signals/t-046.png').he, 'כלי שייט שיש עליו נתב, מפליג שמאלה.');
});
