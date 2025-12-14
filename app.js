const express = require('express');
const path = require('path');
const workingHours = require('./middleware/workingHours');

const app = express();

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Static assets - allow CSS for the closed page even outside working hours
app.use(express.static(path.join(__dirname, 'public')));

// Apply working hours middleware to all routes after static assets
app.use(workingHours);

// Routes
app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

// Fallback 404
app.use((req, res) => {
  res.status(404).send('Page not found');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
