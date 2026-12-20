/**
 * Catalog REST API for the LB Clone. Serves public catalog data
 * from local JSON files. Run with: npm run api
 */
import cors from 'cors'
import express from 'express'
import { errorHandler, notFoundHandler } from './lib/errors.js'
import { placeholderImage } from './lib/images.js'
import { send } from './lib/respond.js'
import { catalogRouter } from './routes/catalog.js'
import { navigationRouter } from './routes/navigation.js'
import { productsRouter } from './routes/products.js'
import { filtersHandler, searchRouter } from './routes/search.js'

const app = express()
const port = Number(process.env.API_PORT ?? 3001)

app.use(cors({ origin: true }))
app.use(express.json())

app.get('/api/health', (req, res) => {
  send(req, res, { status: 'ok' })
})
app.use('/api/products', productsRouter)
app.use('/api/search', searchRouter)
app.get('/api/filters', filtersHandler)
app.use('/api/menu', navigationRouter)
app.use('/api', catalogRouter)
app.get('/images/:kind/:name', placeholderImage)

app.use(notFoundHandler)
app.use(errorHandler)

app.listen(port, () => {
  console.log(`Catalog API running on http://localhost:${port}/api`)
})
