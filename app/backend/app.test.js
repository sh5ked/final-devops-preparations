const test = require('node:test');
const assert = require('node:assert');
const app = require('./app');

// These tests do not need MongoDB: they cover routes that answer without it.
let server;
let base;

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => server.close());

test('GET / says the app is running', async () => {
  const res = await fetch(`${base}/`);
  assert.strictEqual(res.status, 200);
  assert.strictEqual(await res.text(), 'App is running');
});

test('GET /health returns 503 when the database is not connected', async () => {
  const res = await fetch(`${base}/health`);
  assert.strictEqual(res.status, 503);
  assert.deepStrictEqual(await res.json(), { status: 'error', db: 'disconnected' });
});

test('POST /items without a name returns 400', async () => {
  const res = await fetch(`${base}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  assert.strictEqual(res.status, 400);
});

test('POST /items with no body returns 400', async () => {
  const res = await fetch(`${base}/items`, { method: 'POST' });
  assert.strictEqual(res.status, 400);
});
