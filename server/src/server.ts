import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { authRouter } from './routes/authRoutes.js';
import { requireAuth } from './middlewares/auth.js';


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ status: 'ok' })
})

app.use('/api/auth', authRouter)
app.get('/api/protected-test', requireAuth, (req, res) => {
    res.json({ message: `hello user: ${req.userId}` });
})

const PORT = process.env.PORT || 5000;


connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`)
    })
})