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
exports.OrderController = void 0;
const engineService_js_1 = require("../services/engineService.js");
exports.OrderController = {
    placeOrder: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            // In a real middleware, we'd extract user from token. 
            // Here assuming body has it purely for demo or using a mock
            const orderData = req.body;
            console.log(`[Order] Received from User ${orderData.userId}: ${orderData.side} ${orderData.quantity} ${orderData.symbol} @ ${orderData.price}`);
            // Validation logic could go here (check balance, check portfolio)
            const response = yield engineService_js_1.EngineService.sendOrder(orderData);
            res.json({ message: "Order processed", engineResponse: response });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ error: "Failed to process order" });
        }
    })
};
