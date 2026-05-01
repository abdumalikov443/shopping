const express = require('express')

const app = express()

// Traditional API
app.get('/', (req, res) => {
  res.send('<h1>Hello World</h1>')
})

// Rest API
app.get('/rest', (req, res) => {
  res.json({name: "Andrew", age: 20, nation: "uzbek"})
})


app.listen(3000, () => {
  console.log('Backend Server is running on http://localhost:3000')
})