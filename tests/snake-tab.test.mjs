// Checks the Agenda / Snake tabs of the page. Dependency-free: run with `node --test` from the repo root.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('the page has an Agenda tab selected by default and a Snake tab', () => {
  assert.match(html, /role="tablist"/);
  assert.match(html, /id="tab-agenda"[^>]*aria-selected="true"/);
  assert.match(html, /id="tab-snake"[^>]*aria-selected="false"/);
  assert.match(html, /id="panel-agenda" role="tabpanel"/);
  assert.match(html, /id="panel-snake" role="tabpanel"[^>]*hidden/);
});

test('the agenda sessions are inside the Agenda panel', () => {
  const start = html.indexOf('id="panel-agenda"');
  const end = html.indexOf('id="panel-snake"');
  const panel = html.slice(start, end);
  assert.ok((panel.match(/class="agenda-item"/g) ?? []).length >= 1);
});

test('the Snake panel has the board, score, start button and touch controls', () => {
  for (const id of ['snake-canvas', 'snake-score', 'snake-best', 'snake-start', 'snake-overlay']) {
    assert.match(html, new RegExp(`id="${id}"`), `missing #${id}`);
  }
  for (const dir of ['up', 'down', 'left', 'right']) {
    assert.match(html, new RegExp(`data-dir="${dir}"`), `missing ${dir} button`);
  }
});

test('the inline script is valid JavaScript', () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  assert.equal(scripts.length, 1);
  assert.doesNotThrow(() => new vm.Script(scripts[0]));
});
