import express from 'express';
import routes from './routes/index.js';

const app = express();

app.use(express.json());
app.use(routes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

export default app;
