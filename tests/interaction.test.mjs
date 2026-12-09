import assert from 'node:assert/strict';
import test from 'node:test';
import { primaryHighlight } from '../src/interaction.ts';

test('a visible pin keeps primary emphasis while browsing or hovering other nodes', () => {
  const visible = new Set(['gauss', 'galois', 'riemann']);
  assert.equal(primaryHighlight(visible, 'gauss', 'galois', 'riemann'), 'gauss');
  assert.equal(primaryHighlight(visible, 'gauss', null, 'riemann'), 'gauss');
  assert.equal(primaryHighlight(visible, null, null, 'riemann'), 'riemann');
});

test('a theory pin resumes when it returns to the visible graph', () => {
  const genealogy = new Set(['gauss', 'riemann']);
  const timeline = new Set([...genealogy, 'theory-zeta']);
  assert.equal(primaryHighlight(genealogy, 'theory-zeta', null, 'riemann'), 'riemann');
  assert.equal(primaryHighlight(genealogy, 'theory-zeta', null, 'theory-zeta'), null);
  assert.equal(primaryHighlight(timeline, 'theory-zeta', 'gauss', 'riemann'), 'theory-zeta');
});
