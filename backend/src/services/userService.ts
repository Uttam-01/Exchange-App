import { DB } from '../db/db.js';

export const UserService = {
    // 1. User Management
    createUser: async (username: string, password: string) => {
        try {
            await DB.run("INSERT INTO users (username, password, balance) VALUES (?, ?, ?)", [username, password, 2000]); // Start with 2000 logic
            const user = await UserService.findUser(username);

            if (user) {
                // Grant 500 AAPL shares to every new user
                await DB.run("INSERT INTO assets (user_id, symbol, quantity) VALUES (?, ?, ?)", [user.id, 'AAPL', 500]);
            }

            return user;
        } catch (e: any) {
            if (e.code === 'SQLITE_CONSTRAINT') {
                // User exists, intended behavior, return null
                return null;
            }
            console.error("User creation failed", e);
            return null;
        }
    },

    findUser: async (username: string) => {
        return await DB.get("SELECT * FROM users WHERE username = ?", [username]);
    },

    getUser: async (id: number) => {
        const user = await DB.get("SELECT * FROM users WHERE id = ?", [id]);
        if (!user) return null;

        // Fetch Portfolio
        const assets = await DB.all("SELECT symbol, quantity FROM assets WHERE user_id = ?", [id]);
        user.portfolio = {};
        assets.forEach((a: any) => user.portfolio[a.symbol] = a.quantity);

        return user;
    },

    // 2. Fund & Asset Management
    updateBalance: async (userId: number, currencyChange: number, symbol: string, shareChange: number) => {
        // Update Balance
        await DB.run("UPDATE users SET balance = balance + ? WHERE id = ?", [currencyChange, userId]);

        // Update Portfolio
        if (shareChange !== 0) {
            const existing = await DB.get("SELECT quantity FROM assets WHERE user_id = ? AND symbol = ?", [userId, symbol]);

            if (existing) {
                const newQty = existing.quantity + shareChange;
                if (newQty === 0) {
                    await DB.run("DELETE FROM assets WHERE user_id = ? AND symbol = ?", [userId, symbol]);
                } else {
                    await DB.run("UPDATE assets SET quantity = ? WHERE user_id = ? AND symbol = ?", [newQty, userId, symbol]);
                }
            } else if (shareChange > 0) {
                await DB.run("INSERT INTO assets (user_id, symbol, quantity) VALUES (?, ?, ?)", [userId, symbol, shareChange]);
            }
        }

        console.log(`[System] User ${userId} updated. Cash: ${currencyChange}, Shares: ${shareChange}`);
    },

    // 3. Market State
    getMarketPrice: async (symbol: string) => {
        const res = await DB.get("SELECT last_price FROM market_state WHERE symbol = ?", [symbol]);
        return res ? res.last_price : null;
    },

    setMarketPrice: async (symbol: string, price: number) => {
        await DB.run("INSERT INTO market_state (symbol, last_price) VALUES (?, ?) ON CONFLICT(symbol) DO UPDATE SET last_price = ?", [symbol, price, price]);
    }
};
