import express from 'express'
const app = express()
app.get('/', (req, res) => res.json({ message: 'Welcome to NOCTRIX API' }))
const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`NOCTRIX API running on port ${PORT}`))
