// Checks the GitHub Pages workflow against its acceptance criteria (task deploy-pages).
// Dependency-free text checks: run with `node --test` from the repo root.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const wf = readFileSync(new URL('../.github/workflows/deploy-pages.yml', import.meta.url), 'utf8');
const [head, jobs] = wf.split(/^jobs:\s*$/m);
const [build, deploy] = jobs.split(/^  deploy:\s*$/m);

const stepIndex = (text, needle) => {
  const i = text.indexOf(needle);
  assert.ok(i >= 0, `missing: ${needle}`);
  return i;
};

test('CA-1: push to main and manual runs test before publishing', () => {
  assert.match(head, /^\s+push:\s*\n\s+branches: \[main\]/m);
  assert.match(head, /^\s+workflow_dispatch:/m);
  assert.ok(stepIndex(build, 'run: node --test') < stepIndex(build, 'actions/upload-pages-artifact@'),
    'tests run before the artifact is uploaded');
  assert.match(deploy, /^\s+needs: build$/m, 'deploy waits for the build job');
});

test('CA-1 (edge): a manual run from another branch does not publish', () => {
  const cond = deploy.match(/^\s+if: (.+)$/m)?.[1] ?? '';
  assert.match(cond, /github\.ref == 'refs\/heads\/main'/);
  assert.match(cond, /&&/, 'both conditions are required');
});

test('CA-2: publishes with the official Pages actions', () => {
  assert.match(build, /uses: actions\/upload-pages-artifact@/);
  assert.match(deploy, /uses: actions\/configure-pages@/);
  assert.match(deploy, /uses: actions\/deploy-pages@/);
  assert.match(deploy, /name: github-pages/);
});

test('CA-3: pull requests run the tests without publishing', () => {
  assert.match(head, /^\s+pull_request:\s*\n\s+branches: \[main\]/m);
  assert.match(deploy, /^\s+if: github\.event_name != 'pull_request' && /m);
  const upload = build.slice(build.indexOf('- name: Upload Pages artifact'));
  assert.match(upload, /^\s+if: github\.event_name != 'pull_request'$/m);
  assert.doesNotMatch(build.slice(0, build.indexOf('run: node --test')), /if:/,
    'nothing before the tests is skipped on PRs');
});

test('CA-4: minimal permissions, pinned actions, one deploy at a time', () => {
  assert.match(head, /^permissions:\s*\n\s+contents: read\s*$/m);
  assert.doesNotMatch(build, /permissions:|id-token|pages: write/);
  assert.match(deploy, /permissions:\s*\n\s+pages: write\s*\n\s+id-token: write/);
  const uses = [...wf.matchAll(/uses: ([^\s#]+)/g)].map((m) => m[1]);
  assert.ok(uses.length >= 5);
  for (const u of uses) assert.match(u, /^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/, `not pinned to a commit: ${u}`);
  assert.match(deploy, /concurrency:\s*\n\s+group: pages\s*\n\s+cancel-in-progress: false/);
  assert.match(build, /persist-credentials: false/);
});

test('CA-5: only the site files are published', () => {
  assert.match(build, /mkdir -p _site\s*\n\s+cp index\.html _site\//);
  assert.match(build, /with:\s*\n\s+path: _site\s*$/m);
  assert.doesNotMatch(build, /cp -r|cp \.|path: \.\s*$/m);
});
