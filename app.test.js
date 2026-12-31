import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createApp } from './app.js'

async function start(t, ready, model = {}) {
  const server = createApp(model, () => ready).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  return 'http://127.0.0.1:' + server.address().port
}

for (const ready of [true, false]) {
  test('health when ready is ' + ready, async t => {
    const url = await start(t, ready)
    const res = await fetch(url + '/api/health')
    assert.equal(res.status, ready ? 200 : 503)
    assert.equal((await res.json()).ready, ready)
  })
}

for (const title of ['  ', 'x'.repeat(101), '  Build locally  ']) {
  test('validate task with input length ' + title.length, async t => {
    const url = await start(t, true, { create: task => task })
    const res = await fetch(url + '/api/tasks', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
    if (title.includes('Build')) {
      assert.equal(res.status, 201)
      assert.equal((await res.json()).title, 'Build locally')
    } else assert.equal(res.status, 400)
  })
}
