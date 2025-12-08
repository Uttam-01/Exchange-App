import type { Request, Response } from 'express';
import { EngineService } from '../services/engineService.js';
import { UserService } from '../services/userService.js';
import { WebSocketManager } from '../managers/WebSocketManager.js';

const orders = new Map<number, { userId: number; side: number; symbol: string }>();

export const OrderController = {
    placeOrder: async (req: Request, res: Response) => {
        try {
            const orderData = req.body;

            // Store order mapping
            orders.set(orderData.id, {
                userId: orderData.userId,
                side: orderData.side, // 0=BUY, 1=SELL
                symbol: orderData.symbol
            });

            // Basic validation
            const user = await UserService.getUser(orderData.userId);
            if (!user) {
                res.status(404).json({ error: "User not found" });
                return;
            }

            // Send to engine
            const response = await EngineService.sendOrder(orderData);

            // Process trades
            const lines = response.split('\n');
            for (const line of lines) {
                if (line.startsWith("MATCH")) {
                    console.log(`[OrderController] Processing match: ${line}`);
                    // Format: MATCH|makerId|takerId|qty|price
                    // MakerId (Order 1) -> TakerId (Order 2)
                    const parts = line.split('|');
                    const makerOrderId = parseInt(parts[1]);
                    const takerOrderId = parseInt(parts[2]);
                    const qty = parseFloat(parts[3]);
                    const price = parseFloat(parts[4]);

                    const maker = orders.get(makerOrderId);
                    const taker = orders.get(takerOrderId);

                    if (maker && taker) {
                        try {
                            // Persistence: Market Price
                            await UserService.setMarketPrice(maker.symbol, price);

                            // Maker Side Logic
                            if (maker.side === 0) { // Maker BUY
                                // Maker gets Stock, spends Cash
                                await UserService.updateBalance(maker.userId, - (qty * price), maker.symbol, qty);
                                // Taker (SELL) gets Cash, loses Stock
                                await UserService.updateBalance(taker.userId, (qty * price), taker.symbol, -qty);
                            } else { // Maker SELL
                                // Maker gets Cash, loses Stock
                                await UserService.updateBalance(maker.userId, (qty * price), maker.symbol, -qty);
                                // Taker (BUY) gets Stock, spends Cash
                                await UserService.updateBalance(taker.userId, - (qty * price), taker.symbol, qty);
                            }

                            // Broadcast updates
                            const makerUser = await UserService.getUser(maker.userId);
                            const takerUser = await UserService.getUser(taker.userId);

                            if (makerUser) {
                                console.log(`[OrderController] Notifying Maker ${maker.userId}`);
                                WebSocketManager.getInstance().notifyUser(maker.userId, {
                                    type: "BALANCE_UPDATE",
                                    balance: makerUser.balance,
                                    portfolio: makerUser.portfolio
                                });
                            }

                            if (takerUser) {
                                console.log(`[OrderController] Notifying Taker ${taker.userId}`);
                                WebSocketManager.getInstance().notifyUser(taker.userId, {
                                    type: "BALANCE_UPDATE",
                                    balance: takerUser.balance,
                                    portfolio: takerUser.portfolio
                                });
                            }

                            WebSocketManager.getInstance().broadcastPrice(maker.symbol, price);
                        } catch (err) {
                            console.error("Failed to update balances/price", err);
                        }
                    } else {
                        console.warn(`[OrderController] Match found but orders missing in map (Restarted?): ${makerOrderId}, ${takerOrderId}`);
                    }
                }
            }

            res.json({ message: "Order processed", engineResponse: response });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Failed to process order" });
        }
    },

    getBalance: async (req: Request, res: Response) => {
        const userId = parseInt(req.params.userId);
        const user = await UserService.getUser(userId);
        if (!user) {
            res.status(404).json({ error: "User not found" });
            return;
        }
        res.json({
            balance: user.balance,
            portfolio: user.portfolio
        });
    }
};
