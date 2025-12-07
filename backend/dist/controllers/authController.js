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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const userService_js_1 = require("../services/userService.js");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const SECRET_KEY = "your-pro-secret-key"; // Should be in .env
exports.AuthController = {
    register: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { username, password } = req.body;
            yield userService_js_1.UserService.createUser(username, password);
            res.json({ message: "User registered successfully", balance: 500000, grantedShares: 50 });
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }),
    login: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { username, password } = req.body;
            const user = userService_js_1.UserService.findUserByUsername(username);
            if (!user || user.password !== password) {
                res.status(401).json({ message: "Invalid credentials" });
                return;
            }
            const token = jsonwebtoken_1.default.sign({ userId: user.id, username: user.username }, SECRET_KEY, { expiresIn: '24h' });
            res.json({
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    balance: user.balance,
                    portfolio: user.portfolio
                }
            });
        }
        catch (error) {
            res.status(500).json({ message: "Login failed" });
        }
    })
};
