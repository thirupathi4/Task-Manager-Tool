const express = require('express');
const cors = require('cors');
const itemRoutes = require('./routes/itemRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API is running',
  });
});

app.use('/api/items', itemRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
