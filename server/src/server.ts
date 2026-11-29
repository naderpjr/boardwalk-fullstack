import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// import { connectDB }

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ status: 'ok' })
})

const PORT = process.env.PORT || 5000;

