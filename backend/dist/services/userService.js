"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
// Mock Database
const users = [];
let totalAppleShares = 1000000; // Initial supply
exports.UserService = {
    createUser: (username, password) => __awaiter(void 0, void 0, void 0, function* () {
        if (users.find(u => u.username === username)) {
            throw new Error("User already exists");
        }
        const INITIAL_BALANCE = 500000;
        const INITIAL_AAPL_SHARES = 50; // "Certain amount"
        const newUser = {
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
    }),
    findUserByUsername: (username) => {
        return users.find(u => u.username === username);
    },
    getUserById: (id) => {
        return users.find(u => u.id === id);
    }
};
