const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

const lessons = [
  { id: 1, subject: 'Maths', instructor: 'Ms Patel', location: '15-1-22', price: 25, spaces: 10, icon: 'fas fa-calculator' },
  { id: 2, subject: 'Art', instructor: 'Mr Jones', location: '17-2-9', price: 20, spaces: 6, icon: 'fas fa-paint-brush' },
  { id: 3, subject: 'Coding', instructor: 'Ms Khan', location: '16-1-14', price: 30, spaces: 3, icon: 'fas fa-laptop-code' },
  { id: 4, subject: 'English', instructor: 'Mr Smith', location: '15-2-4', price: 23, spaces: 5, icon: 'fas fa-book-open' },
  { id: 5, subject: 'Science', instructor: 'Dr Ahmed', location: '17-1-18', price: 28, spaces: 7, icon: 'fas fa-flask' },
  { id: 6, subject: 'Music', instructor: 'Ms Rossi', location: '16-2-25', price: 26, spaces: 8, icon: 'fas fa-music' },
  { id: 7, subject: 'Drama', instructor: 'Mr Clarke', location: '15-1-7', price: 22, spaces: 4, icon: 'fas fa-theater-masks' },
  { id: 8, subject: 'Geography', instructor: 'Ms Brown', location: '17-2-3', price: 21, spaces: 8, icon: 'fas fa-globe' },
  { id: 9, subject: 'History', instructor: 'Mr Evans', location: '16-1-11', price: 24, spaces: 12, icon: 'fas fa-landmark' },
  { id: 10, subject: 'Robotics', instructor: 'Dr Lee', location: '15-2-16', price: 32, spaces: 2, icon: 'fas fa-robot' }
];

app.use(cors());
app.use(express.json());

// Logger middleware: prints every request to the console
app.use((req, res, next) => {
  console.log(new Date().toISOString() + ' - ' + req.method + ' ' + req.url);
  next();
});

app.get('/', (req, res) => {
  res.send('After-school server is running');
});

app.get('/lessons', (req, res) => {
  res.json(lessons);
});

app.listen(port, () => {
  console.log('Server listening on http://localhost:' + port);
});