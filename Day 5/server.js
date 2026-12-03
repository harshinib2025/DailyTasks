import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import collegeRoutes from './collegeRoutes.js';

const app = express();
const port = process.env.PORT || 3000;
const mongoUri =
  process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/college_db';

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use('/colleges', collegeRoutes);

app.use((err, req, res, next) => {
  if (err.status === 400 || err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }

  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
});

try {
  await mongoose.connect(mongoUri);
  app.listen(port, () => {
    console.log(`College API listening on http://localhost:${port}`);
  });
} catch (error) {
  console.error('Unable to connect to MongoDB:', error.message);
  process.exitCode = 1;
}