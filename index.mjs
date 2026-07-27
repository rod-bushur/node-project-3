import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { WebSocketServer } from 'ws'
// import WebSocket from 'ws'

dotenv.config()

const requiredEnvVars = ['SECRET', 'API', 'PROJECT_ID']

requiredEnvVars.forEach(envVar => {
  if (!process.env[envVar]) {
    console.log(`Required env variable missing: ${envVar}`)
    process.exit(1)
  }
})

const app = express()
const PORT = process.env.PORT || 3000

app.set('view engine', 'ejs')

const server = app.listen(PORT, () => {
  console.log(`Example app listening at port ${server.address().port}.`)
})

const wss = new WebSocketServer({ server })

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST'],
  credentials: true
}))

app.use(express.json())
wss.on('connection', (ws) => {
  console.log('Established connection with client app')
  ws.isAlive = true
  ws.on('pong', () => { ws.isAlive = true })

  // periodically check if connection still active; switch isAlive to false if not, check once every 10 sec
  // issue ping if connection is active to maintain it
  const webSocketInterval = setInterval(() => {
    if (!ws.isAlive) {
      console.log('Client inactive, terminating connection')
      ws.terminate()
      return
    }
    ws.IsAlive = false
    ws.ping()
  }, 10000)

  // in case of error, notify via terminal
  ws.on('error', (error) => {
    console.error(`WebSocket-related error detected: ${error}`)
  })

  ws.on('close', () => {
    console.log('WebSocket connection closed')
    clearInterval(webSocketInterval)
  })
})

app.get('/', (req, res) => {
  res.render('index')
})

app.get('/issues/:iid/comments', async (req, res) => {
  try {
    const { iid } = req.params
    console.log('key is ' + process.env.PROJECT_ID)
    const response = await fetch(`https://gitlab.lnu.se/api/v4/projects/${process.env.PROJECT_ID}/issues/${iid}/notes`, {
      headers: {
        'PRIVATE-TOKEN': process.env.API
      }
    })

    const comments = await response.json()
    console.log(comments)
    res.json(comments)
  } catch (e) {
    console.error(`Fetching error: ${e}`)
  }
})

app.get('/issues', async (req, res) => {
  try {
    console.log('key is ' + process.env.PROJECT_ID)
    const response = await fetch(`https://gitlab.lnu.se/api/v4/projects/${process.env.PROJECT_ID}/issues/`, {
      headers: {
        'PRIVATE-TOKEN': process.env.API
      }
    })

    const issues = await response.json()
    console.log(issues)
    res.json(issues)
  } catch (e) {
    console.error(`Fetching error: ${e}`)
  }
})

app.get('/error/', (req, res) => {
  process.exit(1)
})
