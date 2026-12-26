import express from 'express'

export function createApp(Task, isReady) {
  const app = express()
  app.use(express.json({ limit: '8kb' }))
  app.use(express.static('dist'))

  app.get('/api/health', (req, res) => {
    const ready = isReady()
    res.status(ready ? 200 : 503).json({
      ready, version: process.env.APP_VERSION || 'local'
    })
  })

  app.get('/api/tasks', async (req, res) => {
    res.json(await Task.find().sort({ createdAt: -1 }).limit(100))
  })

  app.post('/api/tasks', async (req, res) => {
    const title = req.body?.title
    if (typeof title !== 'string' || !title.trim() || title.trim().length > 100) {
      return res.status(400).json({ error: 'Enter 1–100 characters.' })
    }
    res.status(201).json(await Task.create({ title: title.trim() }))
  })

  app.patch('/api/tasks/:id', async (req, res) => {
    const done = req.body?.done
    if (typeof done !== 'boolean') return res.sendStatus(400)
    const task = await Task.findByIdAndUpdate(req.params.id, { done }, { returnDocument: 'after' })
    if (!task) return res.sendStatus(404)
    res.json(task)
  })

  app.delete('/api/tasks/:id', async (req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id)
    res.sendStatus(task ? 204 : 404)
  })

  app.use((err, req, res, next) => {
    if (err.name === 'CastError' || err.status === 400) return res.sendStatus(400)
    if (err.status === 413) return res.sendStatus(413)
    res.status(503).json({ error: 'Service unavailable' })
  })
  return app
}
