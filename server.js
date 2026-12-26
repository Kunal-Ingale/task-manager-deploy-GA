import 'dotenv/config'
import mongoose from 'mongoose'
import { createApp } from './app.js'

const Task = mongoose.model('Task', new mongoose.Schema({
  title: { type: String, required: true, maxlength: 100 },
  done: { type: Boolean, default: false }
}, { timestamps: true, bufferCommands: false }))

const port = Number(process.env.PORT || 5000)
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/taskboard'
const app = createApp(Task, () => mongoose.connection.readyState === 1)
app.listen(port, '0.0.0.0', () => console.log('Taskboard on port', port))

async function connect() {
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 })
    console.log('MongoDB connected')
  } catch {
    console.error('Check MONGO_URI and MongoDB availability. Retrying in 5s.')
    setTimeout(connect, 5000)
  }
}
connect()
