import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from 'jsonwebtoken';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            error: "no token provides"
        })
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload
        req.userId = decoded.userId;
        next()

    } catch (error) {
        return res.status(401).json({
            error: "invalid or expired token"
        })
    }
}

