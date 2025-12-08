
import { WebSocket, WebSocketServer } from 'ws';
import { UserService } from '../services/userService.js';

export class WebSocketManager {
    private static instance: WebSocketManager;
    private users: Map<number, WebSocket> = new Map();
    private wss: WebSocketServer | null = null;

    private constructor() { }

    public static getInstance() {
        if (!this.instance) {
            this.instance = new WebSocketManager();
        }
        return this.instance;
    }

    public initialize(wss: WebSocketServer) {
        this.wss = wss;
        this.wss.on('connection', (ws) => {
            console.log('[WS] New connection');

            ws.on('message', (message) => {
                try {
                    const data = JSON.parse(message.toString());
                    if (data.type === 'IDENTIFY') {
                        // In real app, verify token
                        const userId = data.userId;
                        this.users.set(userId, ws);
                        console.log(`[WS] User ${userId} identified`);

                        // Send Initial Market Price
                        UserService.getMarketPrice("AAPL").then(price => {
                            if (price) {
                                ws.send(JSON.stringify({
                                    type: 'PRICE_UPDATE',
                                    symbol: 'AAPL',
                                    price: price
                                }));
                            }
                        });
                    }
                } catch (e) {
                    console.error(e);
                }
            });

            ws.on('close', () => {
                // Determine which user left (inefficient but works for small scale)
                for (const [userId, socket] of this.users.entries()) {
                    if (socket === ws) {
                        this.users.delete(userId);
                        console.log(`[WS] User ${userId} disconnected`);
                        break;
                    }
                }
            });
        });
    }

    public notifyUser(userId: number, payload: any) {
        const ws = this.users.get(userId);
        if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify(payload));
        }
    }

    public broadcastPrice(symbol: string, price: number) {
        if (!this.wss) return;
        const payload = JSON.stringify({
            type: 'PRICE_UPDATE',
            symbol,
            price
        });

        this.wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(payload);
            }
        });
    }
}
