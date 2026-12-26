import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

async function request(path, method = 'GET', body) {
  const res = await fetch('/api/' + path, {
    method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  })
  if (!res.ok) throw new Error('Request failed (' + res.status + '). Check /api/health.')
  if (res.status !== 204) return res.json()
}

function Board() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [version, setVersion] = useState('')
  const [busy, setBusy] = useState(false)

  async function refresh(change) {
    setBusy(true)
    setError('')
    try {
      if (change) await change()
      const health = await request('health')
      setVersion(health.version)
      setTasks(await request('tasks'))
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  useEffect(() => { refresh() }, [])
  const done = tasks.filter(task => task.done).length
  return <>
    <header>DEPLOYMENT LAB <span>{error ? 'Check connection' : version}</span></header>
    <h1>Taskboard</h1>
    <p>{done} of {tasks.length} complete</p>
    <progress max={tasks.length || 1} value={done} />
    <form onSubmit={e => {
      e.preventDefault()
      refresh(async () => {
        await request('tasks', 'POST', { title })
        setTitle('')
      })
    }}>
      <input aria-label="New task" maxLength={100} value={title} disabled={busy}
        onChange={e => setTitle(e.target.value)} placeholder="What’s next?" />
      <button disabled={busy || !title.trim()}>Add task</button>
    </form>
    {error && <p role="alert">{error} <button onClick={() => refresh()}>Retry</button></p>}
    {!error && !busy && !tasks.length && <p>Add your first task to test the database.</p>}
    {tasks.map(task => {
      const path = 'tasks/' + task._id
      return <article key={task._id}>
        <label><input type="checkbox" checked={task.done} disabled={busy}
          onChange={() => refresh(() => request(path, 'PATCH', { done: !task.done }))}/>
          {task.done ? <s>{task.title}</s> : task.title}
        </label>
        <button disabled={busy} onClick={() => refresh(() => request(path, 'DELETE'))}>Delete</button>
      </article>
    })}
  </>
}
createRoot(document.getElementById('root')).render(<Board />)
