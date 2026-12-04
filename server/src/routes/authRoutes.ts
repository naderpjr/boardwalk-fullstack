import { Router } from "express";
import { User } from "../models/User.js";

export const authRouter = Router();

authRouter.post('/signup', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                error: "Username, email and password are not valid"
            })
        }
    } catch (error) {
        console.error(error);
    }
})