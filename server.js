//For the express server, connects to the mongodb.

const express = require('express');
const app = express();
// first line loads the express
// then the next creats the app and stores it

app.get('/', (req, res) => {
  res.send('Welcome to my food truck!');
});

