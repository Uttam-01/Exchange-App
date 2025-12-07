import type { Request, Response } from 'express';
import { EngineService } from '../services/engineService.js';
import { UserService } from '../services/userService.js';

export const OrderController = {
    placeOrder: async (req: Request, res: Response) => {
        try {
            // In a real middleware, we'd extract user from token. 
            // Here assuming body has it purely for demo or using a mock
            const orderData = req.body;

            console.log(`[Order] Received from User ${orderData.userId}: ${orderData.side} ${orderData.quantity} ${orderData.symbol} @ ${orderData.price}`);

            // Validation logic could go here (check balance, check portfolio)

            const response = await EngineService.sendOrder(orderData);
            res.json({ message: "Order processed", engineResponse: response });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Failed to process order" });
        }
    }
};
