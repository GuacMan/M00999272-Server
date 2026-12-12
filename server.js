const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('hello tetsing 123 hello hello');
});

app.listen(port, () => {
  console.log('Server listening on http://localhost:' + port);
});