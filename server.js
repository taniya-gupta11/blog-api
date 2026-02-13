const express = require('express');
const cors = require('cors');
require('dotenv').config();

const postRoutes = require('./src/routes/postRoutes.js');
const userRoutes = require('./src/routes/userRoutes.js');


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/posts', postRoutes);

app.get('/', (req, res) => {
  res.send('Blog API is running...');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
