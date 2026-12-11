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

        const existing = await User.findOne({ email });

        if (existing) {
            return res.status(409).json({
                error: "An account with that email already exist"
            })
        }

        const user = await User.create({ username, email, password });

        res.status(201).json({
            id: user.id,
            username: user.username,
            email: user.email,
            password: user.password
        });
    } catch (error) {
        res.status(500).json({
            error: "something went wrong with the account creation."
        })
    }
})