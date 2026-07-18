require('dotenv').config();
const express = require('express');
const app = express();

const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({extended: true}))
const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) =>{
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
});

app.post('/register', (req, res) =>{
  console.log(req.body);
  res.sendFile(path.join(__dirname, 'public', 'successful.html'))
})
app.listen(port, () =>{
  console.log(`App is now running at: http://localhost:${port}`)
})
