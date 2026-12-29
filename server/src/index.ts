import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { seriesRouter } from './routes/series.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.use('/api', seriesRouter);

app.listen(PORT, () => {
  console.log(`FearlessForge server listening on http://localhost:${PORT}`);
});
