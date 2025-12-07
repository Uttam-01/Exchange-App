import type { User } from "../types/index.js";

// Mock Database
const users: User[] = [];
let totalAppleShares = 1000000; // Initial supply

export const UserService = {
    createUser: async (username: string, password: string): Promise<User> => {
        if (users.find(u => u.username === username)) {
            throw new Error("User already exists");
        }

        const INITIAL_BALANCE = 500000;
        const INITIAL_AAPL_SHARES = 50; // "Certain amount"

        const newUser: User = {
            id: users.length + 1,
            username,
            password, // In real app, hash this!
            balance: INITIAL_BALANCE,
            portfolio: {
                "AAPL": INITIAL_AAPL_SHARES
            }
        };

        users.push(newUser);

        // "Total shares of apple should increase by that"
        totalAppleShares += INITIAL_AAPL_SHARES;
        console.log(`[System] New user minted. Total AAPL Supply: ${totalAppleShares}`);

        return newUser;
    },

    findUserByUsername: (username: string): User | undefined => {
        return users.find(u => u.username === username);
    },

    getUserById: (id: number): User | undefined => {
        return users.find(u => u.id === id);
    }
};
