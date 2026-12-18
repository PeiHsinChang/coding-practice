const express = require('express');
const test = require('./test.js');
const app = express();

app.get('/', function (req, res) {
  res.send('Hello World!');
});

app.get('/test', function (req, res) {
  
  res.send( 'test.test_1');
});

app.listen(4000, ()=> {
  console.log('Example app listening on port 4000!');
});

