import { Router } from "express";
import { User } from "../models/User.js";
import jwt from "jsonwebtoken";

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

authRouter.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                error: "invalid email or password"
            });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({
                error: "invalid email or password"
            });
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET as string, {
            expiresIn: '7d'
        });

        res.json({
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    }

    catch (err) {
        res.status(500).json({
            error: "something went wrong with the account creation."
        })
    }

})