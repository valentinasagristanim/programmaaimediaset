// Smoke tests for the event page. Dependency-free: run with `node --test` from the repo root.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('index.html is an Italian HTML5 document with a title', () => {
  assert.match(html, /^<!DOCTYPE html>/i);
  assert.match(html, /<html lang="it">/);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<meta name="viewport"/);
});

test('the agenda lists the workshop sessions', () => {
  const items = html.match(/<section class="agenda-item">/g) ?? [];
  assert.ok(items.length >= 1, 'at least one agenda item');
  for (const title of ['Welcome', 'Coffee Break', 'Fine lavori']) {
    assert.ok(html.includes(`<h3>${title}</h3>`), `agenda contains "${title}"`);
  }
});

test('the footer offers the prompting guide download', () => {
  assert.match(html, /<a [^>]*class="download-link"[^>]*download/);
});

test('images have alternative text', () => {
  const imgs = html.match(/<img\b[^>]*>/g) ?? [];
  for (const img of imgs) {
    assert.match(img, /\balt="[^"]+"/, `missing alt: ${img}`);
  }
});

test('external resources are loaded over HTTPS', () => {
  const urls = [...html.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  for (const url of urls) {
    assert.ok(url.startsWith('https://'), `not HTTPS: ${url}`);
  }
});
