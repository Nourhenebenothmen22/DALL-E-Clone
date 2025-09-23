import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './mongodb/connect.js';
import postRoutes from './routes/postRoutes.js'
import dalleRoutes from './routes/dalleRoutes.js'

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use('/api/v1/posts',postRoutes)
app.use('/api/v1/dalle',dalleRoutes)

app.get('/', async (req, res) => {
  res.send('Hello from DALL-E!');
});

const startServer = async () => {
  try {
    connectDB();
    app.listen(process.env.PORT || 8080, () => {
      console.log(`Server has started on port http://localhost:${process.env.PORT || 8080}`);
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();