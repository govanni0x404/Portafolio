import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import contactRoutes from './routes/contact.routes.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

const app = express()

// Render puts 3 proxies in front of the app (measured in production), so the
// visitor's IP is the 3rd X-Forwarded-For entry from the right. Never use
// `true`: it would let anyone fake their IP and skip the contact limiter.
app.set('trust proxy', 3)

app.use(cors({ origin: env.origin }))
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/contact', contactRoutes)

app.use(notFound)
app.use(errorHandler)

app.listen(env.port, () => {
  console.log(`Server listening on http://localhost:${env.port}`)
})
