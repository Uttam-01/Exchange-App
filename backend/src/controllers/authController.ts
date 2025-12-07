import type { Request, Response } from 'express';
import { UserService } from '../services/userService.js';
import jwt from 'jsonwebtoken';

const SECRET_KEY = "your-pro-secret-key"; // Should be in .env

export const AuthController = {
    register: async (req: Request, res: Response) => {
        try {
            const { username, password } = req.body;
            await UserService.createUser(username, password);
            res.json({ message: "User registered successfully", balance: 500000, grantedShares: 50 });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    },

    login: async (req: Request, res: Response) => {
        try {
            const { username, password } = req.body;
            const user = UserService.findUserByUsername(username);

            if (!user || user.password !== password) {
                res.status(401).json({ message: "Invalid credentials" });
                return;
            }

            const token = jwt.sign({ userId: user.id, username: user.username }, SECRET_KEY, { expiresIn: '24h' });
            res.json({
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    balance: user.balance,
                    portfolio: user.portfolio
                }
            });
        } catch (error) {
            res.status(500).json({ message: "Login failed" });
        }
    }
};
