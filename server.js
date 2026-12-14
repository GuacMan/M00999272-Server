require('dotenv').config({ path: './config.env' });

const express = require('express');
const cors = require('cors');
const path = require('path');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const port = process.env.PORT || 3000;

const uri = process.env.MONGODB_PREFIX + process.env.MONGODB_USERNAME + ':' +
            process.env.MONGODB_PASSWORD + process.env.MONGODB_URL;
const client = new MongoClient(uri);
const db = client.db('afterschool');

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(new Date().toISOString() + ' - ' + req.method + ' ' + req.url);
  next();
});

app.use('/images', express.static(path.join(__dirname, 'images')));
app.use('/images', (req, res) => {
  res.status(404).send('Image not found');
});

app.get('/', (req, res) => {
  res.send('afterschool server is running');
});

app.get('/lessons', async (req, res) => {
  try {
    const results = await db.collection('lessons').find({}).toArray();
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: 'lessons could not load' });
  }
});

app.post('/orders', async (req, res) => {
  try {
    const result = await db.collection('orders').insertOne(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'order could not be saved' });
  }
});

app.put('/lessons/:id', async (req, res) => {
  try {
    const query = { _id: new ObjectId(req.params.id) };
    const result = await db.collection('lessons').updateOne(query, { $set: req.body });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'lessons could not update' });
  }
});

app.use((req, res) => {
  res.status(404).send('Page not found');
});

async function start() {
  await client.connect();
  console.log('Connected to MongoDB');
  app.listen(port, () => {
    console.log('Server listening on port ' + port);
  });
}

start();