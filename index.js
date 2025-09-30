import express from 'express';
import connectDB from './config/db.js';
import { PORT } from './config/env.js';
import authRoutes from './routes/UserRoute.js';


const app = express();
const port = PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);




app.listen(port, async () => {
    await connectDB();
    console.log(`🚀 Server berjalan di http://localhost:${port}`);
});