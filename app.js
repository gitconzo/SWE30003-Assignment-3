const express = require('express')
const session = require('express-session')
const path = require('path')

const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use(express.urlencoded({ extended: true }))
app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: true
}))

app.get('/', (req, res) => {
  res.render('home')
})

app.listen(5002, () => {
  console.log('http://localhost:5002')
})
