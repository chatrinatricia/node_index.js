
require('dotenv').config();

console.log(process.env.WINDAH);
const express = require('express');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Chatrina Citra Patricia');
});

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});