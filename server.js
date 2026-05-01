console.log("Web server starts")

const express = require('express')

const app = express()

// Traditional API
app.get('/', (req, res) => {
  console.log('/get')
  res.send('<h1>Hello World</h1>')
})

// Rest API
app.get('/rest', (req, res) => {
  console.log('/rest get')
  res.json({name: "Andrew", age: 20, nation: "uzbek"})
})


app.listen(3000, () => {
  console.log('Backend Server is running on http://localhost:3000')
})  